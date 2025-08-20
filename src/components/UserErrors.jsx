import React, { useEffect, useState } from "react";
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
import api from "../api"; // Use your configured axios instance

// This component was previously named ErrorChart
const UserErrors = () => {
  const [errorData, setErrorData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUserErrors = async () => {
      try {
        setLoading(true);
        const response = await api.get("/errors/errors-by-user");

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
  }, []);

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
      <div className="p-6 bg-white rounded-lg shadow-md w-full text-center">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">
          User Error Breakdown
        </h2>
        <p className="text-gray-500">
          No user error data available to display.
        </p>
      </div>
    );
  }

  return (
    <div className="p-4 bg-white rounded-lg shadow-md w-full">
      <h2 className="text-xl font-semibold text-center text-gray-800 mb-4">
        User Error Breakdown
      </h2>
      <div className="w-full h-[350px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={errorData}
            // 🔄 MODIFIED: Increased bottom margin to give labels more space
            margin={{ top: 20, right: 30, left: 10, bottom: 80 }}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis
              dataKey="userId"
              // 🔄 MODIFIED: Increased angle for better readability with longer names
              angle={-45}
              textAnchor="end"
              interval={0}
              tick={{ fontSize: 12, fill: "#374151" }}
              height={100} // Give the X-axis more height
            />
            <YAxis allowDecimals={false} />
            <Tooltip
              contentStyle={{
                backgroundColor: "#f9fafb",
                borderRadius: "8px",
                border: "1px solid #d1d5db",
              }}
            />
            <Legend wrapperStyle={{ paddingTop: "20px" }} />
            <Bar
              dataKey="validation"
              stackId="a"
              fill="#8884d8"
              name="Validation"
            />
            <Bar dataKey="system" stackId="a" fill="#82ca9d" name="System" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default UserErrors;
