const Invoice = require("../models/Invoice.model");

exports.totalRevenue = async () => {
  return Invoice.aggregate([
    { $group: { _id: null, total: { $sum: "$total" } } },
  ]);
};
