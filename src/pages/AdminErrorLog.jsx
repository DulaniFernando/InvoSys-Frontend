import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api"; // Use your axios instance here
import ErrorDetailModal from "../components/ErrorDetailModal";
import Navbar from "../components/Navbar";

const AdminErrorLog = () => {
  const [errors, setErrors] = useState([]);
  const [filter, setFilter] = useState("all");
  const [showFilterOptions, setShowFilterOptions] = useState(false);
  const [selectedUser, setSelectedUser] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedError, setSelectedError] = useState(null);

  const navigate = useNavigate();

  const fetchErrors = () => {
    let url = "/errors/logs?";
    const params = new URLSearchParams();

    if (filter !== "all") params.append("status", filter);
    if (selectedUser) params.append("user", selectedUser);
    if (startDate) params.append("start_date", startDate);
    if (endDate) params.append("end_date", endDate);

    api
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
  }, [filter]);

  const applyFilters = () => {
    fetchErrors();
    setShowFilterOptions(false);
  };

  const exportPDF = () => {
    let url = `/errors/export-pdf?`;
    const params = new URLSearchParams();
    if (filter !== "all") params.append("status", filter);
    if (selectedUser) params.append("user", selectedUser);
    if (startDate) params.append("start_date", startDate);
    if (endDate) params.append("end_date", endDate);
    window.open(`${url}${params.toString()}`, "_blank");
  };

  const handleRetry = async (logId, payload) => {
    try {
      if (payload) {
        await api.post(`/errors/retry-with-payload/${logId}`, payload);
        alert(
          "The integration has been successfully re-queued with the edited payload."
        );
      } else {
        await api.post(`/errors/retry/${logId}`);
        alert("The integration has been successfully re-queued.");
      }

      setIsModalOpen(false);
      fetchErrors();
    } catch (err) {
      alert(`Retry failed: ${err.response?.data?.detail || err.message}`);
    }
  };

  const handleResolveClick = (error) => {
    setSelectedError(error);
    setIsModalOpen(true);
  };

  return (
    <div className="flex min-h-screen">
      <Navbar />

      <div
        className="flex-1 p-6 md:ml-[320px]"
        style={{ backgroundColor: "#fcfefbff" }}
      >
        {/* Header section with Back Button */}
        <div className="flex items-center mb-4">
          <button
            onClick={() => navigate(-1)} // Navigates to the previous page
            className="flex items-center justify-center p-2 mr-4 text-gray-600 bg-gray-200 rounded-full hover:bg-gray-300 transition-colors"
            aria-label="Go back"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 19l-7-7m0 0l7-7m-7 7h18"
              />
            </svg>
          </button>
          <h1 className="text-3xl font-bold">Error Log</h1>
        </div>

        {/* Filter Buttons */}
        <div className="flex justify-between items-center mb-4">
          <div className="space-x-4">
            {["all", "resolved", "unresolved", "retrying"].map((status) => (
              <button
                key={status}
                onClick={() => setFilter(status)}
                className={`px-4 py-2 rounded-md text-white transition ${
                  filter === status
                    ? "bg-[#5F6F65]"
                    : "bg-[#808D7C] hover:bg-[#5F6F65]"
                }`}
              >
                {status.charAt(0).toUpperCase() + status.slice(1)}
              </button>
            ))}
          </div>
          <div className="space-x-4">
            <button
              onClick={() => setShowFilterOptions(true)}
              className="px-4 py-2 rounded-md text-white bg-[#808D7C] hover:bg-[#5F6F65]"
            >
              Filter
            </button>
            <button
              onClick={exportPDF}
              className="px-4 py-2 rounded-md text-white bg-[#808D7C] hover:bg-[#5F6F65]"
            >
              Export
            </button>
          </div>
        </div>

        {/* Filter Panel Overlay */}
        {showFilterOptions && (
          <>
            <div
              className="fixed inset-0 bg-black/30 backdrop-blur-sm z-20"
              onClick={() => setShowFilterOptions(false)}
            ></div>
            <div
              className="fixed top-0 right-0 h-full w-80 bg-[#d4e5cbff] shadow-md rounded-l-lg z-30 p-6 transition-all duration-300 "
              style={{
                boxShadow: "0 4px 12px rgba(156, 169, 134, 0.3)",
              }}
            >
              <button
                onClick={() => setShowFilterOptions(false)}
                className="absolute top-4 right-4 text-2xl font-bold text-[#5F6F65] hover:text-[#808D7C] transition"
              >
                ×
              </button>
              <h2 className="text-xl font-semibold mb-6 text-[#5F6F65]">
                Sort & Filter
              </h2>

              <label className="block mb-2 text-sm font-medium text-[#5F6F65]">
                User ID:
              </label>
              <input
                type="text"
                value={selectedUser}
                onChange={(e) => setSelectedUser(e.target.value)}
                className="border border-gray-300 rounded p-2 w-full mb-4 focus:outline-none focus:ring-2 focus:ring-[#9CA986]"
              />

              <label className="block mb-2 text-sm font-medium text-[#5F6F65]">
                Start Date:
              </label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="border border-gray-300 rounded p-2 w-full mb-4 focus:outline-none focus:ring-2 focus:ring-[#9CA986]"
              />

              <label className="block mb-2 text-sm font-medium text-[#5F6F65]">
                End Date:
              </label>
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="border border-gray-300 rounded p-2 w-full mb-6 focus:outline-none focus:ring-2 focus:ring-[#9CA986]"
              />

              <button
                onClick={applyFilters}
                className="w-full bg-[#5F6F65] text-white rounded-md py-2 hover:bg-[#4d5d53] transition-shadow shadow-md"
                style={{ boxShadow: "0 2px 6px rgba(156, 169, 134, 0.25)" }}
              >
                Apply
              </button>
            </div>
          </>
        )}

        {/* Table */}
        <div
          className="p-4 rounded-lg shadow border border-gray-200"
          style={{ backgroundColor: "#BBD3AA" }}
        >
          <table
            className="w-full border-collapse text-sm border border-gray-300"
            style={{ backgroundColor: "#d4e5cbff" }}
          >
            <thead>
              <tr className="border-b text-left text-gray-700">
                <th className="p-3 font-semibold text-lg">Error ID</th>
                <th className="p-3 font-semibold text-lg">Status</th>
                <th className="p-3 font-semibold text-lg">Invoice ID</th>
                <th className="p-3 font-semibold text-lg">User</th>
                <th className="p-3 font-semibold text-lg max-w-sm">
                  Description
                </th>
                <th className="p-3 font-semibold text-lg">Timestamp</th>
                <th className="p-3 font-semibold text-lg">Actions</th>
              </tr>
            </thead>
            <tbody>
              {errors.map((error) => (
                <tr
                  key={error.errorId}
                  className="border-b transition duration-200"
                  style={{ backgroundColor: "#F6F9F2" }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.backgroundColor = "#d4e5cbff")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.backgroundColor = "#F6F9F2")
                  }
                >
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
                  <td
                    className="p-3 max-w-sm truncate"
                    title={error.description}
                  >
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

        {isModalOpen && (
          <ErrorDetailModal
            error={selectedError}
            onClose={() => setIsModalOpen(false)}
            onRetry={handleRetry}
            isAdmin={true}
          />
        )}
      </div>
    </div>
  );
};

export default AdminErrorLog;
