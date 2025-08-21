// frontend/src/components/ErrorSummary.jsx

import React from "react";

const ErrorSummary = ({ data }) => {
  if (!data) {
    return (
      <div className="bg-white rounded-2xl shadow-lg border border-gray-200/50 p-6 sm:p-8">
        <div className="flex justify-center items-center h-32">
          <div className="flex items-center space-x-3">
            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-[#5F6F65]"></div>
            <p className="text-[#5F6F65] font-medium">Loading error data...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-200/50 p-4 sm:p-6 lg:p-8">
      <h2 className="text-xl sm:text-2xl font-bold text-[#050708] mb-6 text-center">
        Error Summary Overview
      </h2>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <ErrorCard
          title="TOTAL ERRORS"
          value={data.total_errors}
          color="blue"
        />
        <ErrorCard
          title="RESOLVED ERRORS"
          value={data.resolved_errors}
          color="green"
        />
        <ErrorCard
          title="UNRESOLVED ERRORS"
          value={data.unresolved_errors}
          color="red"
        />
        <ErrorCard
          title="AVG RESOLUTION TIME"
          value={data.average_resolution_time}
          color="purple"
        />
      </div>
    </div>
  );
};

const ErrorCard = ({ title, value, color }) => {
  const colorClasses = {
    blue: "bg-blue-50 border-blue-200 text-blue-700",
    green: "bg-green-50 border-green-200 text-green-700",
    red: "bg-red-50 border-red-200 text-red-700",
    purple: "bg-purple-50 border-purple-200 text-purple-700",
  };

  const iconClasses = {
    blue: "bg-blue-100 text-blue-600",
    green: "bg-green-100 text-green-600",
    red: "bg-red-100 text-red-600",
    purple: "bg-purple-100 text-purple-600",
  };

  return (
    <div
      className={`${colorClasses[color]} rounded-xl border-2 p-4 sm:p-6 transition-all duration-300 hover:shadow-lg transform hover:scale-105`}
    >
      <div className="flex flex-col items-center space-y-3">
        <div
          className={`${iconClasses[color]} w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center`}
        >
          {color === "blue" && (
            <svg
              className="w-5 h-5 sm:w-6 sm:h-6"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          )}
          {color === "green" && (
            <svg
              className="w-5 h-5 sm:w-6 sm:h-6"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                clipRule="evenodd"
              />
            </svg>
          )}
          {color === "red" && (
            <svg
              className="w-5 h-5 sm:w-6 sm:h-6"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                clipRule="evenodd"
              />
            </svg>
          )}
          {color === "purple" && (
            <svg
              className="w-5 h-5 sm:w-6 sm:h-6"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
                clipRule="evenodd"
              />
            </svg>
          )}
        </div>
        <h3 className="text-xs sm:text-sm font-bold text-center leading-tight">
          {title}
        </h3>
        <p className="text-2xl sm:text-3xl lg:text-4xl font-bold">{value}</p>
      </div>
    </div>
  );
};

export default ErrorSummary;
