// frontend/src/components/UserErrorLog.jsx

import React, { useState, useEffect } from "react";
import axios from "axios";
import ErrorDetailModal from "./ErrorDetailModal";

const UserErrorLog = ({ userId }) => {
  const [errors, setErrors] = useState([]);
  const [filter, setFilter] = useState("all");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedError, setSelectedError] = useState(null);

  const fetchErrors = () => {
    let url = `http://localhost:8000/errors/logs?user=${userId}`;
    if (filter !== "all") url += `&status=${filter}`;
    axios
      .get(url)
      .then((res) => setErrors(Array.isArray(res.data) ? res.data : []))
      .catch(() => setErrors([]));
  };

  useEffect(fetchErrors, [filter, userId]);

  const openModal = (error) => {
    setSelectedError(error);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedError(null);
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow overflow-x-auto">
      <h2 className="text-xl font-semibold mb-4">Your Error Log</h2>

      <div className="flex space-x-2 mb-4">
        {["all", "resolved", "unresolved"].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-3 py-1 rounded text-sm font-medium ${
              filter === f
                ? "bg-black text-white"
                : "bg-gray-200 hover:bg-gray-300"
            }`}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      <table className="w-full border-collapse text-sm">
        <thead>
          <tr className="border-b">
            <th className="p-2 text-left font-semibold text-gray-600">
              Error ID
            </th>
            <th className="p-2 text-left font-semibold text-gray-600">
              Status
            </th>
            <th className="p-2 text-left font-semibold text-gray-600">
              Invoice ID
            </th>
            <th className="p-2 text-left font-semibold text-gray-600">
              Description
            </th>
            <th className="p-2 text-left font-semibold text-gray-600">
              Timestamp
            </th>
            <th className="p-2 text-left font-semibold text-gray-600">
              Action
            </th>
          </tr>
        </thead>
        <tbody>
          {errors.map((err) => (
            <tr key={err.errorId} className="border-b hover:bg-gray-50">
              <td className="p-2 font-mono text-xs">{err.errorId}</td>
              <td className="p-2">
                <span
                  className={`px-2 py-1 text-xs font-semibold rounded-full capitalize ${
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
              <td className="p-2">{err.relatedInvoiceId || "—"}</td>
              <td className="p-2 truncate max-w-xs" title={err.description}>
                {err.description}
              </td>
              <td className="p-2">
                {new Date(err.timestamp).toLocaleString()}
              </td>
              <td className="p-2">
                {err.status !== "resolved" && (
                  <button
                    onClick={() => openModal(err)}
                    className="px-2 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 text-xs font-semibold"
                  >
                    {/* ✅ CHANGE: The button is now always named "Resolve". */}
                    Resolve
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {isModalOpen && (
        <ErrorDetailModal
          error={selectedError}
          onClose={closeModal}
          // ✅ CHANGE: We explicitly pass `isAdmin={false}` so the modal knows to show user-specific buttons.
          isAdmin={false}
        />
      )}
    </div>
  );
};

export default UserErrorLog;
