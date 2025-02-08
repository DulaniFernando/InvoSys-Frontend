import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Forgot_password from "./pages/Forgot_password";
import ResolvedPie from "./components/resolvedPie";
import ErrorTypePie from "./components/ErrorTypePie";

function App() {
  return (
    <>
      <Router>
        <Routes>
          <Route path="/error-count" element={<ResolvedPie />} />
          <Route path="/error-type" element={<ErrorTypePie />} />

          <Route path="/login" element={<Login />} />
          <Route path="/forgot_password" element={<Forgot_password />} />
        </Routes>
      </Router>
    </>
  );
}

export default App;
