const express = require("express");
const router = express.Router();

const {
  checkIn,
  checkOut,
  getMyAttendance,
  getAllAttendance,
} = require("../controllers/attendance.controller");

const { protect, authorizeRoles } = require("../middlewares/auth.middleware");

// ==========================
// STAFF + WAREHOUSE
// ==========================

router.post(
  "/checkin",
  protect,
  authorizeRoles("staff", "warehouse"),
  checkIn,
);

router.post(
  "/checkout",
  protect,
  authorizeRoles("staff", "warehouse"),
  checkOut,
);

router.get(
  "/my",
  protect,
  authorizeRoles("staff", "warehouse"),
  getMyAttendance,
);

// ==========================
// ADMIN + ACCOUNTANT
// ==========================

router.get(
  "/",
  protect,
  authorizeRoles("admin", "accountant"),
  getAllAttendance,
);

module.exports = router;
