import { useState } from "react";
// Import useSearchParams to get URL query params
import { useSearchParams } from "react-router-dom";
import Sidebar from "../components/SidebarUser";
import AddFile from "./AddFile";

function InvoiceUpload() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  // Get resolving_error param from URL
  const [searchParams] = useSearchParams();
  const resolvingErrorId = searchParams.get("resolving_error");

  return (
    <div className="flex">
      <Sidebar isOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />

      {/* This is the main content container */}
      <div
        className={`flex items-center justify-center transition-all duration-500 ease-in-out w-full min-h-screen ${
          isSidebarOpen ? "ml-[320px] px-6" : "ml-16 px-12"
        }`}
      >
        <div
          className={`transition-all duration-500 ease-in-out ${
            isSidebarOpen ? "max-w-3xl mx-auto" : "max-w-4xl mx-auto"
          }`}
        >
          {/* Pass resolvingErrorId prop to AddFile */}
          <AddFile resolvingErrorId={resolvingErrorId} />
        </div>
      </div>
    </div>
  );
}

export default InvoiceUpload;
