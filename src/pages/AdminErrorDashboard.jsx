import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import ErrorTypePie from "../components/ErrorTypePie";
import ErrorCountPie from "../components/ErrorCountPie";
import UserErrors from "../components/UserErros";
import Navbar from "../components/Navbar";
import ErrorSummary from "../components/ErrorSummary";
import InvoiceLog from "../components/InvoiceLog";
import axios from "axios";
import dashboard from "../assets/Dashboard.svg";

const boxShadowStyle = {
  boxShadow: `0 2px 4px -1px #808D7C80, 0 1px 2px -2px #5F6F6580, 0 0 2px #9CA98680`,
  transition: "all 0.3s ease-in-out",
};

const hoverEffect = {
  backgroundColor: "#9CA986",
};

const AdminErrorDashboard = () => {
  const [errorData, setErrorData] = useState([]);
  const [errorDataType, setErrorDataType] = useState([]);
  const [errorSummaryData, setErrorSummaryData] = useState(null);

  const navigate = useNavigate();
  const userIdentifier = "admin";

  useEffect(() => {
    const fetchErrorData = async () => {
      try {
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
          "Integration Errors",
        ];
        setErrorDataType(
          errorTypes.map((name, i) => ({
            name,
            value: Object.values(data.error_types)[i],
          }))
        );

        const summaryResponse = await axios.get(
          `http://localhost:8000/errors/error-summary/${userIdentifier}`
        );
        setErrorSummaryData(summaryResponse.data);
      } catch (error) {
        console.error("Error fetching error data:", error);
      }
    };

    fetchErrorData();
  }, [userIdentifier]);

  return (
    <div className="flex flex-col md:flex-row min-h-screen">
      {/* Sidebar */}
      <Navbar />

      {/* Main Content */}
      <div className="flex-1 p-4 md:p-6 md:ml-[320px]">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:justify-between items-start sm:items-center mb-6 gap-4">
          <h1 className="text-3xl font-bold">Analytics and Error Dashboard</h1>
          <button
            onClick={() => navigate("/admin/error-dashboard/error-log")}
            className="flex flex-col items-center justify-center w-14 h-14 rounded-lg"
            style={{
              backgroundColor: "#C9DABF",
              ...boxShadowStyle,
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.backgroundColor = "#9CA986")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.backgroundColor = "#C9DABF")
            }
          >
            <img src={dashboard} alt="Error Log" className="w-6 h-6" />
            <span className="text-xs font-medium">Error Log</span>
          </button>
        </div>

        {/* Summary Section */}
        <div
          className="w-full rounded-lg p-4 mb-6"
          style={{ backgroundColor: "#C9DABF", ...boxShadowStyle }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.backgroundColor = "#9CA986")
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.backgroundColor = "#C9DABF")
          }
        >
          <ErrorSummary data={errorSummaryData} />
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-6">
            <div
              className="rounded-lg p-4"
              style={{ backgroundColor: "#C9DABF", ...boxShadowStyle }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.backgroundColor = "#9CA986")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.backgroundColor = "#C9DABF")
              }
            >
              <InvoiceLog userId="admin" />
            </div>

            <div
              className="rounded-lg p-4"
              style={{ backgroundColor: "#C9DABF", ...boxShadowStyle }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.backgroundColor = "#B7C79B")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.backgroundColor = "#C9DABF")
              }
            >
              <UserErrors />
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            <div
              className="rounded-lg p-4"
              style={{ backgroundColor: "#C9DABF", ...boxShadowStyle }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.backgroundColor = "#9CA986")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.backgroundColor = "#C9DABF")
              }
            >
              <ErrorCountPie data={errorData} />
            </div>
            <div
              className="rounded-lg p-4"
              style={{ backgroundColor: "#C9DABF", ...boxShadowStyle }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.backgroundColor = "#9CA986")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.backgroundColor = "#C9DABF")
              }
            >
              <ErrorTypePie data={errorDataType} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminErrorDashboard;
