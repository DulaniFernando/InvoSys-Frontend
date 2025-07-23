// frontend/pages/AdminErrorDashboard.jsx

import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import ErrorTypePie from "../components/ErrorTypePie";
import ErrorCountPie from "../components/ErrorCountPie";
import UserErrors from "../components/UserErros";
import Navbar from "../components/Navbar";
import ErrorSummary from "../components/ErrorSummary";
import InvoiceLog from "../components/InvoiceLog";
import axios from "axios";

const AdminErrorDashboard = () => {
  const [errorData, setErrorData] = useState([]);
  const [errorDataType, setErrorDataType] = useState([]);
  const [errorSummaryData, setErrorSummaryData] = useState(null);
  const [invoiceLogData, setInvoiceLogData] = useState([]);

  const navigate = useNavigate();

  // For admin, we force the identifier to "admin" so that all errors are returned.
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

        // ✅ CHANGE: Updated error type names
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

        const invoiceResponse = await axios.get(
          `http://localhost:8000/errors/invoice-log/${userIdentifier}`
        );
        if (invoiceResponse.data && Array.isArray(invoiceResponse.data.data)) {
          setInvoiceLogData(invoiceResponse.data.data);
        } else {
          setInvoiceLogData([]);
        }
      } catch (error) {
        console.error("Error fetching error data:", error);
        setInvoiceLogData([]);
      }
    };

    fetchErrorData();
  }, [userIdentifier]);

  return (
    <div className="flex">
      {/* Sidebar */}
      <Navbar />

      {/* Main Content */}
      <div className="flex-1 p-6 ml-[320px]">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">Error Dashboard</h1>
          <button
            onClick={() => navigate("/admin/error-dashboard/error-log")}
            className="flex flex-col items-center justify-center w-14 h-14 bg-gray-100 rounded-lg shadow-md hover:bg-gray-200"
          >
            <img src="/path-to-icon.svg" alt="Error Log" className="w-6 h-6" />
            <span className="text-xs font-medium">Error Log</span>
          </button>
        </div>

        <div className="w-full">
          <ErrorSummary data={errorSummaryData} />
        </div>

        <div className="flex justify-between mt-6 w-full">
          <div className="flex-1 mr-6 space-y-6">
            <InvoiceLog data={invoiceLogData} />
            <UserErrors />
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

export default AdminErrorDashboard;
