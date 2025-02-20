import React, { useState, useEffect, useCallback } from "react";
import axios from "axios";

const users = ["admin", "UID001", "UID002", "UID003", "UID004", "UID005", "UID006", "UID007", "UID008", "UID009"];
const errorTypes = ["Validation Errors", "System Errors", "Timeout Errors"];

const UserSelection = ({ setErrorData, setErrorDataType }) => {
  const [selectedUser, setSelectedUser] = useState("admin");

  const fetchErrorCounts = useCallback(async () => {
    try {
      const { data } = await axios.get(
        `http://localhost:8000/errors/error-count/${selectedUser}`
      );
      setErrorData([
        { name: "Resolved Errors", value: data.resolved },
        { name: "Unresolved Errors", value: data.unresolved },
      ]);
    } catch (error) {
      console.error("Error fetching error counts:", error);
    }
  }, [selectedUser, setErrorData]);

  const fetchErrorTypes = useCallback(async () => {
    try {
      const { data } = await axios.get(
        `http://localhost:8000/errors/error-type/${selectedUser}`
      );
      setErrorDataType(
        errorTypes.map((name, i) => ({
          name,
          value: Object.values(data)[i],
        }))
      );
    } catch (error) {
      console.error("Error fetching error types:", error);
    }
  }, [selectedUser, setErrorDataType]);

  useEffect(() => {
    fetchErrorCounts();
    fetchErrorTypes();
  }, [fetchErrorCounts, fetchErrorTypes]);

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
