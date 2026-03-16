const Salary = require("../models/Salary.model");
const SalaryConfig = require("../models/SalaryConfig.model");
const Attendance = require("../models/Attendance.model");

const ExcelJS = require("exceljs");
const PDFDocument = require("pdfkit");
const path = require("path");
// ===============================
// 1️⃣ TẠO BẢNG LƯƠNG THỦ CÔNG
// ===============================

exports.createSalary = async (req, res) => {
  try {
    const {
      userId,
      name,
      address,
      phone,
      role,
      baseSalary,
      allowance,
      totalHours,
      penaltyReason,
      penaltyAmount,
      penaltyDate,
      payDate,
      totalSalary,
    } = req.body;

    if (!userId) {
      return res.status(400).json({
        message: "Thiếu userId",
      });
    }

    const salary = await Salary.create({
      user: userId,
      name,
      address,
      phone,
      role,

      baseSalary,
      allowance,
      totalHours,

      penaltyReason,
      penaltyAmount,
      penaltyDate,

      payDate,

      totalSalary,
    });

    res.json(salary);
  } catch (error) {
    console.log("Create salary error:", error);

    res.status(500).json({
      message: "Không thể lưu bảng lương",
    });
  }
};

// ===============================
// 2️⃣ TÍNH LƯƠNG THEO THÁNG
// ===============================

exports.calculateSalary = async (req, res) => {
  try {
    const { month, year } = req.body;

    const config = await SalaryConfig.findOne();

    if (!config) {
      return res.status(400).json({
        message: "Chưa thiết lập cấu hình lương",
      });
    }

    const attendances = await Attendance.find({
      createdAt: {
        $gte: new Date(year, month - 1, 1),
        $lte: new Date(year, month, 0),
      },
    }).populate("user");

    const salaryMap = {};

    attendances.forEach((att) => {
      const userId = att.user._id.toString();

      if (!salaryMap[userId]) {
        salaryMap[userId] = {
          user: att.user._id,
          totalWorkDays: 0,
          totalLateDays: 0,
        };
      }

      salaryMap[userId].totalWorkDays += 1;

      if (!att.isValid) {
        salaryMap[userId].totalLateDays += 1;
      }
    });

    const results = [];

    for (const key in salaryMap) {
      const data = salaryMap[key];

      const totalSalary =
        config.baseSalary +
        config.allowance +
        config.bonus -
        data.totalLateDays * config.penaltyPerLate;

      const saved = await Salary.create({
        user: data.user,
        month,
        year,

        totalWorkDays: data.totalWorkDays,
        totalLateDays: data.totalLateDays,

        totalSalary,
      });

      results.push(saved);
    }

    res.json(results);
  } catch (err) {
    console.log(err);

    res.status(500).json(err);
  }
};

// ===============================
// 3️⃣ XEM TẤT CẢ BẢNG LƯƠNG
// ===============================

exports.getAllSalary = async (req, res) => {
  try {
    const data = await Salary.find().populate("user", "username email");

    res.json(data);
  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
};

// ===============================
// 4️⃣ XEM LƯƠNG CÁ NHÂN
// ===============================

exports.getMySalary = async (req, res) => {
  try {
    const data = await Salary.find({
      user: req.user._id,
    }).sort({
      createdAt: -1,
    });

    res.json(data);
  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
};

// ===============================
// 5️⃣ ĐÁNH DẤU ĐÃ THANH TOÁN
// ===============================

exports.markAsPaid = async (req, res) => {
  try {
    const updated = await Salary.findByIdAndUpdate(
      req.params.id,

      { isPaid: true },

      { new: true },
    );

    res.json(updated);
  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
};

// ===============================
// 6️⃣ XUẤT EXCEL
// ===============================

exports.exportExcel = async (req, res) => {
  try {
    const salaries = await Salary.find().populate("user", "username");

    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet("Salary List");

    worksheet.columns = [
      { header: "Nhân viên", key: "username", width: 20 },
      { header: "Địa chỉ", key: "address", width: 25 },
      { header: "SĐT", key: "phone", width: 15 },
      { header: "Vai trò", key: "role", width: 15 },

      { header: "Lương cơ bản", key: "baseSalary", width: 15 },
      { header: "Phụ cấp", key: "allowance", width: 15 },
      { header: "Giờ làm", key: "totalHours", width: 12 },

      { header: "Lý do phạt", key: "penaltyReason", width: 20 },
      { header: "Tiền phạt", key: "penaltyAmount", width: 15 },
      { header: "Ngày phạt", key: "penaltyDate", width: 15 },

      { header: "Ngày nhận lương", key: "payDate", width: 15 },

      { header: "Tổng lương", key: "totalSalary", width: 20 },
      { header: "Trạng thái", key: "status", width: 15 },
    ];

    salaries.forEach((s) => {
      worksheet.addRow({
        username: s.user?.username,

        address: s.address || "",
        phone: s.phone || "",
        role: s.role || "",

        baseSalary: s.baseSalary || 0,
        allowance: s.allowance || 0,
        totalHours: s.totalHours || 0,

        penaltyReason: s.penaltyReason || "",
        penaltyAmount: s.penaltyAmount || 0,

        penaltyDate: s.penaltyDate
          ? new Date(s.penaltyDate).toLocaleDateString()
          : "",

        payDate: s.payDate ? new Date(s.payDate).toLocaleDateString() : "",

        totalSalary: s.totalSalary || 0,

        status: s.isPaid ? "Đã thanh toán" : "Chưa thanh toán",
      });
    });

    res.setHeader(
      "Content-Type",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    );

    res.setHeader("Content-Disposition", "attachment; filename=salary.xlsx");

    await workbook.xlsx.write(res);

    res.end();
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Lỗi xuất Excel",
    });
  }
};

// ===============================
// 7️⃣ XUẤT PDF
// ===============================

exports.exportPDF = async (req, res) => {
  try {
    const salaries = await Salary.find().populate("user", "username");

    const doc = new PDFDocument({ margin: 30 });

    res.setHeader("Content-Type", "application/pdf");

    res.setHeader("Content-Disposition", "attachment; filename=salary.pdf");

    doc.pipe(res);

    doc.fontSize(18).text("BẢNG LƯƠNG NHÂN VIÊN", { align: "center" });

    doc.moveDown();

    salaries.forEach((s, index) => {
      doc.fontSize(12).text(
        `${index + 1}. ${s.user?.username}
        Địa chỉ: ${s.address || ""}
        SĐT: ${s.phone || ""}
        Vai trò: ${s.role || ""}
        Lương cơ bản: ${s.baseSalary}
        Phụ cấp: ${s.allowance}
        Tiền phạt: ${s.penaltyAmount}
        Tổng lương: ${s.totalSalary}
        Trạng thái: ${s.isPaid ? "Đã thanh toán" : "Chưa thanh toán"}
        `,
      );

      doc.moveDown();
    });

    doc.end();
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Lỗi xuất PDF",
    });
  }
};
