import React from "react";
import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const location = useLocation();

  return (
    <nav
      className="d-flex justify-content-between align-items-center px-4 py-2 sticky-top"
      style={{
        borderBottom: "1px solid #dee2e6",
        background: "#fff",
        zIndex: 1030, 
      }}
    >
      <Link to="/" style={{ textDecoration: "none" }}>
        <h4 className="fw-bold m-0" style={{ color: "#287F71", cursor: "pointer" }}>
          FAKESTORE
        </h4>
      </Link>      <div className="d-flex gap-3">
        
        <Link
          to="/"
          className="btn"
          style={{
            background: location.pathname === "/" ? "#287F71" : "transparent",
            color: location.pathname === "/" ? "#fff" : "#287F71",
            border: `1px solid #287F71`,
            fontSize: "15px"
          }}
        >
          Dashboard
        </Link>

        
        <Link
          to="/products"
          className="btn"
          style={{
            background: location.pathname === "/products" ? "#287F71" : "transparent",
            color: location.pathname === "/products" ? "#fff" : "#287F71",
            border: `1px solid #287F71`,
            fontSize: "15px"
          }}
        >
          Products
        </Link>
      </div>

    </nav>
  );
};

export default Navbar;
