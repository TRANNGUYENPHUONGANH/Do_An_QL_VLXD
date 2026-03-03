const express = require("express");
const router = express.Router();

const {
  getAllLogs,
  deleteLog,
  clearLogs,
} = require("../controllers/systemLog.controller");

// GET ALL
router.get("/", getAllLogs);

// DELETE ONE
router.delete("/:id", deleteLog);

// DELETE ALL
router.delete("/", clearLogs);

module.exports = router;
