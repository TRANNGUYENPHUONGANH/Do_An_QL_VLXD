import { useEffect, useState } from "react";
import axios from "../../utils/axiosConfig";

function StaffReport() {
  const [report, setReport] = useState(null);

  useEffect(() => {
    const fetchReport = async () => {
      try {
        const res = await axios.get("/orders/my-report");
        setReport(res.data);
      } catch (error) {
        console.error("Lỗi lấy báo cáo:", error);
      }
    };

    fetchReport();
  }, []);

  return (
    <div style={{ padding: 30, background: "#f4f9ff", minHeight: "100vh" }}>
      {/* TITLE */}
      <h1 style={{ color: "#1976d2", marginBottom: 25 }}>📊 Báo cáo cá nhân</h1>

      {!report ? (
        <p>Đang tải dữ liệu...</p>
      ) : (
        <>
          {/* DASHBOARD CARDS */}
          <div
            style={{
              display: "flex",
              gap: 20,
              flexWrap: "wrap",
            }}
          >
            {/* Tổng đơn */}
            <div
              style={{
                background: "#1976d2",
                color: "white",
                padding: 25,
                borderRadius: 10,
                minWidth: 220,
                boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
              }}
            >
              <h3>Tổng đơn hoàn thành</h3>
              <h1>{report.totalOrders}</h1>
            </div>

            {/* Doanh thu */}
            <div
              style={{
                background: "#43a047",
                color: "white",
                padding: 25,
                borderRadius: 10,
                minWidth: 220,
                boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
              }}
            >
              <h3>Doanh số</h3>
              <h1>{Number(report.totalRevenue).toLocaleString()} đ</h1>
            </div>
          </div>

          {/* MÔ TẢ */}
          <div
            style={{
              marginTop: 30,
              background: "white",
              padding: 20,
              borderRadius: 10,
              boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
            }}
          >
            <p>Đây là thống kê các đơn hàng bạn đã thực hiện trong hệ thống.</p>

            <ul>
              <li>
                <b>Tổng đơn hoàn thành:</b> {report.totalOrders}
              </li>

              <li>
                <b>Tổng doanh thu:</b>{" "}
                {Number(report.totalRevenue).toLocaleString()} đ
              </li>
            </ul>
          </div>
        </>
      )}
    </div>
  );
}

export default StaffReport;
