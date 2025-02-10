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
];

const UserSelection = ({ setErrorData }) => {
  const [selectedUser, setSelectedUser] = useState("admin"); // Default user
  const [loading, setLoading] = useState(false); // Loading state

  // Fetch error counts when the selected user changes
  const fetchErrorCounts = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await axios.get(
        `http://localhost:8000/errors/error-count/${selectedUser}`
      );
      setErrorData(
        ["Resolved Errors", "Unresolved Errors"].map((name, i) => ({
          name,
          value: i === 0 ? data.resolved : data.unresolved,
        }))
      );
    } catch (error) {
      console.error("Error fetching error counts:", error);
    } finally {
      setLoading(false);
    }
  }, [selectedUser, setErrorData]);

  useEffect(() => {
    fetchErrorCounts();
  }, [fetchErrorCounts]);

  return (
    <div className="mt-3 flex flex-col items-center">
      <label className="text-gray-600 font-nunito text-sm mb-1">
        Select User:
      </label>
      <select
        className="border p-2 rounded-md focus:ring-2 focus:ring-purple-500 disabled:opacity-50"
        value={selectedUser}
        onChange={(e) => setSelectedUser(e.target.value)}
        disabled={loading}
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
