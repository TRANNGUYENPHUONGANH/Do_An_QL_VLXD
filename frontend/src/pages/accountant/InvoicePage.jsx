import { useEffect, useState } from "react";
import api from "../../services/api";

function InvoicePage() {
  const [invoices, setInvoices] = useState([]);

  const fetchInvoices = async () => {
    const res = await api.get("/invoices");
    setInvoices(res.data);
  };

  useEffect(() => {
    fetchInvoices();
  }, []);

  const handlePay = async (id) => {
    if (!window.confirm("Xác nhận thanh toán?")) return;

    try {
      await api.put(`/invoices/${id}/pay`);
      alert("Thanh toán thành công");
      fetchInvoices();
    } catch (error) {
      alert("Lỗi thanh toán");
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Quản lý hóa đơn</h2>

      <table border="1" width="100%" cellPadding="8">
        <thead>
          <tr>
            <th>Mã</th>
            <th>Khách hàng</th>
            <th>Tổng tiền</th>
            <th>Trạng thái</th>
            <th>Hành động</th>
          </tr>
        </thead>

        <tbody>
          {invoices.map((inv) => (
            <tr key={inv._id}>
              <td>{inv._id}</td>
              <td>{inv.customerName}</td>
              <td>{inv.totalAmount?.toLocaleString()} VNĐ</td>
              <td>
                {inv.status === "paid" ? "Đã thanh toán" : "Chưa thanh toán"}
              </td>

              <td>
                {inv.status !== "paid" && (
                  <button onClick={() => handlePay(inv._id)}>Thanh toán</button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default InvoicePage;
