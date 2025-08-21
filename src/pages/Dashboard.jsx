import { useNavigate } from "react-router-dom";
import { useState } from "react";
import Sidebar from "../components/SidebarUser";
import Upload from "../assets/upload_product.svg";
import Analytics from "../assets/analytics.svg";
import Approvals from "../assets/approvals.svg";

const Dashboard = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  const navigate = useNavigate();

  return (
    <div className="flex bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen">
      {/* Sidebar */}
      <div
        className={`fixed md:relative z-50 transition-transform ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        } md:translate-x-0`}
      >
        <Sidebar isOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />
      </div>

      {/* Mobile overlay when sidebar is open */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black opacity-40 z-40 md:hidden"
          onClick={toggleSidebar}
        />
      )}

      {/* Main content */}
      <div
        className={`flex-1 p-4 sm:p-6 lg:p-8 transition-all duration-300 ${
          isSidebarOpen ? "md:ml-5" : "md:ml-0"
        }`}
      >
        {/* Mobile menu button */}
        <button
          onClick={toggleSidebar}
          className="md:hidden mb-4 text-gray-600 focus:outline-none"
        >
          ☰
        </button>

        <div className="flex flex-col items-center justify-center min-h-[calc(100vh-2rem)] space-y-6">
          {/* Upload Section */}
          <div className="w-full max-w-4xl">
            <button
              onClick={() => navigate("/upload")}
              className="group focus:outline-none p-4 sm:p-6 rounded-xl bg-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] flex flex-col items-center w-full cursor-pointer border border-gray-200"
            >
              <div className="relative overflow-hidden rounded-lg w-full">
                <img
                  src={Upload}
                  alt="Upload"
                  className="w-full h-48 sm:h-56 md:h-64 lg:h-72 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <div className="mt-4 text-center">
                <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-2">
                  Upload Documents
                </h3>
                <p className="text-sm text-gray-600 hidden sm:block">
                  Upload and process your invoice documents
                </p>
              </div>
            </button>
          </div>

          {/* Approvals & Analytics Section */}
          <div className="w-full max-w-4xl">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              {/* Approvals Card */}
              <button
                onClick={() => navigate("/approvals")}
                className="group focus:outline-none p-4 sm:p-6 rounded-xl bg-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] flex flex-col items-center cursor-pointer border border-gray-200"
              >
                <div className="relative overflow-hidden rounded-lg w-full">
                  <img
                    src={Approvals}
                    alt="Approvals"
                    className="w-full h-40 sm:h-48 md:h-56 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <div className="mt-4 text-center">
                  <h3 className="text-lg font-bold text-gray-800 mb-2">
                    Approvals
                  </h3>
                  <p className="text-sm text-gray-600 hidden sm:block">
                    Review and approve documents
                  </p>
                </div>
              </button>

              {/* Analytics Card */}
              <button
                onClick={() => navigate("/error-dashboard")}
                className="group focus:outline-none p-4 sm:p-6 rounded-xl bg-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] flex flex-col items-center cursor-pointer border border-gray-200"
              >
                <div className="relative overflow-hidden rounded-lg w-full">
                  <img
                    src={Analytics}
                    alt="Analytics"
                    className="w-full h-40 sm:h-48 md:h-56 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <div className="mt-4 text-center">
                  <h3 className="text-lg font-bold text-gray-800 mb-2">
                    Analytics
                  </h3>
                  <p className="text-sm text-gray-600 hidden sm:block">
                    View insights and reports
                  </p>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
