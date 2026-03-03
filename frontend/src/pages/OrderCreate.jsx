import { useEffect, useState } from "react";
import axios from "axios";

function OrderCreate() {
  const [materials, setMaterials] = useState([]);
  const [selectedMaterial, setSelectedMaterial] = useState("");
  const [quantity, setQuantity] = useState(1);

  const [customer, setCustomer] = useState({
    name: "",
    phone: "",
    address: "",
  });

  const [orderItems, setOrderItems] = useState([]);
  const [createdDate] = useState(new Date().toLocaleString());

  useEffect(() => {
    fetchMaterials();
  }, []);

  const fetchMaterials = async () => {
    const res = await axios.get("http://localhost:5000/api/materials");
    setMaterials(res.data);
  };

  // Thêm vật liệu vào hóa đơn
  const handleAddItem = () => {
    const material = materials.find((m) => m._id === selectedMaterial);
    if (!material) return;

    const item = {
      materialId: material._id,
      name: material.name,
      price: material.price,
      quantity: quantity,
      total: material.price * quantity,
    };

    setOrderItems([...orderItems, item]);
  };

  // Xóa vật liệu khỏi hóa đơn
  const handleDeleteItem = (index) => {
    const newItems = [...orderItems];
    newItems.splice(index, 1);
    setOrderItems(newItems);
  };

  // Tổng tiền
  const totalAmount = orderItems.reduce((sum, item) => sum + item.total, 0);

  // Lưu hóa đơn
  const handleSaveOrder = async () => {
    const orderData = {
      customer,
      items: orderItems,
      totalAmount,
    };

    await axios.post("http://localhost:5000/api/orders", orderData);
    alert("Tạo hóa đơn thành công!");
  };

  return (
    <div style={{ display: "flex", gap: "30px" }}>
      {/* FORM BÊN TRÁI */}
      <div style={{ width: "50%" }}>
        <h2>Tạo hóa đơn</h2>

        <h3>Thông tin khách hàng</h3>
        <input
          placeholder="Tên khách hàng"
          value={customer.name}
          onChange={(e) => setCustomer({ ...customer, name: e.target.value })}
        />
        <br />
        <input
          placeholder="Số điện thoại"
          value={customer.phone}
          onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
        />
        <br />
        <input
          placeholder="Địa chỉ"
          value={customer.address}
          onChange={(e) =>
            setCustomer({ ...customer, address: e.target.value })
          }
        />

        <h3>Chọn vật liệu</h3>
        <select onChange={(e) => setSelectedMaterial(e.target.value)}>
          <option value="">-- Chọn vật liệu --</option>
          {materials.map((m) => (
            <option key={m._id} value={m._id}>
              {m.name} - {m.price} VND
            </option>
          ))}
        </select>

        <input
          type="number"
          min="1"
          value={quantity}
          onChange={(e) => setQuantity(Number(e.target.value))}
        />

        <button onClick={handleAddItem}>Thêm vào hóa đơn</button>

        <br />
        <br />
        <button onClick={handleSaveOrder}>Lưu hóa đơn</button>
      </div>

      {/* HÓA ĐƠN BÊN PHẢI */}
      <div
        style={{
          width: "50%",
          border: "1px solid gray",
          padding: "15px",
        }}
      >
        <h3>HÓA ĐƠN</h3>
        <p>
          <b>Ngày tạo:</b> {createdDate}
        </p>

        <p>
          <b>Khách hàng:</b> {customer.name}
        </p>
        <p>
          <b>SĐT:</b> {customer.phone}
        </p>
        <p>
          <b>Địa chỉ:</b> {customer.address}
        </p>

        <hr />

        {orderItems.map((item, index) => (
          <div key={index}>
            <p>
              {item.name} | SL: {item.quantity} | Giá: {item.price} | Tổng:{" "}
              {item.total}
              <button onClick={() => handleDeleteItem(index)}>Xóa</button>
            </p>
          </div>
        ))}

        <hr />
        <h3>Tổng tiền: {totalAmount} VND</h3>
      </div>
    </div>
  );
}

export default OrderCreate;
