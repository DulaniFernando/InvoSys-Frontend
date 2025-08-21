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
  const [activeTab, setActiveTab] = useState("overview");

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  const tabs = [
    { id: "overview", label: "Overview", icon: "📊" },
    { id: "logs", label: "Error Logs", icon: "📋" },
    { id: "analytics", label: "Analytics", icon: "📈" },
  ];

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
        className={`flex-1 flex flex-col transition-all duration-300 ${
          isSidebarOpen ? "md:ml-64" : "md:ml-0"
        }`}
      >
        {/* Header */}
        <div className="flex-shrink-0 p-4 sm:p-6 lg:p-8 border-b border-gray-200 bg-white">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#050708] mb-2">
              Analytics & Error Dashboard
            </h1>
            <p className="text-[#5F6F65] text-sm sm:text-base">
              Monitor and manage your invoice processing errors
            </p>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex-shrink-0 bg-white border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav className="flex space-x-8">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-4 px-1 text-sm font-medium border-b-2 transition-colors duration-200 ${
                    activeTab === tab.id
                      ? "border-[#5F6F65] text-[#5F6F65]"
                      : "border-transparent text-gray-500 hover:text-[#5F6F65] hover:border-gray-300"
                  }`}
                >
                  <span className="mr-2">{tab.icon}</span>
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Tab Content */}
        <div className="flex-1 overflow-y-auto">
          <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
            {activeTab === "overview" && (
              <div className="space-y-6">
                {/* Error Summary */}
                <ErrorSummary data={errorSummaryData} />

                {/* Charts Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="bg-white rounded-2xl shadow-lg border border-gray-200/50 overflow-hidden">
                    <ErrorCountPie data={errorData} />
                  </div>
                  <div className="bg-white rounded-2xl shadow-lg border border-gray-200/50 overflow-hidden">
                    <ErrorTypePie data={errorDataType} />
                  </div>
                </div>
              </div>
            )}

            {activeTab === "logs" && userIdentifier && (
              <div className="bg-white rounded-2xl shadow-lg border border-gray-200/50 overflow-hidden">
                <UserErrorLog userId={userIdentifier} />
              </div>
            )}

            {activeTab === "analytics" && userIdentifier && (
              <div className="bg-white rounded-2xl shadow-lg border border-gray-200/50 overflow-hidden">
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
