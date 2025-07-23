// frontend/src/pages/InvoiceUpload.jsx

import { useState } from "react";
// ✅ --- START: MODIFIED SECTION ---
// 1. Import the `useSearchParams` hook.
// PURPOSE: To read query parameters from the URL.
import { useSearchParams } from "react-router-dom";
// ✅ --- END: MODIFIED SECTION ---
import Sidebar from "../components/SidebarUser";
import QR from "../components/QR";
import AddFile from "./AddFile";

function InvoiceUpload() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  // ✅ --- START: MODIFIED SECTION ---
  // 2. Initialize the hook to get access to URL search parameters.
  const [searchParams] = useSearchParams();
  // 3. Read the specific 'resolving_error' parameter from the URL.
  // If it doesn't exist, this will be null.
  const resolvingErrorId = searchParams.get("resolving_error");
  // ✅ --- END: MODIFIED SECTION ---

  return (
    <div className="flex">
      <Sidebar isOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />

      <div
        className={`transition-all duration-500 ease-in-out w-full min-h-screen ${
          isSidebarOpen ? "ml-[320px] px-6" : "ml-16 px-12"
        }`}
      >
        <div
          className={`grid grid-cols-1 md:grid-cols-2 mx-auto mt-10 items-center transition-all duration-500 ease-in-out ${
            isSidebarOpen ? "gap-6 max-w-5xl" : "gap-12 max-w-7xl"
          }`}
        >
          <QR />

          <div
            className={`transition-all duration-500 ease-in-out ${
              isSidebarOpen ? "md:mr-4" : "md:mr-0"
            }`}
          >
            {/* 4. Pass the extracted error ID down to the AddFile component as a prop. */}
            <AddFile resolvingErrorId={resolvingErrorId} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default InvoiceUpload;
