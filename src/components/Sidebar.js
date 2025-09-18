import React from "react";
import { FaChartPie, FaBox, FaThList, FaDollarSign, FaStar } from "react-icons/fa";

const Sidebar = () => {
  return (
    <div
      className="d-none d-md-flex flex-column p-3"
      style={{
        width: "240px",
        height: "calc(100vh - 60px)", 
        background: "#f8f9fa",
        position: "fixed",
        top: "60px", 
        left: 0,
        justifyContent: "space-between",
      }}
    >
      {/* Sidebar Topics */}
      <ul className="nav flex-column">
        <li className="nav-item mb-3">
          <a href="#overview" className="nav-link fw-semibold" style={{color:"#287F71"}} >
            <FaChartPie className="me-2" style={{color:"#287F71"}} /> Overview
          </a>
        </li>
        <li className="nav-item mb-3">
          <a href="#total-products" className="nav-link text-dark">
            <FaBox className="me-2" /> Total Products
          </a>
        </li>
        <li className="nav-item mb-3">
          <a href="#total-categories" className="nav-link text-dark">
            <FaThList className="me-2" /> Total Categories
          </a>
        </li>
        <li className="nav-item mb-3">
          <a href="#average-price" className="nav-link text-dark">
            <FaDollarSign className="me-2" /> Average Price
          </a>
        </li>
        <li className="nav-item mb-3">
          <a href="#average-rating" className="nav-link text-dark">
            <FaStar className="me-2" /> Average Rating
          </a>
        </li>
      </ul>
      <div
        className="p-2 text-white"
        style={{
          backgroundColor: "#287F71",
          borderRadius: "8px",
          textAlign: "center",
        }}
      >
        <h6>Tip</h6>
        <p style={{ fontSize: "14px", margin: "0 0 10px 0" }}>
          Check your KPI trends here for quick insights!
        </p>
        <button
          style={{
            backgroundColor: "#EB862A",
            border: "none",
            color: "#fff",
            padding: "8px",
            borderRadius: "6px",
            cursor: "pointer",
            fontWeight: "400",
            fontSize:"15px"
          }}
          onClick={() => alert("Redirecting to insights...")}
        >
          View Insights
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
