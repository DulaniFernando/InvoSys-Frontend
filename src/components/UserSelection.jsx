  import React, { useState, useEffect, useCallback } from "react";
  import axios from "axios";

  const users = [
    "admin",
    "UID001",
    "UID002",
    "UID003",
    "UID004",
    "UID005",
    "UID006",
    "UID007",
    "UID008",
    "UID009",
  ];
  const errorTypes = ["Validation Errors", "System Errors", "Timeout Errors"];

  const UserSelection = ({
    setErrorData,
    setErrorDataType,
    setErrorSummaryData,
    setInvoiceLogData,
  }) => {
    const [selectedUser, setSelectedUser] = useState("admin");

    const fetchErrorData = useCallback(async () => {
      try {
        const { data } = await axios.get(
          `http://localhost:8000/errors/errors-pie/${selectedUser}`
        );
    
        setErrorData([
          { name: "Resolved Errors", value: data.error_counts.resolved },
          { name: "Unresolved Errors", value: data.error_counts.unresolved },
        ]);
    
        setErrorDataType(
          errorTypes.map((name, i) => ({
            name,
            value: Object.values(data.error_types)[i],
          }))
        );
    
        // Fetch error summary data for the selected user
        const summaryResponse = await axios.get(
          `http://localhost:8000/errors/error-summary/${selectedUser}`
        );
        setErrorSummaryData(summaryResponse.data);
    
        // Fetch invoice log data (FIX: Handling API response)
        const invoiceResponse = await axios.get(
          `http://localhost:8000/errors/invoice-log/${selectedUser}`
        );
    
        if (invoiceResponse.data && Array.isArray(invoiceResponse.data.data)) {
          setInvoiceLogData(invoiceResponse.data.data);
        } else {
          setInvoiceLogData([]); // Handle unexpected structure
        }
      } catch (error) {
        console.error("Error fetching error data:", error);
        setInvoiceLogData([]); // Prevent errors when data fails
      }
    }, [
      selectedUser,
      setErrorData,
      setErrorDataType,
      setErrorSummaryData,
      setInvoiceLogData,
    ]);
    
    useEffect(() => {
      fetchErrorData();
    }, [fetchErrorData]);

    return (
      <div className="mt-3 flex flex-col items-center">
        <label className="text-gray-600 font-nunito text-sm mb-1">
          Select User:
        </label>
        <select
          className="border p-2 rounded-md focus:ring-2 focus:ring-purple-500"
          value={selectedUser}
          onChange={(e) => setSelectedUser(e.target.value)}
        >
          {users.map((user) => (
            <option key={user} value={user}>
              {user === "admin" ? "Admin (All Errors)" : user}
            </option>
          ))}
        </select>
      </div>
    );
  };

  export default UserSelection;
