const mongoose = require("mongoose");

const salaryConfigSchema = new mongoose.Schema(
  {
    baseSalary: {
      type: Number,
      required: true,
    },
    allowance: {
      type: Number,
      default: 0,
    },
    bonus: {
      type: Number,
      default: 0,
    },
    penaltyPerLate: {
      type: Number,
      default: 0,
    },
    workHourRate: {
      type: Number, // lương theo giờ nếu cần
      default: 0,
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("SalaryConfig", salaryConfigSchema);
