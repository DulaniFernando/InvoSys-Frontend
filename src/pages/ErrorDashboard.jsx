import React, { useState, useEffect } from "react";
import axios from "axios";
import SideBar from "../components/SidebarUser";
import ErrorSummary from "../components/ErrorSummary";
import InvoiceLog from "../components/InvoiceLog";
import UserErrorLog from "../components/UserErrorLog";
import api from "../api";

const ErrorDashboard = () => {
  const [user, setUser] = useState(null);
  const [errorData, setErrorData] = useState([]);
  const [errorDataType, setErrorDataType] = useState([]);
  const [errorSummaryData, setErrorSummaryData] = useState(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  useEffect(() => {
    const fetchCurrentUser = async () => {
      try {
        const { data } = await api.get("/errors/me");
        setUser(data);
      } catch (error) {
        console.error("Failed to fetch user details:", error);
        // Optionally redirect to login here
      }
    };
    fetchCurrentUser();
  }, []);

  const userIdentifier = user ? (user.role === "admin" ? "admin" : user.id ?? null) : null;

  useEffect(() => {
    if (!userIdentifier) return;

    const fetchDashboardData = async () => {
      try {
        const { data } = await api.get(`/errors/errors-pie/${userIdentifier}`);
        setErrorData([
          { name: "Resolved Errors", value: data.error_counts.resolved },
          { name: "Unresolved Errors", value: data.error_counts.unresolved },
        ]);
        setErrorDataType([
          { name: "Validation Errors", value: data.error_types.validation },
          { name: "System Errors", value: data.error_types.system },
          { name: "Integration Errors", value: data.error_types.integration },
        ]);

        const summaryResponse = await api.get(`/errors/error-summary/${userIdentifier}`);
        setErrorSummaryData(summaryResponse.data);

        const invoiceResponse = await api.get(`/errors/invoice-log/${userIdentifier}`);
        setInvoiceLogData(Array.isArray(invoiceResponse.data.data) ? invoiceResponse.data.data : []);
      } catch (err) {
        console.error("Error fetching dashboard data:", err);
      }
    };

    fetchErrorData();
  }, [userIdentifier]);

  return (
    <div className="flex flex-col md:flex-row min-h-screen">
      <SideBar isOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />

      <div className={`flex-1 p-6 transition-all duration-300 ${isSidebarOpen ? "ml-[320px]" : "ml-[50px]"}`}>
        <h1 className="text-2xl font-bold">Analytics & Error Dashboard</h1>

        {/* Error Summary */}
        <div
          style={boxShadowStyle}
          onMouseEnter={applyHover}
          onMouseLeave={removeHover}
          className="mb-6"
        >
          <ErrorSummary data={errorSummaryData} />
        </div>

        <div className="flex justify-between mt-6 w-full">
          <div className="flex-1 mr-6 space-y-6">
            <InvoiceLog data={invoiceLogData} />
            {userIdentifier && <UserErrorLog userId={userIdentifier} />}
          </div>

          {/* Right side: pies */}
          <div className="space-y-6">
            <div
              style={boxShadowStyle}
              onMouseEnter={applyHover}
              onMouseLeave={removeHover}
            >
              <ErrorCountPie data={errorData} />
            </div>
            <div
              style={boxShadowStyle}
              onMouseEnter={applyHover}
              onMouseLeave={removeHover}
            >
              <ErrorTypePie data={errorDataType} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ErrorDashboard;
