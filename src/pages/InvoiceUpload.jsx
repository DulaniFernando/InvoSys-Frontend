import { useState } from "react";
// Import useSearchParams to get URL query params
import { useSearchParams } from "react-router-dom";
import Sidebar from "../components/SidebarUser";
import AddFile from "./AddFile";

function InvoiceUpload() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  const leftOffset = isSidebarOpen ? "ml-[680px]" : "ml-16";

  // Get resolving_error param from URL
  const [searchParams] = useSearchParams();
  const resolvingErrorId = searchParams.get("resolving_error");

  return (
    <div className="relative min-h-screen">
      <Sidebar isOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />

      {/* This is the main content container */}
      <div
        className={`absolute top-0 ${leftOffset}  flex justify-center items-center min-h-screen`}
      >
        <div className="w-full max-w-3xl px-6">
          <AddFile />
        </div>
      </div>
    </div>
  );
}

export default InvoiceUpload;
