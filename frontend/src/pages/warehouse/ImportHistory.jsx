import { useEffect, useState } from "react";
import axios from "../../utils/axiosConfig";

function ImportHistory() {

    const [imports, setImports] = useState([]);

    const user = JSON.parse(localStorage.getItem("user"));

    const fetchImports = async () => {

        try {

            const res = await axios.get("/imports");

            const myImports = res.data.filter(
                (i) => i.createdBy === user?._id || i.createdBy?._id === user?._id
            );

            setImports(myImports);

        } catch (err) {

            console.log("Load imports error:", err);

        }

    };

    useEffect(() => {
        fetchImports();
    }, []);

    const getStatusColor = (status) => {

        switch (status) {
            case "pending":
                return "orange";
            case "approved":
                return "green";
            case "rejected":
                return "red";
            default:
                return "black";
        }

    };

    return (

        <div style={{ padding: 30 }}>

            <h2>Lịch sử phiếu nhập</h2>

            <table border="1" cellPadding="10" style={{ width: "100%" }}>

                <thead>
                    <tr>
                        <th>Mã phiếu</th>
                        <th>Vật liệu</th>
                        <th>Số lượng</th>
                        <th>Giá</th>
                        <th>Tổng</th>
                        <th>Trạng thái</th>
                        <th>Ngày tạo</th>
                    </tr>
                </thead>

                <tbody>

                    {imports.map((i) => (

                        i.items?.map((item, index) => (

                            <tr key={i._id + index}>

                                <td>{i._id}</td>

                                <td>{item.material?.name}</td>

                                <td>{item.quantity}</td>

                                <td>{item.price}</td>

                                <td>{(item.quantity * item.price).toLocaleString()} đ</td>

                                <td style={{ color: getStatusColor(i.status), fontWeight: "bold" }}>
                                    {i.status}
                                </td>

                                <td>{new Date(i.createdAt).toLocaleString()}</td>

                            </tr>

                        ))

                    ))}

                </tbody>

            </table>

        </div>

    );
}

export default ImportHistory;