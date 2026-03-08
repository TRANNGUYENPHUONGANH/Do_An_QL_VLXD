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

  // ================= LOAD DATA =================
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

  // ================= CHỌN KHÁCH =================
  const handleCustomerChange = (id) => {
    const customer = customers.find((c) => c._id === id);

    setSelectedCustomer(customer);

    if (customer) {
      setCustomerName(customer.name);
      setCustomerPhone(customer.phone);
      setCustomerAddress(customer.address);
    }
  };

  // ================= THÊM VÀO GIỎ =================
  const addToCart = (product) => {
    const existing = cart.find((item) => item._id === product._id);

    if (existing) {
      setCart(
        cart.map((item) =>
          item._id === product._id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  // ================= CẬP NHẬT SỐ LƯỢNG =================
  const updateQuantity = (index, value) => {
    const updated = [...cart];
    updated[index].quantity = Number(value);
    setCart(updated);
  };

  // ================= TÍNH TỔNG TIỀN =================
  const totalAmount = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  // ================= TẠO ĐƠN =================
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
    <div style={{ padding: 20 }}>
      <h2>🧾 Tạo Đơn Hàng</h2>

      {/* ================= CHỌN KHÁCH ================= */}

      <h3>Khách hàng</h3>

      <select onChange={(e) => handleCustomerChange(e.target.value)}>
        <option value="">-- Chọn khách hàng --</option>

        {customers.map((c) => (
          <option key={c._id} value={c._id}>
            {c.name}
          </option>
        ))}
      </select>

      {selectedCustomer && (
        <div style={{ marginTop: 10 }}>
          <p>
            <b>SĐT:</b> {selectedCustomer.phone}
          </p>

          <p>
            <b>Địa chỉ:</b> {selectedCustomer.address}
          </p>
        </div>
      )}

      <hr />

      {/* ================= DANH SÁCH VẬT LIỆU ================= */}

      <h3>Danh sách vật liệu</h3>

      {products.map((p) => (
        <div key={p._id} style={{ marginBottom: 5 }}>
          {p.name} - {p.price}đ
          <button
            style={{ marginLeft: 10 }}
            onClick={() => addToCart(p)}
          >
            Thêm
          </button>
        </div>
      ))}

      <hr />

      {/* ================= GIỎ HÀNG ================= */}

      <h3>🛒 Giỏ hàng</h3>

      {cart.length === 0 && <p>Chưa có sản phẩm</p>}

      {cart.map((item, index) => (
        <div key={index}>
          {item.name}

          <input
            type="number"
            value={item.quantity}
            min="1"
            style={{ width: 60, marginLeft: 10 }}
            onChange={(e) => updateQuantity(index, e.target.value)}
          />

          x {item.price}đ
        </div>
      ))}

      <h3>Tổng tiền: {totalAmount}đ</h3>

      <button onClick={submitOrder}>Tạo đơn</button>
    </div>
  );
}

export default CreateOrder;