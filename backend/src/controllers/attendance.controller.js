const Attendance = require("../models/Attendance.model");

// =======================
// CHECK IN
// =======================
exports.checkIn = async (req, res) => {
  try {
    const userId = req.user._id;

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const existing = await Attendance.findOne({
      user: userId,
      date: today,
    });

    if (existing) {
      return res.status(400).json({
        message: "Hôm nay bạn đã check-in rồi!",
      });
    }

    const attendance = await Attendance.create({
      user: userId,
      date: today,
      checkIn: new Date(),
      isValid: false,
    });

    res.json(attendance);
  } catch (error) {
    console.log("CHECKIN ERROR:", error);
    res.status(500).json({ message: error.message });
  }
};

// =======================
// CHECK OUT
// =======================
exports.checkOut = async (req, res) => {
  try {
    const userId = req.user._id;

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const record = await Attendance.findOne({
      user: userId, // 🔥 sửa lại từ staff -> user
      date: today,
    });

    if (!record) {
      return res.status(400).json({
        message: "Bạn chưa check-in hôm nay!",
      });
    }

    if (record.checkOut) {
      return res.status(400).json({
        message: "Bạn đã check-out rồi!",
      });
    }

    record.checkOut = new Date();
    record.isValid = true;

    await record.save();

    res.json(record);
  } catch (error) {
    console.log("CHECKOUT ERROR:", error);
    res.status(500).json({ message: error.message });
  }
};

// =======================
// NHÂN VIÊN XEM CÔNG CỦA MÌNH
// =======================
exports.getMyAttendance = async (req, res) => {
  try {
    const records = await Attendance.find({
      user: req.user._id, // 🔥 sửa staff -> user
    })
      .populate("user", "username email role")
      .sort({ date: -1 });

    res.json(records);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// =======================
// ADMIN + ACCOUNTANT XEM TẤT CẢ
// =======================
exports.getAllAttendance = async (req, res) => {
  try {
    const data = await Attendance.find()
      .populate("user", "username email role") // 🔥 sửa staff -> user
      .sort({ date: -1 });

    const formatted = data.map((item) => {
      let totalHours = 0;

      if (item.checkIn && item.checkOut) {
        const diff = item.checkOut - item.checkIn;
        totalHours = (diff / (1000 * 60 * 60)).toFixed(2);
      }

      return {
        ...item._doc,
        totalHours,
      };
    });

    res.json(formatted);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
