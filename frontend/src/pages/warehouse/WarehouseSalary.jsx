import { useEffect, useState } from "react";
import axios from "../../utils/axiosConfig";

function WarehouseSalary() {
  const [salaries, setSalaries] = useState([]);

  /* ================= LOAD SALARY ================= */

  const fetchMySalary = async () => {
    try {
      const res = await axios.get("/salary/my");

      setSalaries(res.data);
    } catch (err) {
      console.error("Salary error:", err);

      alert("Không tải được dữ liệu lương của bạn.");
    }
  };

  useEffect(() => {
    fetchMySalary();
  }, []);

  return (
    <div style={page}>
      <h2 style={title}>💰 Lương của tôi</h2>

      <div style={card}>
        <table style={table}>
          <thead>
            <tr>
              <th style={th}>Tháng</th>
              <th style={th}>Năm</th>
              <th style={th}>Ngày công</th>
              <th style={th}>Đi trễ</th>
              <th style={th}>Tổng lương</th>
              <th style={th}>Trạng thái</th>
            </tr>
          </thead>

          <tbody>
            {salaries.length === 0 ? (
              <tr>
                <td colSpan={6} style={{ padding: 20 }}>
                  Chưa có dữ liệu lương.
                </td>
              </tr>
            ) : (
              salaries.map((s) => (
                <tr key={s._id} style={tr}>
                  <td style={td}>{s.month}</td>

                  <td style={td}>{s.year}</td>

                  <td style={td}>{s.totalWorkDays}</td>

                  <td style={td}>{s.totalLateDays}</td>

                  <td style={{ ...td, fontWeight: "bold", color: "#1d4ed8" }}>
                    {Number(s.totalSalary || 0).toLocaleString()} VNĐ
                  </td>

                  <td style={td}>
                    {s.isPaid ? (
                      <span style={paid}>✔ Đã thanh toán</span>
                    ) : (
                      <span style={unpaid}>✖ Chưa thanh toán</span>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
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
  marginBottom: "20px",
};

const card = {
  background: "white",
  padding: "20px",
  borderRadius: "12px",
  boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
};

const table = {
  width: "100%",
  borderCollapse: "collapse",
};

const th = {
  background: "#2563eb",
  color: "white",
  padding: "10px",
};

const td = {
  padding: "10px",
  borderBottom: "1px solid #eee",
  textAlign: "center",
};

const tr = {
  transition: "0.2s",
};

const paid = {
  color: "#10b981",
  fontWeight: "bold",
};

const unpaid = {
  color: "#ef4444",
  fontWeight: "bold",
};

export default WarehouseSalary;
