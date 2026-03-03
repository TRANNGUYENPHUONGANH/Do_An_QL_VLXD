import { useNavigate } from "react-router-dom";

function AdminDashboard() {
  const navigate = useNavigate();

  return (
    <div style={{ padding: 20 }}>
      <h2>Admin Dashboard</h2>

      <button onClick={() => navigate("/users")}>
        Tạo tài khoản nhân viên
      </button>

      <button onClick={() => navigate("/categories")}>Quản lý danh mục</button>

      <button onClick={() => navigate("/materials")}>Quản lý vật liệu</button>

      <button onClick={() => navigate("/orders")}>Quản lý đơn hàng</button>

      <button onClick={() => navigate("/customers")}>Quản lý khách hàng</button>

      <button onClick={() => navigate("/attendance")}>Quản lý chấm công</button>

      <button onClick={() => navigate("/salary")}>Quản lý lương</button>
    </div>
  );
}

export default AdminDashboard;
