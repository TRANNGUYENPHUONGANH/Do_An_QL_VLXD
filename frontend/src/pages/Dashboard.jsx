import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

function Dashboard() {
  const navigate = useNavigate();

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));

    if (!user) {
      navigate("/login", { replace: true });
      return;
    }

    switch (user.role) {
      case "admin":
        navigate("/admin", { replace: true });
        break;
      case "staff":
        navigate("/staff", { replace: true });
        break;
      case "accountant":
        navigate("/accountant", { replace: true });
        break;
      case "warehouse":
        navigate("/warehouse", { replace: true });
        break;
      default:
        navigate("/login", { replace: true });
    }
  }, [navigate]);

  return <div>Đang chuyển hướng...</div>;
}

export default Dashboard;
