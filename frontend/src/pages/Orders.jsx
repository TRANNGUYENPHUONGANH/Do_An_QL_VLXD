import { useEffect, useState } from "react";
import axios from "../utils/axiosConfig";

function OrderManagement() {
  const [orders, setOrders] = useState([]);
  const [customerName, setCustomerName] = useState("");
  const [totalAmount, setTotalAmount] = useState("");

  const user = JSON.parse(localStorage.getItem("user"));

  /* ================= LOAD ORDERS ================= */

  const loadOrders = async () => {
    try {
      const res = await axios.get("/orders");
      setOrders(res.data);
    } catch (error) {
      console.error("Load orders error:", error);
    }
  };

  useEffect(() => {
    loadOrders();
  }, []);

  /* ================= CREATE ORDER ================= */

  const handleCreate = async () => {
    if (!customerName || !totalAmount) {
      alert("Vui lòng nhập đủ thông tin");
      return;
    }

    try {
      await axios.post("/orders", {
        customerName,
        totalAmount,
      });

      setCustomerName("");
      setTotalAmount("");

      loadOrders();
    } catch (error) {
      alert("Không thể tạo đơn");
    }
  };

  /* ================= ACTIONS ================= */

  const handleSubmit = async (id) => {
    try {
      await axios.put(`/orders/submit/${id}`);
      loadOrders();
    } catch {
      alert("Không thể gửi duyệt");
    }
  };

  const handleApprove = async (id) => {
    try {
      await axios.put(`/orders/approve/${id}`);
      loadOrders();
    } catch {
      alert("Không thể duyệt đơn");
    }
  };

  const handleCancel = async (id) => {
    try {
      await axios.put(`/orders/cancel/${id}`);
      loadOrders();
    } catch {
      alert("Không thể hủy đơn");
    }
  };

  const handlePay = async (id) => {
    if (!window.confirm("Xác nhận thanh toán?")) return;

    try {
      await axios.put(`/orders/pay/${id}`);

      alert("Thanh toán thành công");

      loadOrders();
    } catch {
      alert("Thanh toán thất bại");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Bạn chắc chắn muốn xóa?")) return;

    try {
      await axios.delete(`/orders/${id}`);

      loadOrders();
    } catch {
      alert("Không thể xóa đơn");
    }
  };

  return (
    <div style={pageStyle}>
      <h2 style={titleStyle}>🧾 Quản lý đơn hàng</h2>

      <div style={card}>
        {/* STAFF CREATE ORDER */}

        {user?.role === "staff" && (
          <div style={formRow}>
            <input
              style={input}
              placeholder="Tên khách hàng"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
            />

            <input
              style={input}
              placeholder="Tổng tiền"
              type="number"
              value={totalAmount}
              onChange={(e) => setTotalAmount(e.target.value)}
            />

            <button style={primaryBtn} onClick={handleCreate}>
              Thêm đơn
            </button>
          </div>
        )}

        {/* TABLE */}

        <table style={table}>
          <thead style={thead}>
            <tr>
              <th style={th}>Khách hàng</th>
              <th style={th}>Tổng tiền</th>
              <th style={th}>Trạng thái</th>
              <th style={th}>Hành động</th>
            </tr>
          </thead>

          <tbody>
            {orders.length === 0 ? (
              <tr>
                <td colSpan="4" style={{ padding: 20 }}>
                  Chưa có đơn hàng
                </td>
              </tr>
            ) : (
              orders.map((o) => (
                <tr key={o._id} style={tr}>
                  <td>{o.customerName}</td>

                  <td>{Number(o.totalAmount).toLocaleString()} VNĐ</td>

                  <td>
                    {o.status === "processing" && (
                      <span style={{ color: "#f59e0b" }}>Đang tạo</span>
                    )}
                    {o.status === "pending" && (
                      <span style={{ color: "#2563eb" }}>Chờ duyệt</span>
                    )}
                    {o.status === "approved" && (
                      <span style={{ color: "green" }}>Đã duyệt</span>
                    )}
                    {o.status === "paid" && (
                      <span style={{ color: "purple" }}>Đã thanh toán</span>
                    )}
                    {o.status === "cancelled" && (
                      <span style={{ color: "red" }}>Đã hủy</span>
                    )}
                  </td>

                  <td>
                    {/* STAFF */}

                    {user?.role === "staff" && o.status === "processing" && (
                      <button
                        style={editBtn}
                        onClick={() => handleSubmit(o._id)}
                      >
                        Gửi duyệt
                      </button>
                    )}

                    {/* ADMIN */}

                    {user?.role === "admin" && o.status === "pending" && (
                      <>
                        <button
                          style={approveBtn}
                          onClick={() => handleApprove(o._id)}
                        >
                          Duyệt
                        </button>

                        <button
                          style={deleteBtn}
                          onClick={() => handleCancel(o._id)}
                        >
                          Không duyệt
                        </button>
                      </>
                    )}

                    {/* ACCOUNTANT */}

                    {user?.role === "accountant" && o.status === "approved" && (
                      <button
                        style={primaryBtn}
                        onClick={() => handlePay(o._id)}
                      >
                        Thanh toán
                      </button>
                    )}

                    {/* ADMIN DELETE */}

                    {user?.role === "admin" && (
                      <button
                        style={deleteBtn}
                        onClick={() => handleDelete(o._id)}
                      >
                        Xóa
                      </button>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ================= STYLE ================= */

const pageStyle = {
  background: "#f0f7ff",
  minHeight: "100vh",
  padding: "40px",
};

const titleStyle = {
  color: "#1e3a8a",
  marginBottom: "20px",
};

const card = {
  background: "white",
  padding: "20px",
  borderRadius: "10px",
  boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
};

const formRow = {
  display: "flex",
  gap: "10px",
  marginBottom: "20px",
};

const input = {
  padding: "8px 10px",
  borderRadius: "6px",
  border: "1px solid #ccc",
};

const primaryBtn = {
  background: "#2563eb",
  color: "white",
  border: "none",
  padding: "6px 12px",
  borderRadius: "6px",
  cursor: "pointer",
};

const approveBtn = {
  background: "green",
  color: "white",
  border: "none",
  padding: "6px 12px",
  borderRadius: "6px",
  marginRight: "5px",
  cursor: "pointer",
};

const editBtn = {
  background: "#f59e0b",
  color: "white",
  border: "none",
  padding: "6px 12px",
  borderRadius: "6px",
  cursor: "pointer",
};

const deleteBtn = {
  background: "#ef4444",
  color: "white",
  border: "none",
  padding: "6px 12px",
  borderRadius: "6px",
  marginLeft: "5px",
  cursor: "pointer",
};

const table = {
  width: "100%",
  borderCollapse: "collapse",
};

const thead = {
  background: "#2563eb",
  color: "white",
};

const th = {
  padding: "10px",
};

const tr = {
  borderBottom: "1px solid #eee",
  textAlign: "center",
};

export default OrderManagement;
