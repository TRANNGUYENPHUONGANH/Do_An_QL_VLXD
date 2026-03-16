import React, { useEffect, useState } from "react";
import axios from "../utils/axiosConfig";

function AttendancePage() {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(false);

  const [searchName, setSearchName] = useState("");
  const [selectedMonth, setSelectedMonth] = useState("");

  const user = JSON.parse(localStorage.getItem("user") || "null");
  const isStaff = user?.role === "staff";

  /* ================= LOAD DATA ================= */

  const fetchAttendance = async () => {
    try {
      setLoading(true);

      const url = isStaff ? "/attendance/my" : "/attendance";

      const res = await axios.get(url);

      setRecords(res.data);
    } catch (err) {
      console.error("Lỗi load chấm công:", err);
      alert("Không tải được dữ liệu chấm công");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAttendance();
  }, []);

  /* ================= FILTER ================= */

  const filteredRecords = records.filter((item) => {
    const nameMatch =
      isStaff ||
      item.user?.username?.toLowerCase().includes(searchName.toLowerCase());

    const monthMatch =
      selectedMonth === "" ||
      new Date(item.date).toISOString().slice(0, 7) === selectedMonth;

    return nameMatch && monthMatch;
  });

  /* ================= CHECK IN ================= */

  const handleCheckIn = async () => {
    try {
      await axios.post("/attendance/checkin");

      alert("Check-in thành công");

      fetchAttendance();
    } catch (err) {
      console.error("Lỗi checkin:", err);
      alert("Không thể check-in");
    }
  };

  /* ================= CHECK OUT ================= */

  const handleCheckOut = async () => {
    try {
      await axios.post("/attendance/checkout");

      alert("Check-out thành công");

      fetchAttendance();
    } catch (err) {
      console.error("Lỗi checkout:", err);
      alert("Không thể check-out");
    }
  };

  return (
    <div style={page}>
      <h2 style={title}>🕒 Chấm Công</h2>

      <div style={card}>
        {isStaff && (
          <div style={{ marginBottom: 20 }}>
            <button style={btn} onClick={handleCheckIn}>
              Check In
            </button>

            <button
              style={{ ...btn, marginLeft: 10, background: "#ef4444" }}
              onClick={handleCheckOut}
            >
              Check Out
            </button>
          </div>
        )}

        <h3>{isStaff ? "Lịch sử công của tôi" : "Danh sách chấm công"}</h3>

        {/* SEARCH + FILTER */}

        {!isStaff && (
          <div style={filterBox}>
            <input
              style={input}
              type="text"
              placeholder="Tìm nhân viên..."
              value={searchName}
              onChange={(e) => setSearchName(e.target.value)}
            />

            <input
              style={input}
              type="month"
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
            />
          </div>
        )}

        {loading ? (
          <p>Đang tải...</p>
        ) : (
          <table style={table}>
            <thead>
              <tr>
                {!isStaff && <th style={th}>Nhân viên</th>}

                <th style={th}>Ngày</th>
                <th style={th}>Giờ vào</th>
                <th style={th}>Giờ ra</th>
                <th style={th}>Trạng thái</th>
              </tr>
            </thead>

            <tbody>
              {filteredRecords.length === 0 ? (
                <tr>
                  <td colSpan={isStaff ? 4 : 5} style={{ padding: 20 }}>
                    Không có dữ liệu
                  </td>
                </tr>
              ) : (
                filteredRecords.map((r) => (
                  <tr key={r._id} style={tr}>
                    {!isStaff && <td style={td}>{r.user?.username}</td>}

                    <td style={td}>{new Date(r.date).toLocaleDateString()}</td>

                    <td style={td}>
                      {r.checkIn
                        ? new Date(r.checkIn).toLocaleTimeString()
                        : "-"}
                    </td>

                    <td style={td}>
                      {r.checkOut
                        ? new Date(r.checkOut).toLocaleTimeString()
                        : "-"}
                    </td>

                    <td style={td}>
                      {r.isValid ? (
                        <span style={valid}>✔ Đúng giờ</span>
                      ) : (
                        <span style={late}>⚠ Đi trễ</span>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

/* ================= STYLE ================= */

const page = {
  background: "#f0f7ff",
  minHeight: "100vh",
  padding: "30px",
};

const title = {
  color: "#1e3a8a",
  marginBottom: "20px",
};

const card = {
  background: "white",
  padding: "25px",
  borderRadius: "12px",
  boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
};

const btn = {
  background: "#2563eb",
  color: "white",
  border: "none",
  padding: "10px 18px",
  borderRadius: "6px",
  cursor: "pointer",
};

const filterBox = {
  display: "flex",
  gap: "10px",
  marginBottom: "15px",
};

const input = {
  padding: "8px",
  border: "1px solid #ccc",
  borderRadius: "6px",
};

const table = {
  width: "100%",
  borderCollapse: "collapse",
};

const th = {
  background: "#2563eb",
  color: "white",
  padding: "10px",
};

const td = {
  padding: "10px",
  borderBottom: "1px solid #eee",
  textAlign: "center",
};

const tr = {
  transition: "0.2s",
};

const valid = {
  color: "#10b981",
  fontWeight: "bold",
};

const late = {
  color: "#ef4444",
  fontWeight: "bold",
};

export default AttendancePage;
