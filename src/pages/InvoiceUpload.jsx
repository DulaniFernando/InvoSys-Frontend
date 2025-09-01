/**
 * @fileoverview Invoice upload page providing file upload interface for users.
 * Integrates with sidebar navigation and supports error resolution workflows.
 * @author InvoSys Team
 * @version 1.0.0
 */

import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import Sidebar from "../components/SidebarUser";
import AddFile from "./AddFile";
import UploadIcon from "../assets/Upload_Icon.svg";

/**
 * Invoice upload page component with sidebar and file upload functionality
 * @component
 * @returns {React.JSX.Element} Upload page with sidebar and file upload interface
 */
function InvoiceUpload() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  /**
   * Toggles the sidebar visibility state
   * @function toggleSidebar
   */
  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  const [searchParams] = useSearchParams();
  const resolvingErrorId = searchParams.get("resolving_error");

  return (
    <div className="flex bg-[#f8f9fa] h-screen overflow-hidden">
      <div
        className={`fixed md:relative z-50 transition-transform ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        } md:translate-x-0`}
      >
        <Sidebar isOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />
      </div>

      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black opacity-40 z-40 md:hidden"
          onClick={toggleSidebar}
        />
      )}

      <div
        className={`flex-1 transition-all duration-300 h-screen overflow-hidden ${
          isSidebarOpen ? "md:ml-64" : "md:ml-0"
        }`}
      >
        <div className="p-4 sm:p-6 lg:p-8 h-full overflow-y-auto">
          <div className="flex justify-center items-center min-h-full">
            <div className="w-full max-w-lg">
              {/* Mobile menu button */}
              <button
                onClick={toggleSidebar}
                className="md:hidden mb-4 text-gray-600 focus:outline-none"
              >
                ☰
              </button>

              {/* Header */}
              <div className="mb-6 text-center">
                <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold flex items-center justify-center gap-3 text-gray-800 mb-2">
                  <img src={UploadIcon} alt="Upload" className="w-8 h-8" />
                  {resolvingErrorId ? "Re-upload Invoice" : "Upload Invoice"}
                </h1>
                <p className="text-gray-600 text-sm sm:text-base">
                  {resolvingErrorId
                    ? "Upload a new document to resolve the error"
                    : "Select and upload your invoice document for processing"}
                </p>
              </div>

              {/* Upload Component */}
              <AddFile resolvingErrorId={resolvingErrorId} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default InvoiceUpload;
