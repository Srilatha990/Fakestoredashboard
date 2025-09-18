import React from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const AveragePriceChart = ({ data }) => {
  return (
    <div className="card p-3 shadow-sm" style={{ height: "270px" }}>
      <h6 className="mb-3">Average Price per Category</h6>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="category"  tick={{ fontSize: 12, fill: "#333" }}/>
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="avgPrice" stroke="#287F71" strokeWidth={1} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default AveragePriceChart;
