import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Forgot_password from "./pages/Forgot_password";
import AdminAddField from "./pages/AdminAddField";
import Otp from "./pages/Otp";
import Dashboard from "./pages/Dashboard";
import AddUser from "./pages/Add_user";
import ResetPassword from "./pages/ResetPassword";
import ErrorDashboard from "./pages/ErrorDashboard";

function App() {
  return (
    <>
      <Router>
        <Routes>
          <Route path="/error-dashboard" element={<ErrorDashboard />} />
          <Route path="/login" element={<Login />} />
          <Route path="/forgot_password" element={<Forgot_password />} />
          <Route path="/add-field" element={<AdminAddField />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/otp" element={<Otp />} />
          <Route path="/add_user" element={<AddUser />} />
          <Route path="/reset_password" element={<ResetPassword />} />
          <Route path="/error-dashboard" element={<ErrorDashboard />} />
        </Routes>
      </Router>
    </>
  );
}

export default App;
