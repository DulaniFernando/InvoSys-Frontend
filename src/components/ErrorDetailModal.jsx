// frontend/src/components/ErrorDetailModal.jsx

import React from "react";

const ErrorDetailModal = ({ error, onClose, onRetry }) => {
  if (!error) return null;

  return (
    // Backdrop
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      {/* Modal Container */}
      <div className="bg-white p-6 rounded-lg shadow-xl w-full max-w-lg">
        <h2 className="text-xl font-bold mb-4">Error Details</h2>
        
        {/* Error Info */}
        <div className="space-y-2 text-sm bg-gray-100 p-4 rounded-md">
          <p><strong>Error ID:</strong> {error.errorId}</p>
          <p><strong>Invoice ID:</strong> {error.relatedInvoiceId || "N/A"}</p>
          <p><strong>User ID:</strong> {error.userId || "N/A"}</p>
          <p><strong>Timestamp:</strong> {new Date(error.timestamp).toLocaleString()}</p>
          <p><strong>Description:</strong> <span className="text-red-600">{error.description}</span></p>
        </div>

        {/* Actions */}
        <div className="mt-6 flex justify-end space-x-4">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-300 text-black rounded-md hover:bg-gray-400"
          >
            Cancel
          </button>
          <button
            onClick={() => onRetry(error._id)}
            className="px-4 py-2 bg-green-500 text-white rounded-md hover:bg-green-600"
          >
            Retry Integration
          </button>
        </div>
      </div>
    </div>
  );
};

export default ErrorDetailModal;