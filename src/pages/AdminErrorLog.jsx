import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";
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
  const [isNavbarOpen, setIsNavbarOpen] = useState(true);

  const navigate = useNavigate();

  const toggleNavbar = () => setIsNavbarOpen(!isNavbarOpen);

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
    <div className="flex bg-[#f8f9fa] h-screen overflow-hidden">
      {/* Sidebar */}
      <div
        className={`fixed md:relative z-50 transition-transform duration-300 ease-in-out ${
          isNavbarOpen ? "translate-x-0" : "-translate-x-full"
        } md:translate-x-0`}
      >
        <Navbar isOpen={isNavbarOpen} toggleNavbar={toggleNavbar} />
      </div>

      {/* Mobile overlay */}
      {isNavbarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={toggleNavbar}
        />
      )}

      {/* Main content */}
      <div
        className={`flex-1 transition-all duration-300 h-screen overflow-hidden ${
          isNavbarOpen ? "md:ml-80" : "md:ml-0"
        }`}
      >
        <div className="p-4 sm:p-6 lg:p-8 h-full overflow-y-auto">
          <div className="flex flex-col items-center justify-start min-h-full">
            {/* Header */}
            <div className="w-full max-w-7xl flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
              <div className="flex items-center justify-between">
                <button
                  onClick={toggleNavbar}
                  className="md:hidden text-gray-600 focus:outline-none mr-4"
                >
                  ☰
                </button>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => navigate(-1)}
                    className="flex items-center justify-center p-2 text-gray-600 bg-gray-200 rounded-full hover:bg-gray-300 transition-colors"
                    aria-label="Go back"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5"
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
                  <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold flex items-center gap-3 text-gray-800">
                    📋 Admin Error Log
                  </h1>
                </div>
              </div>

              <button
                onClick={exportPDF}
                className="bg-[#E3F2FD] border border-[#2196F3] text-[#1565C0] px-4 py-2 rounded-xl text-sm font-medium hover:bg-[#BBDEFB] transition-all duration-200 transform hover:scale-105 shadow-sm hover:shadow-md"
              >
                📄 Export PDF
              </button>
            </div>

            {/* Filter Buttons */}
            <div className="w-full max-w-7xl flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
              <div className="flex flex-wrap gap-2">
                {["all", "resolved", "unresolved", "retrying"].map((status) => (
                  <button
                    key={status}
                    onClick={() => setFilter(status)}
                    className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                      filter === status
                        ? "bg-[#5F6F65] text-white shadow-lg transform scale-105"
                        : "bg-[#EEF4EF] text-[#5F6F65] hover:bg-[#C9DAC0] hover:transform hover:scale-105"
                    }`}
                  >
                    {status.charAt(0).toUpperCase() + status.slice(1)}
                  </button>
                ))}
              </div>

              <button
                onClick={() => setShowFilterOptions(true)}
                className="bg-[#EEF4EF] text-[#5F6F65] px-4 py-2 rounded-xl text-sm font-medium hover:bg-[#C9DAC0] transition-all duration-200"
              >
                🔍 Advanced Filter
              </button>
            </div>

            {/* Table */}
            <div className="w-full max-w-7xl rounded-xl shadow-lg bg-white overflow-hidden border border-gray-200">
              <div className="overflow-x-auto">
                <div className="min-w-[1200px]">
                  <div className="grid grid-cols-7 gap-4 bg-[#eef4e9] text-xs font-semibold text-gray-700 px-3 sm:px-4 py-3 border-b border-gray-200" style={{gridTemplateColumns: "120px 100px 110px 100px 1fr 140px 100px"}}>
                    <div className="flex items-center justify-center">
                      <span>Error ID</span>
                    </div>
                    <div className="flex items-center justify-center">
                      <span>Status</span>
                    </div>
                    <div className="flex items-center justify-center">
                      <span>Invoice ID</span>
                    </div>
                    <div className="flex items-center justify-center">
                      <span>User</span>
                    </div>
                    <div className="flex items-center justify-center">
                      <span>Description</span>
                    </div>
                    <div className="flex items-center justify-center">
                      <span>Timestamp</span>
                    </div>
                    <div className="flex items-center justify-center">
                      <span>Actions</span>
                    </div>
                  </div>

                  <div className="overflow-y-auto" style={{height: "calc(100vh - 250px)"}}>
                    {errors.length > 0 ? (
                      errors.map((error, index) => (
                        <div
                          key={error.errorId}
                          className="grid grid-cols-7 gap-4 items-center border-b border-gray-100 px-3 sm:px-4 py-3 hover:bg-gray-50 transition-all duration-200 group"
                          style={{gridTemplateColumns: "120px 100px 110px 100px 1fr 140px 100px"}}
                        >
                          <div className="flex items-center justify-center">
                            <span className="text-xs font-mono text-gray-800 truncate w-full text-center" title={error.errorId}>
                              {error.errorId}
                            </span>
                          </div>
                          <div className="flex items-center justify-center">
                            <span
                              className={`text-xs px-2 py-1 rounded-full font-medium w-fit ${
                                error.status === "resolved"
                                  ? "bg-green-100 text-green-700"
                                  : error.status === "unresolved"
                                  ? "bg-red-100 text-red-700"
                                  : "bg-yellow-100 text-yellow-700"
                              }`}
                            >
                              {error.status}
                            </span>
                          </div>
                          <div className="flex items-center justify-center">
                            <span className="text-xs text-gray-600 truncate w-full text-center" title={error.relatedInvoiceId}>
                              {error.relatedInvoiceId || "N/A"}
                            </span>
                          </div>
                          <div className="flex items-center justify-center">
                            <span className="text-xs font-mono text-gray-600 truncate w-full text-center" title={error.userId}>
                              {error.userId || "N/A"}
                            </span>
                          </div>
                          <div className="flex items-center justify-start px-2">
                            <span
                              className="text-xs text-gray-600 line-clamp-2 leading-relaxed"
                              title={error.description}
                            >
                              {error.description}
                            </span>
                          </div>
                          <div className="flex items-center justify-center">
                            <span className="text-xs text-gray-600 text-center leading-tight">
                              {new Date(error.timestamp).toLocaleDateString(
                                "en-US",
                                {
                                  year: "2-digit",
                                  month: "short",
                                  day: "numeric",
                                }
                              )}
                              <br />
                              {new Date(error.timestamp).toLocaleTimeString(
                                "en-US",
                                {
                                  hour: "2-digit",
                                  minute: "2-digit",
                                  hour12: false,
                                }
                              )}
                            </span>
                          </div>
                          <div className="flex items-center justify-center">
                            {error.status !== "resolved" ? (
                              <button
                                onClick={() => handleResolveClick(error)}
                                className="bg-[#E3F2FD] border border-[#2196F3] text-[#1565C0] px-2 py-1 rounded-md text-xs font-medium hover:bg-[#BBDEFB] transition-all duration-200 transform hover:scale-105 shadow-sm hover:shadow-md w-fit"
                              >
                                Resolve
                              </button>
                            ) : (
                              <span className="text-xs text-gray-400 text-center">
                                Resolved
                              </span>
                            )}
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="flex flex-col items-center justify-center py-12 text-gray-500">
                        <div className="text-4xl mb-4">📝</div>
                        <p className="text-lg font-medium">No errors found</p>
                        <p className="text-sm mt-1">
                          Try adjusting your filters
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Filter Panel Overlay */}
      {showFilterOptions && (
        <>
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
            onClick={() => setShowFilterOptions(false)}
          ></div>
          <div className="fixed top-0 right-0 h-full w-80 bg-white shadow-xl z-50 p-6 transition-all duration-300 border-l border-gray-200">
            <button
              onClick={() => setShowFilterOptions(false)}
              className="absolute top-4 right-4 text-2xl font-bold text-gray-500 hover:text-gray-700 transition"
            >
              ×
            </button>
            <h2 className="text-xl font-semibold mb-6 text-gray-800">
              Advanced Filters
            </h2>

            <div className="space-y-4">
              <div>
                <label className="block mb-2 text-sm font-medium text-gray-700">
                  User ID:
                </label>
                <input
                  type="text"
                  value={selectedUser}
                  onChange={(e) => setSelectedUser(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5F6F65] focus:border-transparent"
                  placeholder="Enter user ID"
                />
              </div>

              <div>
                <label className="block mb-2 text-sm font-medium text-gray-700">
                  Start Date:
                </label>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5F6F65] focus:border-transparent"
                />
              </div>

              <div>
                <label className="block mb-2 text-sm font-medium text-gray-700">
                  End Date:
                </label>
                <input
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5F6F65] focus:border-transparent"
                />
              </div>

              <button
                onClick={applyFilters}
                className="w-full bg-[#5F6F65] text-white rounded-lg py-3 hover:bg-[#4d5d53] transition-all duration-200 transform hover:scale-105 shadow-lg font-medium"
              >
                Apply Filters
              </button>
            </div>
          </div>
        </>
      )}

      {/* Error Detail Modal */}
      {isModalOpen && (
        <ErrorDetailModal
          error={selectedError}
          onClose={() => setIsModalOpen(false)}
          onRetry={handleRetry}
          isAdmin={true}
        />
      )}
    </div>
  );
};

export default AdminErrorLog;
