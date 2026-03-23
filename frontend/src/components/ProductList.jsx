import { useEffect, useState, useContext } from "react";
import { Link } from "react-router-dom";
import api from "../api/axiosClient";
import { AuthContext } from "../context/AuthContext";
import { CartContext } from "../context/CartContext";

function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const { user } = useContext(AuthContext);
  const { addToCart } = useContext(CartContext);
  const fetchProducts = async () => {
    setLoading(true);
    try {
      const res = await api.get(
        `/products?search=${search}&category=${category}`,
      );
      setProducts(res.data);
      setError("");
    } catch (err) {
      setError("Lỗi khi tải danh sách sản phẩm");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      fetchProducts();
    }, 500);
    return () => clearTimeout(delayDebounceFn);
  }, [search, category]);

  const handleDelete = async (id) => {
    if (window.confirm("Bạn có chắc chắn muốn xóa sản phẩm này?")) {
      try {
        await api.delete(`/products/${id}`);
        fetchProducts();
      } catch (err) {
        alert("Lỗi khi xóa sản phẩm");
      }
    }
  };
  const totalProducts = products.length;
  const totalInventoryValue = products.reduce(
    (sum, p) => sum + p.price * p.stock,
    0,
  );

  return (
    <div>
      <div
        className="header"
        style={{ borderBottom: "2px solid #eee", paddingBottom: "10px" }}
      >
        <div>
          <h2>Danh sách sản phẩm</h2>
          <p style={{ color: "#555", margin: 0 }}>
            Đang hiển thị: <strong>{totalProducts}</strong> sản phẩm | Tổng kho:{" "}
            <strong>${totalInventoryValue.toLocaleString()}</strong>
          </p>
        </div>
        {user?.role === "admin" && (
          <Link to="/add" className="btn btn-primary">
            + Thêm mới
          </Link>
        )}
      </div>

      <div className="filters" style={{ marginTop: "20px" }}>
        <input
          type="text"
          placeholder="Tìm kiếm"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="">Tất cả danh mục</option>
          <option value="Phone">Phone</option>
          <option value="Laptop">Laptop</option>
          <option value="Tablet">Tablet</option>
          <option value="Audio">Audio</option>
          <option value="Accessories">Accessories</option>
        </select>
      </div>

      {error && <div className="error">{error}</div>}
      {loading ? (
        <div className="loading">Đang tải dữ liệu...</div>
      ) : (
        <div className="grid">
          {products.length === 0 ? <p>Không tìm thấy sản phẩm nào.</p> : null}
          {products.map((p) => (
            <div key={p._id} className="card" style={{ position: "relative" }}>
              {p.stock === 0 && (
                <span
                  style={{
                    position: "absolute",
                    top: 10,
                    right: 10,
                    background: "red",
                    color: "white",
                    padding: "5px 10px",
                    borderRadius: "4px",
                    fontSize: "12px",
                    fontWeight: "bold",
                  }}
                >
                  HẾT HÀNG
                </span>
              )}
              {p.stock > 0 && p.stock <= 5 && (
                <span
                  style={{
                    position: "absolute",
                    top: 10,
                    right: 10,
                    background: "orange",
                    color: "white",
                    padding: "5px 10px",
                    borderRadius: "4px",
                    fontSize: "12px",
                    fontWeight: "bold",
                  }}
                >
                  SẮP HẾT
                </span>
              )}

              <img src={p.image} alt={p.name} />
              <h3>{p.name}</h3>
              <h4 style={{ color: "#28a745", margin: "10px 0" }}>
                ${p.price.toLocaleString()}
              </h4>
              <p style={{ color: "#666", fontSize: "14px" }}>
                Kho: {p.stock} | Loại: {p.category}
              </p>

              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  gap: "10px",
                  marginTop: "15px",
                }}
              >
                <Link to={`/detail/${p._id}`} className="btn btn-primary">
                  Xem
                </Link>
                {user?.role === "admin" ? (
                  <>
                    <Link to={`/edit/${p._id}`} className="btn btn-edit">
                      Sửa
                    </Link>
                    <button
                      onClick={() => handleDelete(p._id)}
                      className="btn btn-danger"
                    >
                      Xóa
                    </button>
                  </>
                ) : (
                  <button className="btn btn-edit" onClick={() => addToCart(p)}>
                    Thêm vào giỏ
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ProductList;
