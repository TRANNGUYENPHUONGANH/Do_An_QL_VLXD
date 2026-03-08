const Order = require("../models/Order");
const Invoice = require("../models/Invoice.model");

// =======================
// STAFF XEM ĐƠN CỦA MÌNH
// =======================
exports.getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({
      createdBy: req.user._id,
    }).sort({ createdAt: -1 });

    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: "Lỗi server" });
  }
};

// =======================
// ADMIN XEM TẤT CẢ
// =======================
exports.getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });

    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: "Lỗi server" });
  }
};

// =======================
// STAFF TẠO ĐƠN
// =======================
exports.createOrder = async (req, res) => {
  try {
    const {
      customerName,
      customerPhone,
      customerAddress,
      products,
      totalAmount,
    } = req.body;

    const order = await Order.create({
      customerName,
      customerPhone,
      customerAddress,
      products,
      totalAmount,
      status: "processing",
      createdBy: req.user._id,
    });

    res.status(201).json(order);
  } catch (error) {
    res.status(500).json({ message: "Lỗi server" });
  }
};

// =======================
// STAFF SỬA ĐƠN
// =======================
exports.updateOrder = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ message: "Không tìm thấy đơn" });
    }

    if (order.status !== "processing") {
      return res
        .status(400)
        .json({ message: "Không thể sửa đơn đã gửi duyệt" });
    }

    if (order.createdBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Không có quyền sửa" });
    }

    Object.assign(order, req.body);

    await order.save();

    res.json(order);
  } catch (error) {
    res.status(500).json({ message: "Lỗi server" });
  }
};

// =======================
// STAFF GỬI DUYỆT
// =======================
exports.submitOrder = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ message: "Không tìm thấy đơn" });
    }

    order.status = "pending";

    await order.save();

    res.json(order);
  } catch (error) {
    res.status(500).json({ message: "Lỗi server" });
  }
};

// =======================
// ADMIN DUYỆT ĐƠN
// =======================
exports.approveOrder = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ message: "Không tìm thấy đơn" });
    }

    order.status = "approved";

    await order.save();

    // Tạo hóa đơn cho kế toán nếu chưa có
    const existingInvoice = await Invoice.findOne({ order: order._id });

    if (!existingInvoice) {
      await Invoice.create({
        order: order._id,
        customerName: order.customerName,
        totalAmount: order.totalAmount,
        status: "unpaid",
      });
    }

    res.json(order);
  } catch (error) {
    res.status(500).json({ message: "Lỗi server" });
  }
};

// =======================
// ADMIN KHÔNG DUYỆT
// =======================
exports.cancelOrder = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ message: "Không tìm thấy đơn" });
    }

    order.status = "cancelled";

    await order.save();

    res.json(order);
  } catch (error) {
    res.status(500).json({ message: "Lỗi server" });
  }
};

// =======================
// ACCOUNTANT THANH TOÁN
// =======================
exports.payOrder = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ message: "Không tìm thấy đơn" });
    }

    order.status = "paid";

    await order.save();

    // Đồng bộ trạng thái hóa đơn
    await Invoice.updateMany(
      { order: order._id },
      {
        status: "paid",
        paidAt: new Date(),
      },
    );

    res.json(order);
  } catch (error) {
    res.status(500).json({ message: "Lỗi server" });
  }
};

// =======================
// ADMIN XÓA ĐƠN
// =======================
exports.deleteOrder = async (req, res) => {
  try {
    const deleted = await Order.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({ message: "Không tìm thấy đơn" });
    }

    res.json({ message: "Đã xóa đơn hàng" });
  } catch (error) {
    res.status(500).json({ message: "Lỗi server" });
  }
};

// =======================
// STAFF XEM DOANH THU CÁ NHÂN
// =======================
exports.getMyReport = async (req, res) => {
  try {
    const orders = await Order.find({
      createdBy: req.user._id,
      status: { $in: ["approved", "paid"] },
    });

    const totalRevenue = orders.reduce(
      (sum, order) => sum + (order.totalAmount || 0),
      0,
    );

    res.json({
      totalOrders: orders.length,
      totalRevenue,
    });
  } catch (error) {
    res.status(500).json({ message: "Lỗi server" });
  }
};