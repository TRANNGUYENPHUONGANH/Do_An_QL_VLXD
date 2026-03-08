const mongoose = require("mongoose");

const salarySchema = new mongoose.Schema(
  {
    /* ===== NHÂN VIÊN ===== */

    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    /* ===== THÔNG TIN NHÂN VIÊN ===== */

    name: String,
    address: String,
    phone: String,
    role: String,

    /* ===== LƯƠNG ===== */

    baseSalary: {
      type: Number,
      default: 0,
    },

    allowance: {
      type: Number,
      default: 0,
    },

    totalHours: {
      type: Number,
      default: 0,
    },

    /* ===== PHẠT ===== */

    penaltyReason: String,

    penaltyAmount: {
      type: Number,
      default: 0,
    },

    penaltyDate: Date,

    /* ===== NGÀY NHẬN LƯƠNG ===== */

    payDate: Date,

    /* ===== TỔNG LƯƠNG ===== */

    totalSalary: {
      type: Number,
      required: true,
    },

    /* ===== TRẠNG THÁI ===== */

    isPaid: {
      type: Boolean,
      default: false,
    },

  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Salary", salarySchema);