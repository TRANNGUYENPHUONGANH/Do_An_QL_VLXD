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

      // lưu token
      localStorage.setItem("token", token);

      // lưu user
      localStorage.setItem("user", JSON.stringify(user));

      alert("Đăng nhập thành công!");

      const role = user.role;

      /* ===== CHUYỂN TRANG ===== */

      if (role === "admin") {
        navigate("/admin");
      }

      else if (role === "staff") {
        navigate("/staff");
      }

      else if (role === "accountant") {
        navigate("/accountant");
      }

      else if (role === "warehouse") {
        navigate("/warehouse");
      }

      else {
        navigate("/login");
      }

    } catch (error) {

      console.log("Login error:", error);

      if (error.response?.data?.message) {
        alert(error.response.data.message);
      } else {
        alert("Đăng nhập thất bại");
      }

    }

  };

  return (

    <div style={{ padding: 30 }}>

      <h2>Đăng nhập hệ thống</h2>

      <form onSubmit={handleLogin}>

        <div style={{ marginBottom: 10 }}>

          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

        </div>

        <div style={{ marginBottom: 10 }}>

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

        </div>

        <button type="submit">
          Login
        </button>

      </form>

    </div>

  );
}

export default Login;