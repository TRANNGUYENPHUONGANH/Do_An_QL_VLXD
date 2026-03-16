import { useNavigate } from "react-router-dom";

function AccountantDashboard() {
  const navigate = useNavigate();

  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        background: "linear-gradient(135deg,#e0f2fe,#f8fafc)",
        fontFamily: "Arial",
      }}
    >
      {/* ================= SIDEBAR ================= */}

      <div
        style={{
          width: "260px",
          background: "#1e3a8a",
          color: "white",
          padding: "25px",
          boxShadow: "3px 0 10px rgba(0,0,0,0.1)",
        }}
      >
        <h2 style={{ marginBottom: "30px" }}>💰 Kế toán</h2>

        <button
          style={btnStyle}
          onClick={() => navigate("/accountant/invoices")}
        >
          🧾 Quản lý hóa đơn
        </button>

        <button style={btnStyle} onClick={() => navigate("/attendance")}>
          ⏰ Chấm công
        </button>

        <button style={btnStyle} onClick={() => navigate("/salary")}>
          💰 Quản lý lương
        </button>

        <button style={btnStyle} onClick={() => navigate("/reports")}>
          📊 Báo cáo doanh thu
        </button>
      </div>

      {/* ================= MAIN CONTENT ================= */}

      <div style={{ flex: 1, padding: "40px" }}>
        <h1 style={{ marginBottom: "10px", color: "#1e3a8a" }}>
          📊 Accountant Dashboard
        </h1>

        <p style={{ color: "#64748b", marginBottom: "30px" }}>
          Hệ thống quản lý tài chính & doanh thu
        </p>

        {/* ===== STATISTICS CARDS ===== */}

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "20px",
          }}
        >
          <div style={cardStyle1}>
            <h3>🧾 Hóa đơn</h3>
            <p>Quản lý & thanh toán hóa đơn</p>
          </div>

          <div style={cardStyle2}>
            <h3>📈 Doanh thu</h3>
            <p>Xem báo cáo doanh thu</p>
          </div>

          <div style={cardStyle3}>
            <h3>⏰ Chấm công</h3>
            <p>Xem dữ liệu chấm công</p>
          </div>

          <div style={cardStyle4}>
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
  padding: "12px",
  marginBottom: "12px",
  border: "none",
  background: "rgba(255,255,255,0.15)",
  color: "#fff",
  borderRadius: "8px",
  cursor: "pointer",
  fontSize: "15px",
  textAlign: "left",
  transition: "0.2s",
};

const cardBase = {
  padding: "25px",
  borderRadius: "12px",
  color: "white",
  boxShadow: "0 5px 15px rgba(0,0,0,0.15)",
  fontSize: "16px",
};

const cardStyle1 = {
  ...cardBase,
  background: "linear-gradient(135deg,#3b82f6,#1e40af)",
};

const cardStyle2 = {
  ...cardBase,
  background: "linear-gradient(135deg,#10b981,#047857)",
};

const cardStyle3 = {
  ...cardBase,
  background: "linear-gradient(135deg,#f59e0b,#b45309)",
};

const cardStyle4 = {
  ...cardBase,
  background: "linear-gradient(135deg,#ef4444,#991b1b)",
};

export default AccountantDashboard;
