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

    // tính tổng doanh thu trực tiếp từ MongoDB
    const revenue = await Order.aggregate([
      {
        $match: { status: "paid" }
      },
      {
        $group: {
          _id: null,
          totalRevenue: { $sum: "$totalAmount" }
        }
      }
    ]);

    const totalRevenue = revenue.length > 0 ? revenue[0].totalRevenue : 0;

    res.json({
      totalProducts,
      totalCategories,
      totalOrders,
      totalRevenue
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
      0
    );

    res.json({
      totalOrders: orders.length,
      totalRevenue,
    });
  } catch (error) {
    res.status(500).json({ message: "Lỗi server" });
  }
};