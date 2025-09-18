import React from "react";
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
} from "recharts";

const AverageRatingChart = ({ data }) => {
  return (
    <div className="card p-3 shadow-sm" style={{ height: "250px" }}>
      <h6 className="mb-3">Average Rating per Category</h6>
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart
          data={data}
          margin={{ top: 20, right: 40, bottom: 20, left: 40 }}
          outerRadius="100%"
        >
          <PolarGrid />
          <PolarAngleAxis
            dataKey="category"
            tick={{ fontSize: 12, width: 80, wordWrap: "break-word" }}
          />
          <PolarRadiusAxis angle={30} domain={[0, 5]}  />

          <Radar
            name="Rating"
            dataKey="avgRating"
            stroke="#287F71" 
            fill="#5EC4A4"   
            fillOpacity={0.6}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default AverageRatingChart;
