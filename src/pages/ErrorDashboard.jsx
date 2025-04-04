import React, { useState } from "react";
import ErrorTypePie from "../components/ErrorTypePie";
import UserSelection from "../components/UserSelection";
import ErrorCountPie from "../components/ErrorCountPie";
import SideBar from "../components/SidebarUser";
import ErrorSummary from "../components/ErrorSummary";
import InvoiceLog from "../components/InvoiceLog";

const ErrorDashboard = () => {
  const [errorData, setErrorData] = useState([]);
  const [errorDataType, setErrorDataType] = useState([]);
  const [errorSummaryData, setErrorSummaryData] = useState(null);
  const [invoiceLogData, setInvoiceLogData] = useState([]);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  return (
    <div className="flex">
      {/* Sidebar (Navbar) */}
      <SideBar isOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />

      {/* Main Content */}
      <div className="flex-1 p-6 ml-[320px]">
        {/* User Selection */}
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

        {/* Pie Charts - Aligned to Right Side */}
        <div className="flex justify-between mt-6 w-full">
          <div className="flex-1 mr-6">
            <InvoiceLog data={invoiceLogData} />
          </div>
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
