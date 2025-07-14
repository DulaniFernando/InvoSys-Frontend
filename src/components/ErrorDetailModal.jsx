// frontend/src/components/ErrorDetailModal.jsx

import React, { useState, useEffect } from "react";

const ErrorDetailModal = ({ error, onClose, onRetry }) => {
  const [editablePayload, setEditablePayload] = useState("");
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    if (error && error.payload) {
      setEditablePayload(JSON.stringify(error.payload, null, 2));
    } else {
      setEditablePayload("");
    }
    setIsEditing(false);
  }, [error]);

  if (!error) return null;

  const isDataError = error.httpStatusCode >= 400 && error.httpStatusCode < 500;

  const handleRetryWithPayload = () => {
    try {
      const parsedPayload = JSON.parse(editablePayload);
      onRetry(error._id, parsedPayload);
    } catch (e) {
      alert(
        "Invalid JSON format. Please correct the payload syntax before retrying."
      );
    }
  };

  const handleSimpleRetry = () => {
    onRetry(error._id, null);
  };

  const renderAction = () => {
    const actionButtonBaseStyles =
      "px-5 py-2 rounded-lg font-semibold  text-gray-800 transition-all duration-300 shadow-md hover:shadow-lg bg-gray-200 hover:bg-green-300 transition-colors";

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

  return (
    // Backdrop
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      {/* ✅ Modal container with new styling */}
      <div className="bg-white/30 rounded-2xl shadow-2xl w-full max-w-2xl p-6 max-h-[90vh] overflow-y-auto border border-white/20">
        <h2 className="text-2xl font-bold mb-4 text-accent-darkest">
          Error Details
        </h2>

        {/* ✅ Details box with new styling */}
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

        {/* Conditional Payload Editor */}
        {isDataError && (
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
          {renderAction()}
        </div>
      </div>
    </div>
  );
};

export default ErrorDetailModal;
