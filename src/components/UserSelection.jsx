import React, { useState, useEffect } from "react";
import axios from "axios";

const UserSelection = ({ setErrorData }) => {
  const [selectedUser, setSelectedUser] = useState("admin"); // Default to admin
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

  useEffect(() => {
    const fetchErrorCounts = async () => {
      try {
        const response = await axios.get(
          `http://localhost:8000/errors/error-count/${selectedUser}`
        );
        setErrorData([
          { name: "Resolved Errors", value: response.data.resolved },
          { name: "Unresolved Errors", value: response.data.unresolved },
        ]);
      } catch (error) {
        console.error("Error fetching error counts:", error);
      }
    };

    fetchErrorCounts();
  }, [selectedUser, setErrorData]); // Re-fetch data when selection changes

  return (
    <div>
      <label>Select User: </label>
      <select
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
