import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Forgot_password from "./pages/Forgot_password";
import AddFile from "./pages/AddFile";
import UploadedFiles from "./pages/ViewFiles";
import CreateFolder from "./pages/CreateFolder";
import AddFileToFolder from "./pages/AddToFolder";
function App() {
  return (
    <>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/forgot_password" element={<Forgot_password />} />
          <Route path="/addfile" element={<AddFile />} />
          <Route path="/uploadedFiles" element={<UploadedFiles />} />
          {/* <Route path="/createfolder" element={<CreateFolder />} />
          <Route path="/addfiletofolder" element={<AddFileToFolder />} /> */}
        </Routes>
      </Router>
    </>
  );
}

export default App;
