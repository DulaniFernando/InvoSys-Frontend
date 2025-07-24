// frontend/src/components/ErrorDetailModal.jsx

import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

// The component now correctly handles all props for both user and admin views.
const ErrorDetailModal = ({ error, onClose, onRetry, isAdmin }) => {
  const [editablePayload, setEditablePayload] = useState("");
  // ✅ --- START: MODIFIED SECTION ---
  // 1. Re-introduced the `isEditing` state.
  // REASON: This was part of your original admin modal and is essential for toggling the payload editor and the admin action buttons.
  const [isEditing, setIsEditing] = useState(false);
  // ✅ --- END: MODIFIED SECTION ---
  const navigate = useNavigate();

  useEffect(() => {
    if (error && error.payload) {
      setEditablePayload(JSON.stringify(error.payload, null, 2));
    } else {
      setEditablePayload("");
    }
    // Always reset the editing state when a new error is selected.
    setIsEditing(false);
  }, [error]);

  if (!error) return null;

  const isDataError = error.category === "validation";

  // --- ADMIN ACTION HANDLERS (Restored from your original code) ---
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

  // --- USER ACTION HANDLER (Unchanged) ---
  const handleReuploadRedirect = () => {
    navigate(`/upload?resolving_error=${error.errorId}`);
    onClose();
  };

  // ✅ --- START: MODIFIED SECTION ---
  // 2. Restored the original `renderAction` function for admins.
  // REASON: Your original code had this logic to switch between "Retry Integration" and "Retry with Edited Payload".
  // This function will only be called when `isAdmin` is true.
  const renderAdminAction = () => {
    const actionButtonBaseStyles =
      "px-5 py-2 rounded-lg font-semibold text-white transition-all duration-300 shadow-md hover:shadow-lg";

    if (isEditing) {
      return (
        <button
          onClick={handleRetryWithPayload}
          className={`${actionButtonBaseStyles} bg-green-600 hover:bg-green-700`}
        >
          Retry with Edited Payload
        </button>
      );
    }

    return (
      <button
        onClick={handleSimpleRetry}
        className={`${actionButtonBaseStyles} bg-blue-600 hover:bg-blue-700`}
      >
        Retry Integration
      </button>
    );
  };
  // ✅ --- END: MODIFIED SECTION ---

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white/30 rounded-2xl shadow-2xl w-full max-w-2xl p-6 max-h-[90vh] overflow-y-auto border border-white/20">
        <h2 className="text-2xl font-bold mb-4 text-accent-darkest">
          Error Details
        </h2>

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
            <strong>HTTP Code:</strong> {error.httpStatusCode || "N/A"}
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

        {/* ✅ --- START: MODIFIED SECTION --- */}
        {/* 3. Restored the conditional payload editor for admins. */}
        {/* REASON: This was a key feature of your original admin modal. It is now correctly displayed only for admins and only for validation errors. */}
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
        {/* ✅ --- END: MODIFIED SECTION --- */}

        <div className="flex justify-end space-x-4 mt-4">
          <button
            onClick={onClose}
            className="px-5 py-2 bg-gray-200 text-gray-800 font-semibold rounded-lg hover:bg-red-300 transition-colors"
          >
            Close
          </button>

          {/* This logic now correctly switches between the two views. */}
          {isAdmin ? (
            // If it's an admin, render the fully-featured admin action button.
            renderAdminAction()
          ) : (
            // Otherwise, render the user-specific buttons, which remain unchanged.
            <>
              {error.category === "validation" && (
                <button
                  onClick={handleReuploadRedirect}
                  className="px-4 py-2 text-sm font-semibold text-white rounded-lg shadow-md transition-colors bg-green-500 hover:bg-green-600"
                >
                  Re-upload Photo
                </button>
              )}
              {error.category === "system" && (
                <button className="px-4 py-2 text-sm font-semibold text-white rounded-lg shadow-md transition-colors bg-orange-500 hover:bg-orange-600 cursor-pointer">
                  Notify Admin
                </button>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default ErrorDetailModal;
