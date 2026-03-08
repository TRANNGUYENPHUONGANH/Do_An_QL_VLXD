const mongoose = require("mongoose");

// Mỗi dòng vật liệu trong phiếu
const importItemSchema = new mongoose.Schema({
  material: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Product", // tham chiếu đúng model vật liệu
    required: true,
  },
  quantity: {
    type: Number,
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
  total: {
    type: Number,
  },
});

// Phiếu nhập
const importSchema = new mongoose.Schema(
  {
    supplier: {
      type: String, // nếu bạn chưa có model Supplier
    },

    items: [importItemSchema], // nhiều vật liệu trong 1 phiếu

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
    },

    note: String,
  },
  { timestamps: true },
);

module.exports = mongoose.model("Import", importSchema);
