const express = require("express");
const router = express.Router();

const {
  getMyOrders,
  getAllOrders,
  createOrder,
  updateOrder,
  submitOrder,
  approveOrder,
  getMyReport,
} = require("../controllers/order.controller");

const { protect, authorizeRoles } = require("../middlewares/auth.middleware");

// ================= STAFF =================

// tạo đơn
router.post("/", protect, authorizeRoles("staff"), createOrder);

// sửa đơn
router.put("/:id", protect, authorizeRoles("staff"), updateOrder);

// gửi duyệt
router.put("/submit/:id", protect, authorizeRoles("staff"), submitOrder);

// xem đơn của mình
router.get("/my", protect, authorizeRoles("staff"), getMyOrders);
// xem báo cáo đơn của mình
router.get("/my-report", protect, authorizeRoles("staff"), getMyReport);

// ================= ADMIN =================

// xem tất cả
router.get("/", protect, authorizeRoles("admin"), getAllOrders);

// duyệt
router.put("/approve/:id", protect, authorizeRoles("admin"), approveOrder);

module.exports = router;
