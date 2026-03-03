import { useEffect, useState } from "react";
import api from "../services/api";

export default function ImportPage() {
  const [materials, setMaterials] = useState([]);
  const [imports, setImports] = useState([]);
  const [form, setForm] = useState({
    material: "",
    quantity: "",
    price: "",
  });

  const fetchMaterials = async () => {
    const res = await api.get("/materials");
    setMaterials(res.data);
  };

  const fetchImports = async () => {
    const res = await api.get("/imports");
    setImports(res.data);
  };

  useEffect(() => {
    fetchMaterials();
    fetchImports();
  }, []);

  const handleSubmit = async () => {
    await api.post("/imports", {
      ...form,
      quantity: Number(form.quantity),
      price: Number(form.price),
    });

    setForm({ material: "", quantity: "", price: "" });
    fetchImports();
    alert("Nhập kho thành công");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Quản lý nhập kho</h2>

      <select
        value={form.material}
        onChange={(e) => setForm({ ...form, material: e.target.value })}
      >
        <option value="">Chọn vật liệu</option>
        {materials.map((m) => (
          <option key={m._id} value={m._id}>
            {m.name}
          </option>
        ))}
      </select>

      <input
        placeholder="Số lượng"
        value={form.quantity}
        onChange={(e) => setForm({ ...form, quantity: e.target.value })}
      />

      <input
        placeholder="Giá nhập"
        value={form.price}
        onChange={(e) => setForm({ ...form, price: e.target.value })}
      />

      <button onClick={handleSubmit}>Tạo hóa đơn nhập</button>

      <hr />

      <table border="1" cellPadding="5">
        <thead>
          <tr>
            <th>Vật liệu</th>
            <th>Số lượng</th>
            <th>Giá</th>
            <th>Tổng</th>
          </tr>
        </thead>
        <tbody>
          {imports.map((i) => (
            <tr key={i._id}>
              <td>{i.material?.name}</td>
              <td>{i.quantity}</td>
              <td>{i.price}</td>
              <td>{i.total}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
