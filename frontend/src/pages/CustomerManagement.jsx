import { useEffect, useState } from "react";
import api from "../services/api";

function CustomerManagement() {
  const [customers, setCustomers] = useState([]);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");

  // =============================
  // LOAD DATA
  // =============================
  const loadData = async () => {
    try {
      const res = await api.get("/customers");
      setCustomers(res.data);
    } catch (error) {
      console.error("Lỗi load khách hàng:", error);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // =============================
  // CREATE
  // =============================
  const handleCreate = async () => {
    try {
      if (!name || !phone) {
        alert("Vui lòng nhập đủ thông tin");
        return;
      }

      await api.post("/customers", {
        name,
        phone,
        address,
      });

      setName("");
      setPhone("");
      setAddress("");

      loadData();
    } catch (error) {
      console.error("Lỗi thêm khách hàng:", error);
      alert("Bạn có thể chưa đăng nhập hoặc không phải admin");
    }
  };

  // =============================
  // DELETE
  // =============================
  const handleDelete = async (id) => {
    try {
      await api.delete(`/customers/${id}`);
      loadData();
    } catch (error) {
      console.error("Lỗi xóa:", error);
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Quản lý khách hàng</h2>

      <input
        placeholder="Tên khách hàng"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        placeholder="Số điện thoại"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
      />

      <input
        placeholder="Địa chỉ"
        value={address}
        onChange={(e) => setAddress(e.target.value)}
      />

      <button onClick={handleCreate}>Thêm khách hàng</button>

      <hr />

      <ul>
        {customers.map((c) => (
          <li key={c._id}>
            {c.name} - {c.phone} - {c.address}
            <button onClick={() => handleDelete(c._id)}>Xóa</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default CustomerManagement;
