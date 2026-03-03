const express = require("express");
const router = express.Router();

const {
  getAllProducts,
  createProduct,
  updateProduct,
  deleteProduct,
} = require("../controllers/product.controller");

const { protect, authorizeRoles } = require("../middlewares/auth.middleware");

// Lấy danh sách sản phẩm
router.get(
  "/",
  protect,
  authorizeRoles("admin", "warehouse", "staff"),
  getAllProducts,
);

// Thêm sản phẩm (Admin)
router.post("/", protect, authorizeRoles("admin"), createProduct);

// Cập nhật sản phẩm
router.put(
  "/:id",
  protect,
  authorizeRoles("admin", "warehouse"),
  updateProduct,
);

// Xóa sản phẩm (Admin)
router.delete("/:id", protect, authorizeRoles("admin"), deleteProduct);

module.exports = router;
