import React from "react";
import { useNavigate } from "react-router-dom";

const ApproverInterface = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <h1 className="text-4xl font-bold mb-12 text-gray-800">Approver Interface</h1>
      <div className="flex space-x-6">
        <button
          className="px-6 py-3 bg-blue-600 text-white text-lg rounded-xl hover:bg-blue-700 transition"
          onClick={() => navigate('/ToApprove')}
        >
          Web Approvals
        </button>
        <button className="px-6 py-3 bg-green-600 text-white text-lg rounded-xl hover:bg-green-700 transition">
          Mobile Approvals
        </button>
      </div>
    </div>
  );
};

export default ApproverInterface;
