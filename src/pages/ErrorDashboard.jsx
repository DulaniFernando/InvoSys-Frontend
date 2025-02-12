import React, { useState } from "react";
import ResolvedPie from "../components/ResolvedPie";
import ErrorTypePie from "../components/ErrorTypePie";
import UserSelection from "../components/UserSelection";

const ErrorDashboard = () => {
  const [errorData, setErrorData] = useState([]);
  const [errorDataType, setErrorDataType] = useState([]);

  return (
    <div className="p-6">
      <div className="mb-6 flex justify-center">
        <UserSelection
          setErrorData={setErrorData}
          setErrorDataType={setErrorDataType}
        />
      </div>
      <div className="flex justify-end">
        <div className="flex flex-col space-y-6">
          <ResolvedPie data={errorData} />
          <ErrorTypePie data={errorDataType} />
        </div>
      </div>
    </div>
  );
};

export default ErrorDashboard;
