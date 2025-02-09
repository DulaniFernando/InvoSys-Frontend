import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Forgot_password from "./pages/Forgot_password";
import Otp from "./pages/Otp";
import Dashboard from "./pages/Dashboard";
import AddUser from "./pages/Add_user";

function App() {
  return (
    <>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/forgot_password" element={<Forgot_password />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/otp" element={<Otp />} />
          <Route path="/add_user" element={<AddUser />} />
        </Routes>
      </Router>
    </>
  );
}

export default App;
