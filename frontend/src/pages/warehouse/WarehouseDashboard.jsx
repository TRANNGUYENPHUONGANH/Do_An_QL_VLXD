import { useState } from "react";
import { useNavigate } from "react-router-dom";

function WarehouseDashboard() {
  const navigate = useNavigate();

  const modules = [
    {
      id: "materials",
      title: "Vật liệu",
      icon: "🧱",
      description: "Xem danh sách vật liệu",
      path: "/warehouse/materials",
      details: ["Xem danh sách vật liệu", "Xem số lượng tồn kho"],
    },

    {
      id: "import",
      title: "Tạo phiếu nhập",
      icon: "📥",
      description: "Nhập vật liệu vào kho",
      path: "/warehouse/import-create",
      details: [
        "Chọn vật liệu",
        "Nhập số lượng",
        "Nhập giá nhập",
        "Hệ thống tự tính tổng tiền",
        "Cập nhật tồn kho tự động",
      ],
    },

    {
      id: "history",
      title: "Lịch sử nhập",
      icon: "📄",
      description: "Xem các lần nhập kho",
      path: "/imports",
      details: [
        "Xem vật liệu đã nhập",
        "Xem số lượng nhập",
        "Xem giá nhập",
        "Xem tổng tiền",
      ],
    },

    {
      id: "inventory",
      title: "Tồn kho",
      icon: "📦",
      description: "Kiểm tra tồn kho",
      path: "/inventory",
      details: ["Xem tồn kho vật liệu", "Cảnh báo vật liệu sắp hết"],
    },

    {
      id: "attendance",
      title: "Chấm công",
      icon: "⏱",
      description: "Check-in / Check-out",
      path: "/warehouse/attendance",
      details: ["Check-in", "Check-out", "Xem lịch sử chấm công"],
    },

    {
      id: "salary",
      title: "Lương",
      icon: "💰",
      description: "Xem lương cá nhân",
      path: "/warehouse/salary",
      details: ["Xem bảng lương", "Xem trạng thái thanh toán"],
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
        <h2 style={{ marginBottom: 25 }}>📦 Kho</h2>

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
                color: "white",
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
          📦 Warehouse Dashboard
        </h1>

        <p style={{ marginBottom: 30, color: "#64748b" }}>
          Quản lý kho vật liệu xây dựng
        </p>

        <div
          style={{
            background: "white",
            borderRadius: 12,
            padding: 25,
            boxShadow: "0 5px 15px rgba(0,0,0,0.08)",
          }}
        >
          <h2>
            {selected.icon} {selected.title}
          </h2>

          <p style={{ color: "#64748b", marginBottom: 20 }}>
            {selected.description}
          </p>

          <ul style={{ paddingLeft: 20, marginBottom: 25 }}>
            {selected.details.map((d) => (
              <li key={d} style={{ marginBottom: 6 }}>
                {d}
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

export default WarehouseDashboard;
