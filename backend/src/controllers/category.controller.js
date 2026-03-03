const Category = require("../models/Category");
const createLog = require("../middlewares/logger");

// =======================
// 1️⃣ LẤY DANH SÁCH
// =======================
exports.getAllCategories = async (req, res) => {
  try {
    const categories = await Category.find().sort({ createdAt: -1 });
    res.json(categories);
  } catch (error) {
    res.status(500).json({ message: "Lỗi server" });
  }
};

// =======================
// 2️⃣ THÊM DANH MỤC
// =======================
exports.createCategory = async (req, res) => {
  try {
    const { name } = req.body;

    if (!name) {
      return res.status(400).json({ message: "Vui lòng nhập tên danh mục" });
    }

    const category = new Category({ name });
    await category.save();

    // Ghi log
    await createLog(
      req.user.username,
      "CREATE",
      "Category",
      `Thêm danh mục: ${name}`,
    );

    res.status(201).json(category);
  } catch (error) {
    res.status(500).json({ message: "Lỗi server" });
  }
};

// =======================
// 3️⃣ SỬA DANH MỤC
// =======================
exports.updateCategory = async (req, res) => {
  try {
    const { name } = req.body;

    const updated = await Category.findByIdAndUpdate(
      req.params.id,
      { name },
      { new: true },
    );

    if (!updated) {
      return res.status(404).json({ message: "Không tìm thấy danh mục" });
    }

    await createLog(
      req.user.username,
      "UPDATE",
      "Category",
      `Cập nhật danh mục ID: ${req.params.id}`,
    );

    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: "Lỗi server" });
  }
};

// =======================
// 4️⃣ XÓA DANH MỤC
// =======================
exports.deleteCategory = async (req, res) => {
  try {
    const deleted = await Category.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({ message: "Không tìm thấy danh mục" });
    }

    await createLog(
      req.user.username,
      "DELETE",
      "Category",
      `Xóa danh mục: ${deleted.name}`,
    );

    res.json({ message: "Đã xóa danh mục" });
  } catch (error) {
    res.status(500).json({ message: "Lỗi server" });
  }
};
