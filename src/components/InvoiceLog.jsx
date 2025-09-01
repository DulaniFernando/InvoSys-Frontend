/**
 * @fileoverview Invoice log component displaying timeline chart of invoice processing.
 * Shows invoice upload/processing trends over configurable time periods.
 * @author InvoSys Team
 * @version 1.0.0
 */

import React, { useState, useEffect } from "react";
import api from "../api";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

/**
 * Converts time range string to number of days for API queries
 * @function getDaysFromRange
 * @param {string} range - Time range string from UI selection
 * @returns {number} Number of days corresponding to the range
 */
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

/**
 * Invoice log component with time-series chart and date range selection
 * @component
 * @param {Object} props - Component props
 * @param {string} props.userId - User ID to filter invoice logs (optional)
 * @returns {React.JSX.Element} Invoice log chart with time range controls
 */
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
        // Using api instance to fetch data
        const { data } = await api.get(
          `/errors/invoice-log/${userId}?days=${days}`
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
    <div className="p-4 sm:p-6 lg:p-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
        <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-[#050708] mb-4 sm:mb-0">
          Invoice Log
        </h2>
        <div className="flex flex-wrap gap-2">
          {["12 Months", "6 Months", "30 Days", "7 Days"].map((range) => (
            <button
              key={range}
              onClick={() => setSelectedRange(range)}
              disabled={isLoading}
              className={`px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium rounded-lg transition-all duration-200 ${
                selectedRange === range
                  ? "bg-[#5F6F65] text-white shadow-md"
                  : "bg-[#f8f9fa] text-[#5F6F65] hover:bg-[#EEF4EF] border border-gray-200"
              } disabled:opacity-50 disabled:cursor-not-allowed`}
            >
              {range}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-[#f8f9fa] rounded-xl p-4 sm:p-6 border border-gray-200">
        <div className="h-64 sm:h-80 lg:h-96 flex items-center justify-center">
          {isLoading ? (
            <div className="flex items-center space-x-3">
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-[#5F6F65]"></div>
              <p className="text-[#5F6F65] font-medium">
                Loading Chart Data...
              </p>
            </div>
          ) : error ? (
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-red-100 rounded-full flex items-center justify-center">
                <svg
                  className="w-8 h-8 text-red-600"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <p className="text-red-600 font-medium">{error}</p>
            </div>
          ) : chartData.length === 0 ? (
            <div className="text-center">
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
              <p className="text-gray-500 font-medium">
                No data available for this range.
              </p>
            </div>
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={chartData}
                margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
              >
                <XAxis
                  dataKey="date"
                  className="text-gray-600"
                  tick={{ fontSize: 12 }}
                />
                <YAxis
                  allowDecimals={false}
                  className="text-gray-600"
                  tick={{ fontSize: 12 }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "white",
                    borderRadius: "12px",
                    border: "1px solid #e5e7eb",
                    boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
                    fontSize: "14px",
                  }}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="invoices"
                  name="Total Invoices"
                  stroke="#5F6F65"
                  strokeWidth={3}
                  dot={{ r: 4, fill: "#5F6F65" }}
                  activeDot={{ r: 6, fill: "#5F6F65" }}
                />
                <Line
                  type="monotone"
                  dataKey="errors"
                  name="Errors"
                  stroke="#ef4444"
                  strokeWidth={3}
                  dot={{ r: 4, fill: "#ef4444" }}
                  activeDot={{ r: 6, fill: "#ef4444" }}
                />
              </LineChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>
    </div>
  );
};

export default InvoiceLog;
