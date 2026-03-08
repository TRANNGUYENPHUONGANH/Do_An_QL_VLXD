const express = require("express");
const router = express.Router();

const {
  createImport,
  approveImport,
  getAllImports,
} = require("../controllers/import.controller");

const { protect, authorizeRoles } = require("../middlewares/auth.middleware");

// 👷 Warehouse tạo phiếu (KHÔNG cộng tồn)
router.post(
  "/",
  protect,
  authorizeRoles("warehouse"),
  createImport
);

// 👨‍💼 Admin duyệt phiếu (mới cộng tồn)
router.put(
  "/approve/:id",
  protect,
  authorizeRoles("admin"),
  approveImport
);

// 📋 Xem danh sách phiếu
router.get(
  "/",
  protect,
  authorizeRoles("admin", "warehouse"),
  getAllImports
);

module.exports = router;