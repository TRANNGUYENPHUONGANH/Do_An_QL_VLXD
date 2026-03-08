import { useEffect, useState } from "react";
import axios from "../../utils/axiosConfig";

function InvoicePage() {

    const [invoices, setInvoices] = useState([]);

    /* ================= LOAD INVOICES ================= */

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

    /* ================= PAY INVOICE ================= */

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

    return (

        <div style={{ padding: "30px" }}>

            <h2 style={{ marginBottom: "20px" }}>
                🧾 Quản lý hóa đơn
            </h2>

            <div
                style={{
                    background: "#fff",
                    borderRadius: "10px",
                    padding: "20px",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                }}
            >

                <table
                    style={{
                        width: "100%",
                        borderCollapse: "collapse",
                    }}
                >

                    <thead>

                        <tr style={{ background: "#f1f1f1" }}>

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
                                <td
                                    colSpan="5"
                                    style={{
                                        textAlign: "center",
                                        padding: "20px",
                                    }}
                                >
                                    Không có hóa đơn
                                </td>
                            </tr>

                        ) : (

                            invoices.map((inv) => (

                                <tr key={inv._id}>

                                    <td style={td}>
                                        {inv._id}
                                    </td>

                                    <td style={td}>
                                        {inv.customerName}
                                    </td>

                                    <td style={td}>
                                        {Number(inv.totalAmount || 0).toLocaleString()} VNĐ
                                    </td>

                                    <td style={td}>

                                        {inv.status === "paid" ? (

                                            <span style={paid}>
                                                Đã thanh toán
                                            </span>

                                        ) : (

                                            <span style={unpaid}>
                                                Chưa thanh toán
                                            </span>

                                        )}

                                    </td>

                                    <td style={td}>

                                        {inv.status !== "paid" && (

                                            <button
                                                style={payBtn}
                                                onClick={() => handlePay(inv._id)}
                                            >
                                                Thanh toán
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

const th = {
    padding: "12px",
    borderBottom: "1px solid #ddd",
};

const td = {
    padding: "12px",
    borderBottom: "1px solid #eee",
};

const payBtn = {
    padding: "6px 12px",
    background: "#2f6fed",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
};

const paid = {
    background: "#d4edda",
    color: "#155724",
    padding: "5px 10px",
    borderRadius: "6px",
};

const unpaid = {
    background: "#f8d7da",
    color: "#721c24",
    padding: "5px 10px",
    borderRadius: "6px",
};

export default InvoicePage;