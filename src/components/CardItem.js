import React from "react";

const CardItem = ({ title, value, change }) => {
  const isPositive = change && change.startsWith("↑");

  return (
    <div className="card shadow-sm p-3 h-100" style={{ minHeight: 100 }}>
      <h6 className="text-muted mb-1">{title}</h6>
      <h5 className="fw-bold mb-2">{value}</h5>

      {change && (
        <div className="d-flex align-items-center">
          
          <span
            style={{
              backgroundColor: isPositive
                ? "rgba(40, 127, 113, 0.15)" 
                : "rgba(220, 53, 69, 0.15)", 
              color: isPositive ? "#287F71" : "#dc3545", 
              padding: "2px 6px",
              borderRadius: "4px",
              fontSize: "12px",
              fontWeight: "500",
            }}
          >
            {change}
          </span>

          
          <span className="text-muted ms-2" style={{ fontSize: 12 }}>
            from last month
          </span>
        </div>
      )}
    </div>
  );
};

export default CardItem;
