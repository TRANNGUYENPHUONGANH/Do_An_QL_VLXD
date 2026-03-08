import { useEffect, useState } from "react";
import axios from "../../utils/axiosConfig";

function ImportApprove() {

    const [imports, setImports] = useState([]);

    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("");
    const [dateFilter, setDateFilter] = useState("");

    /* ================= LOAD IMPORTS ================= */

    const fetchImports = async () => {

        try {

            const res = await axios.get("/imports");

            setImports(res.data);

        } catch (error) {

            console.log("Load imports error:", error);

        }

    };

    useEffect(() => {

        fetchImports();

    }, []);

    /* ================= APPROVE ================= */

    const approveImport = async (id) => {

        if (!window.confirm("Xác nhận duyệt phiếu nhập?")) return;

        try {

            await axios.put(`/imports/approve/${id}`);

            alert("Đã duyệt phiếu nhập");

            fetchImports();

        } catch (err) {

            alert("Không thể duyệt phiếu");

        }

    };

    /* ================= REJECT ================= */

    const rejectImport = async (id) => {

        if (!window.confirm("Từ chối phiếu nhập?")) return;

        try {

            await axios.put(`/imports/reject/${id}`);

            fetchImports();

        } catch (err) {

            alert("Không thể từ chối");

        }

    };

    /* ================= FILTER ================= */

    const filteredImports = imports.filter((imp) => {

        const matchSearch =
            imp._id.toLowerCase().includes(search.toLowerCase());

        const matchStatus =
            statusFilter === "" || imp.status === statusFilter;

        const matchDate =
            dateFilter === "" ||
            new Date(imp.createdAt).toISOString().slice(0, 10) === dateFilter;

        return matchSearch && matchStatus && matchDate;

    });

    return (

        <div style={{ padding: 30 }}>

            <h2>Duyệt phiếu nhập kho</h2>

            {/* ================= FILTER UI ================= */}

            <div style={{
                marginBottom: 20,
                display: "flex",
                gap: 10
            }}>

                <input
                    type="text"
                    placeholder="Tìm mã phiếu..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                >
                    <option value="">Tất cả trạng thái</option>
                    <option value="pending">Pending</option>
                    <option value="approved">Approved</option>
                    <option value="rejected">Rejected</option>
                </select>

                <input
                    type="date"
                    value={dateFilter}
                    onChange={(e) => setDateFilter(e.target.value)}
                />

            </div>

            <table border="1" width="100%" cellPadding="10">

                <thead>

                    <tr>
                        <th>Mã phiếu</th>
                        <th>Vật liệu</th>
                        <th>Số lượng</th>
                        <th>Giá nhập</th>
                        <th>Tổng tiền</th>
                        <th>Trạng thái</th>
                        <th>Ngày tạo</th>
                        <th>Hành động</th>
                    </tr>

                </thead>

                <tbody>

                    {filteredImports.length === 0 ? (

                        <tr>
                            <td colSpan="8">Không có dữ liệu</td>
                        </tr>

                    ) : (

                        filteredImports.map((i) => (

                            <tr key={i._id}>

                                <td>{i._id}</td>

                                {/* Vật liệu */}

                                <td>

                                    {i.items?.map((item, index) => (

                                        <div key={index}>
                                            {item.material?.name || "Không rõ"}
                                        </div>

                                    ))}

                                </td>

                                {/* Số lượng */}

                                <td>

                                    {i.items?.map((item, index) => (

                                        <div key={index}>
                                            {item.quantity}
                                        </div>

                                    ))}

                                </td>

                                {/* Giá */}

                                <td>

                                    {i.items?.map((item, index) => (

                                        <div key={index}>
                                            {Number(item.price).toLocaleString()}
                                        </div>

                                    ))}

                                </td>

                                {/* Tổng tiền */}

                                <td>

                                    {i.totalAmount
                                        ? Number(i.totalAmount).toLocaleString() + " đ"
                                        : "0 đ"}

                                </td>

                                {/* Status */}

                                <td>{i.status}</td>

                                {/* Ngày */}

                                <td>
                                    {new Date(i.createdAt).toLocaleString()}
                                </td>

                                {/* ACTION */}

                                <td>

                                    {i.status === "pending" && (

                                        <>

                                            <button
                                                onClick={() => approveImport(i._id)}
                                            >
                                                Duyệt
                                            </button>

                                            <button
                                                onClick={() => rejectImport(i._id)}
                                                style={{ marginLeft: 5 }}
                                            >
                                                Từ chối
                                            </button>

                                        </>

                                    )}

                                </td>

                            </tr>

                        ))

                    )}

                </tbody>

            </table>

        </div>

    );

}

export default ImportApprove;