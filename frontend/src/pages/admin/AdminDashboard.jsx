import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "../../utils/axiosConfig";

function AdminDashboard() {
  const navigate = useNavigate();

  const [stats, setStats] = useState({
    products: 0,
    categories: 0,
    orders: 0,
    revenue: 0,
    users: 0,
  });

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const res = await axios.get("/reports/dashboard");

      setStats({
        products: res.data.totalProducts || 0,
        categories: res.data.totalCategories || 0,
        orders: res.data.totalOrders || 0,
        revenue: res.data.totalRevenue || 0,
        users: res.data.totalUsers || 0,
      });
    } catch (err) {
      console.log("Dashboard error:", err);
    }
  };

  const modules = [
    {
      id: "users",
      icon: "👥",
      title: "Tài khoản nhân viên",
      path: "/users",
      description: "Quản lý tài khoản và phân quyền nhân viên",
    },
    {
      id: "materials",
      icon: "🧱",
      title: "Vật liệu xây dựng",
      path: "/products",
      description: "Quản lý vật liệu",
    },
    {
      id: "orders",
      icon: "🧾",
      title: "Đơn hàng",
      path: "/orders",
      description: "Quản lý đơn hàng bán vật liệu",
    },
    {
      id: "customers",
      icon: "👤",
      title: "Khách hàng",
      path: "/customers",
      description: "Quản lý thông tin khách hàng",
    },
    {
      id: "suppliers",
      icon: "🚚",
      title: "Nhà cung cấp",
      path: "/suppliers",
      description: "Quản lý nhà cung cấp vật liệu",
    },
    {
      id: "reports",
      icon: "📊",
      title: "Thống kê & báo cáo",
      path: "/reports",
      description: "Xem thống kê hệ thống",
    },
  ];

  const [selectedId, setSelectedId] = useState(modules[0].id);
  const selected = modules.find((m) => m.id === selectedId);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg,#1e3a8a,#2563eb)",
        padding: "30px",
        fontFamily: "Arial",
      }}
    >
      <h1 style={{ marginBottom: 5, color: "white" }}>🏢 Admin Dashboard</h1>

      <p style={{ color: "#cbd5f5", marginBottom: 30 }}>
        Hệ thống quản lý vật liệu xây dựng
      </p>

      {/* KPI */}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(5,1fr)",
          gap: "15px",
          marginBottom: "30px",
        }}
      >
        <StatCard title="Vật liệu" value={stats.products} icon="🧱" />
        <StatCard title="Danh mục" value={stats.categories} icon="📂" />
        <StatCard title="Đơn hàng" value={stats.orders} icon="🧾" />
        <StatCard title="Doanh thu" value={stats.revenue} icon="💰" />
        <StatCard title="Nhân viên" value={stats.users} icon="👥" />
      </div>

      <div style={{ display: "flex", gap: "25px" }}>
        {/* SIDEBAR */}

        <div
          style={{
            width: "260px",
            background: "#1e40af",
            borderRadius: "10px",
            padding: "15px",
            color: "white",
            boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
          }}
        >
          <h3 style={{ marginBottom: "10px" }}>Chức năng quản trị</h3>

          {modules.map((m) => {
            const active = m.id === selectedId;

            return (
              <button
                key={m.id}
                onClick={() => setSelectedId(m.id)}
                style={{
                  width: "100%",
                  textAlign: "left",
                  padding: "10px",
                  marginBottom: "6px",
                  borderRadius: "6px",
                  border: "none",
                  cursor: "pointer",
                  background: active ? "#3b82f6" : "transparent",
                  color: "white",
                  fontSize: "14px",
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
            background: "white",
            borderRadius: "10px",
            padding: "25px",
            boxShadow: "0 4px 10px rgba(0,0,0,0.15)",
          }}
        >
          <h2>
            {selected.icon} {selected.title}
          </h2>

          <p style={{ color: "#6b7280", marginBottom: "20px" }}>
            {selected.description}
          </p>

          <button
            onClick={() => navigate(selected.path)}
            style={{
              padding: "10px 20px",
              background: "#2563eb",
              color: "white",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            Mở trang quản lý
          </button>
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, icon }) {
  return (
    <div
      style={{
        background: "#dbeafe",
        padding: "20px",
        borderRadius: "10px",
        textAlign: "center",
        boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
      }}
    >
      <div style={{ fontSize: "30px" }}>{icon}</div>
      <h3 style={{ color: "#1e3a8a" }}>{value}</h3>
      <p style={{ color: "#374151" }}>{title}</p>
    </div>
  );
}

export default AdminDashboard;
