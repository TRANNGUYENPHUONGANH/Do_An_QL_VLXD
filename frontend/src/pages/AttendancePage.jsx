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
      item.user?.username
        ?.toLowerCase()
        .includes(searchName.toLowerCase());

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

    <div style={{ padding: 20 }}>

      <h2>🕒 Chấm Công</h2>

      {isStaff && (

        <div style={{ marginBottom: 20 }}>

          <button onClick={handleCheckIn}>
            Check In
          </button>

          <button
            onClick={handleCheckOut}
            style={{ marginLeft: 10 }}
          >
            Check Out
          </button>

        </div>

      )}

      <h3>
        {isStaff ? "Lịch sử công của tôi" : "Danh sách chấm công"}
      </h3>

      {/* ===== SEARCH + FILTER ===== */}

      {!isStaff && (

        <div style={{
          marginBottom: 15,
          display: "flex",
          gap: 10
        }}>

          <input
            type="text"
            placeholder="Tìm nhân viên..."
            value={searchName}
            onChange={(e) => setSearchName(e.target.value)}
          />

          <input
            type="month"
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
          />

        </div>

      )}

      {loading ? (

        <p>Đang tải...</p>

      ) : (

        <table border="1" cellPadding="10" style={{ width: "100%" }}>

          <thead>

            <tr>

              {!isStaff && <th>Nhân viên</th>}

              <th>Ngày</th>
              <th>Giờ vào</th>
              <th>Giờ ra</th>
              <th>Trạng thái</th>

            </tr>

          </thead>

          <tbody>

            {filteredRecords.length === 0 ? (

              <tr>

                <td
                  colSpan={isStaff ? 4 : 5}
                  style={{ textAlign: "center" }}
                >
                  Không có dữ liệu
                </td>

              </tr>

            ) : (

              filteredRecords.map((r) => (

                <tr key={r._id}>

                  {!isStaff && <td>{r.user?.username}</td>}

                  <td>
                    {new Date(r.date).toLocaleDateString()}
                  </td>

                  <td>
                    {r.checkIn
                      ? new Date(r.checkIn).toLocaleTimeString()
                      : "-"}
                  </td>

                  <td>
                    {r.checkOut
                      ? new Date(r.checkOut).toLocaleTimeString()
                      : "-"}
                  </td>

                  <td>

                    {r.isValid ? (
                      <span style={{ color: "green" }}>
                        Đúng giờ
                      </span>
                    ) : (
                      <span style={{ color: "red" }}>
                        Đi trễ
                      </span>
                    )}

                  </td>

                </tr>

              ))

            )}

          </tbody>

        </table>

      )}

    </div>

  );

}

export default AttendancePage;