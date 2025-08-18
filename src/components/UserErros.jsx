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

const mockErrorData = [
  { userId: "UID001", validation: 4, system: 2, integration: 3 },
  { userId: "UID002", validation: 1, system: 0, integration: 5 },
  { userId: "UID003", validation: 3, system: 4, integration: 1 },
  { userId: "UID004", validation: 2, system: 3, integration: 2 },
  { userId: "UID005", validation: 0, system: 1, integration: 4 },
];

const ErrorChart = () => {
  const [errorData, setErrorData] = useState([]);

  useEffect(() => {
    const fetchErrorData = async () => {
      try {
        const response = await api.get("/errors/errors-by-user");
        const data = response.data;

        // Sort user IDs numerically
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
            <YAxis />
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
            <Bar
              dataKey="system"
              stackId="a"
              fill="#A3A3C2"
              name="System"
              barSize={30}
              radius={[2, 2, 2, 2]}
            />
            <Bar
              dataKey="integration"
              stackId="a"
              fill="#38BDF8"
              name="Integration"
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default ErrorChart;
