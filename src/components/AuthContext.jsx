import React, { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [auth, setAuth] = useState({
    isAuthenticated: false,
    role: null,
  });

  useEffect(() => {
    const token = localStorage.getItem("access_token");

    if (!token) {
        console.warn("No token found");
        setAuth({ isAuthenticated: false, role: null });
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
    }
    }, []);


  console.log("Auth state on load:", auth);


  return (
    <AuthContext.Provider value={{ auth, setAuth }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
