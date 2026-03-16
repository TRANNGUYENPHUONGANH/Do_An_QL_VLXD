import { useEffect, useState } from "react";
import api from "../../utils/axiosConfig";

function WarehouseMaterials() {
  const [materials, setMaterials] = useState([]);

  const fetchData = async () => {
    try {
      const res = await api.get("/products");
      setMaterials(res.data);
    } catch (error) {
      console.error("Load materials error:", error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div style={page}>
      <h2 style={title}>🧱 Danh sách vật liệu trong kho</h2>

      <div style={card}>
        <table style={table}>
          <thead>
            <tr>
              <th style={th}>Tên vật liệu</th>
              <th style={th}>Danh mục</th>
              <th style={th}>Tồn kho</th>
              <th style={th}>Trạng thái</th>
            </tr>
          </thead>

          <tbody>
            {materials.map((m) => (
              <tr key={m._id} style={tr}>
                <td style={td}>{m.name}</td>

                <td style={td}>{m.category?.name}</td>

                <td style={td}>{m.quantity}</td>

                <td style={td}>
                  {m.quantity < 10 ? (
                    <span style={warning}>⚠️ Sắp hết</span>
                  ) : (
                    <span style={ok}>✔ Đủ hàng</span>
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

/* ================= STYLE ================= */

const page = {
  background: "#f0f7ff",
  minHeight: "100vh",
  padding: "30px",
};

const title = {
  color: "#1e3a8a",
  marginBottom: "20px",
};

const card = {
  background: "white",
  padding: "20px",
  borderRadius: "12px",
  boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
};

const table = {
  width: "100%",
  borderCollapse: "collapse",
};

const th = {
  background: "#2563eb",
  color: "white",
  padding: "10px",
};

const td = {
  padding: "10px",
  borderBottom: "1px solid #eee",
};

const tr = {
  textAlign: "center",
};

const warning = {
  color: "#ef4444",
  fontWeight: "bold",
};

const ok = {
  color: "#10b981",
  fontWeight: "bold",
};

export default WarehouseMaterials;
