import React, { useEffect, useState } from "react";
import api from "../api"; // Your axios instance
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import axios from "axios"; // ✅ --- CHANGE 7: IMPORT AXIOS ---

const ErrorChart = () => {
  const [errorData, setErrorData] = useState([]);
  // ✅ --- CHANGE 8: ADD LOADING AND ERROR STATE ---
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // ✅ --- CHANGE 9: FETCH LIVE DATA ---
    // This function fetches real data from your backend endpoint.
    const fetchUserErrors = async () => {
      try {
        setLoading(true);
        // Use your API client or a full URL to fetch the data
        const response = await axios.get(
          "http://127.0.0.1:8000/errors/errors-by-user"
        );

        // We add a check to ensure we received an array before setting the state.
        if (Array.isArray(response.data)) {
          setErrorData(response.data);
        } else {
          setErrorData([]);
        }
        setError(null);
      } catch (err) {
        console.error("Failed to fetch user error data:", err);
        setError("Could not load chart data.");
        setErrorData([]);
      } finally {
        setLoading(false);
      }
    };

    fetchUserErrors();
  }, []); // The empty dependency array means this runs once when the component mounts.

  // ✅ --- CHANGE 10: HANDLE LOADING AND ERROR STATES IN UI ---
  if (loading) {
    return (
      <div className="text-center p-6 text-gray-600">Loading chart data...</div>
    );
  }

  if (error) {
    return <div className="text-center p-6 text-red-500">{error}</div>;
  }

  if (errorData.length === 0) {
    return (
      <div className="p-6 bg-white rounded-2xl border border-gray-300 shadow-md w-full text-center">
        <h2 className="text-2xl font-semibold text-gray-800 mb-6">
          📊 User Error Breakdown
        </h2>
        <p className="text-gray-500">
          No user error data available to display.
        </p>
      </div>
    );
  }

  return (
    <div className="p-6 bg-white rounded-2xl border border-gray-300 shadow-md hover:shadow-lg transition-all w-full">
      <h2 className="text-2xl font-semibold text-center text-gray-800 mb-6">
        📊 User Error Breakdown
      </h2>
      <div className="bg-gray-50 p-4 rounded-xl shadow-inner">
        <ResponsiveContainer width="100%" height={350}>
          <BarChart
            data={errorData}
            margin={{ top: 20, right: 30, left: 10, bottom: 60 }}
            barCategoryGap={30}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis
              dataKey="userId"
              angle={-20}
              textAnchor="end"
              interval={0}
              tick={{ fontSize: 12, fill: "#374151" }}
            />
            <YAxis allowDecimals={false} />
            <Tooltip
              contentStyle={{
                backgroundColor: "#f9fafb",
                borderRadius: "8px",
                border: "1px solid #d1d5db",
                fontSize: "14px",
              }}
            />
            <Legend
              wrapperStyle={{
                fontSize: "14px",
                marginTop: "10px",
              }}
            />
            <Bar
              dataKey="validation"
              stackId="a"
              fill="#6366F1"
              name="Validation"
            />
            <Bar dataKey="system" stackId="a" fill="#60A5FA" name="System" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default ErrorChart;
