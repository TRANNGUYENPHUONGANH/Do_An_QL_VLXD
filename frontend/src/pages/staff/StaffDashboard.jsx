import { Link } from "react-router-dom";

function StaffDashboard() {
  return (
    <div style={{ padding: "20px" }}>
      <h2>Dashboard Nhân Viên</h2>

      <div style={{ marginTop: "20px" }}>
        <Link to="/staff/orders/create">
          <button>Tạo đơn hàng</button>
        </Link>
      </div>

      <div style={{ marginTop: "10px" }}>
        <Link to="/staff/orders">
          <button>Đơn của tôi</button>
        </Link>
      </div>
      <div style={{ marginTop: "10px" }}>
        <Link to="/staff/products">
          <button>Xem vật liệu</button>
        </Link>
      </div>
      {/* 🔥 THÊM MỚI */}
      <div style={{ marginTop: "20px" }}>
        <Link to="/staff/report">
          <button>📊 Báo cáo cá nhân</button>
        </Link>
      </div>

      <div style={{ marginTop: "10px" }}>
        <Link to="/staff/attendance">
          <button>🕒 Chấm công</button>
        </Link>
      </div>
    </div>
  );
}

export default StaffDashboard;
