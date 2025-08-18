import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const ErrorDetailModal = ({ error, onClose, onRetry, isAdmin }) => {
  const [isNotifying, setIsNotifying] = useState(false);
  // ✅ --- CHANGE 11: KEEP notifyEmail STATE ---
  // This state is still needed for the USER VIEW when they notify an admin.
  const [notifyEmail, setNotifyEmail] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    // Reset state when a new error is passed in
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

  // ✅ --- CHANGE 12: AUTO-FETCH USER EMAIL FOR NOTIFICATION ---
  const handleNotifyUser = async () => {
    if (!error || !error.userId) {
      alert("Cannot notify user: User ID is missing from the error log.");
      return;
    }

    try {
      // Step 1: Fetch the user's email from our new backend endpoint.
      const token = localStorage.getItem("access_token"); // Assuming you need auth for this endpoint
      const emailRes = await axios.get(
        `http://127.0.0.1:8000/user/${error.userId}/email`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      const userEmail = emailRes.data.email;

      if (!userEmail) {
        alert("Could not find an email for this user.");
        return;
      }

      // Step 2: Proceed with sending the notification using the fetched email.
      await axios.post(
        `http://localhost:8000/errors/notify-user/${error.errorId}`,
        { email: userEmail } // Use the fetched email
      );
      alert(`Notification sent successfully to user at ${userEmail}!`);
      onClose();
    } catch (err) {
      console.error("Failed to send user notification:", err);
      const errorMessage =
        err.response?.data?.detail || "An unexpected error occurred.";
      alert(`Failed to send notification: ${errorMessage}`);
    }
  };

  if (!error) return null;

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

    if (error.category === "system") {
      return (
        <button
          onClick={handleSimpleRetry}
          className={`${actionButtonBaseStyles} bg-blue-600 hover:bg-blue-700`}
        >
          Retry Integration
        </button>
      );
    }
    // For validation errors, the main action is "Notify User", which is handled separately.
    return null;
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white/30 rounded-2xl shadow-2xl w-full max-w-2xl p-6 max-h-[90vh] overflow-y-auto border border-white/20">
        <h2 className="text-2xl font-bold mb-4 text-gray-800">Error Details</h2>

        <div className="text-sm bg-white/70 p-4 rounded-lg mb-6 space-y-2 text-gray-800">
          <p>
            <strong>Error ID:</strong>{" "}
            <span className="font-mono text-gray-900">{error.errorId}</span>
          </p>
          <p>
            <strong>Invoice ID:</strong> {error.relatedInvoiceId || "—"}
          </p>
          <p>
            <strong>User ID:</strong>{" "}
            <span className="font-mono text-gray-900">{error.userId}</span>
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

        <div className="flex justify-end items-center space-x-4 mt-4">
          <button
            onClick={onClose}
            className="px-5 py-2 bg-gray-200 text-gray-800 font-semibold rounded-lg hover:bg-red-300 transition-colors"
          >
            Close
          </button>

          {isAdmin ? (
            // ADMIN VIEW
            // ✅ --- CHANGE 13: SIMPLIFY ADMIN NOTIFICATION ---
            // The admin view no longer needs the 'isNotifying' state or the manual input form.
            // The "Notify User" button now directly triggers the automated email lookup and send.
            <>
              {error.category === "validation" && (
                <button
                  onClick={handleNotifyUser}
                  className="px-4 py-2 text-sm font-semibold text-white rounded-lg shadow-md transition-colors bg-teal-500 hover:bg-teal-600 cursor-pointer"
                >
                  Notify User
                </button>
              )}
              {renderAdminAction()}
            </>
          ) : // USER VIEW
          // This part remains unchanged as the user still needs to manually enter the admin's email.
          isNotifying ? (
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
            <>
              {error.category === "validation" && (
                <>
                  <button
                    onClick={handleReuploadRedirect}
                    className="px-4 py-2 text-sm font-semibold text-white rounded-lg shadow-md transition-colors bg-green-500 hover:bg-green-600"
                  >
                    Re-upload Photo
                  </button>
                  <button
                    onClick={() => {
                      navigate(`/resolve-error/${error.errorId}`);
                      onClose();
                    }}
                    className="px-4 py-2 text-sm font-semibold text-white rounded-lg shadow-md transition-colors bg-purple-500 hover:bg-purple-600"
                  >
                    Edit & Resubmit
                  </button>
                </>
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
        </div>
      </div>
    </div>
  );
};

export default ErrorDetailModal;
