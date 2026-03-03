const express = require("express");
const router = express.Router();
const salaryController = require("../controllers/salary.controller");

router.post("/calculate", salaryController.calculateSalary);
router.get("/", salaryController.getAllSalary);
router.put("/paid/:id", salaryController.markAsPaid);
router.get("/export-excel", salaryController.exportExcel);
router.get("/export-pdf", salaryController.exportPDF);

module.exports = router;
