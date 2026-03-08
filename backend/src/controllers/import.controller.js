const Import = require("../models/Import");
const Material = require("../models/Material.model");

/* =================================
1️⃣ TẠO PHIẾU NHẬP (WAREHOUSE)
================================= */
exports.createImport = async (req, res) => {
  try {

    const { supplier, items, note, totalAmount } = req.body;

    const newImport = await Import.create({
      supplier,
      items,
      note,
      totalAmount,
      createdBy: req.user._id,
      status: "pending",
    });

    res.status(201).json(newImport);

  } catch (error) {

    res.status(500).json({ message: error.message });

  }
};


/* =================================
2️⃣ ADMIN DUYỆT PHIẾU
================================= */
exports.approveImport = async (req, res) => {
  try {

    const importDoc = await Import.findById(req.params.id);

    if (!importDoc) {
      return res.status(404).json({
        message: "Không tìm thấy phiếu",
      });
    }

    if (importDoc.status !== "pending") {
      return res.status(400).json({
        message: "Phiếu đã xử lý rồi",
      });
    }

    /* 🔹 CỘNG TỒN KHO */
    for (const item of importDoc.items) {

      const material = await Material.findById(item.material);

      if (material) {

        material.quantity += item.quantity;

        await material.save();

      }

    }

    importDoc.status = "approved";

    await importDoc.save();

    res.json({
      message: "Duyệt phiếu thành công",
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      message: error.message,
    });

  }
};


/* =================================
3️⃣ ADMIN TỪ CHỐI PHIẾU
================================= */
exports.rejectImport = async (req, res) => {
  try {

    const importDoc = await Import.findById(req.params.id);

    if (!importDoc) {
      return res.status(404).json({
        message: "Không tìm thấy phiếu",
      });
    }

    if (importDoc.status !== "pending") {
      return res.status(400).json({
        message: "Phiếu đã xử lý",
      });
    }

    importDoc.status = "rejected";

    await importDoc.save();

    res.json({
      message: "Đã từ chối phiếu",
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};


/* =================================
4️⃣ LẤY DANH SÁCH PHIẾU
================================= */
exports.getAllImports = async (req, res) => {
  try {

    const imports = await Import.find()
      .populate("createdBy", "username")
      .populate("items.material");

    const formatted = imports.map((imp) => {

      let total = imp.totalAmount;

      // nếu chưa có tổng tiền thì tính lại
      if (!total || total === 0) {

        total = imp.items.reduce((sum, item) => {
          return sum + item.quantity * item.price;
        }, 0);

      }

      return {
        ...imp._doc,
        totalAmount: total
      };

    });

    res.json(formatted);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }
};