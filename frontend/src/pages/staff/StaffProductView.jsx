import { useEffect, useState } from "react";
import axios from "../../utils/axiosConfig";

function StaffProductView() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get("/products");
        setProducts(res.data);

        // ✅ LẤY TÊN DANH MỤC (KHÔNG LẤY OBJECT)
        const uniqueCategories = [
          ...new Set(
            res.data
              .map((p) => p.category?.name) // chỉ lấy name
              .filter(Boolean), // loại bỏ undefined
          ),
        ];

        setCategories(uniqueCategories);
      } catch (error) {
        console.error("Lỗi lấy vật liệu:", error);
      }
    };

    fetchData();
  }, []);

  // ✅ LỌC SẢN PHẨM
  const filteredProducts = products.filter((p) => {
    const matchName = p.name.toLowerCase().includes(searchTerm.toLowerCase());

    const matchCategory =
      selectedCategory === "" || p.category?.name === selectedCategory;

    return matchName && matchCategory;
  });

  return (
    <div>
      <h2>Danh sách vật liệu</h2>

      {/* 🔎 Tìm kiếm */}
      <input
        type="text"
        placeholder="Tìm theo tên vật liệu..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={{ marginRight: 10 }}
      />

      {/* 📂 Combobox danh mục */}
      <select
        value={selectedCategory}
        onChange={(e) => setSelectedCategory(e.target.value)}
      >
        <option value="">-- Tất cả danh mục --</option>
        {categories.map((cat, index) => (
          <option key={index} value={cat}>
            {cat}
          </option>
        ))}
      </select>

      <br />
      <br />

      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>Tên vật liệu</th>
            <th>Danh mục</th>
            <th>Giá</th>
            <th>Số lượng tồn</th>
          </tr>
        </thead>

        <tbody>
          {filteredProducts.map((p) => (
            <tr key={p._id}>
              <td>{p.name}</td>
              <td>{p.category?.name}</td>
              <td>{p.price} đ</td>
              <td>{p.quantity}</td>
            </tr>
          ))}

          {filteredProducts.length === 0 && (
            <tr>
              <td colSpan="4">Không tìm thấy vật liệu</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default StaffProductView;
