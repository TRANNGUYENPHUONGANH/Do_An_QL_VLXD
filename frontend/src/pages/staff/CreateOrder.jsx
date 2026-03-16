import { useState, useEffect } from "react";
import axios from "../../utils/axiosConfig";

function CreateOrder() {
  const [products, setProducts] = useState([]);
  const [customers, setCustomers] = useState([]);

  const [cart, setCart] = useState([]);

  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerAddress, setCustomerAddress] = useState("");

  const [selectedCustomer, setSelectedCustomer] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const productRes = await axios.get("/products");
        setProducts(productRes.data);

        const customerRes = await axios.get("/customers");
        setCustomers(customerRes.data);
      } catch (error) {
        console.error("Lỗi load dữ liệu:", error);
      }
    };

    fetchData();
  }, []);

  const handleCustomerChange = (id) => {
    const customer = customers.find((c) => c._id === id);

    setSelectedCustomer(customer);

    if (customer) {
      setCustomerName(customer.name);
      setCustomerPhone(customer.phone);
      setCustomerAddress(customer.address);
    }
  };

  const addToCart = (product) => {
    const existing = cart.find((item) => item._id === product._id);

    if (existing) {
      setCart(
        cart.map((item) =>
          item._id === product._id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        ),
      );
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const updateQuantity = (index, value) => {
    const updated = [...cart];
    updated[index].quantity = Number(value);
    setCart(updated);
  };

  const totalAmount = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  const submitOrder = async () => {
    try {
      await axios.post("/orders", {
        customerName,
        customerPhone,
        customerAddress,
        products: cart.map((item) => ({
          product: item._id,
          quantity: item.quantity,
          price: item.price,
        })),
        totalAmount,
      });

      alert("Tạo đơn thành công!");

      setCart([]);
      setSelectedCustomer(null);
      setCustomerName("");
      setCustomerPhone("");
      setCustomerAddress("");
    } catch (error) {
      console.error("Lỗi tạo đơn:", error);
      alert("Không thể tạo đơn!");
    }
  };

  return (
    <div style={{ padding: 30, background: "#f4f9ff", minHeight: "100vh" }}>
      <h1 style={{ color: "#1976d2", marginBottom: 20 }}>🧾 Tạo Đơn Hàng</h1>

      <div style={{ display: "flex", gap: 30, flexWrap: "wrap" }}>
        {/* ===== KHÁCH HÀNG ===== */}

        <div
          style={{
            flex: 1,
            background: "white",
            padding: 20,
            borderRadius: 10,
            boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
            minWidth: 300,
          }}
        >
          <h3 style={{ color: "#1976d2" }}>👤 Khách hàng</h3>

          <select
            onChange={(e) => handleCustomerChange(e.target.value)}
            style={{
              width: "100%",
              padding: 8,
              marginTop: 10,
              borderRadius: 5,
              border: "1px solid #ccc",
            }}
          >
            <option value="">-- Chọn khách hàng --</option>

            {customers.map((c) => (
              <option key={c._id} value={c._id}>
                {c.name}
              </option>
            ))}
          </select>

          {selectedCustomer && (
            <div style={{ marginTop: 15 }}>
              <p>
                <b>SĐT:</b> {selectedCustomer.phone}
              </p>

              <p>
                <b>Địa chỉ:</b> {selectedCustomer.address}
              </p>
            </div>
          )}
        </div>

        {/* ===== GIỎ HÀNG ===== */}

        <div
          style={{
            flex: 1,
            background: "white",
            padding: 20,
            borderRadius: 10,
            boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
            minWidth: 300,
          }}
        >
          <h3 style={{ color: "#1976d2" }}>🛒 Giỏ hàng</h3>

          {cart.length === 0 && <p>Chưa có sản phẩm</p>}

          {cart.map((item, index) => (
            <div
              key={index}
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: 10,
                alignItems: "center",
              }}
            >
              <span>{item.name}</span>

              <input
                type="number"
                value={item.quantity}
                min="1"
                style={{
                  width: 60,
                  padding: 5,
                  borderRadius: 5,
                  border: "1px solid #ccc",
                }}
                onChange={(e) => updateQuantity(index, e.target.value)}
              />

              <span>{item.price}đ</span>
            </div>
          ))}

          <hr />

          <h3 style={{ color: "#d32f2f" }}>
            Tổng tiền: {Number(totalAmount).toLocaleString()}đ
          </h3>

          <button
            onClick={submitOrder}
            style={{
              marginTop: 10,
              padding: "10px 20px",
              background: "#1976d2",
              color: "white",
              border: "none",
              borderRadius: 6,
              cursor: "pointer",
              fontSize: 16,
            }}
          >
            Tạo đơn
          </button>
        </div>
      </div>

      {/* ===== DANH SÁCH VẬT LIỆU ===== */}

      <div
        style={{
          marginTop: 30,
          background: "white",
          padding: 20,
          borderRadius: 10,
          boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
        }}
      >
        <h3 style={{ color: "#1976d2" }}>📦 Danh sách vật liệu</h3>

        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            marginTop: 10,
          }}
        >
          <thead>
            <tr style={{ background: "#1976d2", color: "white" }}>
              <th style={{ padding: 10 }}>Vật liệu</th>
              <th style={{ padding: 10 }}>Giá</th>
              <th style={{ padding: 10 }}>Thao tác</th>
            </tr>
          </thead>

          <tbody>
            {products.map((p) => (
              <tr key={p._id} style={{ textAlign: "center" }}>
                <td style={{ padding: 10 }}>{p.name}</td>

                <td style={{ padding: 10 }}>
                  {Number(p.price).toLocaleString()}đ
                </td>

                <td>
                  <button
                    onClick={() => addToCart(p)}
                    style={{
                      background: "#43a047",
                      color: "white",
                      border: "none",
                      padding: "6px 12px",
                      borderRadius: 5,
                      cursor: "pointer",
                    }}
                  >
                    Thêm
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default CreateOrder;
