import { useEffect, useState } from "react";
import axios from "../../utils/axiosConfig";

function MyOrders() {
  const [orders, setOrders] = useState([]);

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

  const getStatusStyle = (status) => {
    switch (status) {
      case "processing":
        return { background: "#9e9e9e", color: "white" };
      case "pending":
        return { background: "#fb8c00", color: "white" };
      case "approved":
        return { background: "#43a047", color: "white" };
      case "paid":
        return { background: "#1e88e5", color: "white" };
      case "cancelled":
        return { background: "#e53935", color: "white" };
      default:
        return {};
    }
  };

  return (
    <div style={{ padding: 30, background: "#f4f9ff", minHeight: "100vh" }}>
      {/* TITLE */}
      <h1 style={{ color: "#1976d2", marginBottom: 20 }}>
        📦 Đơn hàng của tôi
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
          <h3>Tổng đơn</h3>
          <h2>{orders.length}</h2>
        </div>

        <div
          style={{
            background: "#fb8c00",
            color: "white",
            padding: 20,
            borderRadius: 10,
            minWidth: 180,
            boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
          }}
        >
          <h3>Đang chờ duyệt</h3>
          <h2>{orders.filter((o) => o.status === "pending").length}</h2>
        </div>

        <div
          style={{
            background: "#43a047",
            color: "white",
            padding: 20,
            borderRadius: 10,
            minWidth: 180,
            boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
          }}
        >
          <h3>Đã duyệt</h3>
          <h2>{orders.filter((o) => o.status === "approved").length}</h2>
        </div>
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
        {orders.length === 0 ? (
          <p>Chưa có đơn hàng</p>
        ) : (
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
            }}
          >
            <thead>
              <tr style={{ background: "#1976d2", color: "white" }}>
                <th style={{ padding: 10 }}>Khách hàng</th>
                <th style={{ padding: 10 }}>Tổng tiền</th>
                <th style={{ padding: 10 }}>Trạng thái</th>
                <th style={{ padding: 10 }}>Hành động</th>
              </tr>
            </thead>

            <tbody>
              {orders.map((o) => (
                <tr
                  key={o._id}
                  style={{
                    textAlign: "center",
                    borderBottom: "1px solid #eee",
                  }}
                >
                  <td style={{ padding: 10 }}>{o.customerName}</td>

                  <td style={{ padding: 10 }}>
                    {Number(o.totalAmount).toLocaleString()} đ
                  </td>

                  <td>
                    <span
                      style={{
                        padding: "5px 10px",
                        borderRadius: 6,
                        fontSize: 13,
                        ...getStatusStyle(o.status),
                      }}
                    >
                      {o.status}
                    </span>
                  </td>

                  <td>
                    {o.status === "processing" && (
                      <button
                        onClick={() => submitOrder(o._id)}
                        style={{
                          background: "#1976d2",
                          color: "white",
                          border: "none",
                          padding: "6px 12px",
                          borderRadius: 5,
                          cursor: "pointer",
                        }}
                      >
                        Gửi duyệt
                      </button>
                    )}

                    {o.status === "pending" && (
                      <span style={{ color: "#fb8c00" }}>
                        Đang chờ admin duyệt
                      </span>
                    )}

                    {o.status === "approved" && (
                      <span style={{ color: "#43a047" }}>Đã được duyệt</span>
                    )}

                    {o.status === "paid" && (
                      <span style={{ color: "#1e88e5" }}>Đã thanh toán</span>
                    )}

                    {o.status === "cancelled" && (
                      <span style={{ color: "#e53935" }}>Đơn bị từ chối</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default MyOrders;
