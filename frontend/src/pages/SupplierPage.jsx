import { useEffect, useState } from "react";
import api from "../services/api";

export default function SupplierPage() {
  const [suppliers, setSuppliers] = useState([]);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
  });
  const [editId, setEditId] = useState(null);

  // 🔹 Lấy danh sách nhà cung cấp
  const fetchSuppliers = async () => {
    try {
      const res = await api.get("/suppliers");
      setSuppliers(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchSuppliers();
  }, []);

  // 🔹 Thêm / Cập nhật
  const handleSubmit = async () => {
    try {
      if (editId) {
        // UPDATE
        await api.put(`/suppliers/${editId}`, form);
        alert("Cập nhật thành công");
      } else {
        // CREATE
        await api.post("/suppliers", form);
        alert("Thêm thành công");
      }

      // Reset form
      setForm({ name: "", phone: "", address: "" });
      setEditId(null);

      fetchSuppliers();
    } catch (err) {
      console.error(err);
    }
  };

  // 🔹 Đổ dữ liệu lên form khi bấm Sửa
  const handleEdit = (supplier) => {
    setForm({
      name: supplier.name,
      phone: supplier.phone,
      address: supplier.address,
    });
    setEditId(supplier._id);
  };

  // 🔹 Xóa
  const handleDelete = async (id) => {
    if (window.confirm("Bạn có chắc muốn xóa?")) {
      try {
        await api.delete(`/suppliers/${id}`);
        fetchSuppliers();
      } catch (err) {
        console.error(err);
      }
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Quản lý nhà cung cấp</h2>

      {/* FORM */}
      <div style={{ marginBottom: "20px" }}>
        <input
          placeholder="Tên nhà cung cấp"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <input
          placeholder="Số điện thoại"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          style={{ marginLeft: "10px" }}
        />

        <input
          placeholder="Địa chỉ"
          value={form.address}
          onChange={(e) => setForm({ ...form, address: e.target.value })}
          style={{ marginLeft: "10px" }}
        />

        <button onClick={handleSubmit} style={{ marginLeft: "10px" }}>
          {editId ? "Cập nhật" : "Thêm"}
        </button>

        {editId && (
          <button
            onClick={() => {
              setForm({ name: "", phone: "", address: "" });
              setEditId(null);
            }}
            style={{ marginLeft: "5px" }}
          >
            Hủy
          </button>
        )}
      </div>

      <hr />

      {/* TABLE */}
      <table border="1" cellPadding="5">
        <thead>
          <tr>
            <th>Tên</th>
            <th>SĐT</th>
            <th>Địa chỉ</th>
            <th>Hành động</th>
          </tr>
        </thead>
        <tbody>
          {suppliers.map((s) => (
            <tr key={s._id}>
              <td>{s.name}</td>
              <td>{s.phone}</td>
              <td>{s.address}</td>
              <td>
                <button onClick={() => handleEdit(s)}>Sửa</button>
                <button
                  onClick={() => handleDelete(s._id)}
                  style={{ marginLeft: "5px" }}
                >
                  Xóa
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
