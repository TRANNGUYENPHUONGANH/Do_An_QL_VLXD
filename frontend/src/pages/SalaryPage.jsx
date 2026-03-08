import { useEffect, useState } from "react";
import axios from "../utils/axiosConfig";

function SalaryPage() {

  const [users, setUsers] = useState([]);
  const [salaries, setSalaries] = useState([]);
  const [selectedUser, setSelectedUser] = useState("");

  const [form, setForm] = useState({
    name: "",
    address: "",
    phone: "",
    role: "",
    baseSalary: "",
    allowance: "",
    totalHours: 0,
    penaltyReason: "",
    penaltyAmount: "",
    penaltyDate: "",
    payDate: ""
  });

  const [totalSalary, setTotalSalary] = useState(0);

  /* ================= LOAD USERS ================= */

  const fetchUsers = async () => {
    try {
      const res = await axios.get("/users");
      setUsers(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  /* ================= LOAD SALARIES ================= */

  const fetchSalary = async () => {
    try {
      const res = await axios.get("/salary");
      setSalaries(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchUsers();
    fetchSalary();
  }, []);

  /* ================= SELECT USER ================= */

  const handleSelectUser = (id) => {

    const user = users.find((u) => u._id === id);

    if (!user) return;

    setSelectedUser(id);

    setForm({
      ...form,
      name: user.name || "",
      address: user.address || "",
      phone: user.phone || "",
      role: user.role || ""
    });

  };

  /* ================= CALCULATE SALARY ================= */

  useEffect(() => {

    const base = Number(form.baseSalary) || 0;
    const allowance = Number(form.allowance) || 0;
    const penalty = Number(form.penaltyAmount) || 0;

    const total = base + allowance - penalty;

    setTotalSalary(total);

  }, [form.baseSalary, form.allowance, form.penaltyAmount]);

  /* ================= SAVE SALARY ================= */

  const saveSalary = async () => {

    if (!selectedUser) {
      alert("Vui lòng chọn nhân viên");
      return;
    }

    if (!form.payDate) {
      alert("Vui lòng chọn ngày nhận lương");
      return;
    }

    try {

      await axios.post("/salary", {
        userId: selectedUser,
        name: form.name,
        address: form.address,
        phone: form.phone,
        role: form.role,
        baseSalary: form.baseSalary,
        allowance: form.allowance,
        totalHours: form.totalHours,
        penaltyReason: form.penaltyReason,
        penaltyAmount: form.penaltyAmount,
        penaltyDate: form.penaltyDate,
        payDate: form.payDate,
        totalSalary
      });

      alert("Lưu bảng lương thành công");

      fetchSalary();

    } catch (err) {

      console.log(err);

      alert("Không thể lưu lương");

    }

  };

  /* ================= MARK PAID ================= */

  const markAsPaid = async (id) => {

    try {

      await axios.put(`/salary/paid/${id}`);

      fetchSalary();

    } catch (err) {

      console.log(err);

    }

  };

  return (

    <div style={{ padding: 20 }}>

      <h2>Quản lý lương nhân viên</h2>

      {/* ===== CHỌN NHÂN VIÊN ===== */}

      <div style={{ marginBottom: 15 }}>

        <label>Nhân viên: </label>

        <select
          value={selectedUser}
          onChange={(e) => handleSelectUser(e.target.value)}
        >

          <option value="">Chọn nhân viên</option>

          {users.map((u) => (
            <option key={u._id} value={u._id}>
              {u.username}
            </option>
          ))}

        </select>

      </div>

      {/* ===== THÔNG TIN NHÂN VIÊN ===== */}

      <div style={{ display: "flex", gap: 10, marginBottom: 10 }}>

        <input
          placeholder="Tên nhân viên"
          value={form.name}
          onChange={(e) =>
            setForm({ ...form, name: e.target.value })
          }
        />

        <input
          placeholder="Địa chỉ"
          value={form.address}
          onChange={(e) =>
            setForm({ ...form, address: e.target.value })
          }
        />

        <input
          placeholder="SĐT"
          value={form.phone}
          onChange={(e) =>
            setForm({ ...form, phone: e.target.value })
          }
        />

        <input value={form.role} disabled />

      </div>

      {/* ===== LƯƠNG ===== */}

      <div style={{ display: "flex", gap: 10, marginBottom: 10 }}>

        <input
          type="number"
          placeholder="Lương cơ bản"
          value={form.baseSalary}
          onChange={(e) =>
            setForm({ ...form, baseSalary: e.target.value })
          }
        />

        <input
          type="number"
          placeholder="Phụ cấp"
          value={form.allowance}
          onChange={(e) =>
            setForm({ ...form, allowance: e.target.value })
          }
        />

        <input
          placeholder="Tổng giờ làm"
          value={form.totalHours}
          disabled
        />

      </div>

      {/* ===== PHẠT ===== */}

      <div style={{ display: "flex", gap: 10, marginBottom: 10 }}>

        <input
          placeholder="Lý do phạt"
          value={form.penaltyReason}
          onChange={(e) =>
            setForm({ ...form, penaltyReason: e.target.value })
          }
        />

        <input
          type="number"
          placeholder="Tiền phạt"
          value={form.penaltyAmount}
          onChange={(e) =>
            setForm({ ...form, penaltyAmount: e.target.value })
          }
        />

        <input
          type="date"
          value={form.penaltyDate}
          onChange={(e) =>
            setForm({ ...form, penaltyDate: e.target.value })
          }
        />

      </div>

      {/* ===== NGÀY NHẬN LƯƠNG ===== */}

      <div style={{ marginBottom: 10 }}>

        <label>Ngày nhận lương: </label>

        <input
          type="date"
          value={form.payDate}
          onChange={(e) =>
            setForm({ ...form, payDate: e.target.value })
          }
        />

      </div>

      <h3>

        Tổng lương: {totalSalary.toLocaleString()} VND

      </h3>

      <button onClick={saveSalary}>
        Lưu bảng lương
      </button>

      <hr style={{ margin: "30px 0" }} />

      {/* ===== BẢNG LƯƠNG ===== */}

      <div style={{ overflowX: "auto" }}>

        <table
          border="1"
          cellPadding="6"
          style={{ width: "100%", minWidth: "1200px" }}
        >

          <thead>

            <tr>

              <th>Nhân viên</th>
              <th>Địa chỉ</th>
              <th>SĐT</th>
              <th>Vai trò</th>

              <th>Lương cơ bản</th>
              <th>Phụ cấp</th>
              <th>Giờ làm</th>

              <th>Lý do phạt</th>
              <th>Tiền phạt</th>
              <th>Ngày phạt</th>

              <th>Ngày nhận lương</th>

              <th>Tổng lương</th>
              <th>Trạng thái</th>
              <th>Hành động</th>

            </tr>

          </thead>

          <tbody>

            {salaries.length === 0 ? (

              <tr>
                <td colSpan="14" align="center">
                  Chưa có dữ liệu lương
                </td>
              </tr>

            ) : (

              salaries.map((s) => (

                <tr key={s._id}>

                  <td>{s.user?.username}</td>
                  <td>{s.address}</td>
                  <td>{s.phone}</td>
                  <td>{s.role}</td>

                  <td>{Number(s.baseSalary).toLocaleString()}</td>
                  <td>{Number(s.allowance).toLocaleString()}</td>
                  <td>{s.totalHours}</td>

                  <td>{s.penaltyReason}</td>
                  <td>{Number(s.penaltyAmount).toLocaleString()}</td>

                  <td>
                    {s.penaltyDate
                      ? new Date(s.penaltyDate).toLocaleDateString()
                      : "-"}
                  </td>

                  <td>
                    {s.payDate
                      ? new Date(s.payDate).toLocaleDateString()
                      : "-"}
                  </td>

                  <td>
                    {Number(s.totalSalary).toLocaleString()} VND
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

                  <td>

                    {!s.isPaid && (
                      <button
                        onClick={() => markAsPaid(s._id)}
                      >
                        Đánh dấu đã trả
                      </button>
                    )}

                  </td>

                </tr>

              ))

            )}

          </tbody>

        </table>

      </div>

      <br />

      <button
        onClick={() =>
          window.open(
            "http://localhost:5000/api/salary/export-excel",
            "_blank"
          )
        }
      >
        Xuất Excel
      </button>

      <button
        onClick={() =>
          window.open(
            "http://localhost:5000/api/salary/export-pdf",
            "_blank"
          )
        }
      >
        Xuất PDF
      </button>

    </div>

  );

}

export default SalaryPage;