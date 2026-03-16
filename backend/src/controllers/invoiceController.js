const Invoice = require("../models/Invoice.model");
const Order = require("../models/Order");
const PDFDocument = require("pdfkit");
const fs = require("fs");

// Lấy danh sách hóa đơn
exports.getInvoices = async (req, res) => {
  try {
    const invoices = await Invoice.find().sort({ createdAt: -1 });
    res.json(invoices);
  } catch (err) {
    res.status(500).json({ message: "Lỗi lấy hóa đơn" });
  }
};

// Thanh toán hóa đơn
exports.payInvoice = async (req, res) => {
  try {
    const invoice = await Invoice.findById(req.params.id);

    if (!invoice) {
      return res.status(404).json({ message: "Không tìm thấy hóa đơn" });
    }

    invoice.status = "paid";
    invoice.paidAt = new Date();

    await invoice.save();

    // Cập nhật trạng thái đơn hàng liên quan (nếu có)
    if (invoice.order) {
      await Order.findByIdAndUpdate(invoice.order, { status: "paid" });
    }

    res.json({ message: "Thanh toán thành công" });
  } catch (err) {
    res.status(500).json({ message: "Lỗi thanh toán" });
  }
};

// Xuất hóa đơn PDF
exports.generateInvoicePdf = async (req, res) => {
  try {
    const invoice = await Invoice.findById(req.params.id).populate({
      path: "order",
      populate: {
        path: "products.product",
        select: "name unitPrice",
      },
    });

    if (!invoice) {
      return res.status(404).json({ message: "Không tìm thấy hóa đơn" });
    }

    const order = invoice.order;
    const doc = new PDFDocument();
    res.setHeader("Content-Type", "application/pdf");
    res.setHeader(
      "Content-Disposition",
      `attachment; filename=hoadon_${invoice._id}.pdf`,
    );

    doc.pipe(res);

    // Header
    doc.fontSize(20).text("HÓA ĐƠN BÁN HÀNG", 50, 50);
    doc.fontSize(12).text("Công ty VLXD ABC", 50, 80);
    doc.text("Địa chỉ: 123 Đường ABC, TP.HCM", 50, 95);
    doc.text("Điện thoại: 0123456789", 50, 110);

    // Info hóa đơn
    doc.text("Mã hóa đơn:", 50, 150);
    doc.text(invoice._id, 150, 150);
    doc.text("Ngày:", 50, 170);
    doc.text(new Date(invoice.createdAt).toLocaleDateString("vi-VN"), 150, 170);
    doc.text("Trạng thái:", 50, 190);
    doc.text(
      invoice.status === "paid" ? "Đã thanh toán" : "Chưa thanh toán",
      150,
      190,
    );

    // Khách hàng
    doc.text("Khách hàng:", 50, 220);
    doc.text(order.customerName, 150, 220);
    if (order.customerPhone) doc.text(`ĐT: ${order.customerPhone}`, 150, 235);
    if (order.customerAddress)
      doc.text(`Địa chỉ: ${order.customerAddress}`, 150, 250);

    // Bảng sản phẩm
    let yPos = 300;
    doc.fontSize(14).text("Chi tiết sản phẩm:", 50, yPos);
    yPos += 30;
    doc
      .fontSize(10)
      .text("Tên SP", 50, yPos)
      .text("SL", 250, yPos)
      .text("Đơn giá", 320, yPos)
      .text("Thành tiền", 400, yPos);
    yPos += 20;

    let total = 0;
    order.products.forEach((item) => {
      const amount = item.quantity * item.price;
      total += amount;
      doc
        .text(item.product?.name || "N/A", 50, yPos)
        .text(item.quantity.toString(), 250, yPos)
        .text(item.price.toLocaleString("vi-VN") + " VNĐ", 320, yPos)
        .text(amount.toLocaleString("vi-VN") + " VNĐ", 400, yPos);
      yPos += 20;
    });

    // Tổng tiền
    yPos += 10;
    doc.fontSize(14).text("Tổng tiền:", 320, yPos);
    doc
      .fontSize(18)
      .text(invoice.totalAmount.toLocaleString("vi-VN") + " VNĐ", 400, yPos);

    doc.end();
  } catch (err) {
    console.error("PDF generation error:", err);
    res.status(500).json({ message: "Lỗi tạo PDF" });
  }
};
