import { useState } from "react";
import { useNavigate } from "react-router-dom";

function StaffDashboard() {
  const navigate = useNavigate();

  const modules = [
    {
      id: "create-order",
      title: "Tạo đơn hàng",
      icon: "🛒",
      path: "/staff/orders/create",
      description: "Tạo đơn hàng bán vật liệu",
      details: [
        "Chọn vật liệu cần bán",
        "Nhập số lượng",
        "Hệ thống tự tính tổng tiền",
        "Lưu đơn hàng",
      ],
    },
    {
      id: "my-orders",
      title: "Đơn của tôi",
      icon: "📄",
      path: "/staff/orders",
      description: "Xem danh sách đơn hàng đã tạo",
      details: [
        "Xem danh sách đơn hàng",
        "Kiểm tra trạng thái đơn",
        "Gửi đơn để admin duyệt",
      ],
    },
    {
      id: "customers",
      title: "Khách hàng",
      icon: "👤",
      path: "/customers",
      description: "Quản lý thông tin khách hàng",
      details: [
        "Thêm khách hàng",
        "Sửa thông tin khách hàng",
        "Xóa khách hàng",
        "Xem danh sách khách hàng",
      ],
    },
    {
      id: "materials",
      title: "Vật liệu",
      icon: "🧱",
      path: "/staff/products",
      description: "Xem danh sách vật liệu",
      details: [
        "Tên vật liệu",
        "Giá bán",
        "Số lượng tồn kho",
        "Danh mục vật liệu",
      ],
    },
    {
      id: "inventory",
      title: "Tồn kho",
      icon: "📦",
      path: "/inventory",
      description: "Kiểm tra tồn kho vật liệu",
      details: ["Xem số lượng tồn kho", "Cảnh báo vật liệu sắp hết"],
    },
    {
      id: "report",
      title: "Báo cáo cá nhân",
      icon: "📊",
      path: "/staff/report",
      description: "Xem doanh thu cá nhân",
      details: ["Tổng số đơn hàng", "Tổng doanh thu cá nhân"],
    },
    {
      id: "attendance",
      title: "Chấm công",
      icon: "🕒",
      path: "/staff/attendance",
      description: "Check-in / Check-out",
      details: ["Check-in", "Check-out", "Xem lịch sử chấm công"],
    },
  ];

  const [selectedId, setSelectedId] = useState(modules[0].id);
  const selected = modules.find((m) => m.id === selectedId);

  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        background: "linear-gradient(135deg,#e0f2fe,#f8fafc)",
        fontFamily: "Arial",
      }}
    >
      {/* SIDEBAR */}

      <div
        style={{
          width: 260,
          background: "#1e3a8a",
          color: "white",
          padding: 20,
          boxShadow: "3px 0 10px rgba(0,0,0,0.1)",
        }}
      >
        <h2 style={{ marginBottom: 25 }}>👨‍💼 Nhân viên</h2>

        {modules.map((m) => {
          const active = m.id === selectedId;

          return (
            <button
              key={m.id}
              onClick={() => setSelectedId(m.id)}
              style={{
                width: "100%",
                textAlign: "left",
                padding: "10px 12px",
                marginBottom: 8,
                borderRadius: 8,
                border: "none",
                cursor: "pointer",
                background: active
                  ? "linear-gradient(135deg,#3b82f6,#1d4ed8)"
                  : "rgba(255,255,255,0.15)",
                color: "#fff",
                fontSize: 14,
              }}
            >
              {m.icon} {m.title}
            </button>
          );
        })}
      </div>

      {/* CONTENT */}

      <div style={{ flex: 1, padding: 40 }}>
        <h1 style={{ marginBottom: 5, color: "#1e3a8a" }}>
          📊 Dashboard Nhân Viên
        </h1>

        <p style={{ marginBottom: 30, color: "#64748b" }}>
          Hệ thống bán vật liệu xây dựng
        </p>

        <div
          style={{
            background: "#ffffff",
            borderRadius: 12,
            padding: 25,
            boxShadow: "0 5px 15px rgba(0,0,0,0.08)",
          }}
        >
          <h2 style={{ marginTop: 0 }}>
            {selected.icon} {selected.title}
          </h2>

          <p style={{ color: "#64748b", marginBottom: 20 }}>
            {selected.description}
          </p>

          <ul style={{ paddingLeft: 20, marginBottom: 25 }}>
            {selected.details.map((item) => (
              <li key={item} style={{ marginBottom: 6 }}>
                {item}
              </li>
            ))}
          </ul>

          <button
            onClick={() => navigate(selected.path)}
            style={{
              padding: "10px 20px",
              borderRadius: 8,
              border: "none",
              background: "linear-gradient(135deg,#3b82f6,#1d4ed8)",
              color: "white",
              cursor: "pointer",
              fontWeight: "bold",
              boxShadow: "0 3px 10px rgba(0,0,0,0.2)",
            }}
          >
            Mở trang
          </button>
        </div>
      </div>
    </div>
  );
}

export default StaffDashboard;
