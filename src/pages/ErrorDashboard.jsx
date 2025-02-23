import React, { useState } from "react";
import ErrorTypePie from "../components/ErrorTypePie";
import UserSelection from "../components/UserSelection";
import ErrorCountPie from "../components/ErrorCountPie";
import UserErrors from "../components/UserErros"; // Import the new User Error Chart
import Navbar from "../components/Navbar";

const ErrorDashboard = () => {
  const [errorData, setErrorData] = useState([]);
  const [errorDataType, setErrorDataType] = useState([]);
  const [selectedUser, setSelectedUser] = useState("admin"); // Store selected user


  return (
    <div className="flex">
      {/* Sidebar (Navbar) - Fixed to the left */}
      <div className="fixed left-0 top-0 h-full w-64 z-50">
        <Navbar />
      </div>

      {/* Main Content - Add left padding to avoid overlap */}
      <div className="flex-1 pl-64 pt-6 p-6">
        <div className="mb-6 flex justify-center">
          <UserSelection
            setErrorData={setErrorData}
            setErrorDataType={setErrorDataType}
          />
        </div>

        {/* New layout: User Error Chart on the left, Pie Charts on the right */}
        <div className="flex justify-between mt-6 space-x-6">
          {/* User Error Chart (Left) */}
          <div className="w-full max-w-[500px]">
            <UserErrors />
          </div>

          {/* Error Count & Type Pie Charts (Right) */}
          <div className="w-full max-w-[400px] flex flex-col space-y-6">
            <ErrorCountPie data={errorData} />
            <ErrorTypePie data={errorDataType} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ErrorDashboard;
