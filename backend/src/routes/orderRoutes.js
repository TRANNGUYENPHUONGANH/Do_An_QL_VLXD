const express = require("express");
const router = express.Router();

const {
  getMyOrders,
  getAllOrders,
  createOrder,
  updateOrder,
  submitOrder,
  approveOrder,
  cancelOrder,
  payOrder,
  getMyReport,
  deleteOrder,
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

// xem báo cáo cá nhân
router.get("/my-report", protect, authorizeRoles("staff"), getMyReport);


// ================= ADMIN =================

// xem tất cả đơn
router.get("/", protect, authorizeRoles("admin"), getAllOrders);

// duyệt đơn
router.put("/approve/:id", protect, authorizeRoles("admin"), approveOrder);

// không duyệt đơn
router.put("/cancel/:id", protect, authorizeRoles("admin"), cancelOrder);

// xóa đơn
router.delete("/:id", protect, authorizeRoles("admin"), deleteOrder);


// ================= ACCOUNTANT =================

// kế toán thanh toán đơn
router.put(
  "/pay/:id",
  protect,
  authorizeRoles("accountant"),
  payOrder
);


module.exports = router;