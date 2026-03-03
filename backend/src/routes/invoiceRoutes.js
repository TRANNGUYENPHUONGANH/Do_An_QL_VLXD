const express = require("express");
const router = express.Router();

const { protect, authorizeRoles } = require("../middlewares/auth.middleware");
const invoiceController = require("../controllers/invoiceController");

// Xem danh sách hóa đơn (admin + accountant)
router.get(
  "/",
  protect,
  authorizeRoles("admin", "accountant"),
  invoiceController.getInvoices,
);

// Thanh toán hóa đơn (accountant)
router.put(
  "/:id/pay",
  protect,
  authorizeRoles("accountant"),
  invoiceController.payInvoice,
);

module.exports = router;
