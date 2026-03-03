import { useEffect, useState } from "react";
import axios from "../../utils/axiosConfig"; // 🔥 dùng axiosConfig

function MyOrders() {
  const [orders, setOrders] = useState([]);

  // 🔥 LẤY DANH SÁCH ĐƠN
  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await axios.get("/orders/my");
        setOrders(res.data);
      } catch (error) {
        console.error("Lỗi lấy đơn hàng:", error);
      }
    };

    fetchOrders();
  }, []);

  // 🔥 GỬI DUYỆT ĐƠN
  const submitOrder = async (id) => {
    try {
      await axios.put(`/orders/submit/${id}`);
      alert("Đã gửi duyệt!");

      // cập nhật lại danh sách
      setOrders((prev) =>
        prev.map((o) => (o._id === id ? { ...o, status: "submitted" } : o)),
      );
    } catch (error) {
      console.error("Lỗi gửi duyệt:", error);
      alert("Không thể gửi duyệt!");
    }
  };

  return (
    <div>
      <h2>Đơn của tôi</h2>

      {orders.length === 0 && <p>Chưa có đơn hàng</p>}

      {orders.map((o) => (
        <div
          key={o._id}
          style={{ border: "1px solid #ccc", padding: 10, marginBottom: 10 }}
        >
          <p>Khách: {o.customerName}</p>
          <p>Tổng: {o.totalAmount}đ</p>
          <p>Trạng thái: {o.status}</p>

          {o.status === "processing" && (
            <button onClick={() => submitOrder(o._id)}>Gửi duyệt</button>
          )}
        </div>
      ))}
    </div>
  );
}

export default MyOrders;
