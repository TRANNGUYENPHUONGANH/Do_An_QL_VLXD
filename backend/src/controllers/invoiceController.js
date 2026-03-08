const Invoice = require("../models/Invoice.model");
const Order = require("../models/Order");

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
