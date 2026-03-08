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

    const matchSearch = p.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchCategory =
      filterCategory === "" ||
      p.category?._id === filterCategory;

    return matchSearch && matchCategory;

  });

  return (

    <div style={{ padding: 20 }}>

      <h2>🧱 Quản lý vật liệu & danh mục</h2>

      <div style={{ display: "flex", gap: "40px" }}>

        {/* ================= PRODUCTS ================= */}

        <div style={{ flex: 2 }}>

          <h3>Vật liệu xây dựng</h3>

          {user?.role === "admin" && (

            <div style={{ marginBottom: 20 }}>

              <input
                name="name"
                placeholder="Tên vật liệu"
                value={productForm.name}
                onChange={handleProductChange}
              />

              <input
                name="price"
                type="number"
                placeholder="Giá bán"
                value={productForm.price}
                onChange={handleProductChange}
              />

              <input
                name="quantity"
                type="number"
                placeholder="Tồn kho"
                value={productForm.quantity}
                onChange={handleProductChange}
              />

              <select
                name="category"
                value={productForm.category}
                onChange={handleProductChange}
              >

                <option value="">
                  Chọn danh mục
                </option>

                {categories.map((c) => (

                  <option key={c._id} value={c._id}>
                    {c.name}
                  </option>

                ))}

              </select>

              <button onClick={handleProductSubmit}>
                {editingProductId ? "Cập nhật" : "Thêm"}
              </button>

            </div>

          )}

          {/* SEARCH */}

          <div style={{ marginBottom: 20 }}>

            <input
              placeholder="Tìm vật liệu..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
            >

              <option value="">
                Tất cả danh mục
              </option>

              {categories.map((c) => (

                <option key={c._id} value={c._id}>
                  {c.name}
                </option>

              ))}

            </select>

          </div>

          {/* TABLE */}

          <table border="1" cellPadding="8" width="100%">

            <thead>

              <tr>
                <th>Tên</th>
                <th>Giá</th>
                <th>Tồn kho</th>
                <th>Danh mục</th>
                <th>Cảnh báo</th>
                <th>Hành động</th>
              </tr>

            </thead>

            <tbody>

              {filteredProducts.map((p) => (

                <tr key={p._id}>

                  <td>{p.name}</td>

                  <td>
                    {Number(p.price).toLocaleString()} VNĐ
                  </td>

                  <td>{p.quantity}</td>

                  <td>{p.category?.name}</td>

                  <td>

                    {p.quantity < 10 ? (

                      <span style={{ color: "red" }}>
                        ⚠️ Sắp hết
                      </span>

                    ) : (

                      "OK"

                    )}

                  </td>

                  <td>

                    <button
                      onClick={() => handleEditProduct(p)}
                    >
                      Sửa
                    </button>

                    <button
                      onClick={() =>
                        handleDeleteProduct(p._id)
                      }
                    >
                      Xóa
                    </button>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

        {/* ================= CATEGORIES ================= */}

        <div style={{ flex: 1 }}>

          <h3>Danh mục vật liệu</h3>

          <div style={{ marginBottom: 10 }}>

            <input
              placeholder="Tên danh mục"
              value={categoryName}
              onChange={(e) =>
                setCategoryName(e.target.value)
              }
            />

            <button onClick={handleCategorySubmit}>
              {editingCategoryId ? "Cập nhật" : "Thêm"}
            </button>

          </div>

          <ul>

            {categories.map((c) => (

              <li key={c._id}>

                {c.name}

                <button
                  style={{ marginLeft: 10 }}
                  onClick={() => handleEditCategory(c)}
                >
                  Sửa
                </button>

                <button
                  style={{ marginLeft: 5 }}
                  onClick={() =>
                    handleDeleteCategory(c._id)
                  }
                >
                  Xóa
                </button>

              </li>

            ))}

          </ul>

        </div>

      </div>

    </div>

  );

}

export default ProductManagement;