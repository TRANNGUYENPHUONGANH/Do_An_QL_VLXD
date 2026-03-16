import { useNavigate } from "react-router-dom";
import axios from "../utils/axiosConfig";
import { useState } from "react";

function Login() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!username || !password) {
      alert("Vui lòng nhập username và mật khẩu");
      return;
    }

    try {
      const res = await axios.post("/auth/login", {
        username,
        password,
      });

      const { token, user } = res.data;

      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));

      const role = user.role;

      if (role === "admin") navigate("/admin");
      else if (role === "staff") navigate("/staff");
      else if (role === "accountant") navigate("/accountant");
      else if (role === "warehouse") navigate("/warehouse");
      else navigate("/login");
    } catch (error) {
      if (error.response?.data?.message) {
        alert(error.response.data.message);
      } else {
        alert("Đăng nhập thất bại");
      }
    }
  };

  return (
    <div style={pageStyle}>
      <div style={cardStyle}>
        <div style={logoStyle}>🏢</div>

        <h1 style={titleStyle}>VLXD Manager</h1>

        <p style={subTitleStyle}>Hệ thống quản lý vật liệu xây dựng</p>

        <form onSubmit={handleLogin}>
          <div style={inputWrapper}>
            <span style={iconStyle}>👤</span>

            <input
              type="text"
              placeholder="Tên đăng nhập"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              style={inputStyle}
            />
          </div>

          <div style={inputWrapper}>
            <span style={iconStyle}>🔒</span>

            <input
              type="password"
              placeholder="Mật khẩu"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={inputStyle}
            />
          </div>

          <button type="submit" style={buttonStyle}>
            Đăng nhập
          </button>
        </form>
      </div>
    </div>
  );
}

/* ================= STYLE ================= */

const pageStyle = {
  minHeight: "100vh",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  background: "linear-gradient(120deg,#3b82f6,#1e40af)",
  fontFamily: "Segoe UI, sans-serif",
};

const cardStyle = {
  background: "white",
  padding: "45px",
  borderRadius: "16px",
  width: "360px",
  textAlign: "center",
  boxShadow: "0 10px 30px rgba(0,0,0,0.25)",
};

const logoStyle = {
  fontSize: "40px",
  marginBottom: "10px",
};

const titleStyle = {
  margin: "5px 0",
  fontSize: "26px",
  fontWeight: "bold",
};

const subTitleStyle = {
  color: "#6b7280",
  marginBottom: "30px",
  fontSize: "14px",
};

const inputWrapper = {
  display: "flex",
  alignItems: "center",
  border: "1px solid #ddd",
  borderRadius: "8px",
  padding: "8px 10px",
  marginBottom: "15px",
  background: "#f9fafb",
};

const iconStyle = {
  marginRight: "8px",
};

const inputStyle = {
  border: "none",
  outline: "none",
  background: "transparent",
  width: "100%",
  fontSize: "14px",
};

const buttonStyle = {
  width: "100%",
  padding: "12px",
  background: "linear-gradient(90deg,#2563eb,#1e40af)",
  color: "white",
  border: "none",
  borderRadius: "8px",
  fontWeight: "bold",
  fontSize: "15px",
  cursor: "pointer",
  transition: "0.3s",
};

export default Login;
