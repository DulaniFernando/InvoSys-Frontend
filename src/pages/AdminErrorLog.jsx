import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios"; // Using axios for easier POST requests

const ErrorLog = () => {
  const [errors, setErrors] = useState([]);
  const [filter, setFilter] = useState("all");
  const [showFilterOptions, setShowFilterOptions] = useState(false);
  const [selectedUser, setSelectedUser] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const navigate = useNavigate();

  const fetchErrors = () => {
    let url = "http://localhost:8000/errors/logs?";
    if (filter !== "all") url += `status=${filter}&`;
    if (selectedUser) url += `user=${selectedUser}&`;
    if (startDate && endDate)
      url += `start_date=${startDate}&end_date=${endDate}&`;

    // Make sure your backend returns the MongoDB "_id" for each error
    axios
      .get(url)
      .then((res) => setErrors(res.data))
      .catch((err) => console.error("Error fetching data:", err));
  };

  useEffect(() => {
    fetchErrors();
  }, [filter, selectedUser, startDate, endDate]);

  const handleRetry = async (logId) => {
    if (!logId) {
      alert("Error: Log ID is missing.");
      return;
    }
    try {
      await axios.post(`http://localhost:8000/errors/retry/${logId}`);
      alert("The integration has been successfully re-queued for processing.");
      fetchErrors(); // Refresh the list to show the updated "retried" status
    } catch (err) {
      console.error("Retry failed:", err);
      alert(`Retry failed: ${err.response?.data?.detail || err.message}`);
    }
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
      {/* ... (Your filter UI remains the same) ... */}
      <h1 className="text-3xl font-bold mb-4">Error Log</h1>
      {/* ... Buttons ... */}

      <div className="bg-white p-4 rounded-lg shadow">
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b text-left">
              <th className="p-2">Error ID</th>
              <th className="p-2">Status</th>
              <th className="p-2">Invoice ID</th>
              <th className="p-2">User ID</th>
              <th className="p-2">Description</th>
              <th className="p-2">Timestamp</th>
              <th className="p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {errors.map((error) => (
              <tr key={error._id} className="border-b">
                <td className="p-2">{error.errorId}</td>
                <td className="p-2">
                  <span
                    className={`px-2 py-1 text-xs font-semibold rounded-md ${
                      error.status === "resolved"
                        ? "bg-green-100 text-green-700"
                        : error.status === "unresolved"
                        ? "bg-red-100 text-red-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {error.status}
                  </span>
                </td>
                <td className="p-2">{error.relatedInvoiceId}</td>
                <td className="p-2">{error.userId}</td>
                <td className="p-2">{error.description}</td>
                <td className="p-2">
                  {new Date(error.timestamp).toLocaleString()}
                </td>
                <td className="p-2 space-x-2">
                  {error.status === "unresolved" && (
                    <>
                      <button
                        className="px-2 py-1 text-xs bg-blue-500 text-white rounded-md hover:bg-blue-600"
                        onClick={() => navigate(`/remarks/${error.errorId}`)}
                      >
                        Remark
                      </button>
                      {error.category === "system" && (
                        <button
                          className="px-2 py-1 text-xs bg-green-500 text-white rounded-md hover:bg-green-600"
                          onClick={() => handleRetry(error._id)}
                        >
                          Retry
                        </button>
                      )}
                    </>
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
