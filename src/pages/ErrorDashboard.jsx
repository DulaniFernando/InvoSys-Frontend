// frontend/src/pages/ErrorDashboard.jsx
import React, { useState, useEffect } from "react";
import ErrorTypePie from "../components/ErrorTypePie";
import ErrorCountPie from "../components/ErrorCountPie";
import SideBar from "../components/SidebarUser";
import ErrorSummary from "../components/ErrorSummary";
import InvoiceLog from "../components/InvoiceLog";
import UserErrorLog from "../components/UserErrorLog";
import axios from "axios";

const ErrorDashboard = () => {
  const [errorData, setErrorData] = useState([]);
  const [errorDataType, setErrorDataType] = useState([]);
  const [errorSummaryData, setErrorSummaryData] = useState(null);
  const [invoiceLogData, setInvoiceLogData] = useState([]);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  // get current user from localStorage
  const storedUser = localStorage.getItem("user");
  const user = storedUser ? JSON.parse(storedUser) : null;
  const userIdentifier = user && user.role !== "admin" ? user.userID : "admin";

  useEffect(() => {
    const fetchErrorData = async () => {
      try {
        // pie data
        const { data } = await axios.get(
          `http://localhost:8000/errors/errors-pie/${userIdentifier}`
        );
        setErrorData([
          { name: "Resolved Errors", value: data.error_counts.resolved },
          { name: "Unresolved Errors", value: data.error_counts.unresolved },
        ]);
        const types = ["Validation Errors", "System Errors", "Timeout Errors"];
        setErrorDataType(
          types.map((n, i) => ({
            name: n,
            value: Object.values(data.error_types)[i],
          }))
        );

        // summary
        const summaryResponse = await axios.get(
          `http://localhost:8000/errors/error-summary/${userIdentifier}`
        );
        setErrorSummaryData(summaryResponse.data);

        // invoice log
        const invoiceResponse = await axios.get(
          `http://localhost:8000/errors/invoice-log/${userIdentifier}`
        );
        setInvoiceLogData(
          Array.isArray(invoiceResponse.data.data)
            ? invoiceResponse.data.data
            : []
        );
      } catch (err) {
        console.error(err);
      }
    };

    if (userIdentifier) fetchErrorData();
  }, [userIdentifier]);

  return (
    <div className="flex">
      <SideBar isOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />

      <div className="flex-1 p-6 ml-[320px]">
        <h1 className="text-2xl font-bold">Error Dashboard</h1>

        <div className="w-full mt-4">
          <ErrorSummary data={errorSummaryData} />
        </div>

        <div className="flex justify-between mt-6 w-full">
          <div className="flex-1 mr-6 space-y-6">
            <InvoiceLog data={invoiceLogData} />
            <UserErrorLog userId={userIdentifier} />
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
