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
        alert(error.response.data.message);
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
    <div style={{ padding: 30, background: "#f4f9ff", minHeight: "100vh" }}>
      {/* TITLE */}
      <h1 style={{ color: "#1976d2", marginBottom: 20 }}>🕒 Chấm công</h1>

      {/* ACTION BUTTONS */}
      <div
        style={{
          display: "flex",
          gap: 10,
          marginBottom: 20,
        }}
      >
        <button
          onClick={handleCheckIn}
          style={{
            background: "#43a047",
            color: "white",
            border: "none",
            padding: "10px 18px",
            borderRadius: 6,
            cursor: "pointer",
            fontSize: 14,
          }}
        >
          ✅ Check-in
        </button>

        <button
          onClick={handleCheckOut}
          style={{
            background: "#e53935",
            color: "white",
            border: "none",
            padding: "10px 18px",
            borderRadius: 6,
            cursor: "pointer",
            fontSize: 14,
          }}
        >
          ⏹ Check-out
        </button>
      </div>

      {/* TABLE HISTORY */}
      <div
        style={{
          background: "white",
          padding: 20,
          borderRadius: 10,
          boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
        }}
      >
        <h3 style={{ color: "#1976d2", marginBottom: 15 }}>
          📋 Lịch sử chấm công
        </h3>

        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
          }}
        >
          <thead>
            <tr style={{ background: "#1976d2", color: "white" }}>
              <th style={{ padding: 10 }}>Ngày</th>
              <th style={{ padding: 10 }}>Check-in</th>
              <th style={{ padding: 10 }}>Check-out</th>
            </tr>
          </thead>

          <tbody>
            {records.map((r) => (
              <tr
                key={r._id}
                style={{
                  textAlign: "center",
                  borderBottom: "1px solid #eee",
                }}
              >
                <td style={{ padding: 10 }}>
                  {new Date(r.date).toLocaleDateString()}
                </td>

                <td>
                  {r.checkIn ? new Date(r.checkIn).toLocaleTimeString() : "--"}
                </td>

                <td>
                  {r.checkOut
                    ? new Date(r.checkOut).toLocaleTimeString()
                    : "--"}
                </td>
              </tr>
            ))}

            {records.length === 0 && (
              <tr>
                <td colSpan="3" style={{ padding: 20 }}>
                  Chưa có dữ liệu chấm công
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default StaffAttendance;
