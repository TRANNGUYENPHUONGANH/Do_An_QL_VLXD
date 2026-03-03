const SystemLog = require("../models/systemLog.model");

const createLog = async (user, action, target, description) => {
  try {
    await SystemLog.create({
      user,
      action,
      target,
      description,
    });
  } catch (error) {
    console.error("Lỗi ghi log:", error.message);
  }
};

module.exports = createLog;
