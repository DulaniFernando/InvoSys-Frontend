import React, { useState, useEffect, useCallback } from "react";
import axios from "axios";

// List of available users for selection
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
];

// List of error types to categorize fetched data
const errorTypes = ["Validation Errors", "System Errors", "Timeout Errors"];

const UserSelection2 = ({ setErrorDataType }) => {
  // State to track the selected user, default is "admin"
  const [selectedUser, setSelectedUser] = useState("admin");

  // State to track loading status during API calls
  const [loading, setLoading] = useState(false);

  /**
   * Function to fetch error types for the selected user.
   * Uses useCallback to prevent unnecessary re-creation of this function.
   */
  const fetchErrorTypes = useCallback(async () => {
    setLoading(true); // Indicate data fetching has started
    try {
      // Fetch error type data from backend API
      const { data } = await axios.get(
        `http://localhost:8000/errors/error-type/${selectedUser}`
      );

      // Map fetched data to errorTypes array for consistency
      setErrorDataType(
        errorTypes.map((name, i) => ({
          name,
          value: Object.values(data)[i], // Assign values dynamically
        }))
      );
    } catch (error) {
      console.error("Error fetching error types:", error);
    } finally {
      setLoading(false); // Indicate data fetching is complete
    }
  }, [selectedUser, setErrorDataType]);

  // useEffect triggers fetchErrorTypes() whenever the selected user changes
  useEffect(() => {
    fetchErrorTypes();
  }, [fetchErrorTypes]);

  return (
    <div className="mt-3 flex flex-col items-center">
      {/* Dropdown label */}
      <label className="text-gray-600 font-nunito text-sm mb-1">
        Select User:
      </label>

      {/* User selection dropdown */}
      <select
        className="border p-2 rounded-md focus:ring-2 focus:ring-purple-500 disabled:opacity-50"
        value={selectedUser}
        onChange={(e) => setSelectedUser(e.target.value)}
        disabled={loading} // Disable dropdown while data is loading
      >
        {users.map((user) => (
          <option key={user} value={user}>
            {user === "admin" ? "Admin (All Errors)" : user}{" "}
            {/* Display 'Admin (All Errors)' for admin */}
          </option>
        ))}
      </select>
    </div>
  );
};

export default UserSelection2;
