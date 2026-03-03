import { useEffect, useState } from "react";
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

  // ================= LOAD DATA =================
  useEffect(() => {
    const fetchData = async () => {
      try {
        const catRes = await axios.get("/categories");
        const matRes = await axios.get("/materials");

        setCategories(catRes.data);
        setMaterials(matRes.data);
      } catch (err) {
        console.log(err);
        alert("Lỗi load dữ liệu");
      }
    };

    fetchData();
  }, []);

  // ================= FILTER MATERIAL =================
  useEffect(() => {
    console.log("selectedCategory:", selectedCategory);
    console.log("materials:", materials);

    const filtered = materials.filter(
      (m) => m.category?._id === selectedCategory,
    );

    console.log("filtered:", filtered);

    setFilteredMaterials(filtered);
  }, [selectedCategory, materials]);

  // ================= ADD ITEM =================
  const addItem = () => {
    if (!selectedMaterial || !quantity || !price) return;

    const materialObj = materials.find((m) => m._id === selectedMaterial);

    setItems([
      ...items,
      {
        material: selectedMaterial,
        materialName: materialObj?.name,
        quantity: Number(quantity),
        price: Number(price),
      },
    ]);

    setQuantity("");
    setPrice("");
  };

  // ================= SUBMIT =================
  const submitImport = async () => {
    try {
      await axios.post("/imports", { items });

      alert("Tạo phiếu thành công (đang chờ duyệt)");
      setItems([]);
    } catch (err) {
      alert("Lỗi tạo phiếu");
    }
  };

  return (
    <div>
      <h2>Tạo phiếu nhập kho</h2>

      {/* ===== Danh mục ===== */}
      <select
        value={selectedCategory}
        onChange={(e) => setSelectedCategory(e.target.value)}
      >
        <option value="">Chọn danh mục</option>
        {categories.map((cat) => (
          <option key={cat._id} value={cat._id}>
            {cat.name}
          </option>
        ))}
      </select>

      {/* ===== Vật liệu ===== */}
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

      <button onClick={addItem}>Thêm</button>

      <hr />

      <h3>Danh sách vật liệu trong phiếu:</h3>
      <ul>
        {items.map((item, index) => (
          <li key={index}>
            {item.materialName} - SL: {item.quantity} - Giá: {item.price}
          </li>
        ))}
      </ul>

      <button onClick={submitImport}>Gửi duyệt</button>
    </div>
  );
}

export default ImportCreate;
