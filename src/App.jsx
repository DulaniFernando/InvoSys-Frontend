import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import PrivateRoute from "./components/PrivateRoute";
import Login from "./pages/Login";
import Forgot_password from "./pages/Forgot_password";
import AddFile from "./pages/AddFile";
//import UploadedFiles from "./pages/ViewFiles";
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
import InvoiceDetails from "./pages/InvoiceDetails";
import InvoiceTable from "./pages/InvoiceTable";
import ApproveTable from "./pages/ApproveTable";
import ApproveDetails from "./pages/ApproveDeatils";
import ApproverInterface from "./pages/approver";
import RejectTable from "./pages/rejected";
import MobileApproveDetails from "./pages/MobileAprroved";
import FieldMappingForm from "./pages/FieldMapping";
import Unauthorized from "./pages/Unauthorized";
import ResolveErrorPage from "./pages/ResolveErrorPage";
import { AuthProvider } from "./components/AuthContext";

import { useContext } from "react";
import {
  NotificationContext,
  NotificationProvider,
} from "./contexts/NotificationContext";
import NotificationToast from "./components/NotificationToast";

// Component to display the notifications
const NotificationContainer = () => {
  const { notifications, removeNotification } = useContext(NotificationContext);

  return (
    <div className="fixed top-5 right-5 z-50 space-y-2">
      {notifications.map((notification) => (
        <NotificationToast
          key={notification.id}
          notification={notification}
          onClose={removeNotification}
        />
      ))}
    </div>
  );
};

function App() {
  return (
    <>
      <NotificationProvider>
        <Router>
          <AuthProvider>
            <NotificationContainer />
            <Routes>
              <Route path="/" element={<Login />} />
              <Route path="/admin/dashboard" element={<AdminDashboard />} />
              <Route path="/forgot_password" element={<Forgot_password />} />
              <Route path="/addfile" element={<AddFile />} />
              <Route path="/admin/add-field" element={<AdminAddField />} />
              {/* <Route path="/admin/add_user" element={
              <PrivateRoute allowedRoles={['admin']} user={user} />
            }>
              <Route path="/admin/add_user" element={<Add_user />} />
            </Route> */}
              {/* <Route
              path="/admin/add_user"
              element={
                <PrivateRoute allowedRoles={["Admin"]}>
                  <AddUser />
                </PrivateRoute>
              }
            /> */}
              <Route element={<PrivateRoute allowedRoles={["admin"]} />}>
                <Route path="/admin/add_user" element={<AddUser />} />
              </Route>

              <Route path="/home" element={<Dashboard />} />
              <Route path="/otp" element={<Otp />} />
              <Route path="/admin/add_user" element={<AddUser />} />
              <Route path="/reset-password" element={<ResetPassword />} />
              <Route path="/analytics" element={<ErrorDashboard />} />
              <Route path="/upload" element={<InvoiceUpload />} />
              <Route path="/upload-history" element={<UploadHistory />} />
              <Route path="/approvals" element={<Approvals />} />
              <Route path="/upload-photo" element={<UploadPhoto />} />
              <Route path="/ToApprove" element={<ApproveTable />} />
              <Route
                path="/admin/error-dashboard"
                element={<AdminErrorDashboard />}
              />
              <Route path="/error-dashboard" element={<ErrorDashboard />} />
              <Route
                path="/admin/error-dashboard/error-log"
                element={<ErrorLog />}
              />
              <Route path="/sqs" element={<SqsTest />} />
              <Route path="/invoices" element={<InvoiceTable />} />
              <Route path="/invoice/:invoiceID" element={<InvoiceDetails />} />
              <Route path="/approval/:invoiceID" element={<ApproveDetails />} />
              <Route path="/approver" element={<ApproverInterface />} />
              <Route path="/rejected" element={<RejectTable />} />
              <Route
                path="/MobApproved/:invoiceID"
                element={<MobileApproveDetails />}
              />
              <Route path="/field-mapping" element={<FieldMappingForm />} />
              <Route
                path="/resolve-error/:errorId"
                element={<ResolveErrorPage />}
              />
              <Route path="/unauthorized" element={<Unauthorized />} />
            </Routes>
          </AuthProvider>
        </Router>
      </NotificationProvider>
    </>
  );
}

export default App;
