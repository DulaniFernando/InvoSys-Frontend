// frontend/src/pages/AdminErrorLog.jsx

import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import ErrorDetailModal from "../components/ErrorDetailModal";

const AdminErrorLog = () => {
  const [errors, setErrors] = useState([]);
  const [filter, setFilter] = useState("all"); // ✅ CHANGE: Default view is now 'all'
  const [showFilterOptions, setShowFilterOptions] = useState(false);
  const [selectedUser, setSelectedUser] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedError, setSelectedError] = useState(null);

  const navigate = useNavigate();

  const fetchErrors = () => {
    let url = "http://localhost:8000/errors/logs?";
    const params = new URLSearchParams();

    // This logic correctly omits the status param when filter is 'all'
    if (filter !== "all") params.append("status", filter);
    if (selectedUser) params.append("user", selectedUser);
    if (startDate) params.append("start_date", startDate);
    if (endDate) params.append("end_date", endDate);

    axios
      .get(`${url}${params.toString()}`)
      .then((res) => {
        setErrors(Array.isArray(res.data) ? res.data : []);
      })
      .catch((err) => {
        console.error("Error fetching data:", err);
        setErrors([]);
      });
  };

  useEffect(() => {
    fetchErrors();
  }, [filter]); // ✅ FIX: This re-runs the fetch whenever the main filter buttons are clicked.

  const applyFilters = () => {
    fetchErrors();
    setShowFilterOptions(false);
  };

  // This useEffect will now apply date/user filters when the apply button is clicked.
  // We don't need a separate one. The button click handles it.

  const exportPDF = () => {
    let url = `http://localhost:8000/errors/export-pdf?`;
    const params = new URLSearchParams();

    if (filter !== "all") params.append("status", filter);
    if (selectedUser) params.append("user", selectedUser);
    if (startDate) params.append("start_date", startDate);
    if (endDate) params.append("end_date", endDate);

    window.open(`${url}${params.toString()}`, "_blank");
  };

  const handleRetry = async (logId, payload) => {
    if (!logId) {
      alert("Error: Log ID is missing.");
      return;
    }

    try {
      if (payload) {
        // If a payload is provided, use the new endpoint
        await axios.post(
          `http://localhost:8000/errors/retry-with-payload/${logId}`,
          payload
        );
        alert(
          "The integration has been successfully re-queued with the edited payload."
        );
      } else {
        // Otherwise, use the simple retry endpoint
        await axios.post(`http://localhost:8000/errors/retry/${logId}`);
        alert("The integration has been successfully re-queued.");
      }

      setIsModalOpen(false); // Close modal on success
      fetchErrors(); // Refresh the error list
    } catch (err) {
      alert(`Retry failed: ${err.response?.data?.detail || err.message}`);
    }
  };

  const handleResolveClick = (error) => {
    setSelectedError(error);
    setIsModalOpen(true);
  };

  return (
    <div className="relative p-6 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-4">Error Log</h1>

      {/* Filter Buttons */}
      <div className="flex justify-between items-center mb-4">
        <div className="space-x-4">
          {["all", "resolved", "unresolved", "retrying"].map((status) => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`px-4 py-2 rounded-md ${
                filter === status ? "bg-black text-white" : "bg-gray-200"
              }`}
            >
              {status.charAt(0).toUpperCase() + status.slice(1)}
            </button>
          ))}
        </div>
        <div className="space-x-4">
          <button
            onClick={() => setShowFilterOptions(true)}
            className="px-4 py-2 bg-gray-300 rounded-md"
          >
            Filter
          </button>
          <button
            onClick={exportPDF}
            className="px-4 py-2 bg-gray-300 rounded-md"
          >
            Export
          </button>
        </div>
      </div>

      {/* Filter Panel */}
      {showFilterOptions && (
        <>
          <div
            className="fixed inset-0 bg-black bg-opacity-30 z-20"
            onClick={() => setShowFilterOptions(false)}
          ></div>
          <div className="fixed top-0 right-0 h-full w-80 bg-white shadow-lg p-6 z-30 overflow-y-auto">
            <button
              onClick={() => setShowFilterOptions(false)}
              className="absolute top-4 right-4 text-xl font-bold"
            >
              ×
            </button>
            <h2 className="text-lg font-semibold mb-4">Sort & Filter</h2>

            <label className="block mb-2 text-sm font-medium">User ID:</label>
            <input
              type="text"
              value={selectedUser}
              onChange={(e) => setSelectedUser(e.target.value)}
              className="border rounded p-2 w-full mb-4"
            />

            <label className="block mb-2 text-sm font-medium">
              Start Date:
            </label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="border rounded p-2 w-full mb-4"
            />

            <label className="block mb-2 text-sm font-medium">End Date:</label>
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="border rounded p-2 w-full mb-4"
            />

            <button
              onClick={applyFilters}
              className="w-full bg-black text-white rounded py-2 hover:bg-gray-800"
            >
              Apply
            </button>
          </div>
        </>
      )}

      {/* Error Table */}
      <div className="bg-white p-4 rounded-lg shadow overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="border-b text-left text-gray-600">
              <th className="p-3 font-semibold">Error ID</th>
              <th className="p-3 font-semibold">Status</th>
              <th className="p-3 font-semibold">Invoice ID</th>
              <th className="p-3 font-semibold">User</th>
              <th className="p-3 font-semibold max-w-sm">Description</th>
              <th className="p-3 font-semibold">Timestamp</th>
              <th className="p-3 font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody>
            {errors.map((error) => (
              <tr key={error.errorId} className="border-b hover:bg-gray-50">
                <td className="p-3 font-mono text-xs">{error.errorId}</td>
                <td className="p-3">
                  <span
                    className={`px-2 py-1 text-xs font-semibold rounded-full capitalize ${
                      error.status === "resolved"
                        ? "bg-green-100 text-green-800"
                        : error.status === "unresolved"
                        ? "bg-red-100 text-red-800"
                        : "bg-yellow-100 text-yellow-800"
                    }`}
                  >
                    {error.status}
                  </span>
                </td>
                <td className="p-3">{error.relatedInvoiceId || "N/A"}</td>
                <td className="p-3 font-mono text-xs">
                  {error.userId || "N/A"}
                </td>
                <td className="p-3 max-w-sm truncate" title={error.description}>
                  {error.description}
                </td>
                <td className="p-3">
                  {new Date(error.timestamp).toLocaleString()}
                </td>
                <td className="p-3">
                  {error.status !== "resolved" && (
                    <button
                      className="px-3 py-1 text-xs bg-blue-500 text-white rounded-md hover:bg-blue-600"
                      onClick={() => handleResolveClick(error)}
                    >
                      Resolve
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <ErrorDetailModal
          error={selectedError}
          onClose={() => setIsModalOpen(false)}
          onRetry={handleRetry}
          isAdmin={true} // ✅ ADD THIS LINE
        />
      )}
    </div>
  );
};

export default AdminErrorLog;
