const mongoose = require("mongoose");

const SupplierSchema = new mongoose.Schema(
  {
    name: String,
    phone: String,
    address: String,
  },
  { timestamps: true },
);

module.exports = mongoose.model("Supplier", SupplierSchema);
