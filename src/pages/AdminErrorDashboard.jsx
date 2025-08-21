import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import ErrorTypePie from "../components/ErrorTypePie";
import ErrorCountPie from "../components/ErrorCountPie";
import UserErrors from "../components/UserErrors";
import Navbar from "../components/Navbar";
import ErrorSummary from "../components/ErrorSummary";
import InvoiceLog from "../components/InvoiceLog";
import dashboard from "../assets/Dashboard.svg";
import api from "../api";

const AdminErrorDashboard = () => {
  const [errorData, setErrorData] = useState([]);
  const [errorDataType, setErrorDataType] = useState([]);
  const [errorSummaryData, setErrorSummaryData] = useState(null);
  const [isNavbarOpen, setIsNavbarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState("overview");

  const navigate = useNavigate();
  const userIdentifier = "admin";

  const toggleNavbar = () => setIsNavbarOpen(!isNavbarOpen);

  const tabs = [
    { id: "overview", label: "Overview", icon: "📊" },
    { id: "logs", label: "Error Logs", icon: "📋" },
    { id: "analytics", label: "Analytics", icon: "📈" },
  ];

  useEffect(() => {
    const fetchErrorData = async () => {
      try {
        const { data } = await api.get(`/errors/errors-pie/${userIdentifier}`);
        setErrorData([
          { name: "Resolved Errors", value: data.error_counts.resolved },
          { name: "Unresolved Errors", value: data.error_counts.unresolved },
        ]);

        const errorTypes = ["Validation Errors", "System Errors"];
        setErrorDataType(
          errorTypes.map((name, i) => ({
            name,
            value: Object.values(data.error_types)[i],
          }))
        );

        const summaryResponse = await api.get(
          `/errors/error-summary/${userIdentifier}`
        );
        setErrorSummaryData(summaryResponse.data);
      } catch (error) {
        console.error("Error fetching error data:", error);
      }
    };

    fetchErrorData();
  }, [userIdentifier]);

  return (
    <div className="flex bg-gradient-to-br from-gray-50 to-gray-100 h-screen overflow-hidden">
      {/* Sidebar */}
      <div
        className={`fixed md:relative z-50 transition-transform duration-300 ease-in-out ${
          isNavbarOpen ? "translate-x-0" : "-translate-x-full"
        } md:translate-x-0`}
      >
        <Navbar isOpen={isNavbarOpen} toggleNavbar={toggleNavbar} />
      </div>

      {/* Mobile overlay */}
      {isNavbarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={toggleNavbar}
        />
      )}

      {/* Main Content */}
      <div
        className={`flex-1 flex flex-col transition-all duration-300 min-w-0 ${
          isNavbarOpen ? "md:ml-80" : "md:ml-0"
        }`}
      >
        {/* Compact Header */}
        <div className="flex-shrink-0 p-3 sm:p-4 border-b border-gray-200 bg-white">
          <div className="w-full px-2 flex justify-between items-center">
            <div>
              <h1 className="text-xl sm:text-2xl font-bold text-[#050708] mb-1">
                Admin Analytics & Error Dashboard
              </h1>
              <p className="text-[#5F6F65] text-xs sm:text-sm">
                Monitor and manage system-wide invoice processing errors
              </p>
            </div>
            <button
              onClick={() => navigate("/admin/error-dashboard/error-log")}
              className="flex flex-col items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-lg bg-[#C9DAC0] hover:bg-[#99B2C6] transition-all duration-200 shadow-sm"
            >
              <img
                src={dashboard}
                alt="Error Log"
                className="w-5 h-5 sm:w-6 sm:h-6"
              />
              <span className="text-xs font-medium">Log</span>
            </button>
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

            {activeTab === "logs" && (
              <div className="h-full bg-white rounded-xl shadow-lg border border-gray-200/50 overflow-hidden">
                <UserErrors />
              </div>
            )}

            {activeTab === "analytics" && (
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

export default AdminErrorDashboard;
