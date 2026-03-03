import { useEffect, useState } from "react";
import api from "../services/api";

function OrderManagement() {
  const [orders, setOrders] = useState([]);
  const [customerName, setCustomerName] = useState("");
  const [totalAmount, setTotalAmount] = useState("");

  const user = JSON.parse(localStorage.getItem("user"));

  const loadOrders = async () => {
    const res = await api.get("/orders");
    setOrders(res.data);
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const handleCreate = async () => {
    await api.post("/orders", { customerName, totalAmount });
    setCustomerName("");
    setTotalAmount("");
    loadOrders();
  };

  const handleApprove = async (id) => {
    await api.put(`/orders/approve/${id}`);
    loadOrders();
  };

  const handleCancel = async (id) => {
    await api.put(`/orders/cancel/${id}`);
    loadOrders();
  };
  const handlePay = async (id) => {
    if (!window.confirm("Xác nhận thanh toán?")) return;

    try {
      await api.put(`/orders/pay/${id}`);
      alert("Thanh toán thành công!");
      loadOrders();
    } catch (error) {
      alert("Lỗi thanh toán!");
    }
  };
  const handleDelete = async (id) => {
    if (window.confirm("Bạn chắc chắn muốn xóa?")) {
      await api.delete(`/orders/${id}`);
      loadOrders();
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Quản lý đơn hàng</h2>

      <input
        placeholder="Tên khách hàng"
        value={customerName}
        onChange={(e) => setCustomerName(e.target.value)}
      />
      <input
        placeholder="Tổng tiền"
        type="number"
        value={totalAmount}
        onChange={(e) => setTotalAmount(e.target.value)}
      />
      <button onClick={handleCreate}>Thêm</button>

      <hr />

      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>Khách hàng</th>
            <th>Tổng tiền</th>
            <th>Trạng thái</th>
            {user?.role === "admin" && <th>Hành động</th>}
          </tr>
        </thead>
        <tbody>
          {orders.map((o) => (
            <tr key={o._id}>
              <td>{o.customerName}</td>
              <td>{o.totalAmount}</td>
              <td>{o.status}</td>

              {user?.role === "admin" && (
                <td>
                  {o.status === "Pending" && (
                    <>
                      <button onClick={() => handleApprove(o._id)}>
                        Duyệt
                      </button>
                      <button onClick={() => handleCancel(o._id)}>Hủy</button>
                    </>
                  )}
                  <button onClick={() => handleDelete(o._id)}>Xóa</button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default OrderManagement;
