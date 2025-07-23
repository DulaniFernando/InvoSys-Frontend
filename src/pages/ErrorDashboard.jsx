// frontend/src/pages/ErrorDashboard.jsx

import React, { useState, useEffect } from "react";
import axios from "axios";
import SideBar from "../components/SidebarUser";
import ErrorSummary from "../components/ErrorSummary";
import InvoiceLog from "../components/InvoiceLog";
import UserErrorLog from "../components/UserErrorLog";
import ErrorCountPie from "../components/ErrorCountPie";
import ErrorTypePie from "../components/ErrorTypePie";

const ErrorDashboard = () => {
  const [user, setUser] = useState(null);
  const [errorData, setErrorData] = useState([]);
  const [errorDataType, setErrorDataType] = useState([]);
  const [errorSummaryData, setErrorSummaryData] = useState(null);
  const [invoiceLogData, setInvoiceLogData] = useState([]);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  useEffect(() => {
    const fetchCurrentUser = async () => {
      const token = localStorage.getItem("access_token");
      if (token) {
        try {
          const { data } = await axios.get("http://localhost:8000/errors/me", {
            headers: { Authorization: `Bearer ${token}` },
          });
          setUser(data);
        } catch (error) {
          console.error("Failed to fetch user details:", error);
        }
      }
    };
    fetchCurrentUser();
  }, []);

  const userIdentifier = user
    ? user.role === "admin"
      ? "admin"
      : user.id
    : null;

  useEffect(() => {
    if (!userIdentifier) return;

    const fetchErrorData = async () => {
      try {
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

        const summaryResponse = await axios.get(
          `http://localhost:8000/errors/error-summary/${userIdentifier}`
        );
        setErrorSummaryData(summaryResponse.data);

        const invoiceResponse = await axios.get(
          `http://localhost:8000/errors/invoice-log/${userIdentifier}`
        );
        setInvoiceLogData(
          Array.isArray(invoiceResponse.data.data)
            ? invoiceResponse.data.data
            : []
        );
      } catch (err) {
        console.error("Error fetching dashboard data:", err);
      }
    };

    fetchErrorData();
  }, [userIdentifier]);

  return (
    <div className="flex bg-gray-50 min-h-screen">
      <SideBar isOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />

      {/* ✅ --- START: MODIFIED SECTION --- */}
      {/* 1. Main content wrapper with responsive margin-left based on sidebar state */}
      <div
        className={`flex-1 p-4 sm:p-6 transition-all duration-300 ${
          isSidebarOpen ? "lg:ml-[320px]" : "lg:ml-20"
        }`}
      >
        <h1 className="text-2xl font-bold text-gray-800">
          Analytics & Error Dashboard
        </h1>

        {/* 2. ErrorSummary is now full-width */}
        <div className="w-full mt-4">
          <ErrorSummary data={errorSummaryData} />
        </div>

        {/* 3. Main content area now uses flex-col on small screens and lg:flex-row on large screens */}
        <div className="flex flex-col lg:flex-row gap-6 mt-6 w-full">
          {/* 4. Left column containing logs. It takes full width on small screens. */}
          <div className="flex-1 flex flex-col gap-6">
            <InvoiceLog data={invoiceLogData} />
            {userIdentifier && <UserErrorLog userId={userIdentifier} />}
          </div>

          {/* 5. Right column for pie charts. Stacks below on small screens. */}
          <div className="w-full lg:w-auto lg:max-w-[400px] flex flex-col gap-6">
            <ErrorCountPie data={errorData} />
            <ErrorTypePie data={errorDataType} />
          </div>
        </div>
        {/* ✅ --- END: MODIFIED SECTION --- */}
      </div>
    </div>
  );
};

export default ErrorDashboard;
