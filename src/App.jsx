import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Forgot_password from "./pages/Forgot_password";
import AddFile from "./pages/AddFile";
import UploadedFiles from "./pages/ViewFiles";
import CreateFolder from "./pages/CreateFolder";
import AddFileToFolder from "./pages/AddToFolder";import AdminAddField from "./pages/AdminAddField";
import Otp from "./pages/Otp";
import Dashboard from "./pages/Dashboard";
import AddUser from "./pages/Add_user";
import ResetPassword from "./pages/ResetPassword";
import ErrorDashboard from "./pages/ErrorDashboard";
import FileManager from "./pages/AddToFolder";

function App() {
  return (
    <>
      <Router>
        <Routes>
          <Route path="/error-dashboard" element={<ErrorDashboard />} />
          <Route path="/login" element={<Login />} />
          <Route path="/forgot_password" element={<Forgot_password />} />
          <Route path="/addfile" element={<AddFile />} />
          <Route path="/uploadedFiles" element={<UploadedFiles />} />
          <Route path="/createfolder" element={<CreateFolder />} />
          <Route path="/addfiletofolder" element={<AddFileToFolder />} /> 
          <Route path="/add-field" element={<AdminAddField />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/otp" element={<Otp />} />
          <Route path="/add_user" element={<AddUser />} />
          <Route path="/reset_password" element={<ResetPassword />} />
          <Route path="/error-dashboard" element={<ErrorDashboard />} />
          <Route path="/file-manager" element={<FileManager />} />
        </Routes>
      </Router>
    </>
  );
}

export default App;
