import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "./AuthContext";

const PrivateRoute = ({ allowedRoles }) => {
  const { auth } = useAuth();

  if (!auth.isAuthenticated) return <Navigate to="/" />;
  if (!allowedRoles.includes(auth.role)) return <Navigate to="/unauthorized" />;

  console.log("Access check:", auth.role, allowedRoles);

  return <Outlet />;
};

// ✅ must be here
export default PrivateRoute;
