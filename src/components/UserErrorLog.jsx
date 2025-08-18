import React, { useEffect, useState } from "react";
import api from "../api"; // your axios instance
import ErrorDetailModal from "./ErrorDetailModal";
import { useNavigate } from "react-router-dom";

const UserErrorLog = ({ userId }) => {
  const [errors, setErrors] = useState([]);
  const [filter, setFilter] = useState("all");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedError, setSelectedError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const fetchErrors = async () => {
    setLoading(true);
    setErrorMsg("");
    try {
      // Compose query params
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

  const openModal = (error) => {
    setSelectedError(error);
    setIsModalOpen(true);
  };

  return (
    // ✅ --- START: MODIFIED SECTION ---
    // 1. The main container is now a flex column to manage height properly.
    <div
      className="bg-white p-4 rounded-lg shadow flex flex-col h-[500px]"
      style={{
        border: "1px solid #D3D3D3", // Border around the component
        borderRadius: "0.75rem", // Slightly rounded corners
        boxSizing: "border-box", // Prevents border from increasing component size
        boxShadow: "0 0 10px rgba(0,0,0,0.5)", // Adds shadow to the component
      }}
    >
      <h2 className="text-xl font-semibold mb-4 flex-shrink-0">
        Your Error Log
      </h2>

      <div className="flex space-x-2 mb-4 flex-shrink-0">
        {["all", "resolved", "unresolved"].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-3 py-1 rounded text-sm ${
              filter === f
                ? "bg-black text-white"
                : "bg-gray-200 hover:bg-gray-300"
            }`}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      {loading && <p>Loading...</p>}
      {errorMsg && <p className="text-red-500">{errorMsg}</p>}
      {!loading && errors.length === 0 && (
        <p className="text-gray-500">No error logs found.</p>
      )}

      {/* 2. Added a wrapper for the table to enable scrolling. */}
      <div className="overflow-y-auto flex-grow">
        <table className="w-full border-collapse text-sm">
          {/* 3. The table header is now sticky to stay visible during scroll. */}
          <thead className="sticky top-0 bg-gray-100 z-10">
            <tr className="border-b">
              <th className="p-2 text-left">Error ID</th>
              <th className="p-2 text-left">Status</th>
              <th className="p-2 text-left">Invoice ID</th>
              <th className="p-2 text-left">Description</th>
              <th className="p-2 text-left">Timestamp</th>
              <th className="p-2 text-left">Action</th>
            </tr>
          </thead>
          <tbody>
            {errors.map((err) => (
              <tr key={err._id} className="border-b hover:bg-gray-50">
                <td className="p-2 font-mono text-xs">{err.errorId}</td>
                <td className="p-2">
                  <span
                    className={`px-2 py-1 text-xs rounded-full ${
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
                      className="px-2 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 text-xs"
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
      {/* ✅ --- END: MODIFIED SECTION --- */}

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
