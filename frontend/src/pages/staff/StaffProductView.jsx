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

        const uniqueCategories = [
          ...new Set(res.data.map((p) => p.category?.name).filter(Boolean)),
        ];

        setCategories(uniqueCategories);
      } catch (error) {
        console.error("Lỗi lấy vật liệu:", error);
      }
    };

    fetchData();
  }, []);

  const filteredProducts = products.filter((p) => {
    const matchName = p.name.toLowerCase().includes(searchTerm.toLowerCase());

    const matchCategory =
      selectedCategory === "" || p.category?.name === selectedCategory;

    return matchName && matchCategory;
  });

  return (
    <div style={{ padding: 30, background: "#f4f9ff", minHeight: "100vh" }}>
      {/* TITLE */}
      <h1 style={{ color: "#1976d2", marginBottom: 20 }}>
        📦 Danh sách vật liệu
      </h1>

      {/* DASHBOARD CARD */}
      <div
        style={{
          display: "flex",
          gap: 20,
          marginBottom: 25,
          flexWrap: "wrap",
        }}
      >
        <div
          style={{
            background: "#1976d2",
            color: "white",
            padding: 20,
            borderRadius: 10,
            minWidth: 180,
            boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
          }}
        >
          <h3>Tổng vật liệu</h3>
          <h2>{products.length}</h2>
        </div>

        <div
          style={{
            background: "#e53935",
            color: "white",
            padding: 20,
            borderRadius: 10,
            minWidth: 180,
            boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
          }}
        >
          <h3>Sắp hết hàng</h3>
          <h2>{products.filter((p) => p.quantity < 10).length}</h2>
        </div>
      </div>

      {/* SEARCH + FILTER */}
      <div
        style={{
          background: "white",
          padding: 20,
          borderRadius: 10,
          marginBottom: 20,
          boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
          display: "flex",
          gap: 10,
          flexWrap: "wrap",
        }}
      >
        <input
          type="text"
          placeholder="🔎 Tìm theo tên vật liệu..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{
            padding: 8,
            borderRadius: 5,
            border: "1px solid #ccc",
            minWidth: 220,
          }}
        />

        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          style={{
            padding: 8,
            borderRadius: 5,
            border: "1px solid #ccc",
          }}
        >
          <option value="">📂 Tất cả danh mục</option>

          {categories.map((cat, index) => (
            <option key={index} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      {/* TABLE */}
      <div
        style={{
          background: "white",
          padding: 20,
          borderRadius: 10,
          boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
        }}
      >
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
          }}
        >
          <thead>
            <tr style={{ background: "#1976d2", color: "white" }}>
              <th style={{ padding: 10 }}>Tên vật liệu</th>
              <th style={{ padding: 10 }}>Danh mục</th>
              <th style={{ padding: 10 }}>Giá</th>
              <th style={{ padding: 10 }}>Số lượng tồn</th>
              <th style={{ padding: 10 }}>Trạng thái</th>
            </tr>
          </thead>

          <tbody>
            {filteredProducts.map((p) => (
              <tr
                key={p._id}
                style={{
                  textAlign: "center",
                  borderBottom: "1px solid #eee",
                }}
              >
                <td style={{ padding: 10 }}>{p.name}</td>

                <td>{p.category?.name}</td>

                <td>{Number(p.price).toLocaleString()} đ</td>

                <td>{p.quantity}</td>

                <td>
                  {p.quantity < 10 ? (
                    <span
                      style={{
                        background: "#e53935",
                        color: "white",
                        padding: "4px 10px",
                        borderRadius: 6,
                        fontSize: 12,
                      }}
                    >
                      Sắp hết
                    </span>
                  ) : (
                    <span
                      style={{
                        background: "#43a047",
                        color: "white",
                        padding: "4px 10px",
                        borderRadius: 6,
                        fontSize: 12,
                      }}
                    >
                      Còn hàng
                    </span>
                  )}
                </td>
              </tr>
            ))}

            {filteredProducts.length === 0 && (
              <tr>
                <td colSpan="5" style={{ padding: 20 }}>
                  Không tìm thấy vật liệu
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default StaffProductView;
