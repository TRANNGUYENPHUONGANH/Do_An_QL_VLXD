import { useEffect, useState } from "react";
import axios from "../../utils/axiosConfig";

function StaffAttendance() {
  const [records, setRecords] = useState([]);

  const fetchData = async () => {
    try {
      const res = await axios.get("/attendance/my");
      setRecords(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleCheckIn = async () => {
    try {
      await axios.post("/attendance/checkin");
      alert("Check-in thành công!");
      fetchData();
    } catch (error) {
      if (error.response?.data?.message) {
        alert(error.response.data.message); // 🔥 Hiển thị message từ backend
      } else {
        alert("Có lỗi xảy ra!");
      }
    }
  };

  const handleCheckOut = async () => {
    try {
      await axios.post("/attendance/checkout");
      alert("Check-out thành công!");
      fetchData();
    } catch (error) {
      if (error.response?.data?.message) {
        alert(error.response.data.message);
      } else {
        alert("Có lỗi xảy ra!");
      }
    }
  };

  return (
    <div>
      <h2>🕒 Chấm công</h2>

      <button onClick={handleCheckIn}>Check-in</button>
      <button onClick={handleCheckOut}>Check-out</button>

      <h3>Lịch sử chấm công</h3>

      {records.map((r) => (
        <div key={r._id}>
          <p>
            Ngày: {new Date(r.date).toLocaleDateString()} | Check-in:{" "}
            {r.checkIn && new Date(r.checkIn).toLocaleTimeString()} | Check-out:{" "}
            {r.checkOut && new Date(r.checkOut).toLocaleTimeString()}
          </p>
        </div>
      ))}
    </div>
  );
}

export default StaffAttendance;
