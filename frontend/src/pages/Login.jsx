import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useState } from "react";

function Login() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", {
        username,
        password,
      });

      // ✅ Lưu token
      localStorage.setItem("token", res.data.token);

      // ✅ Lưu thông tin user
      localStorage.setItem("user", JSON.stringify(res.data.user));

      alert("Đăng nhập thành công!");

      const role = res.data.user.role;

      // ✅ CHUYỂN TRANG THEO ROLE
      if (role === "admin") {
        navigate("/admin");
      } else if (role === "staff") {
        navigate("/staff");
      } else if (role === "accountant") {
        navigate("/accountant");
      } else if (role === "warehouse") {
        navigate("/warehouse");
      } else {
        navigate("/login");
      }
    } catch (error) {
      alert("Sai tài khoản hoặc mật khẩu");
    }
  };

  return (
    <div>
      <h2>Đăng nhập</h2>

      <form onSubmit={handleLogin}>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default Login;
