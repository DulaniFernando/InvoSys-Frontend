// frontend/src/pages/ErrorDashboard.jsx

import React, { useState, useEffect } from "react";
import ErrorTypePie from "../components/ErrorTypePie";
import ErrorCountPie from "../components/ErrorCountPie";
import SideBar from "../components/SidebarUser";
import ErrorSummary from "../components/ErrorSummary";
import InvoiceLog from "../components/InvoiceLog";
import axios from "axios";

const ErrorDashboard = () => {
  const [errorData, setErrorData] = useState([]);
  const [errorDataType, setErrorDataType] = useState([]);
  const [errorSummaryData, setErrorSummaryData] = useState(null);
  const [invoiceLogData, setInvoiceLogData] = useState([]);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  // Retrieve the current user details from localStorage
  const storedUser = localStorage.getItem("user");
  const user = storedUser ? JSON.parse(storedUser) : null;

  // For regular users, we use their userID; if user is not found, default to empty string.
  const userIdentifier = user && user.role !== "admin" ? user.userID : "admin";

  useEffect(() => {
    const fetchErrorData = async () => {
      try {
        // Fetch error type and count data
        const { data } = await axios.get(
          `http://localhost:8000/errors/errors-pie/${userIdentifier}`
        );
        setErrorData([
          { name: "Resolved Errors", value: data.error_counts.resolved },
          { name: "Unresolved Errors", value: data.error_counts.unresolved },
        ]);
        const errorTypes = [
          "Validation Errors",
          "System Errors",
          "Timeout Errors",
        ];
        setErrorDataType(
          errorTypes.map((name, i) => ({
            name,
            value: Object.values(data.error_types)[i],
          }))
        );

        // Fetch error summary data
        const summaryResponse = await axios.get(
          `http://localhost:8000/errors/error-summary/${userIdentifier}`
        );
        setErrorSummaryData(summaryResponse.data);

        // Fetch invoice log data
        const invoiceResponse = await axios.get(
          `http://localhost:8000/errors/invoice-log/${userIdentifier}`
        );
        if (invoiceResponse.data && Array.isArray(invoiceResponse.data.data)) {
          setInvoiceLogData(invoiceResponse.data.data);
        } else {
          setInvoiceLogData([]);
        }
      } catch (error) {
        console.error("Error fetching error data:", error);
        setInvoiceLogData([]);
      }
    };

    if (userIdentifier) {
      fetchErrorData();
    }
  }, [userIdentifier]);

  return (
    <div className="flex">
      {/* Sidebar (Navbar) */}
      <SideBar isOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />

      {/* Main Content */}
      <div className="flex-1 p-6 ml-[320px]">
        <h1 className="text-2xl font-bold">Error Dashboard</h1>
        {/* Removed UserSelection: the user is determined automatically */}
        <div className="w-full">
          <ErrorSummary data={errorSummaryData} />
        </div>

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
