import { useEffect, useState } from "react";
import api from "../services/api";

function Reports() {
  const [data, setData] = useState({
    totalProducts: 0,
    totalCategories: 0,
    totalOrders: 0,
    totalRevenue: 0,
  });

  useEffect(() => {
    fetchReport();
  }, []);

  const fetchReport = async () => {
    try {
      const res = await api.get("/reports/dashboard"); // ✅ ĐÚNG
      setData(res.data);
    } catch (err) {
      console.error("Lỗi lấy báo cáo", err);
    }
  };

  return (
    <div>
      <h2>Thống kê báo cáo</h2>

      <p>Tổng vật liệu: {data.totalProducts}</p>
      <p>Tổng danh mục: {data.totalCategories}</p>
      <p>Tổng đơn hàng: {data.totalOrders}</p>
      <p>Tổng doanh thu: {data.totalRevenue} VNĐ</p>
    </div>
  );
}

export default Reports;
