import { useEffect, useState } from "react";
import axios from "../utils/axiosConfig";

function CustomerManagement() {

  const [customers, setCustomers] = useState([]);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");

  const [editingId, setEditingId] = useState(null);

  /* ================= LOAD DATA ================= */

  const loadData = async () => {

    try {

      const res = await axios.get("/customers");

      setCustomers(res.data);

    } catch (error) {

      console.error("Lỗi load khách hàng:", error);

      alert("Không tải được danh sách khách hàng");

    }

  };

  useEffect(() => {

    loadData();

  }, []);

  /* ================= CREATE / UPDATE ================= */

  const handleSave = async () => {

    if (!name || !phone) {

      alert("Vui lòng nhập đủ thông tin");

      return;

    }

    try {

      const payload = {
        name,
        phone,
        address,
      };

      if (editingId) {

        await axios.put(`/customers/${editingId}`, payload);

      } else {

        await axios.post("/customers", payload);

      }

      resetForm();

      loadData();

    } catch (error) {

      console.error("Lỗi lưu khách hàng:", error);

      alert("Không thể lưu khách hàng");

    }

  };

  /* ================= DELETE ================= */

  const handleDelete = async (id) => {

    if (!window.confirm("Xóa khách hàng này?")) return;

    try {

      await axios.delete(`/customers/${id}`);

      loadData();

    } catch (error) {

      console.error("Lỗi xóa:", error);

      alert("Không thể xóa khách hàng");

    }

  };

  /* ================= EDIT ================= */

  const handleEdit = (c) => {

    setEditingId(c._id);

    setName(c.name);

    setPhone(c.phone);

    setAddress(c.address || "");

  };

  const resetForm = () => {

    setEditingId(null);

    setName("");

    setPhone("");

    setAddress("");

  };

  return (

    <div style={{ padding: 20 }}>

      <h2>👤 Quản lý khách hàng</h2>

      {/* ===== FORM ===== */}

      <div style={{ marginBottom: 12 }}>

        <input
          placeholder="Tên khách hàng"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          placeholder="Số điện thoại"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          style={{ marginLeft: 8 }}
        />

        <input
          placeholder="Địa chỉ"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          style={{ marginLeft: 8 }}
        />

        <button onClick={handleSave} style={{ marginLeft: 8 }}>

          {editingId ? "Cập nhật" : "Thêm khách hàng"}

        </button>

        {editingId && (

          <button onClick={resetForm} style={{ marginLeft: 4 }}>
            Hủy
          </button>

        )}

      </div>

      <hr />

      {/* ===== CUSTOMER LIST ===== */}

      <ul>

        {customers.length === 0 ? (

          <p>Chưa có khách hàng</p>

        ) : (

          customers.map((c) => (

            <li key={c._id}>

              {c.name} - {c.phone} - {c.address}

              <button
                style={{ marginLeft: 8 }}
                onClick={() => handleEdit(c)}
              >
                Sửa
              </button>

              <button
                style={{ marginLeft: 4 }}
                onClick={() => handleDelete(c._id)}
              >
                Xóa
              </button>

            </li>

          ))

        )}

      </ul>

    </div>

  );

}

export default CustomerManagement;