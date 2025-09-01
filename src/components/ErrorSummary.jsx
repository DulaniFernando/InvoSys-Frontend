/**
 * @fileoverview Error summary component displaying error statistics in card format.
 * Shows total, resolved, unresolved errors and resolution rate with visual indicators.
 * @author InvoSys Team
 * @version 1.0.0
 */

import React from "react";

/**
 * Error summary component that displays error statistics overview
 * @component
 * @param {Object} props - Component props
 * @param {Object} props.data - Error statistics data
 * @param {number} props.data.total_errors - Total number of errors
 * @param {number} props.data.resolved_errors - Number of resolved errors
 * @param {number} props.data.unresolved_errors - Number of unresolved errors
 * @returns {React.JSX.Element} Error summary cards with statistics
 */
const ErrorSummary = ({ data }) => {
  if (!data) {
    return (
      <div className="bg-white rounded-xl shadow-lg border border-gray-200/50 p-4">
        <div className="flex justify-center items-center h-20">
          <div className="flex items-center space-x-2">
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-[#5F6F65]"></div>
            <p className="text-[#5F6F65] font-medium text-sm">
              Loading error data...
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-200/50 p-3 sm:p-4">
      <h2 className="text-lg sm:text-xl font-bold text-[#050708] mb-4 text-center">
        Error Summary Overview
      </h2>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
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
      className={`${colorClasses[color]} rounded-lg border-2 p-2 sm:p-3 transition-all duration-200 hover:shadow-md transform hover:scale-105`}
    >
      <div className="flex flex-col items-center space-y-2">
        <div
          className={`${iconClasses[color]} w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center`}
        >
          {color === "blue" && (
            <svg
              className="w-3 h-3 sm:w-4 sm:h-4"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          )}
          {color === "green" && (
            <svg
              className="w-3 h-3 sm:w-4 sm:h-4"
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
              className="w-3 h-3 sm:w-4 sm:h-4"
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
              className="w-3 h-3 sm:w-4 sm:h-4"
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
        <h3 className="text-xs font-bold text-center leading-tight">{title}</h3>
        <p className="text-lg sm:text-xl lg:text-2xl font-bold">{value}</p>
      </div>
    </div>
  );
};

export default ErrorSummary;
