import React, { useEffect, useState } from "react";
import axios from "axios";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 10;

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get("https://fakestoreapi.com/products");
        setProducts(res.data);
        setLoading(false);
      } catch (err) {
        setError("Failed to fetch products");
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  const filteredProducts = products.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  // Pagination logic
  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = filteredProducts.slice(
    indexOfFirstProduct,
    indexOfLastProduct
  );
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

  const handlePageChange = (pageNumber) => setCurrentPage(pageNumber);

  return (
    <div className="px-4">
      {/* Search bar */}
      <div className="input-group mt-3 mb-3" style={{ maxWidth: "600px" }}>
        <span className="input-group-text bg-white border-end-0">
          <i className="bi bi-search"></i>
        </span>
        <input
          type="text"
          className="form-control border-start-0"
          placeholder="Search for your products..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setCurrentPage(1); 
          }}
          style={{ borderRadius: "0 8px 8px 0" }}
        />
      </div>

      {/* Card container */}
      <div
        className="card shadow-sm"
        style={{
          borderRadius: "15px",
          overflowX: "auto",
        }}
      >
        <div className="card-body">
          <h5 className="mb-3 fw-bold">Products List</h5>
          <table
            className="table align-middle"
            style={{
              borderCollapse: "separate",
              borderSpacing: "0 10px",
              width: "100%",
            }}
          >
            <thead>
              <tr style={{ color: "#6c757d", fontSize: "14px" }}>
                <th>Title</th>
                <th>Category</th>
                <th>Price</th>
                <th>Rating</th>
              </tr>
            </thead>
            <tbody>
              {currentProducts.map((p, i) => (
                <tr
                  key={p.id}
                  style={{
                    background: "#fff",
                    boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
                    borderRadius: "10px",
                    fontSize:"14px"
                  }}
                  className="mb-2"
                >
                  <td className="fw-semibold">{p.title}</td>
                  <td>{p.category}</td>
                  <td className="fw-bold text-success">${p.price}</td>
                  <td
                    className="fw-bold"
                  >
                    {p.rating.rate}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Pagination */}
          <nav>
            <ul className="pagination justify-content-center mt-3">
              {Array.from({ length: totalPages }, (_, i) => (
                <li
                  key={i + 1}
                  className="page-item"
                  style={{
                    backgroundColor: currentPage === i + 1 ? "#287F71" : "transparent", 
                    borderRadius: "5px",
                    margin: "0 3px",
                  }}
                >
                  <button
                    className="page-link"
                    style={{
                      color: currentPage === i + 1 ? "#fff" : "#287F71", 
                      border: "none",
                      backgroundColor: "transparent",
                    }}
                    onClick={() => handlePageChange(i + 1)}
                  >
                    {i + 1}
                  </button>
                </li>
              ))}
            </ul>

          </nav>
        </div>
      </div>
    </div>
  );
};

export default Products;
