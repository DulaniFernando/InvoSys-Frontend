/**
 * @fileoverview User error log component displaying error history with filtering and details.
 * Shows user-specific errors with status filtering and modal details for error resolution.
 * @author InvoSys Team
 * @version 1.0.0
 */

import React, { useEffect, useState } from "react";
import api from "../api";
import ErrorDetailModal from "./ErrorDetailModal";
import { useNavigate } from "react-router-dom";

/**
 * User error log component with filtering and detailed error views
 * @component
 * @param {Object} props - Component props
 * @param {string} props.userId - User ID to filter errors by
 * @returns {React.JSX.Element} Error log table with filtering and modal details
 */
const UserErrorLog = ({ userId }) => {
  const [errors, setErrors] = useState([]);
  const [filter, setFilter] = useState("all");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedError, setSelectedError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  /**
   * Fetches error logs from the API with filtering
   * @async
   * @function fetchErrors
   */
  const fetchErrors = async () => {
    setLoading(true);
    setErrorMsg("");
    try {
      let url = `/errors/logs?user=${userId}`;
      if (filter !== "all") url += `&status=${filter}`;

      const res = await api.get(url);
      setErrors(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error(err);
      setErrors([]);
      setErrorMsg("Failed to load error logs.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (userId) fetchErrors();
  }, [filter, userId]);

  /**
   * Opens the error detail modal with selected error information
   * @function openModal
   * @param {Object} error - Error object to display in modal
   */
  const openModal = (error) => {
    setSelectedError(error);
    setIsModalOpen(true);
  };

  return (
    <div className="flex flex-col h-full">
      {/* Header Section */}
      <div className="flex-shrink-0 p-4 sm:p-6 border-b border-gray-200">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-lg sm:text-xl font-bold text-[#050708] mb-4 sm:mb-0">
            Your Error Log
          </h2>
          <div className="flex flex-wrap gap-2">
            {["all", "resolved", "unresolved"].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium rounded-lg transition-all duration-200 ${
                  filter === f
                    ? "bg-[#5F6F65] text-white shadow-md"
                    : "bg-[#f8f9fa] text-[#5F6F65] hover:bg-[#EEF4EF] border border-gray-200"
                }`}
              >
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </div>

      {loading && (
        <div className="flex items-center justify-center py-8">
          <div className="flex items-center space-x-3">
            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-[#5F6F65]"></div>
            <p className="text-[#5F6F65] font-medium">Loading...</p>
          </div>
        </div>
      )}

      {errorMsg && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-4">
          <p className="text-red-700 font-medium">{errorMsg}</p>
        </div>
      )}

      {!loading && errors.length === 0 && (
        <div className="text-center py-12">
          <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
            <svg
              className="w-8 h-8 text-gray-500"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zm0 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V8zm0 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1v-2z"
                clipRule="evenodd"
              />
            </svg>
          </div>
          <p className="text-gray-500 font-medium">No error logs found.</p>
        </div>
      )}

      {/* Content Area with scrolling */}
      <div className="flex-1 overflow-hidden">
        {!loading && errors.length > 0 && (
          <>
            {/* Mobile Card View */}
            <div className="block sm:hidden h-full overflow-y-auto p-4">
              <div className="space-y-3">
                {errors.map((err) => (
                  <div
                    key={err._id}
                    className="bg-[#f8f9fa] rounded-xl p-4 border border-gray-200"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs text-gray-500 font-mono">
                        {err.errorId}
                      </span>
                      <span
                        className={`px-2 py-1 text-xs rounded-full font-medium ${
                          err.status === "resolved"
                            ? "bg-green-100 text-green-800"
                            : err.status === "unresolved"
                            ? "bg-red-100 text-red-800"
                            : "bg-yellow-100 text-yellow-800"
                        }`}
                      >
                        {err.status}
                      </span>
                    </div>
                    <p className="text-sm font-medium text-[#050708] mb-2">
                      {err.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="text-xs text-gray-500">
                        <p>Invoice: {err.relatedInvoiceId || "—"}</p>
                        <p>{new Date(err.timestamp).toLocaleDateString()}</p>
                      </div>
                      {err.status !== "resolved" && (
                        <button
                          onClick={() => openModal(err)}
                          className="px-3 py-1 bg-[#5F6F65] text-white rounded-lg hover:bg-[#99B2C6] text-xs font-medium transition-colors"
                        >
                          Resolve
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Desktop Table View with Horizontal Scroll */}
            <div className="hidden sm:block h-full p-4">
              <div className="h-full overflow-x-auto overflow-y-auto bg-white rounded-xl border border-gray-200">
                <table className="w-full min-w-[800px]">
                  <thead className="bg-[#f8f9fa] border-b border-gray-200 sticky top-0">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-[#5F6F65] uppercase tracking-wider min-w-[120px]">
                        Error ID
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-[#5F6F65] uppercase tracking-wider min-w-[100px]">
                        Status
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-[#5F6F65] uppercase tracking-wider min-w-[120px]">
                        Invoice ID
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-[#5F6F65] uppercase tracking-wider min-w-[300px]">
                        Description
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-[#5F6F65] uppercase tracking-wider min-w-[150px]">
                        Timestamp
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-[#5F6F65] uppercase tracking-wider min-w-[100px]">
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {errors.map((err) => (
                      <tr
                        key={err._id}
                        className="hover:bg-[#f8f9fa] transition-colors"
                      >
                        <td className="px-4 py-3 text-xs font-mono text-gray-600">
                          {err.errorId}
                        </td>
                        <td className="px-4 py-3">
                          <span
                            className={`px-2 py-1 text-xs rounded-full font-medium ${
                              err.status === "resolved"
                                ? "bg-green-100 text-green-800"
                                : err.status === "unresolved"
                                ? "bg-red-100 text-red-800"
                                : "bg-yellow-100 text-yellow-800"
                            }`}
                          >
                            {err.status}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-sm text-[#050708]">
                          {err.relatedInvoiceId || "—"}
                        </td>
                        <td className="px-4 py-3 text-sm text-[#050708]">
                          <div
                            className="max-w-[280px] truncate"
                            title={err.description}
                          >
                            {err.description}
                          </div>
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-600">
                          {new Date(err.timestamp).toLocaleString()}
                        </td>
                        <td className="px-4 py-3">
                          {err.status !== "resolved" && (
                            <button
                              onClick={() => openModal(err)}
                              className="px-3 py-1 bg-[#5F6F65] text-white rounded-lg hover:bg-[#99B2C6] text-xs font-medium transition-colors duration-200"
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
            </div>
          </>
        )}
      </div>

      {isModalOpen && (
        <ErrorDetailModal
          error={selectedError}
          onClose={() => setIsModalOpen(false)}
          isAdmin={false}
        />
      )}
    </div>
  );
};

export default UserErrorLog;
