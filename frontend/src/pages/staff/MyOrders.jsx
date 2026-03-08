import { useEffect, useState } from "react";
import axios from "../../utils/axiosConfig";

function MyOrders() {
  const [orders, setOrders] = useState([]);

  // ================= LOAD ORDERS =================
  const fetchOrders = async () => {
    try {
      const res = await axios.get("/orders/my");
      setOrders(res.data);
    } catch (error) {
      console.error("Lỗi lấy đơn hàng:", error);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  // ================= SUBMIT ORDER =================
  const submitOrder = async (id) => {
    if (!window.confirm("Bạn chắc chắn muốn gửi duyệt đơn này?")) return;

    try {
      await axios.put(`/orders/submit/${id}`);

      alert("Đã gửi duyệt thành công!");

      fetchOrders();
    } catch (error) {
      console.error("Lỗi gửi duyệt:", error);
      alert("Không thể gửi duyệt!");
    }
  };

  // ================= STATUS COLOR =================
  const getStatusColor = (status) => {
    switch (status) {
      case "processing":
        return "gray";
      case "pending":
        return "orange";
      case "approved":
        return "green";
      case "paid":
        return "blue";
      case "cancelled":
        return "red";
      default:
        return "black";
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Đơn hàng của tôi</h2>

      {orders.length === 0 ? (
        <p>Chưa có đơn hàng</p>
      ) : (
        <table border="1" cellPadding="10" width="100%">
          <thead>
            <tr>
              <th>Khách hàng</th>
              <th>Tổng tiền</th>
              <th>Trạng thái</th>
              <th>Hành động</th>
            </tr>
          </thead>

          <tbody>
            {orders.map((o) => (
              <tr key={o._id}>
                <td>{o.customerName}</td>

                <td>{o.totalAmount} đ</td>

                <td style={{ color: getStatusColor(o.status), fontWeight: "bold" }}>
                  {o.status}
                </td>

                <td>
                  {o.status === "processing" && (
                    <button onClick={() => submitOrder(o._id)}>
                      Gửi duyệt
                    </button>
                  )}

                  {o.status === "pending" && <span>Đang chờ admin duyệt</span>}

                  {o.status === "approved" && <span>Đã được duyệt</span>}

                  {o.status === "paid" && <span>Đã thanh toán</span>}

                  {o.status === "cancelled" && <span>Đơn bị từ chối</span>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default MyOrders;