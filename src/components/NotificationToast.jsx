/**
 * @fileoverview Toast notification component for displaying real-time notifications.
 * Auto-dismisses after 5 seconds and provides manual close functionality.
 * @author InvoSys Team
 * @version 1.0.0
 */

import React, { useEffect } from "react";

/**
 * Toast notification component that displays notification messages with auto-dismiss
 * @component
 * @param {Object} props - Component props
 * @param {Object} props.notification - Notification object containing message and details
 * @param {string} props.notification.id - Unique identifier for the notification
 * @param {string} props.notification.message - Main notification message
 * @param {Object} props.notification.details - Additional notification details
 * @param {string} [props.notification.details.relatedInvoiceId] - Related invoice ID if applicable
 * @param {Function} props.onClose - Callback function to close/remove the notification
 * @returns {React.JSX.Element} Toast notification component
 */
const NotificationToast = ({ notification, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose(notification.id);
    }, 5000);

    return () => clearTimeout(timer);
  }, [notification.id, onClose]);

  const { message, details } = notification;

  return (
    <div
      className="max-w-sm w-full bg-red-100 border-l-4 border-red-500 text-red-700 p-4 rounded-md shadow-lg"
      role="alert"
    >
      <div className="flex">
        <div className="py-1">
          <svg
            className="fill-current h-6 w-6 text-red-500 mr-4"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 20 20"
          >
            <path d="M2.93 17.07A10 10 0 1 1 17.07 2.93 10 10 0 0 1 2.93 17.07zM10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM9 9V5h2v6H9v-2zm0 4h2v2H9v-2z" />
          </svg>
        </div>
        <div>
          <p className="font-bold">New Error Notification</p>
          <p className="text-sm">{message}</p>
          {details.relatedInvoiceId && (
            <p className="text-xs mt-1">
              Invoice ID: {details.relatedInvoiceId}
            </p>
          )}
        </div>
        <button
          onClick={() => onClose(notification.id)}
          className="ml-auto text-red-500 hover:text-red-700"
        >
          &times;
        </button>
      </div>
    </div>
  );
};

export default NotificationToast;
