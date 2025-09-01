/**
 * @fileoverview Pie chart component for displaying error count distribution.
 * Shows resolved vs unresolved errors with interactive hover effects.
 * @author InvoSys Team
 * @version 1.0.0
 */

import React, { useState } from "react";
import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";

/**
 * Color configurations for pie chart slices
 */
const COLORS = ["#a855f7", "#f87171"];
const HOVER_COLORS = ["#9333ea", "#dc2626"];

/**
 * Error count pie chart component with interactive hover effects
 * @component
 * @param {Object} props - Component props
 * @param {Array<Object>} props.data - Error count data for the pie chart
 * @param {string} props.data[].name - Label for the data slice
 * @param {number} props.data[].value - Numeric value for the slice
 * @returns {React.JSX.Element} Interactive pie chart showing error distribution
 */
const ErrorCountPie = ({ data }) => {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  /**
   * Custom tooltip component for displaying slice information on hover
   * @component
   * @param {Object} props - Tooltip props
   * @param {boolean} props.active - Whether tooltip is active
   * @param {Array} props.payload - Data payload for the tooltip
   * @returns {React.JSX.Element|null} Custom tooltip or null if inactive
   */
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
    <div className="p-3 sm:p-4 flex flex-col items-center h-full">
      <h2 className="text-sm sm:text-base lg:text-lg font-bold text-[#050708] mb-3 text-center">
        Error Resolution Overview
      </h2>

      {hasData ? (
        <div className="w-full h-full flex justify-center items-center">
          <PieChart width={280} height={240}>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              outerRadius={80}
              innerRadius={35}
              dataKey="value"
              isAnimationActive={true}
              animationDuration={600}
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
                  strokeWidth={hoveredIndex === index ? 2 : 1}
                  stroke={hoveredIndex === index ? "#374151" : "#e5e7eb"}
                />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
            <Legend
              iconSize={10}
              layout="horizontal"
              verticalAlign="bottom"
              wrapperStyle={{
                paddingTop: "10px",
                fontSize: "12px",
                color: "#374151",
              }}
            />
          </PieChart>
        </div>
      ) : (
        <div className="text-center py-8 h-full flex flex-col justify-center">
          <div className="w-12 h-12 mx-auto mb-3 bg-gray-100 rounded-full flex items-center justify-center">
            <svg
              className="w-6 h-6 text-gray-500"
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
          <p className="text-sm text-gray-500 font-medium">
            No errors recorded
          </p>
        </div>
      )}
    </div>
  );
};

export default ErrorCountPie;
