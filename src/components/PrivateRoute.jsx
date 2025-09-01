/**
 * @fileoverview Private route component for protecting routes based on authentication and roles.
 * Redirects unauthenticated users to login and unauthorized users to unauthorized page.
 * @author InvoSys Team
 * @version 1.0.0
 */

import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "./AuthContext";

/**
 * Private route wrapper that checks authentication and role authorization
 * @component
 * @param {Object} props - Component props
 * @param {string[]} props.allowedRoles - Array of roles allowed to access this route
 * @returns {React.JSX.Element} Either the protected route content or a redirect
 */
const PrivateRoute = ({ allowedRoles }) => {
  const { auth } = useAuth();

  if (!auth.isAuthenticated) return <Navigate to="/" />;
  if (!allowedRoles.includes(auth.role)) return <Navigate to="/unauthorized" />;

  console.log("Access check:", auth.role, allowedRoles);

  return <Outlet />;
};

export default PrivateRoute;
