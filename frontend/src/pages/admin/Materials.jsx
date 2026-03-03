import { useEffect, useState } from "react";
import API from "../../services/api";

function Materials() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState("");

  // ================= LOAD DATA =================
  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await API.get("/products"); // ✅ đổi từ materials -> products
      setProducts(res.data);
    } catch (err) {
      alert("Không thể tải vật liệu!");
    }
  };

  const fetchCategories = async () => {
    try {
      const res = await API.get("/categories");
      setCategories(res.data);
    } catch (err) {
      alert("Không thể tải danh mục!");
    }
  };

  // ================= THÊM =================
  const addProduct = async () => {
    if (!name || !price || !selectedCategory) {
      alert("Vui lòng nhập đầy đủ thông tin!");
      return;
    }

    try {
      await API.post("/products", {
        name,
        price: Number(price),
        quantity: Number(quantity), // ✅ dùng quantity
        category: selectedCategory,
      });

      alert("Thêm vật liệu thành công!");

      setName("");
      setPrice("");
      setQuantity(0);
      setSelectedCategory("");

      fetchProducts();
    } catch (err) {
      alert("Lỗi thêm vật liệu!");
    }
  };

  // ================= XÓA =================
  const deleteProduct = async (id) => {
    try {
      await API.delete(`/products/${id}`);
      fetchProducts();
    } catch (err) {
      alert("Lỗi xóa vật liệu!");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Quản lý vật liệu (Kho)</h2>

      {/* FORM */}
      <div style={{ marginBottom: "20px" }}>
        <input
          placeholder="Tên vật liệu"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          placeholder="Giá"
          type="number"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />

        <input
          placeholder="Số lượng tồn"
          type="number"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
        />

        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          <option value="">Chọn danh mục</option>
          {categories.map((cat) => (
            <option key={cat._id} value={cat._id}>
              {cat.name}
            </option>
          ))}
        </select>

        <button onClick={addProduct}>Thêm</button>
      </div>

      <hr />

      {/* DANH SÁCH */}
      <h3>Danh sách vật liệu</h3>

      <ul>
        {products.map((p) => (
          <li key={p._id}>
            {p.name} - {p.price} VNĐ - Tồn: {p.quantity} - Danh mục:{" "}
            {p.category?.name}
            <button
              style={{ marginLeft: "10px" }}
              onClick={() => deleteProduct(p._id)}
            >
              Xóa
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Materials;
