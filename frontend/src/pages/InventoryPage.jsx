import { useEffect, useState } from "react";
import axios from "../utils/axiosConfig";

function InventoryPage() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const loadProducts = async () => {
      const res = await axios.get("/products");
      setProducts(res.data);
    };

    loadProducts();
  }, []);

  const totalProducts = products.length;

  const lowStock = products.filter((p) => p.quantity < 10).length;

  return (
    <div style={{ padding: "30px", background: "#f4f9ff", minHeight: "100vh" }}>
      {/* TITLE */}
      <h1 style={{ color: "#1e88e5", marginBottom: 30 }}>
        📦 Tồn kho vật liệu
      </h1>

      {/* DASHBOARD CARD */}
      <div
        style={{
          display: "flex",
          gap: "20px",
          marginBottom: "30px",
          flexWrap: "wrap",
        }}
      >
        <div
          style={{
            background: "#2196f3",
            color: "white",
            padding: "20px",
            borderRadius: "10px",
            minWidth: "200px",
            boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
          }}
        >
          <h3>Tổng vật liệu</h3>
          <h2>{totalProducts}</h2>
        </div>

        <div
          style={{
            background: "#ef5350",
            color: "white",
            padding: "20px",
            borderRadius: "10px",
            minWidth: "200px",
            boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
          }}
        >
          <h3>Vật liệu sắp hết</h3>
          <h2>{lowStock}</h2>
        </div>
      </div>

      {/* TABLE */}
      <div
        style={{
          background: "white",
          padding: "20px",
          borderRadius: "10px",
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
              <th style={{ padding: "12px" }}>Vật liệu</th>
              <th style={{ padding: "12px" }}>Giá</th>
              <th style={{ padding: "12px" }}>Số lượng</th>
              <th style={{ padding: "12px" }}>Trạng thái</th>
            </tr>
          </thead>

          <tbody>
            {products.map((p) => (
              <tr
                key={p._id}
                style={{
                  textAlign: "center",
                  borderBottom: "1px solid #eee",
                }}
              >
                <td style={{ padding: "10px" }}>{p.name}</td>

                <td style={{ padding: "10px" }}>
                  {Number(p.price).toLocaleString()} VNĐ
                </td>

                <td style={{ padding: "10px" }}>{p.quantity}</td>

                <td>
                  {p.quantity < 10 ? (
                    <span
                      style={{
                        color: "white",
                        background: "#e53935",
                        padding: "5px 10px",
                        borderRadius: "6px",
                        fontSize: "13px",
                      }}
                    >
                      ⚠ Sắp hết
                    </span>
                  ) : (
                    <span
                      style={{
                        color: "white",
                        background: "#43a047",
                        padding: "5px 10px",
                        borderRadius: "6px",
                        fontSize: "13px",
                      }}
                    >
                      Còn hàng
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default InventoryPage;
