// frontend/src/components/ErrorDetailModal.jsx
import React from "react";

const ErrorDetailModal = ({ error, onClose, onRetry, isAdmin = true }) => {
  if (!error) return null;

  // Determine which action button to render
  const renderAction = () => {
    if (isAdmin) {
      // Admin always gets Retry on system errors
      return (
        <button
          onClick={() => onRetry(error._id)}
          className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
        >
          Retry Integration
        </button>
      );
    } else {
      // Regular user: category determines label
      const label =
        error.category === "system"
          ? "Notify Admin"
          : "Re-upload Invoice Photo";
      return (
        <button
          onClick={() => alert(`${label} clicked`)}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          {label}
        </button>
      );
    }
  };

  return (
    // Backdrop
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md p-6">
        <h2 className="text-xl font-bold mb-4">Error Details</h2>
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
            {error.category.charAt(0).toUpperCase() + error.category.slice(1)}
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
