// frontend/src/components/ErrorDetailModal.jsx

import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const ErrorDetailModal = ({ error, onClose, onRetry, isAdmin }) => {
  const [editablePayload, setEditablePayload] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (error && error.payload) {
      setEditablePayload(JSON.stringify(error.payload, null, 2));
    } else {
      setEditablePayload("");
    }
    setIsEditing(false);
  }, [error]);

  if (!error) return null;

  const isDataError = error.category === "validation";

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

  // ✅ --- START: MODIFIED SECTION ---
  // 1. Modified the re-upload handler.
  // PURPOSE: To pass the ID of the error being resolved to the upload page.
  // HOW: It now includes the error's ID as a URL query parameter (`?resolving_error=...`).
  // This allows the upload page to know which error the new file is intended to fix.
  const handleReuploadRedirect = () => {
    navigate(`/upload?resolving_error=${error.errorId}`);
    onClose();
  };
  // ✅ --- END: MODIFIED SECTION ---

  const renderAdminAction = () => {
    const actionButtonBaseStyles =
      "px-5 py-2 rounded-lg font-semibold text-gray-800 transition-all duration-300 shadow-md hover:shadow-lg bg-gray-200 hover:bg-green-300 transition-colors";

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
        className={`${actionButtonBaseStyles} bg-accent-darkest hover:bg-accent-dark`}
      >
        Retry Integration
      </button>
    );
  };

  const userActionButtonStyles =
    "px-4 py-2 text-sm font-semibold text-white rounded-lg shadow-md transition-colors";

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

          {isAdmin ? (
            renderAdminAction()
          ) : (
            <>
              {error.category === "validation" && (
                <button
                  onClick={handleReuploadRedirect}
                  className={`${userActionButtonStyles} bg-green-500 hover:bg-green-600`}
                >
                  Re-upload Photo
                </button>
              )}
              {error.category === "system" && (
                <button
                  className={`${userActionButtonStyles} bg-orange-500 hover:bg-orange-600 cursor-pointer`}
                >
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
