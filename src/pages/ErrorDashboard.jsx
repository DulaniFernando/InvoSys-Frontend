import React, { useState } from "react";
import ErrorTypePie from "../components/ErrorTypePie";
import UserSelection from "../components/UserSelection";
import ErrorCountPie from "../components/ErrorCountPie";
import Navbar from "../components/Navbar";

const ErrorDashboard = () => {
  const [errorData, setErrorData] = useState([]);
  const [errorDataType, setErrorDataType] = useState([]);

  return (
    <div className="p-6">
      <Navbar />
      <div className="mb-6 flex justify-center">
        <UserSelection
          setErrorData={setErrorData}
          setErrorDataType={setErrorDataType}
        />
      </div>
      <div className="flex justify-end">
        <div className="w-full max-w-[400px] flex flex-col space-y-6">
          <ErrorCountPie data={errorData} />
          <ErrorTypePie data={errorDataType} />
        </div>
      </div>
    </div>
  );
};

export default ErrorDashboard;
