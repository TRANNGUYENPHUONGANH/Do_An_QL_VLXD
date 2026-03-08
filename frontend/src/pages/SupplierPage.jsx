import { useEffect, useState } from "react";
import axios from "../utils/axiosConfig";

export default function SupplierPage() {

  const [suppliers, setSuppliers] = useState([]);

  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
  });

  const [editId, setEditId] = useState(null);

  /* ================= LOAD SUPPLIERS ================= */

  const fetchSuppliers = async () => {

    try {

      const res = await axios.get("/suppliers");

      setSuppliers(res.data);

    } catch (err) {

      console.error("Lỗi load suppliers:", err);

      alert("Không tải được danh sách nhà cung cấp");

    }

  };

  useEffect(() => {

    fetchSuppliers();

  }, []);

  /* ================= CREATE / UPDATE ================= */

  const handleSubmit = async () => {

    if (!form.name || !form.phone) {

      alert("Vui lòng nhập đủ thông tin");

      return;

    }

    try {

      if (editId) {

        await axios.put(`/suppliers/${editId}`, form);

        alert("Cập nhật thành công");

      } else {

        await axios.post("/suppliers", form);

        alert("Thêm thành công");

      }

      resetForm();

      fetchSuppliers();

    } catch (err) {

      console.error("Lỗi lưu supplier:", err);

      alert("Không thể lưu nhà cung cấp");

    }

  };

  /* ================= EDIT ================= */

  const handleEdit = (supplier) => {

    setForm({
      name: supplier.name,
      phone: supplier.phone,
      address: supplier.address || "",
    });

    setEditId(supplier._id);

  };

  /* ================= DELETE ================= */

  const handleDelete = async (id) => {

    if (!window.confirm("Bạn có chắc muốn xóa?")) return;

    try {

      await axios.delete(`/suppliers/${id}`);

      fetchSuppliers();

    } catch (err) {

      console.error("Lỗi delete:", err);

      alert("Không thể xóa nhà cung cấp");

    }

  };

  /* ================= RESET FORM ================= */

  const resetForm = () => {

    setForm({
      name: "",
      phone: "",
      address: "",
    });

    setEditId(null);

  };

  return (

    <div style={{ padding: "20px" }}>

      <h2>🚚 Quản lý nhà cung cấp</h2>

      {/* FORM */}

      <div style={{ marginBottom: "20px" }}>

        <input
          placeholder="Tên nhà cung cấp"
          value={form.name}
          onChange={(e) =>
            setForm({ ...form, name: e.target.value })
          }
        />

        <input
          placeholder="Số điện thoại"
          value={form.phone}
          onChange={(e) =>
            setForm({ ...form, phone: e.target.value })
          }
          style={{ marginLeft: "10px" }}
        />

        <input
          placeholder="Địa chỉ"
          value={form.address}
          onChange={(e) =>
            setForm({ ...form, address: e.target.value })
          }
          style={{ marginLeft: "10px" }}
        />

        <button
          onClick={handleSubmit}
          style={{ marginLeft: "10px" }}
        >
          {editId ? "Cập nhật" : "Thêm"}
        </button>

        {editId && (

          <button
            onClick={resetForm}
            style={{ marginLeft: "5px" }}
          >
            Hủy
          </button>

        )}

      </div>

      <hr />

      {/* TABLE */}

      <table border="1" cellPadding="8" width="100%">

        <thead>

          <tr>

            <th>Tên</th>
            <th>SĐT</th>
            <th>Địa chỉ</th>
            <th>Hành động</th>

          </tr>

        </thead>

        <tbody>

          {suppliers.length === 0 ? (

            <tr>

              <td colSpan="4" style={{ textAlign: "center" }}>
                Chưa có nhà cung cấp
              </td>

            </tr>

          ) : (

            suppliers.map((s) => (

              <tr key={s._id}>

                <td>{s.name}</td>

                <td>{s.phone}</td>

                <td>{s.address}</td>

                <td>

                  <button onClick={() => handleEdit(s)}>
                    Sửa
                  </button>

                  <button
                    onClick={() => handleDelete(s._id)}
                    style={{ marginLeft: "5px" }}
                  >
                    Xóa
                  </button>

                </td>

              </tr>

            ))

          )}

        </tbody>

      </table>

    </div>

  );

}