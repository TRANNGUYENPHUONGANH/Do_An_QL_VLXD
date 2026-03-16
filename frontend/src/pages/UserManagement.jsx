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

  /* ================= LOCK ================= */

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
    <div
      style={{
        background: "#f0f7ff",
        minHeight: "100vh",
        padding: "40px",
      }}
    >
      <h2
        style={{
          marginBottom: "25px",
          color: "#1e3a8a",
        }}
      >
        👥 Quản lý tài khoản
      </h2>

      {error && <p style={{ color: "red", marginBottom: 15 }}>{error}</p>}

      {/* CREATE USER */}

      <div
        style={{
          background: "white",
          padding: "20px",
          borderRadius: "10px",
          boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
          marginBottom: "30px",
          display: "flex",
          gap: "10px",
          flexWrap: "wrap",
        }}
      >
        <input
          style={inputStyle}
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          style={inputStyle}
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          style={inputStyle}
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <select
          style={inputStyle}
          value={role}
          onChange={(e) => setRole(e.target.value)}
        >
          <option value="admin">Admin</option>
          <option value="staff">Staff</option>
          <option value="warehouse">Warehouse</option>
          <option value="accountant">Accountant</option>
        </select>

        <button style={createBtn} onClick={handleCreate}>
          ➕ Tạo tài khoản
        </button>
      </div>

      {/* USER TABLE */}

      <div
        style={{
          background: "white",
          borderRadius: "10px",
          boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
          overflow: "hidden",
        }}
      >
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            textAlign: "center",
          }}
        >
          <thead
            style={{
              background: "#2563eb",
              color: "white",
            }}
          >
            <tr>
              <th style={th}>Username</th>
              <th style={th}>Password</th>
              <th style={th}>Role</th>
              <th style={th}>Trạng thái</th>
              <th style={th}>Đổi quyền</th>
              <th style={th}>Khóa</th>
              <th style={th}>Reset</th>
              <th style={th}>Xóa</th>
            </tr>
          </thead>

          <tbody>
            {users.map((u) => (
              <tr key={u._id} style={{ borderBottom: "1px solid #eee" }}>
                <td>{u.username}</td>

                <td>******</td>

                <td>{u.role}</td>

                <td>
                  {u.isActive ? (
                    <span style={{ color: "green", fontWeight: "bold" }}>
                      Hoạt động
                    </span>
                  ) : (
                    <span style={{ color: "red", fontWeight: "bold" }}>
                      Đã khóa
                    </span>
                  )}
                </td>

                <td>
                  <select
                    value={u.role}
                    disabled={u.role === "admin"}
                    style={inputStyle}
                    onChange={(e) => handleChangeRole(u._id, e.target.value)}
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
                      style={lockBtn}
                      onClick={() => handleToggleLock(u._id)}
                    >
                      {u.isActive ? "🔒 Khóa" : "🔓 Mở"}
                    </button>
                  )}
                </td>

                <td>
                  {u.role !== "admin" && (
                    <button
                      style={resetBtn}
                      onClick={() => handleResetPassword(u._id)}
                    >
                      🔑 Reset
                    </button>
                  )}
                </td>

                <td>
                  {u.role !== "admin" && (
                    <button
                      style={deleteBtn}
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
    </div>
  );
}

/* STYLE */

const inputStyle = {
  padding: "8px 10px",
  borderRadius: "6px",
  border: "1px solid #ccc",
};

const createBtn = {
  background: "#2563eb",
  color: "white",
  border: "none",
  padding: "8px 15px",
  borderRadius: "6px",
  cursor: "pointer",
};

const lockBtn = {
  background: "#f59e0b",
  color: "white",
  border: "none",
  padding: "6px 10px",
  borderRadius: "6px",
  cursor: "pointer",
};

const resetBtn = {
  background: "#3b82f6",
  color: "white",
  border: "none",
  padding: "6px 10px",
  borderRadius: "6px",
  cursor: "pointer",
};

const deleteBtn = {
  background: "#ef4444",
  color: "white",
  border: "none",
  padding: "6px 10px",
  borderRadius: "6px",
  cursor: "pointer",
};

const th = {
  padding: "12px",
};

export default UserManagement;
