import { useNavigate } from "react-router-dom";

function AccountantDashboard() {
  const navigate = useNavigate();

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#f4f6f9" }}>

      {/* ================= SIDEBAR ================= */}
      <div
        style={{
          width: "250px",
          background: "#fff",
          borderRight: "1px solid #ddd",
          padding: "20px",
        }}
      >
        <h3 style={{ marginBottom: "20px" }}>Chức năng kế toán</h3>

        <button
          style={btnStyle}
          onClick={() => navigate("/accountant/invoices")}
        >
          🧾 Quản lý hóa đơn
        </button>

        <button
          style={btnStyle}
          onClick={() => navigate("/attendance")}
        >
          ⏰ Chấm công
        </button>

        <button
          style={btnStyle}
          onClick={() => navigate("/salary")}
        >
          💰 Quản lý lương
        </button>

        <button
          style={btnStyle}
          onClick={() => navigate("/reports")}
        >
          📊 Báo cáo doanh thu
        </button>

      </div>

      {/* ================= MAIN CONTENT ================= */}
      <div style={{ flex: 1, padding: "30px" }}>
        <h1 style={{ marginBottom: "30px" }}>
          📊 Accountant Dashboard
        </h1>

        {/* ===== STATISTICS CARDS ===== */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "20px",
          }}
        >
          <div style={cardStyle}>
            <h3>🧾 Hóa đơn</h3>
            <p>Quản lý & thanh toán hóa đơn</p>
          </div>

          <div style={cardStyle}>
            <h3>📈 Doanh thu</h3>
            <p>Xem báo cáo doanh thu</p>
          </div>

          <div style={cardStyle}>
            <h3>⏰ Chấm công</h3>
            <p>Xem dữ liệu chấm công</p>
          </div>

          <div style={cardStyle}>
            <h3>💰 Lương</h3>
            <p>Tính lương nhân viên</p>
          </div>
        </div>
      </div>
    </div>
  );
}

const btnStyle = {
  display: "block",
  width: "100%",
  padding: "10px",
  marginBottom: "10px",
  border: "none",
  background: "#2f6fed",
  color: "#fff",
  borderRadius: "6px",
  cursor: "pointer",
};

const cardStyle = {
  background: "#fff",
  padding: "25px",
  borderRadius: "10px",
  boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
};

export default AccountantDashboard;