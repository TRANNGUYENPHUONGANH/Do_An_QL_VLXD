import { useEffect, useState } from "react";
import api from "../services/api";

function ProductManagement() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  const [editingProductId, setEditingProductId] = useState(null);
  const [editingCategoryId, setEditingCategoryId] = useState(null);

  const [productForm, setProductForm] = useState({
    name: "",
    price: "",
    quantity: "",
    category: "",
  });

  const [categoryName, setCategoryName] = useState("");

  const user = JSON.parse(localStorage.getItem("user"));

  // ================= LOAD =================

  const loadProducts = async () => {
    const res = await api.get("/products");
    setProducts(res.data);
  };

  const loadCategories = async () => {
    const res = await api.get("/categories");
    setCategories(res.data);
  };

  useEffect(() => {
    loadProducts();
    loadCategories();
  }, []);

  // ================= PRODUCT =================

  const handleProductChange = (e) => {
    setProductForm({ ...productForm, [e.target.name]: e.target.value });
  };

  const handleProductSubmit = async () => {
    if (editingProductId) {
      await api.put(`/products/${editingProductId}`, productForm);
      setEditingProductId(null);
    } else {
      await api.post("/products", productForm);
    }

    setProductForm({ name: "", price: "", quantity: "", category: "" });
    loadProducts();
  };

  const handleEditProduct = (p) => {
    setEditingProductId(p._id);
    setProductForm({
      name: p.name,
      price: p.price,
      quantity: p.quantity,
      category: p.category?._id,
    });
  };

  const handleDeleteProduct = async (id) => {
    if (window.confirm("Xóa vật liệu?")) {
      await api.delete(`/products/${id}`);
      loadProducts();
    }
  };

  // ================= CATEGORY =================

  const handleCategorySubmit = async () => {
    if (editingCategoryId) {
      await api.put(`/categories/${editingCategoryId}`, { name: categoryName });
      setEditingCategoryId(null);
    } else {
      await api.post("/categories", { name: categoryName });
    }

    setCategoryName("");
    loadCategories();
  };

  const handleEditCategory = (c) => {
    setCategoryName(c.name);
    setEditingCategoryId(c._id);
  };

  const handleDeleteCategory = async (id) => {
    if (window.confirm("Xóa danh mục?")) {
      await api.delete(`/categories/${id}`);
      loadCategories();
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Quản lý vật liệu & danh mục</h2>

      <div style={{ display: "flex", gap: "40px" }}>
        {/* ================= LEFT - PRODUCTS ================= */}
        <div style={{ flex: 2 }}>
          <h3>Vật liệu</h3>

          {user?.role === "admin" && (
            <>
              <input
                name="name"
                placeholder="Tên"
                value={productForm.name}
                onChange={handleProductChange}
              />
              <input
                name="price"
                placeholder="Giá"
                type="number"
                value={productForm.price}
                onChange={handleProductChange}
              />
              <input
                name="quantity"
                placeholder="Số lượng"
                type="number"
                value={productForm.quantity}
                onChange={handleProductChange}
              />

              <select
                name="category"
                value={productForm.category}
                onChange={handleProductChange}
              >
                <option value="">Chọn danh mục</option>
                {categories.map((c) => (
                  <option key={c._id} value={c._id}>
                    {c.name}
                  </option>
                ))}
              </select>

              <button onClick={handleProductSubmit}>
                {editingProductId ? "Cập nhật" : "Thêm"}
              </button>

              <hr />
            </>
          )}

          <table border="1" cellPadding="8">
            <thead>
              <tr>
                <th>Tên</th>
                <th>Giá</th>
                <th>Số lượng</th>
                <th>Danh mục</th>
                <th>Hành động</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p._id}>
                  <td>{p.name}</td>
                  <td>{p.price}</td>
                  <td>{p.quantity}</td>
                  <td>{p.category?.name}</td>
                  <td>
                    <button onClick={() => handleEditProduct(p)}>Sửa</button>
                    <button onClick={() => handleDeleteProduct(p._id)}>
                      Xóa
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* ================= RIGHT - CATEGORIES ================= */}
        <div style={{ flex: 1 }}>
          <h3>Danh mục</h3>

          <input
            placeholder="Tên danh mục"
            value={categoryName}
            onChange={(e) => setCategoryName(e.target.value)}
          />
          <button onClick={handleCategorySubmit}>
            {editingCategoryId ? "Cập nhật" : "Thêm"}
          </button>

          <ul>
            {categories.map((c) => (
              <li key={c._id}>
                {c.name}
                <button onClick={() => handleEditCategory(c)}>Sửa</button>
                <button onClick={() => handleDeleteCategory(c._id)}>Xóa</button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default ProductManagement;
