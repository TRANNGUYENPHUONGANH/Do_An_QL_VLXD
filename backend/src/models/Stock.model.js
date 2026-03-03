const mongoose = require("mongoose");

const StockSchema = new mongoose.Schema(
  {
    material: { type: mongoose.Schema.Types.ObjectId, ref: "Material" },
    type: { type: String, enum: ["IN", "OUT"] },
    quantity: Number,
  },
  { timestamps: true },
);

module.exports = mongoose.model("Stock", StockSchema);
