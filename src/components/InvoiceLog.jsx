// frontend/src/components/InvoiceLog.jsx

import React, { useState, useMemo } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const InvoiceLog = ({ data = [] }) => {
  const [selectedRange, setSelectedRange] = useState("30 Days");

  const filteredData = useMemo(() => {
    if (!Array.isArray(data) || data.length === 0) return [];

    const now = new Date();
    let cutoffDate = new Date();

    switch (selectedRange) {
      case "12 Months":
        cutoffDate.setFullYear(now.getFullYear() - 1);
        break;
      case "6 Months":
        cutoffDate.setMonth(now.getMonth() - 6);
        break;
      case "30 Days":
        cutoffDate.setDate(now.getDate() - 30);
        break;
      case "7 Days":
        cutoffDate.setDate(now.getDate() - 7);
        break;
      default:
        cutoffDate.setDate(now.getDate() - 30);
    }

    return data
      .filter(
        (item) =>
          item.date &&
          !isNaN(new Date(item.date)) &&
          new Date(item.date) >= cutoffDate
      )
      .map((item) => ({
        ...item,
        date: new Date(item.date).toLocaleDateString(),
      }));
  }, [data, selectedRange]);

  return (
    <div
      className="p-6 bg-white rounded-2xl shadow-lg w-full max-w-4xl mx-auto transition-transform duration-300 border border-blue-300 hover:shadow-xl hover:scale-102"
      style={{
        height: "450px",
        minHeight: "350px",
        border: "1px solid #D3D3D3", // Border around the component
        borderRadius: "0.75rem", // Slightly rounded corners
        boxSizing: "border-box", // Prevents border from increasing component size
        boxShadow: "0 0 10px rgba(0,0,0,0.5)", // Adds shadow to the component
      }}
    >
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Invoice Log</h2>

      {/* Date Range Buttons */}
      <div className="flex space-x-3 mb-6">
        {["12 Months", "6 Months", "30 Days", "7 Days"].map((range) => (
          <button
            key={range}
            onClick={() => setSelectedRange(range)}
            className={`px-4 py-2 text-sm font-medium rounded-lg transition ${
              selectedRange === range
                ? "bg-blue-500 text-white"
                : "bg-gray-200 hover:bg-gray-300"
            }`}
          >
            {range}
          </button>
        ))}
      </div>

      {/* Handle no data case */}
      {filteredData.length === 0 ? (
        <p className="text-center text-gray-500">No data available</p>
      ) : (
        <div className="bg-gray-50 p-4 rounded-xl shadow-inner">
          <ResponsiveContainer width="100%" height={250}>
            <LineChart
              data={filteredData}
              margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
            >
              <XAxis dataKey="date" className="text-gray-600" />
              <YAxis className="text-gray-600" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "rgba(255, 255, 255, 0.85)", // Slightly transparent tooltip
                  borderRadius: "8px",
                  border: "1px solid #D3D3D3", // Border around the component
                  boxShadow: "0 2px 6px rgba(0,0,0,0.1)", // Subtle shadow
                }}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="invoices"
                stroke="#6366F1"
                strokeWidth={3}
                dot={{ r: 2 }} // Smaller dot size
              />
              <Line
                type="monotone"
                dataKey="errors"
                stroke="#EF4444"
                strokeWidth={3}
                dot={{ r: 2 }} // Smaller dot size
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
};

export default InvoiceLog;
