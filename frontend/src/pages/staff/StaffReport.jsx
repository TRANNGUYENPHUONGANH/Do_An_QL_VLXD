import { useEffect, useState } from "react";
import axios from "../../utils/axiosConfig";

function StaffReport() {
  const [report, setReport] = useState(null);

  useEffect(() => {
    const fetchReport = async () => {
      const res = await axios.get("/orders/my-report");
      setReport(res.data);
    };

    fetchReport();
  }, []);

  return (
    <div>
      <h2>📊 Báo cáo cá nhân</h2>

      {report && (
        <>
          <p>Tổng đơn hoàn thành: {report.totalOrders}</p>
          <p>Doanh số: {report.totalRevenue} đ</p>
        </>
      )}
    </div>
  );
}

export default StaffReport;
