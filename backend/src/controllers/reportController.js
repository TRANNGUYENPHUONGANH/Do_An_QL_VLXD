const Product = require("../models/Product");
const Category = require("../models/Category");
const Order = require("../models/Order");

// =======================
// DASHBOARD TỔNG QUAN
// =======================
exports.getDashboardReport = async (req, res) => {
  try {
    const totalProducts = await Product.countDocuments();
    const totalCategories = await Category.countDocuments();
    const totalOrders = await Order.countDocuments();

    /* ================= TOTAL REVENUE ================= */

    const revenue = await Order.aggregate([
      {
        $match: { status: "paid" },
      },
      {
        $group: {
          _id: null,
          totalRevenue: { $sum: "$totalAmount" },
        },
      },
    ]);

    const totalRevenue = revenue.length > 0 ? revenue[0].totalRevenue : 0;

    /* ================= REVENUE BY MONTH ================= */

    const revenueByMonth = await Order.aggregate([
      {
        $match: { status: "paid" },
      },
      {
        $group: {
          _id: { $month: "$createdAt" },
          revenue: { $sum: "$totalAmount" },
        },
      },
      {
        $sort: { _id: 1 },
      },
    ]);

    const formattedRevenue = revenueByMonth.map((item) => ({
      month: `T${item._id}`,
      revenue: item.revenue,
    }));

    /* ================= ORDER STATUS ================= */

    const ordersByStatus = await Order.aggregate([
      {
        $group: {
          _id: "$status",
          value: { $sum: 1 },
        },
      },
    ]);

    const formattedStatus = ordersByStatus.map((item) => ({
      status: item._id,
      value: item.value,
    }));

    /* ================= LOW STOCK ================= */

    const lowStockProducts = await Product.find({
      quantity: { $lte: 10 },
    }).select("name quantity");

    const lowStock = lowStockProducts.map((p) => ({
      name: p.name,
      quantity: p.quantity,
    }));

    /* ================= RESPONSE ================= */

    res.json({
      totalProducts,
      totalCategories,
      totalOrders,
      totalRevenue,
      revenueByMonth: formattedRevenue,
      ordersByStatus: formattedStatus,
      lowStock,
    });
  } catch (error) {
    console.error("REPORT ERROR:", error);

    res.status(500).json({ message: "Lỗi thống kê" });
  }
};
// =======================
// DOANH THU THEO NGÀY / THÁNG / NĂM
// =======================
exports.getRevenue = async (req, res) => {
  try {
    const { type } = req.query;

    let groupFormat;

    if (type === "day") groupFormat = "%Y-%m-%d";
    else if (type === "month") groupFormat = "%Y-%m";
    else if (type === "year") groupFormat = "%Y";
    else {
      return res.status(400).json({
        message: "type phải là day, month hoặc year",
      });
    }

    const revenue = await Order.aggregate([
      {
        // chỉ tính đơn đã thanh toán
        $match: { status: "paid" },
      },
      {
        $group: {
          _id: {
            $dateToString: {
              format: groupFormat,
              date: "$createdAt",
            },
          },
          total: { $sum: "$totalAmount" },
        },
      },
      { $sort: { _id: 1 } },
    ]);

    res.json(revenue);
  } catch (error) {
    console.log("REVENUE ERROR:", error);
    res.status(500).json({ message: "Lỗi server" });
  }
};

// =======================
// BÁO CÁO DOANH THU CÁ NHÂN (STAFF)
// =======================
exports.personalReport = async (req, res) => {
  try {
    const orders = await Order.find({
      createdBy: req.user._id,
      status: "paid",
    });

    const totalRevenue = orders.reduce(
      (sum, o) => sum + (o.totalAmount || 0),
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
