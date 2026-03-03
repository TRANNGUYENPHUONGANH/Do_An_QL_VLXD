import { useEffect, useState } from "react";
import api from "../services/api";

function CategoryManagement() {
  const [categories, setCategories] = useState([]);
  const [name, setName] = useState("");
  const [editingId, setEditingId] = useState(null);

  // LOAD DATA
  const loadData = async () => {
    try {
      const res = await api.get("/categories");
      setCategories(res.data);
    } catch (err) {
      console.error("Lỗi load dữ liệu:", err);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // CREATE + UPDATE
  const handleSave = async () => {
    if (!name.trim()) {
      alert("Vui lòng nhập tên danh mục!");
      return;
    }

    try {
      if (editingId) {
        // UPDATE
        await api.put(`/categories/${editingId}`, { name });
        setEditingId(null);
      } else {
        // CREATE
        await api.post("/categories", { name });
      }

      setName("");
      loadData();
    } catch (err) {
      console.error("Lỗi khi lưu:", err);
      alert("Có lỗi xảy ra!");
    }
  };

  // DELETE
  const handleDelete = async (id) => {
    try {
      await api.delete(`/categories/${id}`);
      loadData();
    } catch (err) {
      console.error("Lỗi khi xóa:", err);
    }
  };

  // EDIT
  const handleEdit = (category) => {
    setName(category.name);
    setEditingId(category._id);
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Quản lý danh mục</h2>

      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Tên danh mục"
      />

      <button onClick={handleSave}>{editingId ? "Cập nhật" : "Thêm"}</button>

      <ul>
        {categories.map((c) => (
          <li key={c._id}>
            {c.name}

            <button style={{ marginLeft: 10 }} onClick={() => handleEdit(c)}>
              Sửa
            </button>

            <button
              style={{ marginLeft: 5 }}
              onClick={() => handleDelete(c._id)}
            >
              Xóa
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default CategoryManagement;
