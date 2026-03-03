const Product = require("../models/Product");
const createLog = require("../middlewares/logger");

// =======================
// 1️⃣ LẤY DANH SÁCH SẢN PHẨM (DÙNG CHUNG)
// =======================
exports.getAllProducts = async (req, res) => {
  try {
    const products = await Product.find()
      .populate("category", "name") // 🔥 QUAN TRỌNG
      .sort({ createdAt: -1 });

    res.status(200).json(products);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Lỗi server" });
  }
};

// =======================
// 2️⃣ THÊM SẢN PHẨM (ADMIN)
// =======================
exports.createProduct = async (req, res) => {
  try {
    const { name, price, quantity, category } = req.body;

    if (!name || !price || !quantity || !category) {
      return res
        .status(400)
        .json({ message: "Vui lòng nhập đầy đủ thông tin" });
    }

    const product = await Product.create({
      name,
      price,
      quantity,
      category,
    });

    await createLog(
      req.user.username,
      "CREATE",
      "Product",
      `Thêm sản phẩm: ${name}`,
    );

    res.status(201).json(product);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Lỗi server" });
  }
};

// =======================
// 3️⃣ CẬP NHẬT SẢN PHẨM
// =======================
exports.updateProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: "Không tìm thấy sản phẩm" });
    }

    // Warehouse chỉ sửa số lượng
    if (req.user.role === "warehouse") {
      if (req.body.quantity === undefined) {
        return res
          .status(400)
          .json({ message: "Warehouse chỉ được cập nhật số lượng" });
      }

      product.quantity = req.body.quantity;
    }

    // Admin sửa tất cả
    if (req.user.role === "admin") {
      const { name, price, quantity, category } = req.body;

      if (name !== undefined) product.name = name;
      if (price !== undefined) product.price = price;
      if (quantity !== undefined) product.quantity = quantity;
      if (category !== undefined) product.category = category;
    }

    await product.save();

    await createLog(
      req.user.username,
      "UPDATE",
      "Product",
      `Cập nhật sản phẩm ID: ${req.params.id}`,
    );

    res.status(200).json(product);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Lỗi server" });
  }
};

// =======================
// 4️⃣ XÓA SẢN PHẨM (ADMIN)
// =======================
exports.deleteProduct = async (req, res) => {
  try {
    const deleted = await Product.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({ message: "Không tìm thấy sản phẩm" });
    }

    await createLog(
      req.user.username,
      "DELETE",
      "Product",
      `Xóa sản phẩm: ${deleted.name}`,
    );

    res.status(200).json({ message: "Đã xóa sản phẩm" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Lỗi server" });
  }
};

// =======================
// 5️⃣ XEM TỒN KHO
// =======================
exports.getStock = async (req, res) => {
  try {
    const products = await Product.find()
      .select("name quantity")
      .sort({ name: 1 });

    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ message: "Lỗi server" });
  }
};
