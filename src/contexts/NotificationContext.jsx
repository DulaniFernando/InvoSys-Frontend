/**
 * @fileoverview Notification context provider for real-time notifications via WebSocket.
 * Manages notification state and WebSocket connection for receiving real-time updates.
 * @author InvoSys Team
 * @version 1.0.0
 */

import React, { createContext, useState, useEffect, useRef } from "react";
import { v4 as uuidv4 } from "uuid";

/**
 * Context for managing application notifications
 * @type {React.Context}
 */
export const NotificationContext = createContext();

/**
 * Notification provider component that establishes WebSocket connection for real-time notifications
 * @component
 * @param {Object} props - Component props
 * @param {React.ReactNode} props.children - Child components to wrap with notification context
 * @returns {React.JSX.Element} Provider component with notification context
 */
export const NotificationProvider = ({ children }) => {
  const [notifications, setNotifications] = useState([]);
  const ws = useRef(null);
  const initialized = useRef(false);

  useEffect(() => {
    if (initialized.current) {
      return;
    }
    initialized.current = true;

    const token = localStorage.getItem("access_token");

    if (token && !ws.current) {
      const wsUrl = `ws://localhost:8000/notifications/ws?token=${token}`;
      ws.current = new WebSocket(wsUrl);
      ws.current.onopen = () =>
        console.log("✅ WebSocket connection established and is stable.");
      ws.current.onclose = () => console.log("❌ WebSocket connection closed.");
      ws.current.onmessage = (event) => {
        const data = JSON.parse(event.data);
        const newNotification = { ...data, id: uuidv4() };
        setNotifications((prev) => [newNotification, ...prev]);
      };
      ws.current.onerror = (error) => console.error("WebSocket Error:", error);
    }
    return () => {
      if (ws.current) ws.current.close();
      ws.current = null;
      initialized.current = false;
    };
  }, []);

  /**
   * Removes a notification from the notifications array
   * @function removeNotification
   * @param {string} id - The unique ID of the notification to remove
   */
  const removeNotification = (id) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  return (
    <NotificationContext.Provider value={{ notifications, removeNotification }}>
      {children}
    </NotificationContext.Provider>
  );
};
