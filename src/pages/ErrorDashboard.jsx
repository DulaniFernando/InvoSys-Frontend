import React, { useState, useEffect } from "react";
import axios from "axios";
import SideBar from "../components/SidebarUser";
import ErrorSummary from "../components/ErrorSummary";
import InvoiceLog from "../components/InvoiceLog";
import UserErrorLog from "../components/UserErrorLog";
import ErrorCountPie from "../components/ErrorCountPie";
import ErrorTypePie from "../components/ErrorTypePie";

const boxShadowStyle = {
  boxShadow: `0 2px 4px -1px #808D7C80, 0 1px 2px -2px #5F6F6580, 0 0 2px #9CA98680`,
  transition: "all 0.3s ease-in-out",
  backgroundColor: "#C9DABF",
  borderRadius: "0.5rem",
  padding: "1rem",
};

const hoverColor = "#9CA986";
const hoverLightColor = "#B7C79B";

const applyHover = (e, color = hoverColor) => {
  e.currentTarget.style.backgroundColor = color;
};

const removeHover = (e) => {
  e.currentTarget.style.backgroundColor = boxShadowStyle.backgroundColor;
};

const ErrorDashboard = () => {
  const [user, setUser] = useState(null);
  const [errorData, setErrorData] = useState([]);
  const [errorDataType, setErrorDataType] = useState([]);
  const [errorSummaryData, setErrorSummaryData] = useState(null);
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
        setErrorDataType([
          { name: "Validation Errors", value: data.error_types.validation },
          { name: "System Errors", value: data.error_types.system },
          { name: "Integration Errors", value: data.error_types.integration },
        ]);

        const summaryResponse = await axios.get(
          `http://localhost:8000/errors/error-summary/${userIdentifier}`
        );
        setErrorSummaryData(summaryResponse.data);
      } catch (err) {
        console.error("Error fetching dashboard data:", err);
      }
    };

    fetchDashboardData();
  }, [userIdentifier]);

  return (
    <div className="flex flex-col md:flex-row min-h-screen">
      <SideBar isOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />

      <div
        className={`flex-1 p-4 md:p-6 transition-all duration-300 ${
          isSidebarOpen ? "md:ml-[320px]" : "md:ml-20"
        }`}
      >
        <h1 className="text-3xl font-bold mb-6">
          Analytics and Error Dashboard
        </h1>

        {/* Error Summary */}
        <div
          style={boxShadowStyle}
          onMouseEnter={applyHover}
          onMouseLeave={removeHover}
          className="mb-6"
        >
          <ErrorSummary data={errorSummaryData} />
        </div>

        {/* Grid layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left side: invoice + user errors */}
          <div className="lg:col-span-2 space-y-6">
            {userIdentifier && (
              <div
                style={boxShadowStyle}
                onMouseEnter={applyHover}
                onMouseLeave={removeHover}
              >
                <InvoiceLog userId={userIdentifier} />
              </div>
            )}

            {userIdentifier && (
              <div
                style={boxShadowStyle}
                onMouseEnter={(e) => applyHover(e, hoverLightColor)}
                onMouseLeave={removeHover}
              >
                <UserErrorLog userId={userIdentifier} />
              </div>
            )}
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
