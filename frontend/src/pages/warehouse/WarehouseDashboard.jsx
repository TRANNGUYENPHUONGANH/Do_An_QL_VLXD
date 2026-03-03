import { useNavigate } from "react-router-dom";

function WarehouseDashboard() {
  const navigate = useNavigate();

  return (
    <div style={{ padding: 20 }}>
      <h2>Warehouse Dashboard</h2>
      <button onClick={() => navigate("/warehouse/materials")}>
        Quản lý vật liệu
      </button>
      <button onClick={() => navigate("/warehouse/import-create")}>
        ➕ Tạo phiếu nhập kho
      </button>
    </div>
  );
}

export default WarehouseDashboard;
