import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Forgot_password from "./pages/Forgot_password";
import ResolvedPie from "./components/resolvedPie";
import ErrorTypePie from "./components/ErrorTypePie";
import Otp from "./pages/Otp";
import Dashboard from "./pages/Dashboard";
import AddUser from "./pages/Add_user";
import ResetPassword from "./pages/ResetPassword";
import AdminAddField from "./pages/AdminAddField";
import ResolvedPie from "./components/resolvedPie";
import ErrorTypePie from "./components/ErrorTypePie";

function App() {
  return (
    <>
      <Router>
        <Routes>
          <Route path="/error-count" element={<ResolvedPie />} />
          <Route path="/error-type" element={<ErrorTypePie />} />
          <Route path="/error-count" element={<ResolvedPie />} />
          <Route path="/error-type" element={<ErrorTypePie />} />

          <Route path="/error-count" element={<ResolvedPie />} />
          <Route path="/error-type" element={<ErrorTypePie />} />

          <Route path="/login" element={<Login />} />
          <Route path="/forgot_password" element={<Forgot_password />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/otp" element={<Otp />} />
          <Route path="/add_user" element={<AddUser />} />
          <Route path="/reset_password" element={<ResetPassword />} />
          <Route path="/add-field" element={<AdminAddField />} />
        </Routes>
      </Router>
    </>
  );
}

export default App;
