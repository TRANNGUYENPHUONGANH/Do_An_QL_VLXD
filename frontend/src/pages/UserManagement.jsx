import { useEffect, useState } from "react";
import axios from "../utils/axiosConfig";

function UserManagement() {

  const [users, setUsers] = useState([]);

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("staff");

  const [error, setError] = useState("");

  /* ================= LOAD USERS ================= */

  const loadUsers = async () => {

    try {

      const res = await axios.get("/users");

      setUsers(res.data);

    } catch (err) {

      setError(err.response?.data?.message || "Lỗi tải danh sách user");

    }

  };

  useEffect(() => {

    loadUsers();

  }, []);

  /* ================= CREATE USER ================= */

  const handleCreate = async () => {

    try {

      setError("");

      if (!username || !email || !password) {
        setError("Vui lòng nhập đầy đủ thông tin");
        return;
      }

      await axios.post("/users", {
        username,
        email,
        password,
        role,
      });

      setUsername("");
      setEmail("");
      setPassword("");
      setRole("staff");

      loadUsers();

    } catch (err) {

      setError(err.response?.data?.message || "Tạo user thất bại");

    }

  };

  /* ================= DELETE USER ================= */

  const handleDelete = async (id) => {

    if (!window.confirm("Bạn có chắc muốn xóa user này?")) return;

    try {

      await axios.delete(`/users/${id}`);

      loadUsers();

    } catch (err) {

      setError(err.response?.data?.message || "Xóa thất bại");

    }

  };

  /* ================= CHANGE ROLE ================= */

  const handleChangeRole = async (id, newRole) => {

    try {

      await axios.put(`/users/${id}`, {
        role: newRole,
      });

      loadUsers();

    } catch (err) {

      setError(err.response?.data?.message || "Cập nhật role thất bại");

    }

  };

  /* ================= LOCK / UNLOCK ================= */

  const handleToggleLock = async (id) => {

    try {

      await axios.put(`/users/${id}/lock`);

      loadUsers();

    } catch (err) {

      setError(err.response?.data?.message || "Khóa thất bại");

    }

  };

  /* ================= RESET PASSWORD ================= */

  const handleResetPassword = async (id) => {

    if (!window.confirm("Reset mật khẩu về 123456 ?")) return;

    try {

      const res = await axios.put(`/users/${id}/reset-password`);

      alert(res.data.message + "\nMật khẩu mới: 123456");

    } catch (err) {

      setError(err.response?.data?.message || "Reset thất bại");

    }

  };

  return (

    <div style={{ padding: 30 }}>

      <h2 style={{ marginBottom: 20 }}>
        Quản lý tài khoản
      </h2>

      {error && (
        <p style={{ color: "red", marginBottom: 15 }}>
          {error}
        </p>
      )}

      {/* ===== CREATE USER ===== */}

      <div
        style={{
          marginBottom: 30,
          display: "flex",
          gap: 10,
          flexWrap: "wrap",
        }}
      >

        <input
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
        >

          <option value="admin">Admin</option>
          <option value="staff">Staff</option>
          <option value="warehouse">Warehouse</option>
          <option value="accountant">Accountant</option>

        </select>

        <button onClick={handleCreate}>
          Tạo tài khoản
        </button>

      </div>

      {/* ===== USER TABLE ===== */}

      <table
        border="1"
        cellPadding="10"
        style={{
          width: "100%",
          textAlign: "center",
        }}
      >

        <thead style={{ backgroundColor: "#f0f0f0" }}>

          <tr>

            <th>Username</th>
            <th>Password</th>
            <th>Role</th>
            <th>Trạng thái</th>
            <th>Đổi quyền</th>
            <th>Khóa</th>
            <th>Reset</th>
            <th>Xóa</th>

          </tr>

        </thead>

        <tbody>

          {users.map((u) => (

            <tr key={u._id}>

              <td>{u.username}</td>

              <td>******</td>

              <td>{u.role}</td>

              <td>

                {u.isActive ? (
                  <span style={{ color: "green" }}>
                    Hoạt động
                  </span>
                ) : (
                  <span style={{ color: "red" }}>
                    Đã khóa
                  </span>
                )}

              </td>

              <td>

                <select
                  value={u.role}
                  disabled={u.role === "admin"}
                  onChange={(e) =>
                    handleChangeRole(u._id, e.target.value)
                  }
                >

                  <option value="admin">Admin</option>
                  <option value="staff">Staff</option>
                  <option value="warehouse">Warehouse</option>
                  <option value="accountant">Accountant</option>

                </select>

              </td>

              <td>

                {u.role !== "admin" && (

                  <button
                    onClick={() => handleToggleLock(u._id)}
                  >
                    {u.isActive ? "🔒 Khóa" : "🔓 Mở"}
                  </button>

                )}

              </td>

              <td>

                {u.role !== "admin" && (

                  <button
                    onClick={() => handleResetPassword(u._id)}
                  >
                    🔑 Reset
                  </button>

                )}

              </td>

              <td>

                {u.role !== "admin" && (

                  <button
                    onClick={() => handleDelete(u._id)}
                  >
                    ❌ Xóa
                  </button>

                )}

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>

  );

}

export default UserManagement;