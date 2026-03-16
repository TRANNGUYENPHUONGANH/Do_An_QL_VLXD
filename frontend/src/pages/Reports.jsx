import { useEffect, useState } from "react";
import axios from "../utils/axiosConfig";

import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function Reports() {
  const [data, setData] = useState({
    totalProducts: 0,
    totalOrders: 0,
    totalRevenue: 0,
    revenueByMonth: [],
    ordersByStatus: [],
    lowStock: [],
  });

  const fetchReport = async () => {
    try {
      const res = await axios.get("/reports/dashboard");

      setData(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchReport();
  }, []);

  return (
    <div style={page}>
      <h2 style={title}>📊 Dashboard thống kê</h2>

      {/* ================= CARD ================= */}

      <div style={cardContainer}>
        <Card title="Vật liệu" value={data.totalProducts} icon="🧱" />

        <Card title="Đơn hàng" value={data.totalOrders} icon="🧾" />

        <Card
          title="Doanh thu"
          value={`${Number(data.totalRevenue).toLocaleString()} VNĐ`}
          icon="💰"
        />
      </div>

      {/* ================= CHART ================= */}

      <div style={chartGrid}>
        {/* Doanh thu theo tháng */}

        <div style={chartBox}>
          <h3>📊 Doanh thu theo tháng</h3>

          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={data.revenueByMonth}>
              <XAxis dataKey="month" />

              <YAxis />

              <Tooltip />

              <Bar dataKey="revenue" fill="#2563eb" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Trạng thái đơn */}

        <div style={chartBox}>
          <h3>📈 Trạng thái đơn hàng</h3>

          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={data.ordersByStatus}
                dataKey="value"
                nameKey="status"
                outerRadius={120}
              >
                {data.ordersByStatus.map((entry, index) => (
                  <Cell
                    key={index}
                    fill={["#2563eb", "#10b981", "#f59e0b"][index]}
                  />
                ))}
              </Pie>

              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* ================= LOW STOCK ================= */}

      <div style={lowStockBox}>
        <h3>📉 Vật liệu sắp hết</h3>

        <table style={table}>
          <thead>
            <tr>
              <th>Tên vật liệu</th>

              <th>Số lượng</th>
            </tr>
          </thead>

          <tbody>
            {data.lowStock.map((item, index) => (
              <tr key={index}>
                <td>{item.name}</td>

                <td style={{ color: "red" }}>{item.quantity}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ================= CARD ================= */

function Card({ title, value, icon }) {
  return (
    <div style={card}>
      <div style={{ fontSize: 30 }}>{icon}</div>

      <h2>{value}</h2>

      <p>{title}</p>
    </div>
  );
}

/* ================= STYLE ================= */

const page = {
  background: "#f0f7ff",
  minHeight: "100vh",
  padding: "30px",
};

const title = {
  color: "#1e3a8a",
  marginBottom: "25px",
};

const cardContainer = {
  display: "grid",
  gridTemplateColumns: "repeat(3,1fr)",
  gap: "20px",
  marginBottom: "30px",
};

const card = {
  background: "white",
  padding: "25px",
  borderRadius: "12px",
  textAlign: "center",
  boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
};

const chartGrid = {
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: "20px",
  marginBottom: "30px",
};

const chartBox = {
  background: "white",
  padding: "20px",
  borderRadius: "12px",
  boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
};

const lowStockBox = {
  background: "white",
  padding: "20px",
  borderRadius: "12px",
  boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
};

const table = {
  width: "100%",
  borderCollapse: "collapse",
};

export default Reports;
