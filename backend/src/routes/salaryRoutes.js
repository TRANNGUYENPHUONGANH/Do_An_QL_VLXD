const express = require("express");
const router = express.Router();
const salaryController = require("../controllers/salary.controller");
const { protect, authorizeRoles } = require("../middlewares/auth.middleware");

/* ================= CREATE SALARY (THÊM MỚI) ================= */

router.post(
  "/",
  protect,
  authorizeRoles("admin", "accountant"),
  salaryController.createSalary
);

/* ================= CALCULATE SALARY ================= */

router.post(
  "/calculate",
  protect,
  authorizeRoles("admin", "accountant"),
  salaryController.calculateSalary
);

/* ================= GET ALL SALARY ================= */

router.get(
  "/",
  protect,
  authorizeRoles("admin", "accountant"),
  salaryController.getAllSalary
);

/* ================= MARK AS PAID ================= */

router.put(
  "/paid/:id",
  protect,
  authorizeRoles("admin", "accountant"),
  salaryController.markAsPaid
);

/* ================= EXPORT FILE ================= */

router.get(
  "/export-excel",
  protect,
  authorizeRoles("admin", "accountant"),
  salaryController.exportExcel
);

router.get(
  "/export-pdf",
  protect,
  authorizeRoles("admin", "accountant"),
  salaryController.exportPDF
);

/* ================= GET MY SALARY ================= */

router.get(
  "/my",
  protect,
  authorizeRoles("staff", "warehouse", "accountant", "admin"),
  salaryController.getMySalary
);

module.exports = router;