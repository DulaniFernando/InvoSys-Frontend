/**
 * @fileoverview Main dashboard page for regular users showing key action cards.
 * Provides quick access to upload, analytics, and approvals functionality.
 * @author InvoSys Team
 * @version 1.0.0
 */

import { useNavigate } from "react-router-dom";
import { useState } from "react";
import Sidebar from "../components/SidebarUser";
import Upload from "../assets/upload_product.svg";
import Analytics from "../assets/analytics.svg";
import Approvals from "../assets/approvals.svg";

/**
 * Main dashboard component for regular users
 * @component
 * @returns {React.JSX.Element} Dashboard with sidebar and action cards
 */
const Dashboard = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  /**
   * Toggles the sidebar visibility state
   * @function toggleSidebar
   */
  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  const navigate = useNavigate();

  return (
    <div className="flex bg-gradient-to-br from-gray-50 to-gray-100 h-screen overflow-hidden">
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
        <div className="p-4 sm:p-6 lg:p-8 h-full">
          {/* Mobile menu button */}
          <button
            onClick={toggleSidebar}
            className="md:hidden mb-4 text-gray-600 focus:outline-none"
          >
            ☰
          </button>

          <div className="flex flex-col items-center justify-center h-full space-y-4 lg:space-y-6">
            {/* Upload Section */}
            <div className="w-full max-w-4xl">
              <button
                onClick={() => navigate("/upload")}
                className="group focus:outline-none p-3 sm:p-4 lg:p-6 rounded-xl bg-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] flex flex-col items-center w-full cursor-pointer border border-gray-200"
              >
                <div className="relative overflow-hidden rounded-lg w-full">
                  <img
                    src={Upload}
                    alt="Upload"
                    className="w-full h-32 sm:h-40 md:h-48 lg:h-56 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <div className="mt-3 text-center">
                  <h3 className="text-base sm:text-lg lg:text-xl font-bold text-gray-800 mb-1">
                    Upload Documents
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 hidden sm:block">
                    Upload and process your invoice documents
                  </p>
                </div>
              </button>
            </div>

            {/* Approvals & Analytics Section */}
            <div className="w-full max-w-4xl">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 lg:gap-6">
                {/* Approvals Card */}
                <button
                  onClick={() => navigate("/approvals")}
                  className="group focus:outline-none p-3 sm:p-4 lg:p-6 rounded-xl bg-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] flex flex-col items-center cursor-pointer border border-gray-200"
                >
                  <div className="relative overflow-hidden rounded-lg w-full">
                    <img
                      src={Approvals}
                      alt="Approvals"
                      className="w-full h-28 sm:h-32 md:h-36 lg:h-40 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                  <div className="mt-3 text-center">
                    <h3 className="text-base sm:text-lg font-bold text-gray-800 mb-1">
                      Approvals
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-600 hidden sm:block">
                      Review and approve documents
                    </p>
                  </div>
                </button>

                {/* Analytics Card */}
                <button
                  onClick={() => navigate("/error-dashboard")}
                  className="group focus:outline-none p-3 sm:p-4 lg:p-6 rounded-xl bg-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] flex flex-col items-center cursor-pointer border border-gray-200"
                >
                  <div className="relative overflow-hidden rounded-lg w-full">
                    <img
                      src={Analytics}
                      alt="Analytics"
                      className="w-full h-28 sm:h-32 md:h-36 lg:h-40 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                  <div className="mt-3 text-center">
                    <h3 className="text-base sm:text-lg font-bold text-gray-800 mb-1">
                      Analytics
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-600 hidden sm:block">
                      View insights and reports
                    </p>
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
