import React, { useState, useEffect } from "react";

const ErrorDetailModal = ({ error, onClose, onRetry, isAdmin = true }) => {
  // Added isAdmin back as a prop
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
    // This combines the logic from your original and the new implementation
    if (isEditing) {
      return (
        <button
          onClick={handleRetryWithPayload}
          className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
        >
          Retry with Edited Payload
        </button>
      );
    }

    // For non-editing mode, fall back to the simple retry button
    // This button will be used for both system errors and for data errors before clicking "edit"
    return (
      <button
        onClick={handleSimpleRetry}
        className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
      >
        Retry Integration
      </button>
    );
  };

  return (
    // Backdrop
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      {/* ✅ KEY CHANGES HERE:
        - Removed `flex flex-col`
        - Added `max-h-[90vh] overflow-y-auto` to make the modal itself scrollable only when needed.
      */}
      <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl p-6 max-h-[90vh] overflow-y-auto">
        <h2 className="text-xl font-bold mb-4">Error Details</h2>

        {/* ✅ The inline style for max-height has been removed from this div */}
        <div className="text-sm bg-gray-100 p-4 rounded mb-6 space-y-2">
          <p>
            <strong>Error ID:</strong> {error.errorId}
          </p>
          <p>
            <strong>Invoice ID:</strong> {error.relatedInvoiceId || "—"}
          </p>
          <p>
            <strong>User ID:</strong> {error.userId}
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
            <span className="text-red-600">{error.description}</span>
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
              className="text-sm text-blue-600 hover:underline mb-2"
            >
              {isEditing ? "Cancel Edit" : "Edit and Retry Payload"}
            </button>
            {isEditing && (
              <textarea
                value={editablePayload}
                onChange={(e) => setEditablePayload(e.target.value)}
                className="w-full h-80 p-2 border rounded font-mono text-xs bg-gray-50"
              />
            )}
          </div>
        )}

        <div className="flex justify-end space-x-3">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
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
