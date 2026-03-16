import { useEffect, useState } from "react";
import axios from "../utils/axiosConfig";

function CustomerManagement() {
  const [customers, setCustomers] = useState([]);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");

  const [editingId, setEditingId] = useState(null);

  /* ================= LOAD DATA ================= */

  const loadData = async () => {
    try {
      const res = await axios.get("/customers");
      setCustomers(res.data);
    } catch (error) {
      console.error("Lỗi load khách hàng:", error);
      alert("Không tải được danh sách khách hàng");
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  /* ================= CREATE / UPDATE ================= */

  const handleSave = async () => {
    if (!name || !phone) {
      alert("Vui lòng nhập đủ thông tin");
      return;
    }

    try {
      const payload = {
        name,
        phone,
        address,
      };

      if (editingId) {
        await axios.put(`/customers/${editingId}`, payload);
      } else {
        await axios.post("/customers", payload);
      }

      resetForm();
      loadData();
    } catch (error) {
      console.error("Lỗi lưu khách hàng:", error);
      alert("Không thể lưu khách hàng");
    }
  };

  /* ================= DELETE ================= */

  const handleDelete = async (id) => {
    if (!window.confirm("Xóa khách hàng này?")) return;

    try {
      await axios.delete(`/customers/${id}`);
      loadData();
    } catch (error) {
      console.error("Lỗi xóa:", error);
      alert("Không thể xóa khách hàng");
    }
  };

  /* ================= EDIT ================= */

  const handleEdit = (c) => {
    setEditingId(c._id);

    setName(c.name);
    setPhone(c.phone);
    setAddress(c.address || "");
  };

  const resetForm = () => {
    setEditingId(null);

    setName("");
    setPhone("");
    setAddress("");
  };

  return (
    <div style={pageStyle}>
      <h2 style={titleStyle}>👤 Quản lý khách hàng</h2>

      <div style={card}>
        {/* FORM */}

        <div style={formRow}>
          <input
            style={input}
            placeholder="Tên khách hàng"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            style={input}
            placeholder="Số điện thoại"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />

          <input
            style={input}
            placeholder="Địa chỉ"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
          />

          <button style={primaryBtn} onClick={handleSave}>
            {editingId ? "Cập nhật" : "Thêm"}
          </button>

          {editingId && (
            <button style={cancelBtn} onClick={resetForm}>
              Hủy
            </button>
          )}
        </div>

        {/* TABLE */}

        <table style={table}>
          <thead style={thead}>
            <tr>
              <th style={th}>Tên khách hàng</th>
              <th style={th}>SĐT</th>
              <th style={th}>Địa chỉ</th>
              <th style={th}>Hành động</th>
            </tr>
          </thead>

          <tbody>
            {customers.length === 0 ? (
              <tr>
                <td colSpan="4" style={{ padding: 20 }}>
                  Chưa có khách hàng
                </td>
              </tr>
            ) : (
              customers.map((c) => (
                <tr key={c._id} style={tr}>
                  <td>{c.name}</td>
                  <td>{c.phone}</td>
                  <td>{c.address}</td>

                  <td>
                    <button style={editBtn} onClick={() => handleEdit(c)}>
                      Sửa
                    </button>

                    <button
                      style={deleteBtn}
                      onClick={() => handleDelete(c._id)}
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

export default CustomerManagement;
