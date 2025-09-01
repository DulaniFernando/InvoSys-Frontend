/**
 * @fileoverview Error dashboard page displaying comprehensive error analytics and logs.
 * Provides overview, detailed logs, and analytics for error tracking and resolution.
 * @author InvoSys Team
 * @version 1.0.0
 */

import React, { useState, useEffect } from "react";
import SideBar from "../components/SidebarUser";
import ErrorSummary from "../components/ErrorSummary";
import InvoiceLog from "../components/InvoiceLog";
import UserErrorLog from "../components/UserErrorLog";
import ErrorCountPie from "../components/ErrorCountPie";
import ErrorTypePie from "../components/ErrorTypePie";
import api from "../api";

/**
 * Error dashboard component with tabbed interface for error management
 * @component
 * @returns {React.JSX.Element} Error dashboard with analytics, logs, and overview
 */
const ErrorDashboard = () => {
  const [user, setUser] = useState(null);
  const [errorData, setErrorData] = useState([]);
  const [errorDataType, setErrorDataType] = useState([]);
  const [errorSummaryData, setErrorSummaryData] = useState(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState("overview");

  /**
   * Toggles the sidebar visibility state
   * @function toggleSidebar
   */
  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  /**
   * Tab configuration for the dashboard navigation
   * @constant {Array<Object>} tabs
   */
  const tabs = [
    { id: "overview", label: "Overview", icon: "📊" },
    { id: "logs", label: "Error Logs", icon: "📋" },
    { id: "analytics", label: "Analytics", icon: "📈" },
  ];

  useEffect(() => {
    /**
     * Fetches current user information for personalized error data
     * @async
     * @function fetchCurrentUser
     */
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
    <div className="flex bg-gradient-to-br from-gray-50 to-gray-100 h-screen overflow-hidden">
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
        className={`flex-1 flex flex-col transition-all duration-300 min-w-0 ${
          isSidebarOpen ? "md:ml-80" : "md:ml-0"
        }`}
      >
        {/* Compact Header */}
        <div className="flex-shrink-0 p-3 sm:p-4 border-b border-gray-200 bg-white">
          <div className="w-full px-2">
            <h1 className="text-xl sm:text-2xl font-bold text-[#050708] mb-1">
              Analytics & Error Dashboard
            </h1>
            <p className="text-[#5F6F65] text-xs sm:text-sm">
              Monitor and manage your invoice processing errors
            </p>
          </div>
        </div>

        {/* Compact Tab Navigation */}
        <div className="flex-shrink-0 bg-white border-b border-gray-200">
          <div className="w-full px-3 sm:px-4">
            <nav className="flex space-x-6">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-3 px-1 text-xs sm:text-sm font-medium border-b-2 transition-colors duration-200 ${
                    activeTab === tab.id
                      ? "border-[#5F6F65] text-[#5F6F65]"
                      : "border-transparent text-gray-500 hover:text-[#5F6F65] hover:border-gray-300"
                  }`}
                >
                  <span className="mr-1 text-sm">{tab.icon}</span>
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Tab Content - No Scrolling */}
        <div className="flex-1 overflow-hidden">
          <div className="h-full p-3 sm:p-4 w-full">
            {activeTab === "overview" && (
              <div className="h-full flex flex-col space-y-3">
                {/* Compact Error Summary */}
                <div className="flex-shrink-0">
                  <ErrorSummary data={errorSummaryData} />
                </div>

                {/* Compact Charts Grid - Fixed Height */}
                <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-4 min-h-0">
                  <div className="bg-white rounded-xl shadow-lg border border-gray-200/50 overflow-hidden">
                    <ErrorCountPie data={errorData} />
                  </div>
                  <div className="bg-white rounded-xl shadow-lg border border-gray-200/50 overflow-hidden">
                    <ErrorTypePie data={errorDataType} />
                  </div>
                </div>
              </div>
            )}

            {activeTab === "logs" && userIdentifier && (
              <div className="h-full bg-white rounded-xl shadow-lg border border-gray-200/50 overflow-hidden">
                <UserErrorLog userId={userIdentifier} />
              </div>
            )}

            {activeTab === "analytics" && userIdentifier && (
              <div className="h-full bg-white rounded-xl shadow-lg border border-gray-200/50 overflow-hidden">
                <InvoiceLog userId={userIdentifier} />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ErrorDashboard;
