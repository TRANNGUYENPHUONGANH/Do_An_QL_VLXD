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
        "Lưu đơn hàng"
      ]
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
        "Gửi đơn để admin duyệt"
      ]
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
        "Xem danh sách khách hàng"
      ]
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
        "Danh mục vật liệu"
      ]
    },
    {
      id: "inventory",
      title: "Tồn kho",
      icon: "📦",
      path: "/inventory",
      description: "Kiểm tra tồn kho vật liệu",
      details: [
        "Xem số lượng tồn kho",
        "Cảnh báo vật liệu sắp hết"
      ]
    },
    {
      id: "report",
      title: "Báo cáo cá nhân",
      icon: "📊",
      path: "/staff/report",
      description: "Xem doanh thu cá nhân",
      details: [
        "Tổng số đơn hàng",
        "Tổng doanh thu cá nhân"
      ]
    },
    {
      id: "attendance",
      title: "Chấm công",
      icon: "🕒",
      path: "/staff/attendance",
      description: "Check-in / Check-out",
      details: [
        "Check-in",
        "Check-out",
        "Xem lịch sử chấm công"
      ]
    }
  ];

  const [selectedId, setSelectedId] = useState(modules[0].id);

  const selected = modules.find((m) => m.id === selectedId);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f3f4f6",
        padding: "24px 32px"
      }}
    >
      <h1 style={{ marginBottom: 4 }}>👨‍💼 Dashboard Nhân Viên</h1>
      <p style={{ marginBottom: 24, color: "#6b7280" }}>
        Hệ thống bán vật liệu xây dựng </p>
      <div style={{ display: "flex", gap: 24, alignItems: "flex-start" }}>
        {/* SIDEBAR */}
        <div
          style={{
            width: 260,
            background: "#ffffff",
            borderRadius: 8,
            boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
            padding: 12
          }}
        >
          <h3 style={{ margin: "4px 8px 12px", fontSize: 16 }}>
            Chức năng nhân viên
          </h3>

          {modules.map((m) => {
            const active = m.id === selectedId;

            return (
              <button
                key={m.id}
                onClick={() => setSelectedId(m.id)}
                style={{
                  width: "100%",
                  textAlign: "left",
                  padding: "8px 10px",
                  marginBottom: 6,
                  borderRadius: 6,
                  border: "none",
                  cursor: "pointer",
                  backgroundColor: active ? "#2563eb" : "transparent",
                  color: active ? "#ffffff" : "#111827",
                  fontSize: 14
                }}
              >
                {m.icon} {m.title}
              </button>
            );
          })}
        </div>

        {/* CONTENT */}
        <div
          style={{
            flex: 1,
            background: "#ffffff",
            borderRadius: 8,
            boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
            padding: 20
          }}
        >
          <h2 style={{ marginTop: 0, marginBottom: 8 }}>
            {selected.icon} {selected.title}
          </h2>

          <p style={{ marginBottom: 16, color: "#4b5563" }}>
            {selected.description}
          </p>

          <ul style={{ paddingLeft: 20, marginBottom: 20 }}>
            {selected.details.map((item) => (
              <li key={item} style={{ marginBottom: 4 }}>
                {item}
              </li>
            ))}
          </ul>

          <button
            onClick={() => navigate(selected.path)}
            style={{
              padding: "8px 16px",
              borderRadius: 6,
              border: "none",
              backgroundColor: "#2563eb",
              color: "#ffffff",
              cursor: "pointer",
              fontSize: 14,
              fontWeight: 500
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
