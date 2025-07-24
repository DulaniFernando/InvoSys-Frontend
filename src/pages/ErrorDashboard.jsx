// frontend/src/pages/ErrorDashboard.jsx

import React, { useState, useEffect } from "react";
import axios from "axios";
import SideBar from "../components/SidebarUser";
import ErrorSummary from "../components/ErrorSummary";
import InvoiceLog from "../components/InvoiceLog"; // This component is now self-sufficient
import UserErrorLog from "../components/UserErrorLog";
import ErrorCountPie from "../components/ErrorCountPie";
import ErrorTypePie from "../components/ErrorTypePie";

const ErrorDashboard = () => {
  const [user, setUser] = useState(null);
  const [errorData, setErrorData] = useState([]);
  const [errorDataType, setErrorDataType] = useState([]);
  const [errorSummaryData, setErrorSummaryData] = useState(null);
  // ✅ REMOVED: No longer need to manage invoice log data in the parent.
  // const [invoiceLogData, setInvoiceLogData] = useState([]);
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

    const fetchDashboardData = async () => {
      try {
        const { data } = await axios.get(
          `http://localhost:8000/errors/errors-pie/${userIdentifier}`
        );
        setErrorData([
          { name: "Resolved Errors", value: data.error_counts.resolved },
          { name: "Unresolved Errors", value: data.error_counts.unresolved },
        ]);
        // ✅ FIX: Use the correct keys from your Python model ('validation', 'system', 'integration')
        setErrorDataType([
          { name: "Validation Errors", value: data.error_types.validation },
          { name: "System Errors", value: data.error_types.system },
          { name: "Integration Errors", value: data.error_types.integration },
        ]);

        const summaryResponse = await axios.get(
          `http://localhost:8000/errors/error-summary/${userIdentifier}`
        );
        setErrorSummaryData(summaryResponse.data);

        // ✅ REMOVED: The API call for invoice logs is no longer needed here.
        // The InvoiceLog component will fetch its own data.
      } catch (err) {
        console.error("Error fetching dashboard data:", err);
      }
    };

    fetchDashboardData();
  }, [userIdentifier]);

  return (
    <div className="flex bg-gray-50 min-h-screen">
      <SideBar isOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />
      <div
        className={`flex-1 p-4 sm:p-6 transition-all duration-300 ${
          isSidebarOpen ? "lg:ml-[320px]" : "lg:ml-20"
        }`}
      >
        <h1 className="text-2xl font-bold text-gray-800">
          Analytics & Error Dashboard
        </h1>

        <div className="w-full mt-4">
          <ErrorSummary data={errorSummaryData} />
        </div>

        <div className="flex flex-col lg:flex-row gap-6 mt-6 w-full">
          <div className="flex-1 flex flex-col gap-6">
            {/* ✅ MODIFIED: Pass the userId instead of data. The component handles the rest. */}
            {userIdentifier && <InvoiceLog userId={userIdentifier} />}

            {userIdentifier && <UserErrorLog userId={userIdentifier} />}
          </div>

          <div className="w-full lg:w-auto lg:max-w-[400px] flex flex-col gap-6">
            <ErrorCountPie data={errorData} />
            <ErrorTypePie data={errorDataType} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ErrorDashboard;
