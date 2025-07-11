// frontend/src/components/ErrorCountPie.jsx

import React, { useState } from "react";
import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";

const COLORS = ["#a855f7", "#f87171"]; // Default colors for the pie chart slices
const HOVER_COLORS = ["#9333ea", "#dc2626"]; // Colors when a slice is hovered

const ErrorCountPie = ({ data }) => {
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
  const hasData = data && data.some(entry => entry.value > 0); // Check if there's data with value greater than 0

  return (
    <div
      className="flex flex-col items-center p-6 bg-white w-full max-w-md box-border transform transition-all duration-300 hover:scale-102 shadow-lg"
      style={{
        width: "100%", // Ensures the border only wraps the content
        minWidth: "400px", // Minimum width for the component
        height: "450px", // Ensures the border only wraps the content vertically
        minHeight: "350px", // Minimum height for the component to prevent shriinkage
        // width: "fit-content", // Ensures the border only wraps the content (just in case responisveness go case)
        // maxWidth: "100%", // Prevents the component from expanding beyond its container
        border: "1px solid #D3D3D3", // Border around the component
        borderRadius: "0.75rem", // Slightly rounded corners
        boxSizing: "border-box", // Prevents border from increasing component size
        boxShadow: "0 0 10px rgba(0,0,0,0.5)", // Adds shadow to the component
      }}
    >
      <h2
        className="text-lg md:text-xl font-bold text-gray-700 font-nunito"
        style={{
          marginBottom: "0.1rem", // Space below the heading
          textAlign: "center", // Center-align the heading
          textShadow: "1px 1px 1px rgba(0,0,0,0.5)", // Slight shadow effect on the heading
        }}
      >
        Error Resolution Overview
      </h2>

      {hasData ? (
        <PieChart width={400} height={350} className="mt-4">
          <Pie
            data={data} // Pass the error data to Pie chart
            cx="50%" // Center x-axis of the pie chart
            cy="50%" // Center y-axis of the pie chart
            outerRadius={100} // Outer radius of the pie chart
            innerRadius={45} // Inner radius for doughnut chart effect
            dataKey="value" // Data key used for the pie slices' values
            isAnimationActive={false} // Disable animation to keep labels visible
            label={renderPieLabel} // Reuse the label rendering function
            labelLine={false} // Disables label lines connecting the labels to the pie slices
            onMouseEnter={(_, index) => setHoveredIndex(index)} // Set hovered index on mouse enter
            onMouseLeave={() => setHoveredIndex(null)} // Reset hovered index on mouse leave
          >
            {data.map((entry, index) => (
              <Cell
                key={`cell-${index}`} // Unique key for each pie slice
                fill={
                  hoveredIndex === index ? HOVER_COLORS[index] : COLORS[index]
                } // Color change on hover
                strokeWidth={hoveredIndex === index ? 4 : 1} // Stroke width increase on hover
              />
            ))}
          </Pie>
          <Tooltip content={CustomTooltip} />{" "}
          {/* Custom tooltip displayed on hover */}
          <Legend
            iconSize={14} // Size of the legend icons
            layout="horizontal" // Layout of the legend
            verticalAlign="bottom" // Align the legend at the bottom
            className="mt-4" // Margin-top for the legend
          />
        </PieChart>
      ) : (
        <p className="text-lg text-center text-gray-600">No errors recorded</p>
      )}
    </div>
  );
};

export default ErrorCountPie;
