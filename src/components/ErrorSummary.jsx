// frontend/src/components/ErrorSummary.jsx

import React from "react";

const ErrorSummary = ({ data }) => {
  if (!data) {
    return (
      <div className="flex justify-center items-center h-40">
        <p className="text-gray-600">Loading error data...</p>
      </div>
    );
  }

  return (
    <div
      className="flex justify-center gap-6 p-6 bg-white w-full box-border transition-all duration-300 shadow-lg"
      style={{
        minWidth: "600px",
        minHeight: "200px",
        border: "1px solid #D3D3D3",
        borderRadius: "0.75rem",
        boxSizing: "border-box",
        boxShadow: "0 0 10px rgba(0,0,0,0.5)",
      }}
    >
      <div className="flex justify-between w-full space-x-4">
        <ErrorCard title="TOTAL ERRORS" value={data.total_errors} />
        <ErrorCard title="RESOLVED ERRORS" value={data.resolved_errors} />
        <ErrorCard title="UNRESOLVED ERRORS" value={data.unresolved_errors} />
        <ErrorCard
          title="AVG RESOLUTION TIME"
          value={data.average_resolution_time}
        />
      </div>
    </div>
  );
};

const ErrorCard = ({ title, value /*,trend*/ }) => {
  return (
    <div
      className="flex flex-col items-center p-4 w-1/4 rounded-lg shadow-md transition-transform transform hover:scale-105 gap-5"
      style={{
        backgroundColor: "white",
        border: "1px solid #9CA986",
        borderRadius: "0.5rem",
        boxShadow: "0 0 5px rgba(0,0,0,0.3)",
      }}
    >
      <h3 className="text-gray-700 font-large text-sm tracking-wide">
        {title}
      </h3>
      <p className="text-2xl font-extrabold text-gray-900">{value}</p>
      {/* <span className="text-sm text-green-500">{trend}</span> */}
    </div>
  );
};

export default ErrorSummary;
