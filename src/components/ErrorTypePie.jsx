import React, { useState } from "react";
import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";
import UserSelection from "./UserSelection2";

const COLORS = ["#93c5fd", "#fde68a", "#fca5a5"]; // Default colors for the pie chart slices
const HOVER_COLORS = ["#60a5fa", "#fcd34d", "#f87171"]; // Colors when a slice is hovered

const ErrorTypePie = () => {
  const [errorData, setErrorDataType] = useState([]); // State to store error data
  const [hoveredIndex, setHoveredIndex] = useState(null); // State to track hovered slice

  // Custom Tooltip component for showing data on hover
  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div
          className="p-2 rounded-lg shadow-lg text-white"
          style={{
            backgroundColor: "white", // Background color of the tooltip
            border: "1px solid #000", // Border color of the tooltip
            fontSize: "12px", // Tooltip font size
            fontWeight: "bold", // Tooltip font weight
            textAlign: "center", // Center the text inside tooltip
            borderRadius: "0.5rem", // Rounded corners of the tooltip
            padding: "0.2rem", // Padding inside the tooltip
            opacity: "0.9", // Tooltip opacity
            pointerEvents: "none", // Prevents tooltip from blocking interactions
          }}
        >
          <p className="mb-1">
            <strong>{payload[0].name}</strong>: {payload[0].value}
            {/* Display the name and value of the hovered slice */}
          </p>
        </div>
      );
    }
    return null; // Return null if the tooltip is not active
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

  return (
    <div
      className="flex flex-col items-center p-6 bg-white w-full max-w-md box-border"
      style={{
        width: "fit-content", // Ensures the border only wraps the content
        maxWidth: "100%", // Prevents the component from expanding beyond its container
        border: "1px solid black", // Border around the component
        borderRadius: "0.75rem", // Slightly rounded corners
        boxSizing: "border-box", // Prevents border from increasing component size
        boxShadow: "0 0 10px rgba(0,0,0,0.5)", // Adds shadow to the component
      }}
    >
      <h2
        className="text-lg md:text-xl font-bold text-gray-700 font-nunito"
        style={{
          marginBottom: "1rem", // Space below the heading
          textAlign: "center", // Center-align the heading
          textShadow: "1px 1px 1px rgba(0,0,0,0.5)", // Slight shadow effect on the heading
        }}
      >
        Error Type Overview
      </h2>
      <UserSelection setErrorDataType={setErrorDataType} />{" "}
      {/* User selection component to fetch data */}
      <PieChart width={400} height={350} className="mt-4">
        <Pie
          data={errorData} // Pass the error data to Pie chart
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
          {errorData.map((entry, index) => (
            <Cell
              key={`cell-${index}`} // Unique key for each pie slice
              fill={
                hoveredIndex === index ? HOVER_COLORS[index] : COLORS[index]
              } // Color change on hover
              strokeWidth={hoveredIndex === index ? 4 : 1} // Stroke width increase on hover
            />
          ))}
        </Pie>
        <Tooltip content={<CustomTooltip />} />{" "}
        {/* Custom tooltip displayed on hover */}
        <Legend
          iconSize={14} // Size of the legend icons
          layout="horizontal" // Layout of the legend
          verticalAlign="bottom" // Align the legend at the bottom
          className="mt-4" // Margin-top for the legend
        />
      </PieChart>
    </div>
  );
};

export default ErrorTypePie;
