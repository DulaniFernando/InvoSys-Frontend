import React, { useState } from "react";
import ErrorTypePie from "../components/ErrorTypePie";
import UserSelection from "../components/UserSelection";
import ErrorCountPie from "../components/ErrorCountPie";
import Navbar from "../components/Navbar";
import ErrorSummary from "../components/ErrorSummary";

const ErrorDashboard = () => {
  const [errorData, setErrorData] = useState([]);
  const [errorDataType, setErrorDataType] = useState([]);
  const [errorSummaryData, setErrorSummaryData] = useState(null);

  return (
    <div className="flex">
      {/* Sidebar (Navbar) */}
      <Navbar />

      {/* Main Content */}
      <div className="flex-1 p-6 ml-[320px]">
        {/* User Selection */}
        <div className="mb-6 flex justify-center">
          <UserSelection
            setErrorData={setErrorData}
            setErrorDataType={setErrorDataType}
            setErrorSummaryData={setErrorSummaryData}
          />
        </div>

        {/* Error Summary - Ensuring No Overlap */}
        <div className="w-full">
          <ErrorSummary data={errorSummaryData} />
        </div>

        {/* Pie Charts - Aligned to Right Side */}
        <div className="flex justify-end mt-6">
          <div className="flex flex-col space-y-6 max-w-[400px]">
            <ErrorCountPie data={errorData} />
            <ErrorTypePie data={errorDataType} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ErrorDashboard;
