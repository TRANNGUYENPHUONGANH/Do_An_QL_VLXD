import { useEffect, useState } from "react";
import axios from "axios";

function SalaryPage() {
  const [salaries, setSalaries] = useState([]);
  const [month, setMonth] = useState("");
  const [year, setYear] = useState("");

  const fetchSalary = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/salary");
      setSalaries(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchSalary();
  }, []);

  const handleCalculate = async () => {
    try {
      await axios.post("http://localhost:5000/api/salary/calculate", {
        month,
        year,
      });
      alert("Tính lương thành công!");
      fetchSalary();
    } catch (err) {
      alert("Lỗi tính lương");
    }
  };

  const markAsPaid = async (id) => {
    await axios.put(`http://localhost:5000/api/salary/paid/${id}`);
    fetchSalary();
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Quản lý lương</h2>

      {/* Tính lương */}
      <div style={{ marginBottom: "20px" }}>
        <input
          type="number"
          placeholder="Tháng"
          value={month}
          onChange={(e) => setMonth(e.target.value)}
        />
        <input
          type="number"
          placeholder="Năm"
          value={year}
          onChange={(e) => setYear(e.target.value)}
        />
        <button onClick={handleCalculate}>Tính lương</button>
      </div>

      {/* Bảng lương */}
      <table border="1" cellPadding="5">
        <thead>
          <tr>
            <th>Nhân viên</th>
            <th>Tháng</th>
            <th>Năm</th>
            <th>Tổng lương</th>
            <th>Trạng thái</th>
            <th>Hành động</th>
          </tr>
        </thead>
        <tbody>
          {salaries.map((s) => (
            <tr key={s._id}>
              <td>{s.user?.username}</td>
              <td>{s.month}</td>
              <td>{s.year}</td>
              <td>{s.totalSalary}</td>
              <td>{s.isPaid ? "Đã thanh toán" : "Chưa thanh toán"}</td>
              <td>
                {!s.isPaid && (
                  <button onClick={() => markAsPaid(s._id)}>
                    Đánh dấu đã trả
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <br />

      <button
        onClick={() =>
          window.open("http://localhost:5000/api/salary/export-excel")
        }
      >
        Xuất Excel
      </button>

      <button
        onClick={() =>
          window.open("http://localhost:5000/api/salary/export-pdf")
        }
      >
        Xuất PDF
      </button>
    </div>
  );
}

export default SalaryPage;
