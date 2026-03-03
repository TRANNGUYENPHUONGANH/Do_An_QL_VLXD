const express = require("express");
const router = express.Router();

const {
  getAllCategories,
  createCategory,
  updateCategory,
  deleteCategory,
} = require("../controllers/category.controller");

// ⚠️ SỬA Ở ĐÂY
const { protect, authorizeRoles } = require("../middlewares/auth.middleware");

// ================= GET ALL =================
router.get("/", protect, getAllCategories);

// ================= CREATE (admin only) =================
router.post("/", protect, authorizeRoles("admin"), createCategory);

// ================= UPDATE (admin only) =================
router.put("/:id", protect, authorizeRoles("admin"), updateCategory);

// ================= DELETE (admin only) =================
router.delete("/:id", protect, authorizeRoles("admin"), deleteCategory);

module.exports = router;
