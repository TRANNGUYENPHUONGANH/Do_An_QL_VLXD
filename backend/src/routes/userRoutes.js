const express = require("express");
const router = express.Router();
const User = require("../models/User");
const bcrypt = require("bcryptjs");

const { protect, authorizeRoles } = require("../middlewares/auth.middleware");

// ======================================================
// 1️⃣ LẤY DANH SÁCH USER (ADMIN)
// ======================================================
router.get(
  "/",
  protect,
  authorizeRoles("admin", "accountant"),
  async (req, res) => {
    try {
      const users = await User.find().select("-password");
      res.status(200).json(users);
    } catch (error) {
      res.status(500).json({ message: "Lỗi server" });
    }
  },
);

// ======================================================
// 2️⃣ TẠO TÀI KHOẢN (ADMIN)
// ======================================================
router.post("/", protect, authorizeRoles("admin"), async (req, res) => {
  try {
    const { username, email, password, role } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({
        message: "Vui lòng nhập đầy đủ thông tin",
      });
    }

    const existingUser = await User.findOne({
      $or: [{ username }, { email }],
    });

    if (existingUser) {
      return res.status(400).json({
        message: "Username hoặc Email đã tồn tại",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      username,
      email,
      password: hashedPassword,
      role: role || "staff",
      isActive: true,
    });

    await newUser.save();

    res.status(201).json({
      message: "Tạo tài khoản thành công",
    });
  } catch (error) {
    res.status(500).json({ message: "Lỗi server" });
  }
});

// ======================================================
// 3️⃣ CẬP NHẬT ROLE (ADMIN)
// ======================================================
router.put("/:id", protect, authorizeRoles("admin"), async (req, res) => {
  try {
    const { role } = req.body;

    if (!role) {
      return res.status(400).json({ message: "Thiếu role" });
    }

    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ message: "Không tìm thấy user" });
    }

    if (user.role === "admin") {
      return res.status(400).json({
        message: "Không được thay đổi role admin",
      });
    }

    user.role = role;
    await user.save();

    res.json({
      message: "Cập nhật role thành công",
      user,
    });
  } catch (error) {
    res.status(500).json({ message: "Lỗi server" });
  }
});

// ======================================================
// 4️⃣ XÓA USER (ADMIN)
// ======================================================
router.delete("/:id", protect, authorizeRoles("admin"), async (req, res) => {
  try {
    if (req.user.id === req.params.id) {
      return res.status(400).json({
        message: "Không thể tự xóa chính mình",
      });
    }

    const deleted = await User.findById(req.params.id);

    if (!deleted) {
      return res.status(404).json({ message: "Không tìm thấy user" });
    }

    // ❌ Không cho xóa admin
    if (deleted.role === "admin") {
      return res.status(400).json({
        message: "Không được xóa tài khoản admin",
      });
    }

    await deleted.deleteOne();

    res.json({ message: "Đã xóa user" });
  } catch (error) {
    res.status(500).json({ message: "Lỗi server" });
  }
});

// ======================================================
// 5️⃣ KHÓA / MỞ KHÓA USER (ADMIN)
// ======================================================
router.put("/:id/lock", protect, authorizeRoles("admin"), async (req, res) => {
  try {
    const { id } = req.params;

    if (req.user.id === id) {
      return res.status(400).json({
        message: "Không thể tự khóa chính mình",
      });
    }

    const user = await User.findById(id);

    if (!user) {
      return res.status(404).json({ message: "Không tìm thấy user" });
    }

    if (user.role === "admin") {
      return res.status(400).json({
        message: "Không được khóa tài khoản admin",
      });
    }

    user.isActive = !user.isActive;
    await user.save();

    res.json({
      message: user.isActive ? "Đã mở khóa tài khoản" : "Đã khóa tài khoản",
      isActive: user.isActive,
    });
  } catch (error) {
    res.status(500).json({ message: "Lỗi server" });
  }
});

// ======================================================
// 6️⃣ RESET PASSWORD (ADMIN)
// ======================================================
router.put(
  "/:id/reset-password",
  protect,
  authorizeRoles("admin"),
  async (req, res) => {
    try {
      const { id } = req.params;

      if (req.user.id === id) {
        return res.status(400).json({
          message: "Không thể tự reset mật khẩu chính mình",
        });
      }

      const user = await User.findById(id);

      if (!user) {
        return res.status(404).json({ message: "Không tìm thấy user" });
      }

      if (user.role === "admin") {
        return res.status(400).json({
          message: "Không được reset mật khẩu admin",
        });
      }

      const newPassword = "123456";

      const salt = await bcrypt.genSalt(10);
      user.password = await bcrypt.hash(newPassword, salt);

      await user.save();

      res.json({
        message: "Reset mật khẩu thành công",
        newPassword,
      });
    } catch (error) {
      res.status(500).json({ message: "Lỗi server" });
    }
  },
);

module.exports = router;
