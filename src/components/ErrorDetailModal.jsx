// frontend/src/components/ErrorDetailModal.jsx

import React, { useState, useEffect } from "react";
// ✅ CHANGE: Import `useNavigate` to handle redirection for the user.
import { useNavigate } from "react-router-dom";

// ✅ CHANGE: Added `isAdmin` prop. It defaults to `true` to avoid breaking the admin view.
const ErrorDetailModal = ({ error, onClose, onRetry, isAdmin = true }) => {
  const [editablePayload, setEditablePayload] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  // ✅ CHANGE: Initialize the navigate function.
  const navigate = useNavigate();

  useEffect(() => {
    // This effect for editing the payload is admin-specific, so we check `isAdmin`.
    if (isAdmin && error && error.payload) {
      setEditablePayload(JSON.stringify(error.payload, null, 2));
    } else {
      setEditablePayload("");
    }
    setIsEditing(false);
  }, [error, isAdmin]);

  if (!error) return null;

  // This logic is for the admin's "Edit and Retry" feature.
  const isDataError =
    error.category === "integration" || error.category === "validation";

  // --- Admin-specific functions (No changes needed here) ---
  const handleRetryWithPayload = () => {
    try {
      const parsedPayload = JSON.parse(editablePayload);
      onRetry(error.errorId, parsedPayload);
    } catch (e) {
      alert(
        "Invalid JSON format. Please correct the payload syntax before retrying."
      );
    }
  };

  const handleSimpleRetry = () => {
    onRetry(error.errorId, null);
  };

  // ✅ CHANGE: Renamed this function for clarity. It only renders admin buttons.
  const renderAdminAction = () => {
    const actionButtonBaseStyles =
      "px-5 py-2 rounded-lg font-semibold text-gray-800 transition-all duration-300 shadow-md hover:shadow-lg bg-gray-200 hover:bg-green-300 transition-colors";

    if (isEditing) {
      return (
        <button
          onClick={handleRetryWithPayload}
          className={`${actionButtonBaseStyles} bg-green-600 hover:bg-green-700 text-white`}
        >
          Retry with Edited Payload
        </button>
      );
    }

    // Admins can retry integration errors or system errors
    if (error.category === "integration" || error.category === "system") {
      return (
        <button
          onClick={handleSimpleRetry}
          className={`${actionButtonBaseStyles} bg-accent-darkest hover:bg-accent-dark text-white`}
        >
          Retry Integration
        </button>
      );
    }
    return null; // No action for admin on validation errors (rejections)
  };

  // ✅ CHANGE: Added a new function to render actions specifically for regular users.
  const renderUserAction = () => {
    const actionButtonBaseStyles =
      "px-5 py-2 rounded-lg font-semibold text-white transition-all duration-300 shadow-md hover:shadow-lg";

    // For validation errors (rejections), show "Re-upload Photo" button.
    if (error.category === "validation") {
      return (
        <button
          onClick={() => {
            // This button redirects the user to the upload page.
            // It passes the invoice ID in the URL as a query parameter.
            navigate(`/upload?update_invoice_id=${error.relatedInvoiceId}`);
          }}
          className={`${actionButtonBaseStyles} bg-blue-600 hover:bg-blue-700`}
        >
          Re-upload Photo
        </button>
      );
    }

    // For system errors, show "Notify Admin" button.
    if (error.category === "system") {
      return (
        <button
          className={`${actionButtonBaseStyles} bg-orange-500 hover:bg-orange-600 cursor-not-allowed`}
          title="This will notify an administrator to resolve the issue."
          disabled
        >
          Notify Admin
        </button>
      );
    }

    return null; // No action for users on other error types like 'integration'.
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white/30 rounded-2xl shadow-2xl w-full max-w-2xl p-6 max-h-[90vh] overflow-y-auto border border-white/20">
        <h2 className="text-2xl font-bold mb-4 text-accent-darkest">
          Error Details
        </h2>

        {/* Details Box (No changes needed) */}
        <div className="text-sm bg-white/70 p-4 rounded-lg mb-6 space-y-2 text-gray-800">
          <p>
            <strong>Error ID:</strong>{" "}
            <span className="font-mono text-accent-darkest">
              {error.errorId}
            </span>
          </p>
          <p>
            <strong>Invoice ID:</strong> {error.relatedInvoiceId || "—"}
          </p>
          <p>
            <strong>User ID:</strong>{" "}
            <span className="font-mono text-accent-darkest">
              {error.userId}
            </span>
          </p>
          <p>
            <strong>Category:</strong>{" "}
            {error.category?.charAt(0).toUpperCase() + error.category?.slice(1)}
          </p>
          <p>
            <strong>Description:</strong>{" "}
            <span className="text-red-700 font-medium">
              {error.description}
            </span>
          </p>
          <p>
            <strong>Timestamp:</strong>{" "}
            {new Date(error.timestamp).toLocaleString()}
          </p>
        </div>

        {/* Conditional Payload Editor for Admins */}
        {isAdmin && isDataError && (
          <div className="my-4">
            <button
              onClick={() => setIsEditing(!isEditing)}
              className="text-sm font-semibold text-accent-darkest hover:underline mb-2"
            >
              {isEditing ? "Cancel Edit" : "Edit and Retry Payload"}
            </button>
            {isEditing && (
              <textarea
                value={editablePayload}
                onChange={(e) => setEditablePayload(e.target.value)}
                className="w-full h-80 p-3 border border-primary-medium rounded-lg font-mono text-xs bg-white/90 focus:ring-2 focus:ring-accent-dark focus:outline-none"
              />
            )}
          </div>
        )}

        <div className="flex justify-end space-x-4 mt-4">
          <button
            onClick={onClose}
            className="px-5 py-2 bg-gray-200 text-gray-800 font-semibold rounded-lg hover:bg-red-300 transition-colors"
          >
            Close
          </button>
          {/* ✅ CHANGE: Conditionally render the correct action buttons based on the `isAdmin` prop. */}
          {isAdmin ? renderAdminAction() : renderUserAction()}
        </div>
      </div>
    </div>
  );
};

export default ErrorDetailModal;
