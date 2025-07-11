// frontend/src/pages/AdminErrorLog.jsx

import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import ErrorDetailModal from "../components/ErrorDetailModal"; // The modal we created

const AdminErrorLog = () => {
  // State from your old and new versions combined
  const [errors, setErrors] = useState([]);
  const [filter, setFilter] = useState("all");
  const [showFilterOptions, setShowFilterOptions] = useState(false);
  const [selectedUser, setSelectedUser] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedError, setSelectedError] = useState(null);
  const navigate = useNavigate();

  // Data fetching logic (using axios for consistency)
  const fetchErrors = () => {
    let url = "http://localhost:8000/errors/logs?";
    if (filter !== "all") url += `status=${filter}&`;
    if (selectedUser) url += `user=${selectedUser}&`;
    if (startDate && endDate)
      url += `start_date=${startDate}&end_date=${endDate}&`;

    axios
      .get(url)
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
  }, [filter]); // Primary trigger is the main filter buttons

  // PDF export logic from your old code
  const exportPDF = () => {
    let url = `http://localhost:8000/errors/export-pdf?`;
    if (filter !== "all") url += `status=${filter}&`;
    if (selectedUser) url += `user=${selectedUser}&`;
    if (startDate && endDate)
      url += `start_date=${startDate}&end_date=${endDate}&`;
    window.open(url, "_blank");
  };
  
  // Retry logic from our new version
  const handleRetry = async (logId) => {
    if (!logId) return alert("Error: Log ID is missing.");
    try {
      await axios.post(`http://localhost:8000/errors/retry/${logId}`);
      alert("The integration has been successfully re-queued.");
      setIsModalOpen(false);
      fetchErrors();
    } catch (err) {
      alert(`Retry failed: ${err.response?.data?.detail || err.message}`);
    }
  };
  
  // Logic to open the modal from our new version
  const handleResolveClick = (error) => {
    setSelectedError(error);
    setIsModalOpen(true);
  };
  
  // Logic to apply filters from the side panel
  const applyFilters = () => {
    fetchErrors();
    setShowFilterOptions(false);
  };

  return (
    <div className="relative p-6 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-4">Error Log</h1>
      
      {/* --- Main Controls (from your old working code) --- */}
      <div className="flex justify-between items-center mb-4">
        <div className="space-x-4">
          <button onClick={() => setFilter("all")} className={`px-4 py-2 rounded-md ${filter === "all" ? "bg-black text-white" : "bg-gray-200"}`}>All</button>
          <button onClick={() => setFilter("resolved")} className={`px-4 py-2 rounded-md ${filter === "resolved" ? "bg-black text-white" : "bg-gray-200"}`}>Resolved</button>
          <button onClick={() => setFilter("unresolved")} className={`px-4 py-2 rounded-md ${filter === "unresolved" ? "bg-black text-white" : "bg-gray-200"}`}>Unresolved</button>
        </div>
        <div className="space-x-4">
          <button onClick={() => setShowFilterOptions(true)} className="px-4 py-2 bg-gray-300 rounded-md">Filter</button>
          <button onClick={exportPDF} className="px-4 py-2 bg-gray-300 rounded-md">Export</button>
        </div>
      </div>

      {/* --- Filter Panel (from your old working code) --- */}
      {showFilterOptions && (
        <>
          <div className="fixed inset-0 bg-black bg-opacity-30 z-20" onClick={() => setShowFilterOptions(false)}></div>
          <div className="fixed top-0 right-0 h-full w-80 bg-white shadow-lg p-6 z-30 overflow-y-auto">
            <button onClick={() => setShowFilterOptions(false)} className="absolute top-4 right-4 text-xl font-bold">×</button>
            <h2 className="text-lg font-semibold mb-4">Sort & Filter</h2>
            
            <label className="block mb-2 text-sm">User ID:</label>
            <input type="text" value={selectedUser} onChange={(e) => setSelectedUser(e.target.value)} className="border rounded p-1 w-full mb-4"/>
            
            <label className="block mb-2 text-sm">Start Date:</label>
            <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} className="border rounded p-1 w-full mb-4"/>
            
            <label className="block mb-2 text-sm">End Date:</label>
            <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} className="border rounded p-1 w-full mb-4"/>

            <div className="flex space-x-2 mt-4">
                <button onClick={applyFilters} className="w-full bg-black text-white rounded py-2">Apply</button>
            </div>
          </div>
        </>
      )}

      {/* --- Error Table (Merged old layout with new functionality) --- */}
      <div className="bg-white p-4 rounded-lg shadow overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b text-left text-sm text-gray-600">
              <th className="p-2 font-semibold">Error ID</th>
              <th className="p-2 font-semibold">Status</th>
              <th className="p-2 font-semibold">Invoice ID</th>
              <th className="p-2 font-semibold">User</th>
              <th className="p-2 font-semibold max-w-sm">Description</th>
              <th className="p-2 font-semibold">Timestamp</th>
              <th className="p-2 font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody>
            {errors.map((error) => (
              <tr key={error._id} className="border-b hover:bg-gray-50 text-sm">
                <td className="p-2 font-mono text-xs">{error.errorId}</td>
                <td className="p-2">
                  <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                    error.status === "resolved" ? "bg-green-100 text-green-800" :
                    error.status === "unresolved" ? "bg-red-100 text-red-800" : "bg-yellow-100 text-yellow-800"
                  }`}>{error.status}</span>
                </td>
                <td className="p-2">{error.relatedInvoiceId || "N/A"}</td>
                <td className="p-2 font-mono text-xs">{error.userId}</td>
                <td className="p-2 max-w-sm truncate" title={error.description}>{error.description}</td>
                <td className="p-2">{new Date(error.timestamp).toLocaleString()}</td>
                <td className="p-2">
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

      {/* --- Render the Modal (from our new version) --- */}
      {isModalOpen && (
        <ErrorDetailModal
          error={selectedError}
          onClose={() => setIsModalOpen(false)}
          onRetry={handleRetry}
        />
      )}
    </div>
  );
};

export default AdminErrorLog;