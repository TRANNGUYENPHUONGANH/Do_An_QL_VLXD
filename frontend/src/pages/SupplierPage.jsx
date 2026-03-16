import { useEffect, useState } from "react";
import axios from "../utils/axiosConfig";

export default function SupplierPage() {
  const [suppliers, setSuppliers] = useState([]);

  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
  });

  const [editId, setEditId] = useState(null);

  /* ================= LOAD SUPPLIERS ================= */

  const fetchSuppliers = async () => {
    try {
      const res = await axios.get("/suppliers");
      setSuppliers(res.data);
    } catch (err) {
      console.error("Lỗi load suppliers:", err);
      alert("Không tải được danh sách nhà cung cấp");
    }
  };

  useEffect(() => {
    fetchSuppliers();
  }, []);

  /* ================= CREATE / UPDATE ================= */

  const handleSubmit = async () => {
    if (!form.name || !form.phone) {
      alert("Vui lòng nhập đủ thông tin");
      return;
    }

    try {
      if (editId) {
        await axios.put(`/suppliers/${editId}`, form);
        alert("Cập nhật thành công");
      } else {
        await axios.post("/suppliers", form);
        alert("Thêm thành công");
      }

      resetForm();
      fetchSuppliers();
    } catch (err) {
      console.error("Lỗi lưu supplier:", err);
      alert("Không thể lưu nhà cung cấp");
    }
  };

  /* ================= EDIT ================= */

  const handleEdit = (supplier) => {
    setForm({
      name: supplier.name,
      phone: supplier.phone,
      address: supplier.address || "",
    });

    setEditId(supplier._id);
  };

  /* ================= DELETE ================= */

  const handleDelete = async (id) => {
    if (!window.confirm("Bạn có chắc muốn xóa?")) return;

    try {
      await axios.delete(`/suppliers/${id}`);
      fetchSuppliers();
    } catch (err) {
      console.error("Lỗi delete:", err);
      alert("Không thể xóa nhà cung cấp");
    }
  };

  /* ================= RESET FORM ================= */

  const resetForm = () => {
    setForm({
      name: "",
      phone: "",
      address: "",
    });

    setEditId(null);
  };

  return (
    <div style={pageStyle}>
      <h2 style={titleStyle}>🚚 Quản lý nhà cung cấp</h2>

      <div style={card}>
        {/* FORM */}

        <div style={formRow}>
          <input
            style={input}
            placeholder="Tên nhà cung cấp"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />

          <input
            style={input}
            placeholder="Số điện thoại"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
          />

          <input
            style={input}
            placeholder="Địa chỉ"
            value={form.address}
            onChange={(e) => setForm({ ...form, address: e.target.value })}
          />

          <button style={primaryBtn} onClick={handleSubmit}>
            {editId ? "Cập nhật" : "Thêm"}
          </button>

          {editId && (
            <button style={cancelBtn} onClick={resetForm}>
              Hủy
            </button>
          )}
        </div>

        {/* TABLE */}

        <table style={table}>
          <thead style={thead}>
            <tr>
              <th style={th}>Tên</th>
              <th style={th}>SĐT</th>
              <th style={th}>Địa chỉ</th>
              <th style={th}>Hành động</th>
            </tr>
          </thead>

          <tbody>
            {suppliers.length === 0 ? (
              <tr>
                <td colSpan="4" style={{ padding: 20 }}>
                  Chưa có nhà cung cấp
                </td>
              </tr>
            ) : (
              suppliers.map((s) => (
                <tr key={s._id} style={tr}>
                  <td>{s.name}</td>
                  <td>{s.phone}</td>
                  <td>{s.address}</td>

                  <td>
                    <button style={editBtn} onClick={() => handleEdit(s)}>
                      Sửa
                    </button>

                    <button
                      style={deleteBtn}
                      onClick={() => handleDelete(s._id)}
                    >
                      Xóa
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ================= STYLE ================= */

const pageStyle = {
  background: "#f0f7ff",
  minHeight: "100vh",
  padding: "40px",
};

const titleStyle = {
  color: "#1e3a8a",
  marginBottom: "20px",
};

const card = {
  background: "white",
  padding: "20px",
  borderRadius: "10px",
  boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
};

const formRow = {
  display: "flex",
  gap: "10px",
  flexWrap: "wrap",
  marginBottom: "20px",
};

const input = {
  padding: "8px 10px",
  borderRadius: "6px",
  border: "1px solid #ccc",
};

const primaryBtn = {
  background: "#2563eb",
  color: "white",
  border: "none",
  padding: "8px 14px",
  borderRadius: "6px",
  cursor: "pointer",
};

const cancelBtn = {
  background: "#9ca3af",
  color: "white",
  border: "none",
  padding: "8px 14px",
  borderRadius: "6px",
  cursor: "pointer",
};

const editBtn = {
  background: "#f59e0b",
  color: "white",
  border: "none",
  padding: "5px 10px",
  marginRight: "5px",
  borderRadius: "5px",
  cursor: "pointer",
};

const deleteBtn = {
  background: "#ef4444",
  color: "white",
  border: "none",
  padding: "5px 10px",
  borderRadius: "5px",
  cursor: "pointer",
};

const table = {
  width: "100%",
  borderCollapse: "collapse",
};

const thead = {
  background: "#2563eb",
  color: "white",
};

const th = {
  padding: "10px",
};

const tr = {
  borderBottom: "1px solid #eee",
  textAlign: "center",
};
