import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const ErrorDetailModal = ({ error, onClose, onRetry, isAdmin }) => {
  const [editablePayload, setEditablePayload] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const navigate = useNavigate();

  const [isNotifying, setIsNotifying] = useState(false);
  const [notifyEmail, setNotifyEmail] = useState("");

  useEffect(() => {
    if (error && error.payload) {
      setEditablePayload(JSON.stringify(error.payload, null, 2));
    } else {
      setEditablePayload("");
    }
    setIsEditing(false);
    setIsNotifying(false);
    setNotifyEmail("");
  }, [error]);

  const handleNotifyAdmin = async () => {
    if (!notifyEmail || !/^\S+@\S+\.\S+$/.test(notifyEmail)) {
      alert("Please enter a valid email address.");
      return;
    }
    try {
      await axios.post(
        `http://localhost:8000/errors/notify-admin/${error.errorId}`,
        { email: notifyEmail }
      );
      alert(`Notification sent successfully to ${notifyEmail}!`);
      onClose();
    } catch (err) {
      console.error("Failed to send notification:", err);
      const errorMessage =
        err.response?.data?.detail || "An unexpected error occurred.";
      alert(`Failed to send notification: ${errorMessage}`);
    }
  };

  // ✅ START: NEW FUNCTION FOR ADMINS TO NOTIFY USERS
  const handleNotifyUser = async () => {
    if (!notifyEmail || !/^\S+@\S+\.\S+$/.test(notifyEmail)) {
      alert("Please enter a valid email address for the user.");
      return;
    }
    try {
      await axios.post(
        `http://localhost:8000/errors/notify-user/${error.errorId}`,
        { email: notifyEmail }
      );
      alert(`Notification sent successfully to user at ${notifyEmail}!`);
      onClose(); // Close modal after sending
    } catch (err) {
      console.error("Failed to send user notification:", err);
      const errorMessage =
        err.response?.data?.detail || "An unexpected error occurred.";
      alert(`Failed to send notification: ${errorMessage}`);
    }
  };
  // ✅ END: NEW FUNCTION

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

  const handleReuploadRedirect = () => {
    navigate(`/upload?resolving_error=${error.errorId}`);
    onClose();
  };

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
    // This button is for integration errors for the admin
    return (
      <button
        onClick={handleSimpleRetry}
        className={`${actionButtonBaseStyles} bg-blue-600 hover:bg-blue-700`}
      >
        Retry Integration
      </button>
    );
  };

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

        <div className="flex justify-end items-center space-x-4 mt-4">
          <button
            onClick={onClose}
            className="px-5 py-2 bg-gray-200 text-gray-800 font-semibold rounded-lg hover:bg-red-300 transition-colors"
          >
            Close
          </button>

          {/* ✅ START: RESTRUCTURED LOGIC FOR ADMIN/USER ACTIONS */}
          {isAdmin ? (
            // ADMIN VIEW
            isNotifying ? (
              // ADMIN: Notify User Form
              <div className="flex items-center space-x-2">
                <input
                  type="email"
                  placeholder="Enter user's email"
                  value={notifyEmail}
                  onChange={(e) => setNotifyEmail(e.target.value)}
                  className="px-3 py-2 text-sm border border-gray-400 rounded-lg focus:ring-2 focus:ring-orange-500 focus:outline-none"
                />
                <button
                  onClick={() => setIsNotifying(false)}
                  className="px-4 py-2 text-sm font-semibold rounded-lg hover:bg-gray-300"
                >
                  Cancel
                </button>
                <button
                  onClick={handleNotifyUser}
                  className="px-4 py-2 text-sm font-semibold text-white rounded-lg shadow-md transition-colors bg-teal-500 hover:bg-teal-600"
                >
                  Send to User
                </button>
              </div>
            ) : (
              // ADMIN: Standard Action Buttons
              <>
                {error.category === "validation" && (
                  <button
                    onClick={() => setIsNotifying(true)}
                    className="px-4 py-2 text-sm font-semibold text-white rounded-lg shadow-md transition-colors bg-teal-500 hover:bg-teal-600 cursor-pointer"
                  >
                    Notify User
                  </button>
                )}
                {renderAdminAction()}
              </>
            )
          ) : // USER VIEW (Unchanged)
          isNotifying ? (
            // USER: Notify Admin Form
            <div className="flex items-center space-x-2">
              <input
                type="email"
                placeholder="Enter admin's email"
                value={notifyEmail}
                onChange={(e) => setNotifyEmail(e.target.value)}
                className="px-3 py-2 text-sm border border-gray-400 rounded-lg focus:ring-2 focus:ring-orange-500 focus:outline-none"
              />
              <button
                onClick={() => setIsNotifying(false)}
                className="px-4 py-2 text-sm font-semibold rounded-lg hover:bg-gray-300"
              >
                Cancel
              </button>
              <button
                onClick={handleNotifyAdmin}
                className="px-4 py-2 text-sm font-semibold text-white rounded-lg shadow-md transition-colors bg-orange-500 hover:bg-orange-600"
              >
                Send
              </button>
            </div>
          ) : (
            // USER: Standard Action Buttons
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
                <button
                  onClick={() => setIsNotifying(true)}
                  className="px-4 py-2 text-sm font-semibold text-white rounded-lg shadow-md transition-colors bg-orange-500 hover:bg-orange-600 cursor-pointer"
                >
                  Notify Admin
                </button>
              )}
            </>
          )}
          {/* ✅ END: RESTRUCTURED LOGIC */}
        </div>
      </div>
    </div>
  );
};

export default ErrorDetailModal;
