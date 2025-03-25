import React, { useState } from "react";
import ErrorTypePie from "../components/ErrorTypePie";
import UserSelection from "../components/UserSelection";
import ErrorCountPie from "../components/ErrorCountPie";
import UserErrors from "../components/UserErros"; // Import the new User Error Chart
import Navbar from "../components/Navbar";
import ErrorSummary from "../components/ErrorSummary";
import InvoiceLog from "../components/InvoiceLog";

const AdminErrorDashboard = () => {
  const [errorData, setErrorData] = useState([]);
  const [errorDataType, setErrorDataType] = useState([]);
  const [errorSummaryData, setErrorSummaryData] = useState(null);
  const [invoiceLogData, setInvoiceLogData] = useState([]);

  return (
    <div className="flex">
      {/* Sidebar (Navbar) - Fixed to the left */}

      <Navbar />

      {/* Main Content - Add left padding to avoid overlap */}
      <div className="flex-1 p-6 ml-[320px]">
        <div className="mb-6 flex justify-center">
          <UserSelection
            setErrorData={setErrorData}
            setErrorDataType={setErrorDataType}
            setErrorSummaryData={setErrorSummaryData}
            setInvoiceLogData={setInvoiceLogData}
          />
        </div>

        {/* Error Summary - Ensuring No Overlap */}
        <div className="w-full">
          <ErrorSummary data={errorSummaryData} />
        </div>

        {/* New layout: User Error Chart on the left, Pie Charts on the right */}
        <div className="flex justify-between mt-6 w-full">
          <div className="flex-1 mr-6 space-y-6">
            <InvoiceLog data={invoiceLogData} />
            <UserErrors />
          </div>

          {/* Error Count & Type Pie Charts (Right) */}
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
