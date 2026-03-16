require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

// routes
const authRoute = require("./routes/auth.route");
const materialRoute = require("./routes/material.route");
const userRoutes = require("./routes/userRoutes");
const categoryRoutes = require("./routes/categoryRoutes");
const productRoutes = require("./routes/productRoutes");
const orderRoutes = require("./routes/orderRoutes");
const reportRoutes = require("./routes/reportRoutes");
const customerRoutes = require("./routes/customer.routes");
const systemLogRoutes = require("./routes/systemLog.routes");
const supplierRoutes = require("./routes/supplierRoutes");
const importRoutes = require("./routes/importRoutes");
const attendanceRoutes = require("./routes/attendanceRoutes");
const salaryRoutes = require("./routes/salaryRoutes");
const invoiceRoutes = require("./routes/invoiceRoutes");
const warehouseRoutes = require("./routes/warehouse.routes");
const app = express(); // ✅ PHẢI KHAI BÁO TRƯỚC

// 1. Connect database
connectDB();
app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
  }),
);
// 2. Middlewares
app.use(cors());
app.use(express.json()); // ⭐ bắt buộc
app.use(express.urlencoded({ extended: true }));

// 3. Test route
app.get("/", (req, res) => {
  res.send("API is running...");
});

// 4. API routes (MỖI ROUTE 1 LẦN)
app.use("/api/auth", authRoute);
app.use("/api/materials", materialRoute);
app.use("/api/users", userRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/reports", reportRoutes);
app.use("/api/customers", customerRoutes);
app.use("/api/logs", systemLogRoutes);
app.use("/api/suppliers", supplierRoutes);
app.use("/api/imports", importRoutes);
app.use("/api/attendance", attendanceRoutes);
app.use("/api/salary", salaryRoutes);
app.use("/api/invoices", invoiceRoutes);
app.use("/api/warehouse", warehouseRoutes);

// 5. Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
