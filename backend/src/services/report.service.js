const Invoice = require("../models/Invoice.model");

exports.totalRevenue = async () => {
  // chỉ tính doanh thu từ hóa đơn đã thanh toán
  return Invoice.aggregate([
    { $match: { status: "paid" } },
    { $group: { _id: null, total: { $sum: "$totalAmount" } } },
  ]);
};
