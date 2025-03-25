import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Forgot_password from "./pages/Forgot_password";
import AddFile from "./pages/AddFile";
import UploadedFiles from "./pages/ViewFiles";
import AdminAddField from "./pages/AdminAddField";
import Otp from "./pages/Otp";
import Dashboard from "./pages/Dashboard";
import AddUser from "./pages/Add_user";
import ResetPassword from "./pages/ResetPassword";
import ErrorDashboard from "./pages/ErrorDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import InvoiceUpload from "./pages/InvoiceUpload";
import UploadHistory from "./pages/UploadHistory";
import Approvals from "./pages/Approvals";
import UploadPhoto from "./pages/UploadPhot";
import AdminErrorDashboard from "./pages/AdminErrorDashboard";
import ErrorLog from "./pages/AdminErrorLog";
import SqsTest from "./pages/sqstest";
import FileManager from "./pages/AddToFolder";

function App() {
  return (
    <>
      <Router>
        <Routes>
          
          <Route path="/" element={<Login />} />
          <Route path="/admin/" element={<AdminDashboard />} />
          <Route path="/forgot_password" element={<Forgot_password />} />
          <Route path="/addfile" element={<AddFile />} />
          <Route path="/admin/viewFiles" element={<UploadedFiles />} />
          <Route path="/createfolder" element={<CreateFolder />} />
          <Route path="/addfiletofolder" element={<AddFileToFolder />} /> 
          <Route path="/admin/add-field" element={<AdminAddField />} />
          <Route path="/home" element={<Dashboard />} />
          <Route path="/otp" element={<Otp />} />
          <Route path="/admin/add_user" element={<AddUser />} />
          <Route path="/reset_password" element={<ResetPassword />} />
          <Route path="/error-dashboard" element={<ErrorDashboard />} />
          <Route path="/upload" element={<InvoiceUpload />} />
          <Route path="/upload-history" element={<UploadHistory />} />
          <Route path="/approvals" element={<Approvals />} />
          <Route path="/upload-photo" element={<UploadPhoto />} />
          <Route path="/admin/error-dashboard" element={<AdminErrorDashboard />} />
          <Route path="/error-dashboard" element={<ErrorDashboard />} />
          <Route path="/admin/error-log" element={<ErrorLog />} />
          <Route path="/sqs" element={<SqsTest />} />
          <Route path="/file-manager" element={<FileManager />} />
        </Routes>
      </Router>
    </>
  );
}

export default App;
