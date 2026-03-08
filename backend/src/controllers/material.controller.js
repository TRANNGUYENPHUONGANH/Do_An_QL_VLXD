const Material = require("../models/Material.model");

exports.getAllMaterials = async (req, res) => {
  try {
    const materials = await Material.find().populate("category");
    res.json(materials);
  } catch (err) {
    res.status(500).json({ message: "Lỗi server" });
  }
};
// GET BY ID
exports.getMaterialById = async (req, res) => {
  try {
    const material = await Material.findById(req.params.id);

    if (!material) {
      return res.status(404).json({ message: "Material not found" });
    }

    res.status(200).json(material);
  } catch (error) {
    res.status(400).json({ error: "Invalid ID format" });
  }
};
// UPDATE MATERIAL
exports.updateMaterial = async (req, res) => {
  try {
    const updatedMaterial = await Material.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true },
    );

    if (!updatedMaterial) {
      return res.status(404).json({ message: "Material not found" });
    }

    res.status(200).json({
      message: "Cập nhật vật liệu thành công",
      material: updatedMaterial,
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// DELETE MATERIAL
exports.deleteMaterial = async (req, res) => {
  try {
    const deletedMaterial = await Material.findByIdAndDelete(req.params.id);

    if (!deletedMaterial) {
      return res.status(404).json({ message: "Material not found" });
    }

    res.status(200).json({
      message: "Xóa vật liệu thành công",
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.createMaterial = async (req, res) => {
  try {
    const { name, price, unit, quantity, category } = req.body;

    // 1. Validate
    if (!name || !price || !unit || quantity == null) {
      return res.status(400).json({
        message: "Vui lòng nhập đầy đủ thông tin vật liệu",
      });
    }

    // 2. Tạo material
    const material = new Material({
      name,
      price,
      unit,
      quantity,
      category,
    });

    // 3. Lưu DB
    await material.save();

    // 4. Trả response CHUẨN
    res.status(201).json({
      message: "Thêm vật liệu thành công",
      material,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Lỗi server" });
  }
};
