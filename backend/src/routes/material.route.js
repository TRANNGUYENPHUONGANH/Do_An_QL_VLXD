const express = require("express");
const router = express.Router();

const materialController = require("../controllers/material.controller");

const { protect, authorizeRoles } = require("../middlewares/auth.middleware");

// ================= GET ALL =================
router.get(
  "/",
  protect,
  authorizeRoles("admin", "staff", "warehouse"),
  materialController.getAllMaterials,
);

// ================= GET BY ID =================
router.get(
  "/:id",
  protect,
  authorizeRoles("admin", "staff", "warehouse"),
  materialController.getMaterialById,
);

// ================= UPDATE =================
router.put(
  "/:id",
  protect,
  authorizeRoles("admin"),
  materialController.updateMaterial,
);

// ================= DELETE =================
router.delete(
  "/:id",
  protect,
  authorizeRoles("admin"),
  materialController.deleteMaterial,
);

// ================= CREATE =================
router.post(
  "/",
  protect,
  authorizeRoles("admin"),
  materialController.createMaterial,
);

module.exports = router;
