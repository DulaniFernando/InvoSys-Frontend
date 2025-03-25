import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const ErrorLog = () => {
  const [errors, setErrors] = useState([]);
  const [filter, setFilter] = useState("all");
  const [showFilterOptions, setShowFilterOptions] = useState(false);
  const [selectedUser, setSelectedUser] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    fetchErrors();
  }, [filter, selectedUser, startDate, endDate]);

  const fetchErrors = () => {
    let url = "http://localhost:8000/errors/logs?";
    if (filter !== "all") url += `status=${filter}&`;
    if (selectedUser) url += `user=${selectedUser}&`;
    if (startDate && endDate)
      url += `start_date=${startDate}&end_date=${endDate}&`;

    fetch(url)
      .then((res) => res.json())
      .then((data) => setErrors(data))
      .catch((err) => console.error("Error fetching data:", err));
  };

  const exportPDF = () => {
    let url = `http://localhost:8000/errors/export-pdf?`;
    if (filter !== "all") url += `status=${filter}&`;
    if (selectedUser) url += `user=${selectedUser}&`;
    if (startDate && endDate)
      url += `start_date=${startDate}&end_date=${endDate}&`;
    window.open(url, "_blank");
  };

  return (
    <div className="relative p-6 bg-gray-100 min-h-screen">
      {showFilterOptions && (
        <div className="fixed inset-0 bg-black bg-opacity-30 backdrop-blur-sm z-20"></div>
      )}
      <h1 className="text-3xl font-bold mb-4">Error Log</h1>
      <div className="flex justify-between items-center mb-4">
        <div className="space-x-4">
          <button
            className={`px-4 py-2 rounded-md ${
              filter === "all" ? "bg-black text-white" : "bg-gray-200"
            }`}
            onClick={() => setFilter("all")}
          >
            All
          </button>
          <button
            className={`px-4 py-2 rounded-md ${
              filter === "resolved" ? "bg-black text-white" : "bg-gray-200"
            }`}
            onClick={() => setFilter("resolved")}
          >
            Resolved
          </button>
          <button
            className={`px-4 py-2 rounded-md ${
              filter === "unresolved" ? "bg-black text-white" : "bg-gray-200"
            }`}
            onClick={() => setFilter("unresolved")}
          >
            Unresolved
          </button>
        </div>
        <div className="space-x-4 relative">
          <button
            className="px-4 py-2 bg-gray-300 rounded-md"
            onClick={() => setShowFilterOptions(true)}
          >
            Filter
          </button>
          <button
            className="px-4 py-2 bg-gray-300 rounded-md"
            onClick={exportPDF}
          >
            Export
          </button>
        </div>
      </div>
      {showFilterOptions && (
        <div className="fixed top-0 right-0 h-full w-80 bg-white shadow-lg p-6 z-30 overflow-y-auto">
          <button
            className="absolute top-4 right-4 text-xl"
            onClick={() => setShowFilterOptions(false)}
          >
            ×
          </button>
          <h2 className="text-lg font-semibold mb-4">Sort & Filter</h2>
          <label className="block mb-2">
            User ID:
            <input
              type="text"
              className="border rounded p-1 w-full"
              value={selectedUser}
              onChange={(e) => setSelectedUser(e.target.value)}
            />
          </label>
          <label className="block mb-2">
            Start Date:
            <input
              type="date"
              className="border rounded p-1 w-full"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
            />
          </label>
          <label className="block mb-2">
            End Date:
            <input
              type="date"
              className="border rounded p-1 w-full"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
            />
          </label>
          <button
            className="w-full bg-black text-white rounded py-2 mt-4"
            onClick={() => {
              fetchErrors();
              setShowFilterOptions(false);
            }}
          >
            Apply
          </button>
        </div>
      )}
      <div className="bg-white p-4 rounded-lg shadow">
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b text-left">
              <th className="p-2"></th>
              <th className="p-2">Error ID</th>
              <th className="p-2">Status</th>
              <th className="p-2">Invoice ID</th>
              <th className="p-2">User ID</th>
              <th className="p-2">Description</th>
              <th className="p-2">Timestamp</th>
              <th className="p-2">Remarks</th>
            </tr>
          </thead>
          <tbody>
            {errors.map((error) => (
              <tr key={error.errorId} className="border-b">
                <td className="p-2">
                  <input type="checkbox" />
                </td>
                <td className="p-2">{error.errorId}</td>
                <td className="p-2">
                  <span
                    className={`px-2 py-1 text-xs font-semibold rounded-md ${
                      error.status.toLowerCase() === "resolved"
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {error.status}
                  </span>
                </td>
                <td className="p-2">{error.relatedInvoiceId}</td>
                <td className="p-2">{error.userId}</td>
                <td className="p-2">{error.description}</td>
                <td className="p-2">{error.timestamp}</td>
                <td className="p-2">
                  {error.status.toLowerCase() === "resolved" ? (
                    <span className="text-gray-500">...</span>
                  ) : (
                    <button
                      className="px-2 py-1 bg-blue-500 text-white rounded-md"
                      onClick={() => navigate(`/remarks/${error.errorId}`)}
                    >
                      Remark
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ErrorLog;
