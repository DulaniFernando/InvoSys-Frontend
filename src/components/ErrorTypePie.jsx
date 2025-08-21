// frontend/src/components/ErrorTypePie.jsx

import React, { useState } from "react";
import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";

const COLORS = ["#93c5fd", "#fde68a"]; // Default colors for the pie chart slices
const HOVER_COLORS = ["#60a5fa", "#fcd34d"]; // Colors when a slice is hovered

const ErrorTypePie = ({ data }) => {
  // State to store error data
  const [hoveredIndex, setHoveredIndex] = useState(null); // State to track hovered slice

  // Custom Tooltip component for showing data on hover
  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div
          className="p-2 rounded-lg shadow-lg text-black"
          style={{
            backgroundColor: "white",
            border: "1px solid #000",
            fontSize: "12px",
            fontWeight: "bold",
            textAlign: "center",
            borderRadius: "0.5rem",
            padding: "0.2rem",
            opacity: "0.9",
            pointerEvents: "none",
          }}
        >
          <p className="mb-1">
            {payload[0].payload.name}: {payload[0].value}
          </p>
        </div>
      );
    }
    return null;
  };

  // Pie chart rendering with reusable label rendering logic
  const renderPieLabel = ({ name, percent, x, y, index }) => {
    const percentage = (percent * 100).toFixed(0); // Format the percentage value
    if (percentage === "0") return null; // Hide labels for 0% slices
    const isHovered = hoveredIndex === index; // Check if the slice is hovered
    return (
      <text
        x={x} // x-coordinate for label positioning
        y={y} // y-coordinate for label positioning
        fill={isHovered ? "black" : "#4b5563"} // Change text color on hover
        textAnchor="middle" // Center align the text horizontally
        dominantBaseline="central" // Center align the text vertically
        fontSize="12" // Font size of the label
        fontWeight={isHovered ? "bolder" : "bold"} // Bolder text when hovered
      >
        <tspan x={x} dy="-0.5em">
          {name}
        </tspan>{" "}
        {/* First line with name */}
        <tspan x={x} dy="1.2em">
          {percentage}%
        </tspan>{" "}
        {/* Second line with percentage */}
      </text>
    );
  };

  // Check if data is empty or has no valid entries for errors
  const hasData = data && data.some((entry) => entry.value > 0); // Check if there's data with value greater than 0

  return (
    <div className="p-4 sm:p-6 lg:p-8 flex flex-col items-center">
      <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-[#050708] mb-6 text-center">
        Error Type Overview
      </h2>

      {hasData ? (
        <div className="w-full flex justify-center">
          <PieChart width={Math.min(400, window.innerWidth - 100)} height={350}>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              outerRadius={Math.min(100, (window.innerWidth - 200) / 4)}
              innerRadius={Math.min(45, (window.innerWidth - 200) / 8)}
              dataKey="value"
              isAnimationActive={true}
              animationDuration={800}
              label={renderPieLabel}
              labelLine={false}
              onMouseEnter={(_, index) => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {data.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={
                    hoveredIndex === index ? HOVER_COLORS[index] : COLORS[index]
                  }
                  strokeWidth={hoveredIndex === index ? 3 : 1}
                  stroke={hoveredIndex === index ? "#374151" : "#e5e7eb"}
                />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
            <Legend
              iconSize={12}
              layout="horizontal"
              verticalAlign="bottom"
              wrapperStyle={{
                paddingTop: "20px",
                fontSize: "14px",
                color: "#374151",
              }}
            />
          </PieChart>
        </div>
      ) : (
        <div className="text-center py-12">
          <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
            <svg
              className="w-8 h-8 text-gray-500"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zm0 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V8zm0 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1v-2z"
                clipRule="evenodd"
              />
            </svg>
          </div>
          <p className="text-lg text-gray-500 font-medium">
            No errors recorded
          </p>
        </div>
      )}
    </div>
  );
};

export default ErrorTypePie;
