import { useEffect, useState } from "react";
import api from "../../utils/axiosConfig";

function WarehouseMaterials() {
  const [materials, setMaterials] = useState([]);

  const fetchData = async () => {
    const res = await api.get("/materials");
    setMaterials(res.data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h2>🧱 Danh sách vật liệu (Kho)</h2>

      <table border="1" cellPadding="8" width="100%">
        <thead>
          <tr>
            <th>Tên</th>
            <th>Danh mục</th>
            <th>Tồn kho</th>
            <th>Cảnh báo</th>
          </tr>
        </thead>

        <tbody>
          {materials.map((m) => (
            <tr key={m._id}>
              <td>{m.name}</td>
              <td>{m.category?.name}</td>
              <td>{m.quantity}</td>

              <td>
                {m.quantity < 10 ? (
                  <span style={{ color: "red" }}>⚠️ Cảnh báo</span>
                ) : (
                  "OK"
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default WarehouseMaterials;
