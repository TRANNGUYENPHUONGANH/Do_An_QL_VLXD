import { useNavigate } from "react-router-dom";

function AccountantDashboard() {
  const navigate = useNavigate();

  return (
    <div style={{ padding: 20 }}>
      <h2>Accountant Dashboard</h2>

      <button onClick={() => navigate("/invoices")}>Quản lý hóa đơn</button>

      <button onClick={() => navigate("/attendance")}>Xem chấm công</button>

      <button onClick={() => navigate("/salary")}>Quản lý lương</button>
    </div>
  );
}

export default AccountantDashboard;
