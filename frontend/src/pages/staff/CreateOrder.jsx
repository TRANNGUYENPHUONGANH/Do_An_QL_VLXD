import { useState, useEffect } from "react";
import axios from "../../utils/axiosConfig"; // 🔥 dùng axiosConfig

function CreateOrder() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);

  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerAddress, setCustomerAddress] = useState("");

  // 🔥 LẤY DANH SÁCH VẬT LIỆU
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get("/products");
        setProducts(res.data);
      } catch (error) {
        console.error("Lỗi lấy sản phẩm:", error);
      }
    };

    fetchProducts();
  }, []);

  // 🔥 THÊM VÀO GIỎ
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

  // 🔥 CẬP NHẬT SỐ LƯỢNG
  const updateQuantity = (index, value) => {
    const updated = [...cart];
    updated[index].quantity = Number(value);
    setCart(updated);
  };

  // 🔥 TẠO ĐƠN
  const submitOrder = async () => {
    try {
      const totalAmount = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0,
      );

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
    } catch (error) {
      console.error("Lỗi tạo đơn:", error);
      alert("Không thể tạo đơn!");
    }
  };

  return (
    <div>
      <h2>Tạo Đơn Hàng</h2>

      <input
        placeholder="Tên khách"
        value={customerName}
        onChange={(e) => setCustomerName(e.target.value)}
      />

      <input
        placeholder="SĐT"
        value={customerPhone}
        onChange={(e) => setCustomerPhone(e.target.value)}
      />

      <input
        placeholder="Địa chỉ"
        value={customerAddress}
        onChange={(e) => setCustomerAddress(e.target.value)}
      />

      <h3>Danh sách vật liệu</h3>
      {products.map((p) => (
        <div key={p._id}>
          {p.name} - {p.price}đ
          <button onClick={() => addToCart(p)}>Thêm</button>
        </div>
      ))}

      <h3>Giỏ hàng</h3>
      {cart.map((item, index) => (
        <div key={index}>
          {item.name}
          <input
            type="number"
            value={item.quantity}
            min="1"
            onChange={(e) => updateQuantity(index, e.target.value)}
          />
          x {item.price}đ
        </div>
      ))}

      <button onClick={submitOrder}>Tạo đơn</button>
    </div>
  );
}

export default CreateOrder;
