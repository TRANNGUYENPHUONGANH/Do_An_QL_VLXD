import React, { useEffect, useState } from "react";
import api from "../services/api";

function AttendancePage() {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(false);

  // 🔹 Load dữ liệu công của chính mình
  const fetchAttendance = async () => {
    try {
      setLoading(true);
      const res = await api.get("/attendance/my");
      setRecords(res.data);
    } catch (err) {
      console.error("Lỗi load chấm công:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAttendance();
  }, []);

  // 🔹 Check-in
  const handleCheckIn = async () => {
    try {
      await api.post("/attendance/checkin");
      fetchAttendance();
    } catch (err) {
      console.error("Lỗi checkin:", err);
    }
  };

  // 🔹 Check-out
  const handleCheckOut = async () => {
    try {
      await api.post("/attendance/checkout");
      fetchAttendance();
    } catch (err) {
      console.error("Lỗi checkout:", err);
    }
  };

  // 🔹 Thống kê
  const totalDays = records.filter((r) => r.checkOut).length;

  const totalHours = records.reduce((sum, r) => {
    if (r.checkIn && r.checkOut) {
      const diff =
        (new Date(r.checkOut) - new Date(r.checkIn)) / (1000 * 60 * 60);
      return sum + diff;
    }
    return sum;
  }, 0);

  const lateCount = records.filter((r) => {
    if (!r.checkIn) return false;
    const hour = new Date(r.checkIn).getHours();
    return hour >= 8;
  }).length;

  return (
    <div style={{ padding: 20 }}>
      <h2>Chấm Công</h2>

      <button onClick={handleCheckIn}>Check In</button>
      <button onClick={handleCheckOut} style={{ marginLeft: 10 }}>
        Check Out
      </button>

      <hr />

      <h3>Lịch sử công</h3>

      {loading ? (
        <p>Đang tải...</p>
      ) : (
        <table border="1" cellPadding="10">
          <thead>
            <tr>
              <th>Ngày</th>
              <th>Giờ vào</th>
              <th>Giờ ra</th>
            </tr>
          </thead>
          <tbody>
            {records.map((r) => (
              <tr key={r._id}>
                <td>{r.date}</td>
                <td>
                  {r.checkIn ? new Date(r.checkIn).toLocaleTimeString() : ""}
                </td>
                <td>
                  {r.checkOut ? new Date(r.checkOut).toLocaleTimeString() : ""}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <hr />

      <h3>Thống kê</h3>
      <p>Tổng ngày làm: {totalDays}</p>
      <p>Tổng giờ làm: {totalHours.toFixed(2)} giờ</p>
      <p>Đi trễ: {lateCount} ngày</p>
    </div>
  );
}

export default AttendancePage;
