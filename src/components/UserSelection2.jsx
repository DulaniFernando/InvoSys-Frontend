import React, { useState, useEffect } from "react";
import axios from "axios";

const UserSelection2 = ({ setErrorDataType }) => {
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
    const fetchErrorTypes = async () => {
      try {
        const response = await axios.get(
          `http://localhost:8000/errors/error-type/${selectedUser}`
        );
        setErrorDataType([
          { name: "Validation Errors", value: response.data.validation },
          { name: "System Errors", value: response.data.system },
          { name: "Timeout Errors", value: response.data.timeout },
        ]);
      } catch (error) {
        console.error("Error fetching error types:", error);
      }
    };

    fetchErrorTypes();
  }, [selectedUser, setErrorDataType]); // Re-fetch data when selection changes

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

export default UserSelection2;
