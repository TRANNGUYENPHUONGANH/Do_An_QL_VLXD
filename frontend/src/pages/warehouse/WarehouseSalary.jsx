import { useEffect, useState } from "react";
import axios from "../../utils/axiosConfig";

function WarehouseSalary() {

  const [salaries, setSalaries] = useState([]);

  /* ================= LOAD SALARY ================= */

  const fetchMySalary = async () => {

    try {

      const res = await axios.get("/salary/my");

      setSalaries(res.data);

    } catch (err) {

      console.error("Salary error:", err);

      alert("Không tải được dữ liệu lương của bạn.");

    }

  };

  useEffect(() => {

    fetchMySalary();

  }, []);

  return (

    <div style={{ padding: 20 }}>

      <h2>Lương của tôi</h2>

      <table
        border="1"
        cellPadding="6"
        style={{
          width: "100%",
          borderCollapse: "collapse",
        }}
      >

        <thead>

          <tr>

            <th>Tháng</th>
            <th>Năm</th>
            <th>Ngày công</th>
            <th>Đi trễ</th>
            <th>Tổng lương</th>
            <th>Trạng thái</th>

          </tr>

        </thead>

        <tbody>

          {salaries.length === 0 ? (

            <tr>

              <td colSpan={6} style={{ textAlign: "center" }}>
                Chưa có dữ liệu lương.
              </td>

            </tr>

          ) : (

            salaries.map((s) => (

              <tr key={s._id}>

                <td>{s.month}</td>

                <td>{s.year}</td>

                <td>{s.totalWorkDays}</td>

                <td>{s.totalLateDays}</td>

                <td>
                  {Number(s.totalSalary || 0).toLocaleString()} VNĐ
                </td>

                <td>

                  {s.isPaid ? (
                    <span style={{ color: "green" }}>
                      Đã thanh toán
                    </span>
                  ) : (
                    <span style={{ color: "red" }}>
                      Chưa thanh toán
                    </span>
                  )}

                </td>

              </tr>

            ))

          )}

        </tbody>

      </table>

    </div>

  );

}

export default WarehouseSalary;