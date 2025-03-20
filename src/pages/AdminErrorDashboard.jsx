import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // ✅ Import useNavigate
import ErrorTypePie from "../components/ErrorTypePie";
import UserSelection from "../components/UserSelection";
import ErrorCountPie from "../components/ErrorCountPie";
import UserErrors from "../components/UserErros";
import Navbar from "../components/Navbar";
import ErrorSummary from "../components/ErrorSummary";
import InvoiceLog from "../components/InvoiceLog";

const AdminErrorDashboard = () => {
  const [errorData, setErrorData] = useState([]);
  const [errorDataType, setErrorDataType] = useState([]);
  const [errorSummaryData, setErrorSummaryData] = useState(null);
  const [invoiceLogData, setInvoiceLogData] = useState([]);

  const navigate = useNavigate(); // ✅ Define navigate

  return (
    <div className="flex">
      {/* Sidebar (Navbar) */}
      <Navbar />

      {/* Main Content */}
      <div className="flex-1 p-6 ml-[320px]">
        <div className="mb-6 flex justify-center">
          <UserSelection
            setErrorData={setErrorData}
            setErrorDataType={setErrorDataType}
            setErrorSummaryData={setErrorSummaryData}
            setInvoiceLogData={setInvoiceLogData}
          />
        </div>

        {/* Header Section */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">Error Dashboard</h1>

          {/* Error Log Button */}
          <button
            onClick={() => navigate("/admin/error-dashboard/error-log")} // ✅ Corrected
            className="flex flex-col items-center justify-center w-14 h-14 bg-gray-100 rounded-lg shadow-md hover:bg-gray-200"
          >
            <img src="/path-to-icon.svg" alt="Error Log" className="w-6 h-6" />
            <span className="text-xs font-medium">Error Log</span>
          </button>
        </div>

        {/* Error Summary */}
        <div className="w-full">
          <ErrorSummary data={errorSummaryData} />
        </div>

        {/* Layout: User Errors (Left) | Pie Charts (Right) */}
        <div className="flex justify-between mt-6 w-full">
          <div className="flex-1 mr-6 space-y-6">
            <InvoiceLog data={invoiceLogData} />
            <UserErrors />
          </div>

          {/* Error Count & Type Pie Charts */}
          <div className="flex flex-col space-y-6 max-w-[400px]">
            <ErrorCountPie data={errorData} />
            <ErrorTypePie data={errorDataType} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminErrorDashboard;
