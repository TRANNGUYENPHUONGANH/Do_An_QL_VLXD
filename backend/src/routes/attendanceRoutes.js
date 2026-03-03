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
// STAFF
// ==========================

router.post("/checkin", protect, authorizeRoles("staff"), checkIn);

router.post("/checkout", protect, authorizeRoles("staff"), checkOut);

router.get("/my", protect, authorizeRoles("staff"), getMyAttendance);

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
