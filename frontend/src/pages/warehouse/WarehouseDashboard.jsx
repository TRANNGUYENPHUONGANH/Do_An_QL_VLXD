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
      details: [
        "Xem danh sách vật liệu",
        "Xem số lượng tồn kho",
      ]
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
        "Cập nhật tồn kho tự động"
      ]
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
        "Xem tổng tiền"
      ]
    },

    {
      id: "inventory",
      title: "Tồn kho",
      icon: "📦",
      description: "Kiểm tra tồn kho",
      path: "/inventory",
      details: [
        "Xem tồn kho vật liệu",
        "Cảnh báo vật liệu sắp hết"
      ]
    },

    {
      id: "attendance",
      title: "Chấm công",
      icon: "⏱",
      description: "Check-in / Check-out",
      path: "/warehouse/attendance",
      details: [
        "Check-in",
        "Check-out",
        "Xem lịch sử chấm công"
      ]
    },

    {
      id: "salary",
      title: "Lương",
      icon: "💰",
      description: "Xem lương cá nhân",
      path: "/warehouse/salary",
      details: [
        "Xem bảng lương",
        "Xem trạng thái thanh toán"
      ]
    }
  ];

  const [selectedId, setSelectedId] = useState(modules[0].id);
  const selected = modules.find(m => m.id === selectedId);

  return (

    <div style={{
      minHeight: "100vh",
      background: "#f3f4f6",
      padding: "24px"
    }}>

      <h1>📦 Warehouse Dashboard</h1>
      <p style={{ color: "#6b7280" }}>
        Quản lý kho vật liệu xây dựng
      </p>

      <div style={{ display: "flex", gap: "20px" }}>

        {/* Sidebar */}
        <div style={{
          width: 250,
          background: "white",
          padding: 15,
          borderRadius: 8,
          boxShadow: "0 1px 3px rgba(0,0,0,0.1)"
        }}>

          <h3>Chức năng kho</h3>

          {modules.map(m => {

            const active = m.id === selectedId;

            return (

              <button
                key={m.id}
                onClick={() => setSelectedId(m.id)}
                style={{
                  width: "100%",
                  textAlign: "left",
                  padding: "8px",
                  marginBottom: 6,
                  border: "none",
                  borderRadius: 6,
                  cursor: "pointer",
                  background: active ? "#2563eb" : "transparent",
                  color: active ? "white" : "black"
                }}
              >

                {m.icon} {m.title}

              </button>
            );

          })}

        </div>

        {/* Content */}
        <div style={{
          flex: 1,
          background: "white",
          padding: 20,
          borderRadius: 8,
          boxShadow: "0 1px 3px rgba(0,0,0,0.1)"
        }}>

          <h2>{selected.icon} {selected.title}</h2>

          <p style={{ color: "#6b7280" }}>
            {selected.description}
          </p>

          <ul>
            {selected.details.map(d => (
              <li key={d}>{d}</li>
            ))}
          </ul>

          <button
            onClick={() => navigate(selected.path)}
            style={{
              padding: "8px 16px",
              background: "#2563eb",
              color: "white",
              border: "none",
              borderRadius: 6,
              cursor: "pointer"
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