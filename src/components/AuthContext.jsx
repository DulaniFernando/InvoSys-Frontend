/**
 * @fileoverview Authentication context provider for managing user authentication state.
 * Provides authentication state, role information, and loading states across the application.
 * @author InvoSys Team
 * @version 1.0.0
 */

import React, { createContext, useContext, useEffect, useState } from "react";

/**
 * Authentication context for sharing auth state across components
 * @type {React.Context}
 */
const AuthContext = createContext();

/**
 * Authentication provider component that manages auth state and token validation
 * @component
 * @param {Object} props - Component props
 * @param {React.ReactNode} props.children - Child components to wrap with auth context
 * @returns {React.JSX.Element} Provider component with auth context
 */
export const AuthProvider = ({ children }) => {
  const [auth, setAuth] = useState({
    isAuthenticated: false,
    role: null,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("access_token");

    if (!token) {
      console.warn("No token found");
      setAuth({ isAuthenticated: false, role: null });
      setLoading(false);
      return;
    }

    try {
      const payload = JSON.parse(atob(token.split(".")[1]));
      const isExpired = Date.now() >= payload.exp * 1000;

      if (!isExpired && payload.role) {
        console.log("Setting auth:", payload.role);
        setAuth({ isAuthenticated: true, role: payload.role });
      } else {
        console.warn("Token expired or role missing");
        setAuth({ isAuthenticated: false, role: null });
      }
    } catch (e) {
      console.error("Token parse error:", e);
      setAuth({ isAuthenticated: false, role: null });
    } finally {
      setLoading(false);
    }
  }, []);

  console.log("Auth state on load:", auth);

  return (
    <AuthContext.Provider value={{ auth, setAuth, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

/**
 * Custom hook to access authentication context
 * @function useAuth
 * @returns {Object} Authentication context value with auth state, setAuth function, and loading state
 */
export const useAuth = () => useContext(AuthContext);
