const mongoose = require("mongoose");

const invoiceSchema = new mongoose.Schema(
  {
    order: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Order",
    },
    customerName: String,
    totalAmount: Number,
    status: {
      type: String,
      enum: ["unpaid", "paid"],
      default: "unpaid",
    },
    paidAt: Date,
  },
  { timestamps: true },
);

module.exports = mongoose.model("Invoice", invoiceSchema);
