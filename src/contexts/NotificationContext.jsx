// frontend/src/context/NotificationContext.jsx

import React, { createContext, useState, useEffect, useRef } from "react";
import { v4 as uuidv4 } from "uuid";

// ✅ CHANGE 1: Export the context directly
export const NotificationContext = createContext();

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

  const removeNotification = (id) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  // Provide the state and the remove function in the context value
  return (
    <NotificationContext.Provider value={{ notifications, removeNotification }}>
      {children}
    </NotificationContext.Provider>
  );
};
