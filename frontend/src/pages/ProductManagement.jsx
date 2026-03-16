import { useEffect, useState } from "react";
import axios from "../utils/axiosConfig";

function ProductManagement() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  const [editingProductId, setEditingProductId] = useState(null);
  const [editingCategoryId, setEditingCategoryId] = useState(null);

  const [search, setSearch] = useState("");
  const [filterCategory, setFilterCategory] = useState("");

  const [productForm, setProductForm] = useState({
    name: "",
    price: "",
    quantity: "",
    category: "",
  });

  const [categoryName, setCategoryName] = useState("");

  const user = JSON.parse(localStorage.getItem("user"));

  /* ================= LOAD DATA ================= */

  const loadProducts = async () => {
    try {
      const res = await axios.get("/products");

      setProducts(res.data);
    } catch (err) {
      console.log("Load products error:", err);
    }
  };

  const loadCategories = async () => {
    try {
      const res = await axios.get("/categories");

      setCategories(res.data);
    } catch (err) {
      console.log("Load categories error:", err);
    }
  };

  useEffect(() => {
    loadProducts();
    loadCategories();
  }, []);

  /* ================= PRODUCT ================= */

  const handleProductChange = (e) => {
    setProductForm({
      ...productForm,
      [e.target.name]: e.target.value,
    });
  };

  const handleProductSubmit = async () => {
    if (!productForm.name || !productForm.price) {
      alert("Vui lòng nhập đầy đủ thông tin!");
      return;
    }

    try {
      if (editingProductId) {
        await axios.put(`/products/${editingProductId}`, productForm);

        setEditingProductId(null);
      } else {
        await axios.post("/products", productForm);
      }

      setProductForm({
        name: "",
        price: "",
        quantity: "",
        category: "",
      });

      loadProducts();
    } catch (err) {
      console.log("Save product error:", err);

      alert("Không thể lưu sản phẩm");
    }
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
    if (!window.confirm("Bạn có chắc muốn xóa vật liệu này?")) return;

    try {
      await axios.delete(`/products/${id}`);

      loadProducts();
    } catch (err) {
      alert("Không thể xóa vật liệu");
    }
  };

  /* ================= CATEGORY ================= */

  const handleCategorySubmit = async () => {
    if (!categoryName) {
      alert("Nhập tên danh mục!");
      return;
    }

    try {
      if (editingCategoryId) {
        await axios.put(`/categories/${editingCategoryId}`, {
          name: categoryName,
        });

        setEditingCategoryId(null);
      } else {
        await axios.post("/categories", {
          name: categoryName,
        });
      }

      setCategoryName("");

      loadCategories();
    } catch (err) {
      alert("Không thể lưu danh mục");
    }
  };

  const handleEditCategory = (c) => {
    setEditingCategoryId(c._id);

    setCategoryName(c.name);
  };

  const handleDeleteCategory = async (id) => {
    if (!window.confirm("Xóa danh mục này?")) return;

    try {
      await axios.delete(`/categories/${id}`);

      loadCategories();
    } catch (err) {
      alert("Không thể xóa danh mục");
    }
  };

  /* ================= FILTER ================= */

  const filteredProducts = products.filter((p) => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());

    const matchCategory =
      filterCategory === "" || p.category?._id === filterCategory;

    return matchSearch && matchCategory;
  });
  return (
    <div style={pageStyle}>
      <h2 style={titleStyle}>🧱 Quản lý vật liệu & danh mục</h2>

      <div style={{ display: "flex", gap: "30px" }}>
        {/* ================= PRODUCTS ================= */}

        <div style={cardLarge}>
          <h3 style={subTitle}>Vật liệu xây dựng</h3>

          {user?.role === "admin" && (
            <div style={formRow}>
              <input
                style={input}
                name="name"
                placeholder="Tên vật liệu"
                value={productForm.name}
                onChange={handleProductChange}
              />

              <input
                style={input}
                name="price"
                type="number"
                placeholder="Giá bán"
                value={productForm.price}
                onChange={handleProductChange}
              />

              <input
                style={input}
                name="quantity"
                type="number"
                placeholder="Tồn kho"
                value={productForm.quantity}
                onChange={handleProductChange}
              />

              <select
                style={input}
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

              <button style={primaryBtn} onClick={handleProductSubmit}>
                {editingProductId ? "Cập nhật" : "Thêm"}
              </button>
            </div>
          )}

          {/* SEARCH */}

          <div style={searchRow}>
            <input
              style={input}
              placeholder="Tìm vật liệu..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <select
              style={input}
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
            >
              <option value="">Tất cả danh mục</option>

              {categories.map((c) => (
                <option key={c._id} value={c._id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <table style={table}>
            <thead style={thead}>
              <tr>
                <th style={th}>Tên</th>
                <th style={th}>Giá</th>
                <th style={th}>Tồn kho</th>
                <th style={th}>Danh mục</th>
                <th style={th}>Cảnh báo</th>
                <th style={th}>Hành động</th>
              </tr>
            </thead>

            <tbody>
              {filteredProducts.map((p) => (
                <tr key={p._id} style={tr}>
                  <td>{p.name}</td>

                  <td>{Number(p.price).toLocaleString()} VNĐ</td>

                  <td>{p.quantity}</td>

                  <td>{p.category?.name}</td>

                  <td>
                    {p.quantity < 10 ? (
                      <span style={{ color: "red", fontWeight: "bold" }}>
                        ⚠️ Sắp hết
                      </span>
                    ) : (
                      <span style={{ color: "green" }}>OK</span>
                    )}
                  </td>

                  <td>
                    <button
                      style={editBtn}
                      onClick={() => handleEditProduct(p)}
                    >
                      Sửa
                    </button>

                    <button
                      style={deleteBtn}
                      onClick={() => handleDeleteProduct(p._id)}
                    >
                      Xóa
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* ================= CATEGORY ================= */}

        <div style={cardSmall}>
          <h3 style={subTitle}>Danh mục vật liệu</h3>

          <div style={{ marginBottom: 15 }}>
            <input
              style={input}
              placeholder="Tên danh mục"
              value={categoryName}
              onChange={(e) => setCategoryName(e.target.value)}
            />

            <button style={primaryBtn} onClick={handleCategorySubmit}>
              {editingCategoryId ? "Cập nhật" : "Thêm"}
            </button>
          </div>

          <ul style={{ listStyle: "none", padding: 0 }}>
            {categories.map((c) => (
              <li key={c._id} style={categoryItem}>
                {c.name}

                <div>
                  <button style={editBtn} onClick={() => handleEditCategory(c)}>
                    Sửa
                  </button>

                  <button
                    style={deleteBtn}
                    onClick={() => handleDeleteCategory(c._id)}
                  >
                    Xóa
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
const pageStyle = {
  background: "#f0f7ff",
  minHeight: "100vh",
  padding: "40px",
};

const titleStyle = {
  color: "#1e3a8a",
  marginBottom: "25px",
};

const subTitle = {
  marginBottom: "15px",
  color: "#2563eb",
};

const cardLarge = {
  flex: 2,
  background: "white",
  padding: "20px",
  borderRadius: "10px",
  boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
};

const cardSmall = {
  flex: 1,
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

const searchRow = {
  display: "flex",
  gap: "10px",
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

const categoryItem = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "8px 0",
  borderBottom: "1px solid #eee",
};
export default ProductManagement;
