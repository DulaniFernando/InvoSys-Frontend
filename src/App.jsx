import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Forgot_password from "./pages/Forgot_password";
import AdminAddField from "./pages/AdminAddField";

function App() {
  return (
    <>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/forgot_password" element={<Forgot_password />} />
          <Route path="/add-field" element={<AdminAddField/>}/>
        </Routes>
      </Router>
    </>
  );
}

export default App;
