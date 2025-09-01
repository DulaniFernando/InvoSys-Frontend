/**
 * @fileoverview Admin dashboard page providing overview and navigation for administrative functions.
 * Includes user management, field configuration, analytics, and document management.
 * @author InvoSys Team
 * @version 1.0.0
 */

import Navbar from "../components/Navbar";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../api";
import analytics from "../assets/Analytics-d.svg";
import dms from "../assets/DMS-d.svg";
import user from "../assets/User-d.svg";
import field from "../assets/Field-d.svg";

/**
 * Admin dashboard component with navigation cards for administrative functions
 * @component
 * @returns {React.JSX.Element} Admin dashboard with navigation and user information
 */
const AdminDashboard = () => {
  const [isNavbarOpen, setIsNavbarOpen] = useState(true);
  const [userData, setUserData] = useState({ name: "" });

  /**
   * Toggles the navbar visibility state
   * @function toggleNavbar
   */
  const toggleNavbar = () => setIsNavbarOpen(!isNavbarOpen);

  useEffect(() => {
    /**
     * Fetches current user data from the API
     * @async
     * @function fetchUser
     */
    const fetchUser = async () => {
      try {
        const response = await api.get("/me");
        setUserData(response.data);
      } catch (error) {
        console.error("Failed to fetch user", error);
      }
    };

    fetchUser();
  }, []);

  /**
   * Dashboard navigation items configuration
   * @constant {Array<Object>} dashboardItems
   */
  const dashboardItems = [
    {
      id: "user",
      title: "User Manager",
      description: "Manage system users and permissions",
      icon: user,
      path: "/admin/add_user",
    },
    {
      id: "field",
      title: "Field Manager",
      description: "Configure document fields and mappings",
      icon: field,
      path: "/admin/add-field",
    },
    {
      id: "analytics",
      title: "Analytics Dashboard",
      description: "View system insights and error reports",
      icon: analytics,
      path: "/admin/error-dashboard",
    },
    {
      id: "documents",
      title: "Document Management",
      description: "Access and manage all documents",
      icon: dms,
      path: "/invoices",
    },
  ];

  return (
    <div className="flex bg-gray-50 h-screen overflow-hidden">
      {/* Sidebar */}
      <div
        className={`fixed md:relative z-50 transition-transform duration-300 ease-in-out ${
          isNavbarOpen ? "translate-x-0" : "-translate-x-full"
        } md:translate-x-0`}
      >
        <Navbar isOpen={isNavbarOpen} toggleNavbar={toggleNavbar} />
      </div>

      {/* Mobile overlay */}
      {isNavbarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={toggleNavbar}
        />
      )}

      {/* Main Content */}
      <div
        className={`flex-1 transition-all duration-300 h-screen overflow-hidden ${
          isNavbarOpen ? "md:ml-80" : "md:ml-0"
        }`}
      >
        <div className="h-full flex flex-col">
          {/* Mobile menu button */}
          <button
            onClick={toggleNavbar}
            className="md:hidden fixed top-4 left-4 z-50 text-gray-600 focus:outline-none bg-white rounded-lg p-2 shadow-lg"
          >
            ☰
          </button>

          {/* Content Container - Centers based on navbar state */}
          <div
            className={`flex-1 flex flex-col justify-center p-4 sm:p-6 lg:p-8 ${
              isNavbarOpen ? "items-start" : "items-center"
            }`}
          >
            {/* Welcome Header */}
            <div
              className={`bg-white rounded-xl shadow-lg border border-gray-200 p-3 sm:p-4 mb-4 ${
                isNavbarOpen ? "w-full" : "w-full max-w-4xl"
              }`}
            >
              <div className="text-center">
                <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-800 mb-1">
                  Welcome, {userData.name}!
                </h1>
                <p className="text-gray-600 text-sm sm:text-base">
                  Admin Dashboard - Manage your InvoSys system
                </p>
              </div>
            </div>

            {/* Dashboard Grid */}
            <div className={`${isNavbarOpen ? "w-full" : "w-full max-w-4xl"}`}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                {dashboardItems.map((item) => (
                  <Link
                    key={item.id}
                    to={item.path}
                    className="group focus:outline-none"
                  >
                    <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-3 sm:p-4 hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] cursor-pointer">
                      <div className="flex flex-col items-center h-full min-h-[180px] sm:min-h-[200px] justify-between">
                        {/* Icon Container */}
                        <div className="flex flex-col items-center flex-1 justify-center">
                          <div className="relative overflow-hidden rounded-lg mb-3 bg-gray-50 p-3 sm:p-4 flex items-center justify-center">
                            <img
                              src={item.icon}
                              alt={item.title}
                              className="w-12 h-12 sm:w-16 sm:h-16 lg:w-18 lg:h-18 object-contain group-hover:scale-110 transition-transform duration-300"
                            />
                          </div>

                          {/* Content */}
                          <div className="text-center">
                            <h3 className="text-base sm:text-lg lg:text-xl font-bold text-gray-800 mb-1 group-hover:text-gray-700 transition-colors">
                              {item.title}
                            </h3>
                            <p className="text-gray-600 text-xs sm:text-sm mb-3 leading-tight">
                              {item.description}
                            </p>
                          </div>
                        </div>

                        {/* Action Arrow */}
                        <div className="flex items-center justify-center text-gray-500 group-hover:text-gray-700 transition-colors">
                          <span className="text-xs sm:text-sm font-medium mr-1">
                            Access
                          </span>
                          <svg
                            className="w-3 h-3 sm:w-4 sm:h-4 transform group-hover:translate-x-1 transition-transform"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M9 5l7 7-7 7"
                            />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
