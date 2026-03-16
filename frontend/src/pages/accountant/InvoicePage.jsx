import { useEffect, useState } from "react";
import axios from "../../utils/axiosConfig";

function InvoicePage() {
  const [invoices, setInvoices] = useState([]);

  const fetchInvoices = async () => {
    try {
      const res = await axios.get("/invoices");
      setInvoices(res.data);
    } catch (error) {
      console.error("Lỗi lấy hóa đơn:", error);
    }
  };

  useEffect(() => {
    fetchInvoices();
  }, []);

  const handlePay = async (id) => {
    if (!window.confirm("Xác nhận thanh toán hóa đơn này?")) return;

    try {
      await axios.put(`/invoices/${id}/pay`);
      alert("Thanh toán thành công!");
      fetchInvoices();
    } catch (error) {
      console.error("Pay invoice error:", error);
      alert("Lỗi thanh toán");
    }
  };

  const handleExportPdf = async (id) => {
    try {
      const response = await axios.get(`/invoices/${id}/pdf`, {
        responseType: "blob",
      });
      const blob = new Blob([response.data], { type: "application/pdf" });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `hoadon_${id}.pdf`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (error) {
      console.error("Export PDF error:", error);
      alert(
        "Lỗi xuất PDF: " + (error.response?.data?.message || error.message),
      );
    }
  };

  return (
    <div style={page}>
      <h1 style={title}>🧾 Quản lý hóa đơn</h1>

      {/* DASHBOARD */}
      <div style={cardContainer}>
        <div style={{ ...card, ...blueCard }}>
          <h4>Tổng hóa đơn</h4>
          <h2>{invoices.length}</h2>
        </div>

        <div style={{ ...card, ...greenCard }}>
          <h4>Đã thanh toán</h4>
          <h2>{invoices.filter((i) => i.status === "paid").length}</h2>
        </div>

        <div style={{ ...card, ...orangeCard }}>
          <h4>Chưa thanh toán</h4>
          <h2>{invoices.filter((i) => i.status !== "paid").length}</h2>
        </div>
      </div>

      {/* TABLE */}
      <div style={tableContainer}>
        <table style={table}>
          <thead>
            <tr style={tableHeader}>
              <th style={th}>Mã hóa đơn</th>
              <th style={th}>Khách hàng</th>
              <th style={th}>Tổng tiền</th>
              <th style={th}>Trạng thái</th>
              <th style={th}>Hành động</th>
            </tr>
          </thead>

          <tbody>
            {invoices.length === 0 ? (
              <tr>
                <td colSpan="5" style={empty}>
                  Không có hóa đơn
                </td>
              </tr>
            ) : (
              invoices.map((inv) => (
                <tr key={inv._id} style={row}>
                  <td style={td}>{inv._id}</td>
                  <td style={td}>{inv.customerName}</td>

                  <td style={td}>
                    {Number(inv.totalAmount || 0).toLocaleString()} VNĐ
                  </td>

                  <td style={td}>
                    {inv.status === "paid" ? (
                      <span style={paidBadge}>Đã thanh toán</span>
                    ) : (
                      <span style={unpaidBadge}>Chưa thanh toán</span>
                    )}
                  </td>

                  <td style={td}>
                    {inv.status !== "paid" && (
                      <button style={payBtn} onClick={() => handlePay(inv._id)}>
                        Thanh toán
                      </button>
                    )}
                    <button
                      style={pdfBtn}
                      onClick={() => handleExportPdf(inv._id)}
                    >
                      📄 Xuất PDF
                    </button>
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

/* ================= PAGE ================= */

const page = {
  padding: "30px",
  minHeight: "100vh",
  background: "linear-gradient(135deg,#e3f2fd,#f4f9ff)",
  fontFamily: "Arial",
};

const title = {
  color: "#1565c0",
  marginBottom: "25px",
};

/* ================= CARD ================= */

const cardContainer = {
  display: "flex",
  gap: "20px",
  marginBottom: "30px",
  flexWrap: "wrap",
};

const card = {
  flex: "1",
  minWidth: "200px",
  padding: "20px",
  borderRadius: "12px",
  color: "white",
  boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
  transition: "0.3s",
};

const blueCard = {
  background: "linear-gradient(45deg,#1976d2,#42a5f5)",
};

const greenCard = {
  background: "linear-gradient(45deg,#2e7d32,#66bb6a)",
};

const orangeCard = {
  background: "linear-gradient(45deg,#ef6c00,#ffa726)",
};

/* ================= TABLE ================= */

const tableContainer = {
  background: "white",
  borderRadius: "12px",
  padding: "20px",
  boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
};

const table = {
  width: "100%",
  borderCollapse: "collapse",
};

const tableHeader = {
  background: "#1976d2",
  color: "white",
};

const th = {
  padding: "14px",
};

const td = {
  padding: "12px",
  borderBottom: "1px solid #eee",
  textAlign: "center",
};

const row = {
  transition: "0.2s",
};

/* ================= EMPTY ================= */

const empty = {
  textAlign: "center",
  padding: "20px",
};

/* ================= BADGE ================= */

const paidBadge = {
  background: "#2e7d32",
  color: "white",
  padding: "5px 12px",
  borderRadius: "20px",
  fontSize: "13px",
};

const unpaidBadge = {
  background: "#d32f2f",
  color: "white",
  padding: "5px 12px",
  borderRadius: "20px",
  fontSize: "13px",
};

/* ================= BUTTON ================= */

const payBtn = {
  padding: "7px 14px",
  background: "#1976d2",
  color: "white",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
  fontWeight: "bold",
  marginRight: "5px",
};

const pdfBtn = {
  padding: "7px 14px",
  background: "#4caf50",
  color: "white",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
  fontWeight: "bold",
};

export default InvoicePage;
