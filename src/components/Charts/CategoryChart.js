import React from "react";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

const COLORS = ["#0088FE", "#00C49F", "#FFBB26", "#FF8042"];

const CategoryChart = ({ data }) => {
  return (
    <div className="card p-3 shadow-sm" style={{ height: "250px" }}>
      <h6 className="mb-3">Category Distribution</h6>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie data={data} dataKey="count" nameKey="category" outerRadius={65} label>
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              backgroundColor: "#fff", 
              borderRadius: "8px",
              color: "#287F71", 
              padding: "8px 10px",
            }}
            itemStyle={{
              color: "#287F71", 
              fontSize: "12px",
              fontWeight: "500",
            }}
            labelStyle={{
              color: "#287F71", 
              fontWeight: "bold",
              fontSize: "13px",
            }}
          />


        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default CategoryChart;
