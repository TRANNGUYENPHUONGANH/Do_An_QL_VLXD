const express = require("express");
const router = express.Router();

const reportController = require("../controllers/reportController");
const { protect, authorizeRoles } = require("../middlewares/auth.middleware");

// Dashboard tổng quan
router.get(
  "/dashboard",
  protect,
  authorizeRoles("admin", "accountant"),
  reportController.getDashboardReport,
);

// Doanh thu theo ngày / tháng / năm
router.get(
  "/revenue",
  protect,
  authorizeRoles("admin", "accountant"),
  reportController.getRevenue,
);

module.exports = router;
