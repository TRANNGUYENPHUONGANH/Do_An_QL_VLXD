const mongoose = require("mongoose");

const systemLogSchema = new mongoose.Schema(
  {
    user: {
      type: String, // tên user thực hiện hành động
      required: true,
    },
    action: {
      type: String, // hành động: CREATE, DELETE, UPDATE...
      required: true,
    },
    target: {
      type: String, // đối tượng tác động: Customer, Order...
      required: true,
    },
    description: {
      type: String, // mô tả chi tiết
    },
  },
  { timestamps: true }, // tự tạo createdAt
);

module.exports = mongoose.model("SystemLog", systemLogSchema);
