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

  /* ================= LOAD DATA ================= */

  useEffect(() => {
    fetchData();
    fetchImports();
  }, []);

  const fetchData = async () => {
    try {

      const catRes = await axios.get("/categories");
      const matRes = await axios.get("/products");

      setCategories(catRes.data);
      setMaterials(matRes.data);
      setFilteredMaterials(matRes.data);

    } catch (err) {

      console.log(err);
      alert("Lỗi load dữ liệu");

    }
  };

  /* ================= LOAD IMPORTS ================= */

  const fetchImports = async () => {
    try {

      const res = await axios.get("/imports");

      const myImports = res.data.filter((imp) => {

        const createdById =
          typeof imp.createdBy === "object"
            ? imp.createdBy._id
            : imp.createdBy;

        return createdById === user?.id;

      });

      setImports(myImports);

    } catch (err) {

      console.log("Load imports error:", err);

    }
  };
  /* ================= FILTER MATERIAL ================= */

  useEffect(() => {

    if (!selectedCategory) {
      setFilteredMaterials(materials);
      return;
    }

    const filtered = materials.filter(
      (m) =>
        m.category === selectedCategory ||
        m.category?._id === selectedCategory
    );

    setFilteredMaterials(filtered);

  }, [selectedCategory, materials]);

  /* ================= ADD ITEM ================= */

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

  /* ================= REMOVE ITEM ================= */

  const removeItem = (index) => {

    const updated = items.filter((_, i) => i !== index);
    setItems(updated);

  };

  /* ================= TOTAL ================= */

  const totalAmount = items.reduce((sum, item) => sum + item.total, 0);

  /* ================= SUBMIT IMPORT ================= */

  const submitImport = async () => {

    if (items.length === 0) {
      alert("Chưa có vật liệu");
      return;
    }

    try {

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

    } catch (err) {

      console.error(err);
      alert("Lỗi tạo phiếu nhập");

    }
  };

  /* ================= STATUS COLOR ================= */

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

      <h1>Tạo phiếu nhập kho</h1>

      {/* FORM */}

      <div style={{ display: "flex", gap: 10, marginBottom: 20 }}>

        <select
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
          type="number"
          placeholder="Số lượng"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
        />

        <input
          type="number"
          placeholder="Giá nhập"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />

        <button onClick={addItem}>
          Thêm
        </button>

      </div>

      {/* TABLE ITEMS */}

      <h3>Danh sách vật liệu trong phiếu</h3>

      <table border="1" cellPadding="10" style={{ width: "100%" }}>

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
                  onClick={() => removeItem(index)}
                  style={{ color: "red" }}
                >
                  X
                </button>
              </td>

            </tr>

          ))}

        </tbody>

      </table>

      <h2 style={{ marginTop: 20 }}>
        Tổng tiền: {totalAmount.toLocaleString()} đ
      </h2>

      <button
        onClick={submitImport}
        style={{
          marginTop: 20,
          padding: "10px 20px",
          background: "green",
          color: "white",
          border: "none",
        }}
      >
        Gửi duyệt
      </button>

      {/* IMPORT LIST */}

      <h2 style={{ marginTop: 50 }}>Danh sách phiếu đã gửi</h2>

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

          {imports.length === 0 ? (

            <tr>
              <td colSpan="7">Chưa có phiếu nhập</td>
            </tr>

          ) : (

            imports.map((imp) => (

              imp.items?.map((item, index) => (

                <tr key={imp._id + index}>

                  <td>{imp._id}</td>

                  <td>{item.material?.name}</td>

                  <td>{item.quantity}</td>

                  <td>{item.price}</td>

                  <td>{(item.quantity * item.price).toLocaleString()} đ</td>

                  <td style={{
                    color: getStatusColor(imp.status),
                    fontWeight: "bold"
                  }}>
                    {imp.status}
                  </td>

                  <td>
                    {new Date(imp.createdAt).toLocaleString()}
                  </td>

                </tr>

              ))

            ))

          )}

        </tbody>

      </table>

    </div>

  );
}

export default ImportCreate;