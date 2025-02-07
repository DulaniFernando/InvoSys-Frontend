import React, { useEffect, useState } from "react";
import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";
import UserSelection from "./UserSelection"; // ✅ Import new component
import "./ResolvedPie.css";

const ResolvedPie = () => {
  const [errorData, setErrorData] = useState([]);

  return (
    <div className="pie-chart-container">
      <h2>Error Resolution Overview</h2>
      <UserSelection setErrorData={setErrorData} />{" "}
      {/* ✅ Add dropdown component */}
      <PieChart width={400} height={300}>
        <Pie
          data={errorData}
          cx="50%"
          cy="50%"
          outerRadius={100}
          fill="#8884d8"
          dataKey="value"
          label
        >
          {errorData.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={["#28a745", "#dc3545"][index]} />
          ))}
        </Pie>
        <Tooltip />
        <Legend />
      </PieChart>
    </div>
  );
};

export default ResolvedPie;
