// frontend/src/components/UserErros.jsx

import React, { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const ErrorChart = () => {
  const [errorData, setErrorData] = useState([]);

  useEffect(() => {
    const fetchErrorData = async () => {
      try {
        const response = await fetch(
          "http://localhost:8000/errors/errors-by-user"
        );
        let data = await response.json();

        // Sorting user IDs numerically
        data.sort((a, b) => {
          const numA = parseInt(a.userId.replace("UID", ""), 10);
          const numB = parseInt(b.userId.replace("UID", ""), 10);
          return numA - numB;
        });

        setErrorData(data);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchErrorData();
  }, []);

  return (
    <div
      className="p-6 bg-white shadow-lg rounded-2xl transition-all hover:shadow-2xl hover:scale-102 overflow-x-auto"
      style={{
        height: "450px",
        minHeight: "350px",
        border: "1px solid #D3D3D3", // Border around the component
        borderRadius: "0.75rem", // Slightly rounded corners
        boxSizing: "border-box", // Prevents border from increasing component size
        boxShadow: "0 0 10px rgba(0,0,0,0.5)", // Adds shadow to the component
      }}
    >
      <h2 className="text-xl font-bold mb-4 text-center text-gray-800">
        User Error Breakdown
      </h2>

      {/* Fixed width for the chart, allowing horizontal scrolling */}

      <div className="bg-gray-50 p-4 rounded-xl shadow-inner">
        <ResponsiveContainer width="100%" height={300}>
          <BarChart
            data={errorData}
            margin={{ top: 20, right: 30, left: 20, bottom: 50 }} // Extra bottom space for labels
            barGap={20} // Increases gap between bars
            barCategoryGap={50} // Increases space between each group of bars
          >
            <XAxis
              dataKey="userId"
              angle={-20}
              textAnchor="end"
              interval={0}
              tick={{ fontSize: 12, fill: "#4A4A4A" }}
            />
            <YAxis />
            <Tooltip
              contentStyle={{
                backgroundColor: "rgba(255, 255, 255, 0.85)", // Slightly transparent tooltip
                borderRadius: "8px",
                border: "1px solid #D3D3D3", // Border around the component
                boxShadow: "0 2px 6px rgba(0,0,0,0.1)", // Subtle shadow
              }}
            />{" "}
            <Legend
              wrapperStyle={{
                fontSize: "14px",
                paddingBottom: "20px",
                paddingTop: "20px",
              }}
            />{" "}
            {/* Moves the legend up */}
            <Bar
              dataKey="validation"
              stackId="a"
              fill="#5A4FCF"
              name="Validation"
              barSize={30}
              radius={[2, 2, 2, 2]}
            />
            <Bar
              dataKey="system"
              stackId="a"
              fill="#A3A3C2"
              name="System"
              barSize={30}
              radius={[2, 2, 2, 2]}
            />
            <Bar
              dataKey="timeout"
              stackId="a"
              fill="#3D82EB"
              name="Timeout"
              barSize={30}
              radius={[2, 2, 2, 2]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default ErrorChart;
