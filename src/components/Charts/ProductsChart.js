import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const ProductsChart = ({ data }) => {

  const formatCategory = (label) => {
    return label.split(" ")[0]; 
  };

  return (
    <div className="card p-3 shadow-sm" style={{ height: "270px" }}>
      <h6 className="mb-3">Products per Category</h6>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis
            dataKey="category"
            tickFormatter={formatCategory} 
            tick={{ fontSize: 10 }} 
          />
          <YAxis />
          <Tooltip />
          <Bar dataKey="count" fill="#378b7dff" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ProductsChart;

