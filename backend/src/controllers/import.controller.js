const Import = require("../models/Import");
const Material = require("../models/Material.model"); // sửa lại đúng model của bạn

// ================================
// 1️⃣ TẠO PHIẾU (Warehouse)
// ================================
exports.createImport = async (req, res) => {
  try {
    const { supplier, items, note } = req.body;

    const newImport = await Import.create({
      supplier,
      items,
      note,
      createdBy: req.user._id,
      status: "pending",
    });

    res.status(201).json(newImport);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ================================
// 2️⃣ ADMIN DUYỆT PHIẾU
// ================================
exports.approveImport = async (req, res) => {
  try {
    const importDoc = await Import.findById(req.params.id);

    if (!importDoc) {
      return res.status(404).json({ message: "Không tìm thấy phiếu" });
    }

    if (importDoc.status !== "pending") {
      return res.status(400).json({ message: "Phiếu đã xử lý rồi" });
    }

    // CỘNG TỒN KHO
    for (const item of importDoc.items) {
      const material = await Material.findById(item.material);

      if (material) {
        material.quantity += item.quantity; // hoặc stock nếu bạn dùng stock
        await material.save();
      }
    }

    importDoc.status = "approved";
    await importDoc.save();

    res.json({ message: "Duyệt phiếu thành công" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ================================
// 3️⃣ LẤY DANH SÁCH PHIẾU
// ================================
exports.getAllImports = async (req, res) => {
  try {
    const imports = await Import.find()
      .populate("createdBy")
      .populate("items.material");

    res.json(imports);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
