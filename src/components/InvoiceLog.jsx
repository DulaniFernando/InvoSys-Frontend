// frontend/src/components/InvoiceLog.jsx

import React, { useState, useEffect } from "react";
import axios from "axios"; // Using axios for consistency
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

// Helper to convert the range string from the button to a number of days
const getDaysFromRange = (range) => {
  switch (range) {
    case "12 Months":
      return 365;
    case "6 Months":
      return 180;
    case "7 Days":
      return 7;
    case "30 Days":
    default:
      return 30;
  }
};

const InvoiceLog = ({ userId }) => {
  const [selectedRange, setSelectedRange] = useState("30 Days");
  const [chartData, setChartData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!userId) {
      setIsLoading(false);
      return;
    }

    const loadData = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const days = getDaysFromRange(selectedRange);
        // Using axios to fetch data
        const { data } = await axios.get(
          `http://localhost:8000/errors/invoice-log/${userId}?days=${days}`
        );
        // Format the date for cleaner display on the X-axis (e.g., "Jul 24")
        const formattedData = data.data.map((item) => ({
          ...item,
          date: new Date(item.date).toLocaleDateString("en-US", {
            timeZone: "UTC",
            month: "short",
            day: "numeric",
          }),
        }));
        setChartData(formattedData);
      } catch (err) {
        console.error("Failed to fetch invoice log data:", err);
        setError("Could not load chart data.");
        setChartData([]); // Clear data on error
      } finally {
        setIsLoading(false);
      }
    };

    loadData();
  }, [selectedRange, userId]); // Re-run when these props/state change

  return (
    <div
      className="p-6 bg-white rounded-2xl shadow-lg w-full  transform transition-all duration-300 hover:scale-102 shadow-lg"
      style={{
        minHeight: "450px", // Use minHeight to allow content to expand if needed
        border: "1px solid #D3D3D3",
        boxShadow: "0 0 10px rgba(0,0,0,0.1)",
      }}
    >
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Invoice Log</h2>

      <div className="flex space-x-3 mb-6">
        {["12 Months", "6 Months", "30 Days", "7 Days"].map((range) => (
          <button
            key={range}
            onClick={() => setSelectedRange(range)}
            disabled={isLoading} // Disable buttons while loading
            className={`px-4 py-2 text-sm font-medium rounded-lg transition ${
              selectedRange === range
                ? "bg-blue-500 text-white"
                : "bg-gray-200 hover:bg-gray-300"
            } disabled:opacity-50 disabled:cursor-not-allowed`}
          >
            {range}
          </button>
        ))}
      </div>

      <div className="bg-gray-50 p-4 rounded-xl shadow-inner h-[280px] flex items-center justify-center">
        {isLoading ? (
          <p className="text-center text-gray-500">Loading Chart Data...</p>
        ) : error ? (
          <p className="text-center text-red-500">{error}</p>
        ) : chartData.length === 0 ? (
          <p className="text-center text-gray-500">
            No data available for this range.
          </p>
        ) : (
          <ResponsiveContainer width="100%" height={250}>
            <LineChart
              data={chartData}
              margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
            >
              <XAxis dataKey="date" className="text-gray-600" />
              <YAxis allowDecimals={false} className="text-gray-600" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "rgba(255, 255, 255, 0.85)",
                  borderRadius: "8px",
                  border: "1px solid #D3D3D3",
                  boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
                }}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="invoices"
                name="Total Invoices"
                stroke="#6366F1"
                strokeWidth={3}
                dot={{ r: 2 }}
              />
              <Line
                type="monotone"
                dataKey="errors"
                name="Errors"
                stroke="#EF4444"
                strokeWidth={3}
                dot={{ r: 2 }}
              />
            </LineChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
};

export default InvoiceLog;
