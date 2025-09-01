/**
 * @fileoverview Modal component for displaying detailed error information and resolution actions.
 * Provides error details, retry functionality, and notification workflows for both users and admins.
 * @author InvoSys Team
 * @version 1.0.0
 */

import React, { useState, useEffect } from "react";
import api from "../api";
import { useNavigate } from "react-router-dom";

/**
 * Error detail modal component with resolution and notification capabilities
 * @component
 * @param {Object} props - Component props
 * @param {Object} props.error - Error object containing details and metadata
 * @param {Function} props.onClose - Callback function to close the modal
 * @param {Function} props.onRetry - Callback function for retry actions
 * @param {boolean} props.isAdmin - Whether the current user is an admin
 * @returns {React.JSX.Element} Modal with error details and action buttons
 */
const ErrorDetailModal = ({ error, onClose, onRetry, isAdmin }) => {
  const [isNotifyingAdmin, setIsNotifyingAdmin] = useState(false);
  const [adminEmail, setAdminEmail] = useState("");

  const [isNotifyingUser, setIsNotifyingUser] = useState(false);
  const [userEmailToNotify, setUserEmailToNotify] = useState("");
  const [isLoadingEmail, setIsLoadingEmail] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    setIsNotifyingAdmin(false);
    setAdminEmail("");
    setIsNotifyingUser(false);
    setUserEmailToNotify("");
    setIsLoadingEmail(false);
  }, [error]);

  /**
   * Handles notifying admin about an error (user action)
   * @async
   * @function handleNotifyAdmin
   */
  const handleNotifyAdmin = async () => {
    if (!adminEmail || !/^\S+@\S+\.\S+$/.test(adminEmail)) {
      alert("Please enter a valid admin email address.");
      return;
    }
    try {
      await api.post(`/errors/notify-admin/${error.errorId}`, {
        email: adminEmail,
      });
      alert(`Notification sent successfully to ${adminEmail}!`);
      onClose();
    } catch (err) {
      const errorMessage =
        err.response?.data?.detail || "An unexpected error occurred.";
      alert(`Failed to send notification: ${errorMessage}`);
    }
  };

  // --- Functions for Admin's View ---
  const startUserNotification = async () => {
    if (!error?.userId) {
      alert("Cannot notify user: User ID is missing from the error log.");
      return;
    }
    setIsLoadingEmail(true);
    try {
      const emailRes = await api.get(`/user/${error.userId}/email`);
      const fetchedEmail = emailRes.data.email;

      if (fetchedEmail) {
        setUserEmailToNotify(fetchedEmail);
        setIsNotifyingUser(true);
      } else {
        alert("Could not find a valid email for this user.");
      }
    } catch (err) {
      const errorMessage =
        err.response?.data?.detail || "Could not retrieve user's email.";
      alert(`Error: ${errorMessage}`);
    } finally {
      setIsLoadingEmail(false);
    }
  };

  const sendNotificationToUser = async () => {
    try {
      await api.post(`/errors/notify-user/${error.errorId}`, {
        email: userEmailToNotify,
      });
      alert(`Notification sent successfully to user at ${userEmailToNotify}!`);
      onClose();
    } catch (err) {
      const errorMessage =
        err.response?.data?.detail || "An unexpected error occurred.";
      alert(`Failed to send notification: ${errorMessage}`);
    }
  };

  if (!error) return null;

  // --- Render Logic ---
  const renderAdminActions = () => {
    if (error.category === "system") {
      return (
        <button
          onClick={() => onRetry(error.errorId, null)}
          className="px-5 py-2 rounded-lg font-semibold text-white bg-blue-600 hover:bg-blue-700"
        >
          Retry Integration
        </button>
      );
    }

    if (error.category === "validation") {
      return isNotifyingUser ? (
        <div className="flex items-center space-x-2 w-full">
          <input
            type="email"
            value={userEmailToNotify}
            disabled
            className="px-3 py-2 text-sm border border-gray-400 rounded-lg bg-gray-200 w-full"
          />
          <button
            onClick={() => setIsNotifyingUser(false)}
            className="px-4 py-2 text-sm font-semibold rounded-lg hover:bg-gray-300"
          >
            Cancel
          </button>
          <button
            onClick={sendNotificationToUser}
            className="px-4 py-2 text-sm font-semibold text-white rounded-lg shadow-md bg-teal-500 hover:bg-teal-600"
          >
            Send
          </button>
        </div>
      ) : (
        <button
          onClick={startUserNotification}
          disabled={isLoadingEmail}
          className="px-4 py-2 text-sm font-semibold text-white rounded-lg shadow-md bg-teal-500 hover:bg-teal-600 disabled:opacity-50"
        >
          {isLoadingEmail ? "Fetching Email..." : "Notify User"}
        </button>
      );
    }
    return null;
  };

  const renderUserActions = () =>
    isNotifyingAdmin ? (
      <div className="flex items-center space-x-2">
        <input
          type="email"
          placeholder="Enter admin's email"
          value={adminEmail}
          onChange={(e) => setAdminEmail(e.target.value)}
          className="px-3 py-2 text-sm border border-gray-400 rounded-lg"
        />
        <button
          onClick={() => setIsNotifyingAdmin(false)}
          className="px-4 py-2 text-sm font-semibold rounded-lg hover:bg-gray-300"
        >
          Cancel
        </button>
        <button
          onClick={handleNotifyAdmin}
          className="px-4 py-2 text-sm font-semibold text-white rounded-lg shadow-md bg-orange-500 hover:bg-orange-600"
        >
          Send
        </button>
      </div>
    ) : (
      <>
        {error.category === "validation" && (
          <>
            <button
              onClick={() =>
                navigate(`/upload?resolving_error=${error.errorId}`)
              }
              className="px-4 py-2 text-sm font-semibold text-white rounded-lg shadow-md bg-green-500 hover:bg-green-600"
            >
              Re-upload
            </button>
            <button
              onClick={() => navigate(`/resolve-error/${error.errorId}`)}
              className="px-4 py-2 text-sm font-semibold text-white rounded-lg shadow-md bg-purple-500 hover:bg-purple-600"
            >
              Edit & Resubmit
            </button>
          </>
        )}
        {error.category === "system" && (
          <button
            onClick={() => setIsNotifyingAdmin(true)}
            className="px-4 py-2 text-sm font-semibold text-white rounded-lg shadow-md bg-orange-500 hover:bg-orange-600"
          >
            Notify Admin
          </button>
        )}
      </>
    );

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white/30 rounded-2xl shadow-2xl w-full max-w-2xl p-6 max-h-[90vh] overflow-y-auto border border-white/20">
        <h2 className="text-2xl font-bold mb-4 text-gray-800">Error Details</h2>

        {/* 🔄 MODIFIED SECTION START: All error details are now displayed */}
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
            <span className="font-mono text-xs text-gray-900">
              {error.userId || "N/A"}
            </span>
          </p>
          <p>
            <strong>Category:</strong>{" "}
            <span className="capitalize">{error.category}</span>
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
        {/* 🔄 MODIFIED SECTION END */}

        <div className="flex justify-end items-center space-x-4 mt-4">
          <button
            onClick={onClose}
            className="px-5 py-2 bg-gray-200 text-gray-800 font-semibold rounded-lg hover:bg-red-300"
          >
            Close
          </button>
          {isAdmin ? renderAdminActions() : renderUserActions()}
        </div>
      </div>
    </div>
  );
};

export default ErrorDetailModal;
