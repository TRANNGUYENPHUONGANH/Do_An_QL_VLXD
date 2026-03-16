import { useEffect, useState } from "react";
import axios from "../utils/axiosConfig";

export default function ImportPage() {
  const [materials, setMaterials] = useState([]);
  const [imports, setImports] = useState([]);

  const [form, setForm] = useState({
    material: "",
    quantity: "",
    price: "",
  });

  /* ================= LOAD DATA ================= */

  const fetchMaterials = async () => {
    try {
      const res = await axios.get("/products");
      setMaterials(res.data);
    } catch (error) {
      console.log("Load materials error:", error);
    }
  };

  const fetchImports = async () => {
    try {
      const res = await axios.get("/imports");
      const approved = res.data.filter((i) => i.status === "approved");
      setImports(approved);
    } catch (error) {
      console.log("Load imports error:", error);
    }
  };

  useEffect(() => {
    fetchMaterials();
    fetchImports();
  }, []);

  /* ================= CREATE IMPORT ================= */

  const handleSubmit = async () => {
    if (!form.material || !form.quantity || !form.price) {
      alert("Vui lòng nhập đầy đủ thông tin");
      return;
    }

    try {
      await axios.post("/imports", {
        items: [
          {
            material: form.material,
            quantity: Number(form.quantity),
            price: Number(form.price),
          },
        ],
      });

      setForm({
        material: "",
        quantity: "",
        price: "",
      });

      fetchImports();
      alert("Tạo phiếu nhập thành công (chờ admin duyệt)");
    } catch (error) {
      console.log("Create import error:", error);
      alert("Lỗi nhập kho");
    }
  };

  /* ================= STOCK STATUS ================= */

  const checkLowStock = (quantity) => {
    if (quantity <= 10) return "Sắp hết";
    if (quantity <= 30) return "Thấp";
    return "Ổn định";
  };

  const getBadge = (quantity) => {
    if (quantity <= 10) return lowBadge;
    if (quantity <= 30) return mediumBadge;
    return goodBadge;
  };

  return (
    <div style={page}>
      <h1 style={title}>📦 Quản lý nhập kho</h1>

      {/* ===== FORM ===== */}

      <div style={formCard}>
        <h3>Tạo phiếu nhập</h3>

        <div style={formRow}>
          <select
            style={input}
            value={form.material}
            onChange={(e) => setForm({ ...form, material: e.target.value })}
          >
            <option value="">Chọn vật liệu</option>

            {materials.map((m) => (
              <option key={m._id} value={m._id}>
                {m.name}
              </option>
            ))}
          </select>

          <input
            style={input}
            type="number"
            placeholder="Số lượng"
            value={form.quantity}
            onChange={(e) => setForm({ ...form, quantity: e.target.value })}
          />

          <input
            style={input}
            type="number"
            placeholder="Giá nhập"
            value={form.price}
            onChange={(e) => setForm({ ...form, price: e.target.value })}
          />

          <button style={addBtn} onClick={handleSubmit}>
            Tạo phiếu nhập
          </button>
        </div>
      </div>

      {/* ===== LAYOUT ===== */}

      <div style={layout}>
        {/* ================= LEFT: STOCK ================= */}

        <div style={card}>
          <h3>📦 Vật liệu trong kho</h3>

          <table style={table}>
            <thead>
              <tr style={thead}>
                <th style={th}>Vật liệu</th>
                <th style={th}>Tồn kho</th>
                <th style={th}>Cảnh báo</th>
              </tr>
            </thead>

            <tbody>
              {materials.map((m) => (
                <tr key={m._id} style={row}>
                  <td style={td}>{m.name}</td>

                  <td style={td}>{m.quantity || 0}</td>

                  <td style={td}>
                    <span style={getBadge(m.quantity || 0)}>
                      {checkLowStock(m.quantity || 0)}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* ================= RIGHT: IMPORT LIST ================= */}

        <div style={card}>
          <h3>📑 Danh sách phiếu nhập (đã duyệt)</h3>

          <table style={table}>
            <thead>
              <tr style={thead}>
                <th style={th}>Vật liệu</th>
                <th style={th}>Số lượng</th>
                <th style={th}>Giá</th>
                <th style={th}>Tổng</th>
                <th style={th}>Ngày nhập</th>
              </tr>
            </thead>

            <tbody>
              {imports.map((i) =>
                i.items.map((item, index) => (
                  <tr key={index} style={row}>
                    <td style={td}>{item.material?.name}</td>
                    <td style={td}>{item.quantity}</td>
                    <td style={td}>{item.price}</td>
                    <td style={td}>
                      {(item.quantity * item.price).toLocaleString()} VNĐ
                    </td>
                    <td style={td}>{new Date(i.createdAt).toLocaleString()}</td>
                  </tr>
                )),
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

/* ================= PAGE ================= */

const page = {
  padding: "30px",
  background: "linear-gradient(135deg,#e3f2fd,#f4f9ff)",
  minHeight: "100vh",
  fontFamily: "Arial",
};

const title = {
  color: "#1565c0",
  marginBottom: "25px",
};

/* ================= FORM ================= */

const formCard = {
  background: "white",
  padding: "20px",
  borderRadius: "10px",
  marginBottom: "25px",
  boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
};

const formRow = {
  display: "flex",
  gap: "10px",
  flexWrap: "wrap",
  marginTop: "10px",
};

const input = {
  padding: "8px",
  borderRadius: "6px",
  border: "1px solid #ccc",
};

const addBtn = {
  background: "#1976d2",
  color: "white",
  border: "none",
  padding: "8px 16px",
  borderRadius: "6px",
  cursor: "pointer",
};

/* ================= LAYOUT ================= */

const layout = {
  display: "flex",
  gap: "25px",
  flexWrap: "wrap",
};

const card = {
  flex: 1,
  minWidth: "350px",
  background: "white",
  padding: "20px",
  borderRadius: "10px",
  boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
};

/* ================= TABLE ================= */

const table = {
  width: "100%",
  borderCollapse: "collapse",
};

const thead = {
  background: "#1976d2",
  color: "white",
};

const th = {
  padding: "10px",
};

const td = {
  padding: "10px",
  borderBottom: "1px solid #eee",
  textAlign: "center",
};

const row = {
  transition: "0.2s",
};

/* ================= BADGE ================= */

const lowBadge = {
  background: "#e53935",
  color: "white",
  padding: "4px 10px",
  borderRadius: "20px",
};

const mediumBadge = {
  background: "#fb8c00",
  color: "white",
  padding: "4px 10px",
  borderRadius: "20px",
};

const goodBadge = {
  background: "#43a047",
  color: "white",
  padding: "4px 10px",
  borderRadius: "20px",
};
