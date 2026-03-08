import { useEffect, useState } from "react";
import axios from "../utils/axiosConfig";

export default function ImportPage() {

  const [materials, setMaterials] = useState([]);
  const [imports, setImports] = useState([]);

  const [form, setForm] = useState({
    material: "",
    quantity: "",
    price: "",
  });

  /* ================= LOAD DATA ================= */

  const fetchMaterials = async () => {
    try {

      const res = await axios.get("/products");
      setMaterials(res.data);

    } catch (error) {

      console.log("Load materials error:", error);

    }
  };

  const fetchImports = async () => {
    try {

      const res = await axios.get("/imports");

      // chỉ lấy phiếu đã duyệt
      const approved = res.data.filter(i => i.status === "approved");

      setImports(approved);

    } catch (error) {

      console.log("Load imports error:", error);

    }
  };

  useEffect(() => {
    fetchMaterials();
    fetchImports();
  }, []);

  /* ================= CREATE IMPORT ================= */

  const handleSubmit = async () => {

    if (!form.material || !form.quantity || !form.price) {
      alert("Vui lòng nhập đầy đủ thông tin");
      return;
    }

    try {

      await axios.post("/imports", {

        items: [
          {
            material: form.material,
            quantity: Number(form.quantity),
            price: Number(form.price),
          }
        ]

      });

      setForm({
        material: "",
        quantity: "",
        price: "",
      });

      fetchImports();
      alert("Tạo phiếu nhập thành công (chờ admin duyệt)");

    } catch (error) {

      console.log("Create import error:", error);
      alert("Lỗi nhập kho");
    }

  };

  /* ================= CHECK LOW STOCK ================= */

  const checkLowStock = (quantity) => {
    if (quantity <= 10) return "Sắp hết";
    if (quantity <= 30) return "Thấp";
    return "Ổn định";
  };

  const getColor = (quantity) => {
    if (quantity <= 10) return "red";
    if (quantity <= 30) return "orange";
    return "green";
  };

  return (

    <div style={{ padding: "20px" }}>

      <h2>Quản lý nhập kho</h2>

      {/* ===== FORM ===== */}

      <div style={{ marginBottom: 20 }}>

        <select
          value={form.material}
          onChange={(e) =>
            setForm({ ...form, material: e.target.value })
          }
        >

          <option value="">Chọn vật liệu</option>

          {materials.map((m) => (
            <option key={m._id} value={m._id}>
              {m.name}
            </option>
          ))}

        </select>

        <input
          type="number"
          placeholder="Số lượng"
          value={form.quantity}
          onChange={(e) =>
            setForm({ ...form, quantity: e.target.value })
          }
        />

        <input
          type="number"
          placeholder="Giá nhập"
          value={form.price}
          onChange={(e) =>
            setForm({ ...form, price: e.target.value })
          }
        />

        <button onClick={handleSubmit}>
          Tạo hóa đơn nhập
        </button>

      </div>

      {/* ===== LAYOUT ===== */}

      <div style={{ display: "flex", gap: 30 }}>

        {/* ================= LEFT: STOCK ================= */}

        <div style={{ width: "35%" }}>

          <h3>Vật liệu trong kho</h3>

          <table border="1" width="100%" cellPadding="5">

            <thead>
              <tr>
                <th>Vật liệu</th>
                <th>Tồn kho</th>
                <th>Cảnh báo</th>
              </tr>
            </thead>

            <tbody>

              {materials.map((m) => (

                <tr key={m._id}>

                  <td>{m.name}</td>

                  <td>{m.quantity || 0}</td>

                  <td style={{ color: getColor(m.quantity || 0) }}>
                    {checkLowStock(m.quantity || 0)}
                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

        {/* ================= RIGHT: IMPORT LIST ================= */}

        <div style={{ width: "65%" }}>

          <h3>Danh sách phiếu nhập (đã duyệt)</h3>

          <table border="1" width="100%" cellPadding="5">

            <thead>
              <tr>
                <th>Vật liệu</th>
                <th>Số lượng</th>
                <th>Giá</th>
                <th>Tổng</th>
                <th>Ngày nhập</th>
              </tr>
            </thead>

            <tbody>

              {imports.map((i) => (

                i.items.map((item, index) => (

                  <tr key={index}>

                    <td>{item.material?.name}</td>

                    <td>{item.quantity}</td>

                    <td>{item.price}</td>

                    <td>{item.quantity * item.price}</td>

                    <td>
                      {new Date(i.createdAt).toLocaleString()}
                    </td>

                  </tr>

                ))

              ))}

            </tbody>

          </table>

        </div>

      </div>

    </div>

  );

}