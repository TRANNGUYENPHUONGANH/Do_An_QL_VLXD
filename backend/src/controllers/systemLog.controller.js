const SystemLog = require("../models/systemLog.model");

// 📌 Lấy tất cả log
const getAllLogs = async (req, res) => {
  try {
    const logs = await SystemLog.find().sort({ createdAt: -1 });
    res.json(logs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 📌 Xóa log theo ID
const deleteLog = async (req, res) => {
  try {
    await SystemLog.findByIdAndDelete(req.params.id);
    res.json({ message: "Đã xóa log" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 📌 Xóa toàn bộ log
const clearLogs = async (req, res) => {
  try {
    await SystemLog.deleteMany({});
    res.json({ message: "Đã xóa toàn bộ nhật ký hệ thống" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getAllLogs,
  deleteLog,
  clearLogs,
};
