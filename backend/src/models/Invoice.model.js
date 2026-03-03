const mongoose = require("mongoose");

const invoiceSchema = new mongoose.Schema(
  {
    customerName: String,
    totalAmount: Number,
    status: {
      type: String,
      default: "unpaid", // mặc định chưa thanh toán
    },
    paidAt: Date,
  },
  { timestamps: true },
);

module.exports = mongoose.model("Invoice", invoiceSchema);
