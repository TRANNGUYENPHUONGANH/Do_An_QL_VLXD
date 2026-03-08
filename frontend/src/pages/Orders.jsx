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

  /* ================= SUBMIT ORDER ================= */

  const handleSubmit = async (id) => {

    try {

      await axios.put(`/orders/submit/${id}`);

      loadOrders();

    } catch (error) {

      alert("Không thể gửi duyệt");

    }

  };

  /* ================= APPROVE ================= */

  const handleApprove = async (id) => {

    try {

      await axios.put(`/orders/approve/${id}`);

      loadOrders();

    } catch (error) {

      alert("Không thể duyệt đơn");

    }

  };

  /* ================= CANCEL ================= */

  const handleCancel = async (id) => {

    try {

      await axios.put(`/orders/cancel/${id}`);

      loadOrders();

    } catch (error) {

      alert("Không thể hủy đơn");

    }

  };

  /* ================= PAY ================= */

  const handlePay = async (id) => {

    if (!window.confirm("Xác nhận thanh toán?")) return;

    try {

      await axios.put(`/orders/pay/${id}`);

      alert("Thanh toán thành công");

      loadOrders();

    } catch (error) {

      alert("Thanh toán thất bại");

    }

  };

  /* ================= DELETE ================= */

  const handleDelete = async (id) => {

    if (!window.confirm("Bạn chắc chắn muốn xóa?")) return;

    try {

      await axios.delete(`/orders/${id}`);

      loadOrders();

    } catch (error) {

      alert("Không thể xóa đơn");

    }

  };

  return (

    <div style={{ padding: 20 }}>

      <h2>🧾 Quản lý đơn hàng</h2>

      {/* STAFF tạo đơn */}

      {user?.role === "staff" && (

        <div style={{ marginBottom: 20 }}>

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

          <button onClick={handleCreate}>
            Thêm đơn
          </button>

        </div>

      )}

      <table border="1" cellPadding="8" width="100%">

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

              <td>
                {Number(o.totalAmount).toLocaleString()} VNĐ
              </td>

              <td>{o.status}</td>

              <td>

                {/* STAFF gửi duyệt */}

                {user?.role === "staff" &&
                  o.status === "processing" && (

                    <button
                      onClick={() => handleSubmit(o._id)}
                    >
                      Gửi duyệt
                    </button>

                  )}

                {/* ADMIN duyệt */}

                {user?.role === "admin" &&
                  o.status === "pending" && (

                    <>
                      <button
                        onClick={() => handleApprove(o._id)}
                      >
                        Duyệt
                      </button>

                      <button
                        onClick={() => handleCancel(o._id)}
                      >
                        Không duyệt
                      </button>
                    </>

                  )}

                {/* ACCOUNTANT thanh toán */}

                {user?.role === "accountant" &&
                  o.status === "approved" && (

                    <button
                      onClick={() => handlePay(o._id)}
                    >
                      Thanh toán
                    </button>

                  )}

                {/* ADMIN xóa */}

                {user?.role === "admin" && (

                  <button
                    onClick={() => handleDelete(o._id)}
                  >
                    Xóa
                  </button>

                )}

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>

  );

}

export default OrderManagement;