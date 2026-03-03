const express = require("express");
const router = express.Router();

const {
  getAllProducts,
  createProduct,
  updateProduct,
  deleteProduct,
  getStock,
} = require("../controllers/product.controller");

// ⚠️ SỬA middleware ở đây
const { protect, authorizeRoles } = require("../middlewares/auth.middleware");

// ================= GET ALL =================
router.get("/", protect, getAllProducts);

// ================= CREATE (admin) =================
router.post("/", protect, authorizeRoles("admin"), createProduct);

// ================= UPDATE (admin) =================
router.put("/:id", protect, authorizeRoles("admin"), updateProduct);

// ================= DELETE (admin) =================
router.delete("/:id", protect, authorizeRoles("admin"), deleteProduct);

// ================= STOCK (admin) =================
router.get("/stock/list", protect, authorizeRoles("admin"), getStock);

module.exports = router;
