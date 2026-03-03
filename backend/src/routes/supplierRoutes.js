const express = require("express");
const router = express.Router();
const Supplier = require("../models/Supplier");

// ⚠️ SỬA middleware ở đây
const { protect, authorizeRoles } = require("../middlewares/auth.middleware");

// 🔹 Lấy tất cả nhà cung cấp (Admin)
router.get("/", protect, authorizeRoles("admin"), async (req, res) => {
  try {
    const suppliers = await Supplier.find();
    res.json(suppliers);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// 🔹 Thêm nhà cung cấp (Admin)
router.post("/", protect, authorizeRoles("admin"), async (req, res) => {
  try {
    const supplier = new Supplier(req.body);
    await supplier.save();
    res.json(supplier);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// 🔹 Sửa nhà cung cấp (Admin)
router.put("/:id", protect, authorizeRoles("admin"), async (req, res) => {
  try {
    const supplier = await Supplier.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    res.json(supplier);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// 🔹 Xóa nhà cung cấp (Admin)
router.delete("/:id", protect, authorizeRoles("admin"), async (req, res) => {
  try {
    await Supplier.findByIdAndDelete(req.params.id);
    res.json({ message: "Đã xóa nhà cung cấp" });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;
