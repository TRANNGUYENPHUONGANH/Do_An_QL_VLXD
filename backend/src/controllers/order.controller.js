const Order = require("../models/Order");
const createLog = require("../middlewares/logger");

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
// TẠO ĐƠN
// =======================
exports.createOrder = async (req, res) => {
  try {
    const {
      customerName,
      customerPhone,
      customerAddress,
      products,
      totalAmount,
      status,
    } = req.body;

    const order = await Order.create({
      customerName,
      customerPhone,
      customerAddress,
      products,
      totalAmount,
      status: status || "processing",
      createdBy: req.user._id,
    });

    res.status(201).json(order);
  } catch (error) {
    res.status(500).json({ message: "Lỗi server" });
  }
};

// =======================
// STAFF SỬA ĐƠN (CHỈ KHI processing)
// =======================
exports.updateOrder = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) return res.status(404).json({ message: "Không tìm thấy đơn" });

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

    if (!order) return res.status(404).json({ message: "Không tìm thấy đơn" });

    order.status = "pending";
    await order.save();

    res.json(order);
  } catch (error) {
    res.status(500).json({ message: "Lỗi server" });
  }
};

// =======================
// ADMIN DUYỆT
// =======================
exports.approveOrder = async (req, res) => {
  try {
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status: "approved" },
      { new: true },
    );

    res.json(order);
  } catch (error) {
    res.status(500).json({ message: "Lỗi server" });
  }
};
// =======================
// STAFF XEM BÁO CÁO DOANH THU CÁ NHÂN
// =======================
exports.getMyReport = async (req, res) => {
  const orders = await Order.find({
    staff: req.user._id,
    status: "completed",
  });

  const totalRevenue = orders.reduce(
    (sum, order) => sum + order.totalAmount,
    0,
  );

  res.json({
    totalOrders: orders.length,
    totalRevenue,
  });
};
