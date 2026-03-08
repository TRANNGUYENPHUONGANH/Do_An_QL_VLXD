import { useEffect, useState } from "react";
import axios from "../utils/axiosConfig";

function InventoryPage() {

  const [products, setProducts] = useState([]);

  useEffect(() => {
    const loadProducts = async () => {
      const res = await axios.get("/products");
      setProducts(res.data);
    };

    loadProducts();
  }, []);

  return (
    <div>
      <h1>Tồn kho vật liệu</h1>

      <table border="1">
        <thead>
          <tr>
            <th>Vật liệu</th>
            <th>Giá</th>
            <th>Số lượng</th>
          </tr>
        </thead>

        <tbody>
          {products.map((p) => (
            <tr key={p._id}>
              <td>{p.name}</td>
              <td>{p.price}</td>
              <td>{p.quantity}</td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  );
}

export default InventoryPage;