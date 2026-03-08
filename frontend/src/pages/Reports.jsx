import { useEffect, useState } from "react";
import axios from "../utils/axiosConfig";

function Reports() {

  const [data, setData] = useState({
    totalProducts: 0,
    totalCategories: 0,
    totalOrders: 0,
    totalRevenue: 0,
  });

  /* ================= LOAD REPORT ================= */

  const fetchReport = async () => {

    try {

      const res = await axios.get("/reports/dashboard");

      console.log("REPORT DATA:", res.data);

      setData({
        totalProducts: res.data.totalProducts || 0,
        totalCategories: res.data.totalCategories || 0,
        totalOrders: res.data.totalOrders || 0,
        totalRevenue: res.data.totalRevenue || 0,
      });

    } catch (err) {

      console.error("Lỗi lấy báo cáo", err);

      alert("Không tải được dữ liệu báo cáo");

    }

  };

  useEffect(() => {

    fetchReport();

  }, []);

  return (

    <div style={{ padding: 30 }}>

      <h2>📊 Thống kê báo cáo</h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4,1fr)",
          gap: "20px",
          marginTop: "20px",
        }}
      >

        <ReportCard
          title="Vật liệu"
          value={data.totalProducts}
          icon="🧱"
        />

        <ReportCard
          title="Danh mục"
          value={data.totalCategories}
          icon="📂"
        />

        <ReportCard
          title="Đơn hàng"
          value={data.totalOrders}
          icon="🧾"
        />

        <ReportCard
          title="Doanh thu"
          value={`${Number(data.totalRevenue).toLocaleString()} VNĐ`}
          icon="💰"
        />

      </div>

    </div>

  );

}

/* ================= CARD COMPONENT ================= */

function ReportCard({ title, value, icon }) {

  return (

    <div
      style={{
        background: "white",
        padding: "20px",
        borderRadius: "10px",
        boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
        textAlign: "center",
      }}
    >

      <div style={{ fontSize: "30px" }}>
        {icon}
      </div>

      <h3>{value}</h3>

      <p style={{ color: "#6b7280" }}>
        {title}
      </p>

    </div>

  );

}

export default Reports;