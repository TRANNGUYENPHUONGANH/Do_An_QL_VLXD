const mongoose = require("mongoose");

const salarySchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    month: Number,
    year: Number,

    totalWorkDays: Number,
    totalLateDays: Number,

    totalSalary: Number,

    isPaid: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Salary", salarySchema);
