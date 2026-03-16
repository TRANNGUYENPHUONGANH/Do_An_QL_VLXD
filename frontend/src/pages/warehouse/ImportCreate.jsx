import { useState, useEffect } from "react";
import axios from "../../utils/axiosConfig";

function ImportCreate() {
  const [categories, setCategories] = useState([]);
  const [materials, setMaterials] = useState([]);
  const [filteredMaterials, setFilteredMaterials] = useState([]);

  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedMaterial, setSelectedMaterial] = useState("");

  const [quantity, setQuantity] = useState("");
  const [price, setPrice] = useState("");

  const [items, setItems] = useState([]);
  const [imports, setImports] = useState([]);

  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    fetchData();
    fetchImports();
  }, []);

  const fetchData = async () => {
    const catRes = await axios.get("/categories");
    const matRes = await axios.get("/products");

    setCategories(catRes.data);
    setMaterials(matRes.data);
    setFilteredMaterials(matRes.data);
  };

  const fetchImports = async () => {
    const res = await axios.get("/imports");

    const myImports = res.data.filter((imp) => {
      const createdById =
        typeof imp.createdBy === "object" ? imp.createdBy._id : imp.createdBy;

      return createdById === user?.id;
    });

    setImports(myImports);
  };

  useEffect(() => {
    if (!selectedCategory) {
      setFilteredMaterials(materials);
      return;
    }

    const filtered = materials.filter(
      (m) =>
        m.category === selectedCategory || m.category?._id === selectedCategory,
    );

    setFilteredMaterials(filtered);
  }, [selectedCategory, materials]);

  const addItem = () => {
    if (!selectedMaterial || !quantity || !price) {
      alert("Vui lòng nhập đủ thông tin");
      return;
    }

    const material = materials.find((m) => m._id === selectedMaterial);

    const newItem = {
      materialId: material._id,
      name: material.name,
      quantity: Number(quantity),
      price: Number(price),
      total: Number(quantity) * Number(price),
    };

    setItems([...items, newItem]);

    setQuantity("");
    setPrice("");
  };

  const removeItem = (index) => {
    const updated = items.filter((_, i) => i !== index);
    setItems(updated);
  };

  const totalAmount = items.reduce((sum, item) => sum + item.total, 0);

  const submitImport = async () => {
    if (items.length === 0) {
      alert("Chưa có vật liệu");
      return;
    }

    await axios.post("/imports", {
      items: items.map((i) => ({
        material: i.materialId,
        quantity: i.quantity,
        price: i.price,
      })),
    });

    alert("Tạo phiếu nhập thành công");

    setItems([]);
    fetchImports();
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "pending":
        return "#f59e0b";
      case "approved":
        return "#10b981";
      case "rejected":
        return "#ef4444";
      default:
        return "#6b7280";
    }
  };

  return (
    <div style={page}>
      <h1 style={title}>📦 Tạo phiếu nhập kho</h1>

      {/* FORM */}

      <div style={card}>
        <div style={formRow}>
          <select
            style={input}
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            <option value="">Chọn danh mục</option>
            {categories.map((c) => (
              <option key={c._id} value={c._id}>
                {c.name}
              </option>
            ))}
          </select>

          <select
            style={input}
            value={selectedMaterial}
            onChange={(e) => setSelectedMaterial(e.target.value)}
          >
            <option value="">Chọn vật liệu</option>

            {filteredMaterials.map((m) => (
              <option key={m._id} value={m._id}>
                {m.name}
              </option>
            ))}
          </select>

          <input
            style={input}
            type="number"
            placeholder="Số lượng"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
          />

          <input
            style={input}
            type="number"
            placeholder="Giá nhập"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />

          <button style={addButton} onClick={addItem}>
            + Thêm
          </button>
        </div>
      </div>

      {/* ITEMS */}

      <div style={card}>
        <h3>Danh sách vật liệu</h3>

        <table style={table}>
          <thead>
            <tr>
              <th>Vật liệu</th>
              <th>Số lượng</th>
              <th>Giá</th>
              <th>Tổng</th>
              <th>Xóa</th>
            </tr>
          </thead>

          <tbody>
            {items.map((item, index) => (
              <tr key={index}>
                <td>{item.name}</td>
                <td>{item.quantity}</td>
                <td>{item.price}</td>
                <td>{item.total.toLocaleString()} đ</td>

                <td>
                  <button
                    style={deleteButton}
                    onClick={() => removeItem(index)}
                  >
                    X
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <h2 style={total}>Tổng tiền: {totalAmount.toLocaleString()} đ</h2>

        <button style={submitButton} onClick={submitImport}>
          Gửi duyệt
        </button>
      </div>

      {/* IMPORT LIST */}

      <div style={card}>
        <h2>📑 Phiếu nhập đã gửi</h2>

        <table style={table}>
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
            {imports.length === 0 ? (
              <tr>
                <td colSpan="7">Chưa có phiếu nhập</td>
              </tr>
            ) : (
              imports.map((imp) =>
                imp.items?.map((item, index) => (
                  <tr key={imp._id + index}>
                    <td>{imp._id}</td>
                    <td>{item.material?.name}</td>
                    <td>{item.quantity}</td>
                    <td>{item.price}</td>

                    <td>{(item.quantity * item.price).toLocaleString()} đ</td>

                    <td
                      style={{
                        color: getStatusColor(imp.status),
                        fontWeight: "bold",
                      }}
                    >
                      {imp.status}
                    </td>

                    <td>{new Date(imp.createdAt).toLocaleString()}</td>
                  </tr>
                )),
              )
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ================= STYLE ================= */

const page = {
  background: "#f0f7ff",
  minHeight: "100vh",
  padding: "30px",
};

const title = {
  color: "#1e3a8a",
  marginBottom: "20px",
};

const card = {
  background: "white",
  padding: "20px",
  borderRadius: "12px",
  marginBottom: "25px",
  boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
};

const formRow = {
  display: "flex",
  gap: "10px",
  flexWrap: "wrap",
};

const input = {
  padding: "8px",
  borderRadius: "6px",
  border: "1px solid #ccc",
};

const addButton = {
  background: "#2563eb",
  color: "white",
  border: "none",
  padding: "8px 15px",
  borderRadius: "6px",
  cursor: "pointer",
};

const submitButton = {
  marginTop: "15px",
  background: "#10b981",
  color: "white",
  border: "none",
  padding: "10px 20px",
  borderRadius: "6px",
};

const deleteButton = {
  background: "#ef4444",
  color: "white",
  border: "none",
  padding: "5px 10px",
  borderRadius: "5px",
};

const total = {
  marginTop: "15px",
  color: "#2563eb",
};

const table = {
  width: "100%",
  borderCollapse: "collapse",
};

export default ImportCreate;
