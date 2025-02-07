import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Forgot_password from "./pages/Forgot_password";
import ResolvedPie from "./components/resolvedPie";

function App() {
  return (
    <>
      <Router>
        <Routes>
          <Route path="/dashboard" element={<ResolvedPie />} />

          <Route path="/login" element={<Login />} />
          <Route path="/forgot_password" element={<Forgot_password />} />
        </Routes>
      </Router>
    </>
  );
}

export default App;
