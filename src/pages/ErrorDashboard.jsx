import React, { useState, useEffect } from "react";
import SideBar from "../components/SidebarUser";
import ErrorSummary from "../components/ErrorSummary";
import InvoiceLog from "../components/InvoiceLog";
import UserErrorLog from "../components/UserErrorLog";
import ErrorCountPie from "../components/ErrorCountPie";
import ErrorTypePie from "../components/ErrorTypePie";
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
        const { data } = await api.get(`/errors/errors-pie/${userIdentifier}`);
        setErrorData([
          { name: "Resolved Errors", value: data.error_counts.resolved },
          { name: "Unresolved Errors", value: data.error_counts.unresolved },
        ]);
        setErrorDataType([
          { name: "Validation Errors", value: data.error_types.validation },
          { name: "System Errors", value: data.error_types.system },
        ]);

        const summaryResponse = await api.get(
          `/errors/error-summary/${userIdentifier}`
        );
        setErrorSummaryData(summaryResponse.data);
      } catch (err) {
        console.error("Error fetching dashboard data:", err);
      }
    };

    fetchDashboardData();
  }, [userIdentifier]);

  return (
    <div className="flex bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen overflow-hidden">
      {/* Sidebar */}
      <div
        className={`fixed md:relative z-50 transition-transform ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        } md:translate-x-0`}
      >
        <SideBar isOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />
      </div>

      {/* Mobile overlay when sidebar is open */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black opacity-40 z-40 md:hidden"
          onClick={toggleSidebar}
        />
      )}

      {/* Main Content */}
      <div
        className={`flex-1 overflow-y-auto transition-all duration-300 ${
          isSidebarOpen ? "md:ml-64" : "md:ml-0"
        }`}
      >
        <div className="w-full max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#050708] mb-2">
              Analytics & Error Dashboard
            </h1>
            <p className="text-[#5F6F65] text-sm sm:text-base">
              Monitor and manage your invoice processing errors
            </p>
          </div>

          {/* Error Summary Section */}
          <div className="mb-8">
            <ErrorSummary data={errorSummaryData} />
          </div>

          {/* Main Grid Layout */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 lg:gap-8">
            {/* Left side: Charts and logs */}
            <div className="xl:col-span-2 space-y-6 lg:space-y-8">
              {userIdentifier && (
                <div className="bg-white rounded-2xl shadow-lg border border-gray-200/50 overflow-hidden transform transition-all duration-300 hover:shadow-xl">
                  <InvoiceLog userId={userIdentifier} />
                </div>
              )}

              {userIdentifier && (
                <div className="bg-white rounded-2xl shadow-lg border border-gray-200/50 overflow-hidden transform transition-all duration-300 hover:shadow-xl">
                  <UserErrorLog userId={userIdentifier} />
                </div>
              )}
            </div>

            {/* Right side: Pie charts */}
            <div className="space-y-6 lg:space-y-8">
              <div className="bg-white rounded-2xl shadow-lg border border-gray-200/50 overflow-hidden transform transition-all duration-300 hover:shadow-xl">
                <ErrorCountPie data={errorData} />
              </div>
              <div className="bg-white rounded-2xl shadow-lg border border-gray-200/50 overflow-hidden transform transition-all duration-300 hover:shadow-xl">
                <ErrorTypePie data={errorDataType} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ErrorDashboard;
