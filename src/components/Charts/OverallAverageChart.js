import React from "react";

const OverallAverageChart = ({ averageRating }) => {
  const percentage = (averageRating / 5) * 100; 

  return (
    <div className="card p-3 shadow-sm" style={{ height: "250px" }}>
      <h6 className="mb-3">Overall Average Rating</h6>
      <div
        className="d-flex justify-content-center align-items-center"
        style={{ height: "100%" }}
      >
        <svg viewBox="0 0 36 18" width="90%" height="90%">
          
          <path
            d="M2,18 A16,16 0 0,1 34,18"
            fill="none"
            stroke="#CDEAE2"  
            strokeWidth="2"
          />
          
          <path
            d="M2,18 A16,16 0 0,1 34,18"
            fill="none"
            stroke="#287F71"   
            strokeWidth="2"    
            strokeDasharray={`${(percentage / 100) * 50} 50`}
          />
         
          <text
            x="18"
            y="14"
            textAnchor="middle"
            fontSize="4.5"     
            fill="#287F71"     
            fontWeight="600"
          >
            {averageRating}
          </text>
        </svg>
      </div>
    </div>
  );
};

export default OverallAverageChart;
