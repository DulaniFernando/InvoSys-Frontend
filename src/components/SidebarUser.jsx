/**
 * @fileoverview User sidebar navigation component with collapsible menu and routing.
 * Provides navigation for regular users with dashboard, upload, approvals, analytics, and history.
 * @author InvoSys Team
 * @version 1.0.0
 */

import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import "../pages/css/Login.css";
import { FiMenu, FiX } from "react-icons/fi";
import dashboard from "../assets/Dashboard.svg";
import dashboardW from "../assets/Dashboard-White.svg";
import history from "../assets/History_Icon.svg";
import historyW from "../assets/history-white.svg";
import analytics from "../assets/Analytics_Icon.svg";
import analyticsW from "../assets/Analytics-White.svg";
import upload from "../assets/Upload_Icon.svg";
import uploadW from "../assets/upload-white.svg";
import approvals from "../assets/Approvals_Icon.svg";
import approvalsW from "../assets/approvals-white.svg";

/**
 * Sidebar navigation component for regular users
 * @component
 * @param {Object} props - Component props
 * @param {boolean} props.isOpen - Whether the sidebar is open/expanded
 * @param {Function} props.toggleSidebar - Function to toggle sidebar visibility
 * @returns {React.JSX.Element} User sidebar with navigation menu
 */
const Sidebar = ({ isOpen, toggleSidebar }) => {
  const navigate = useNavigate();
  const [hovered, setHovered] = useState(null);

  /**
   * Handles user logout by clearing tokens and redirecting to login
   * @function handleLogout
   */
  const handleLogout = () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    localStorage.removeItem("role");
    localStorage.removeItem("token_type");
    navigate("/");
  };

  /**
   * Menu items configuration for sidebar navigation
   * @constant {Array<Object>} menuItems
   */
  const menuItems = [
    {
      id: "dashboard",
      label: "Dashboard",
      path: "/home",
      icon: dashboard,
      iconActive: dashboardW,
    },
    {
      id: "upload",
      label: "Upload",
      path: "/upload",
      icon: upload,
      iconActive: uploadW,
    },
    {
      id: "approvals",
      label: "Approvals",
      path: "/approvals",
      icon: approvals,
      iconActive: approvalsW,
    },
    {
      id: "analytics",
      label: "Analytics",
      path: "/analytics",
      icon: analytics,
      iconActive: analyticsW,
    },
    {
      id: "history",
      label: "History",
      path: "/upload-history",
      icon: history,
      iconActive: historyW,
    },
  ];

  return (
    <div>
      {/* Toggle Button - Enhanced for mobile */}
      <button
        onClick={toggleSidebar}
        className="fixed top-6 left-6 bg-[#5F6F65] hover:bg-[#4A5A50] text-white p-3 rounded-full shadow-lg z-50 transition-all duration-300 hover:scale-110 focus:outline-none focus:ring-4 focus:ring-[#5F6F65]/30"
      >
        {isOpen ? <FiX size={18} /> : <FiMenu size={18} />}
      </button>

      {/* Sidebar Navigation */}
      <nav
        className={`fixed top-0 left-0 h-screen bg-gradient-to-b from-[#C9DAC0] to-[#B7C79B] shadow-2xl flex flex-col transition-all duration-300 ease-in-out z-40 
        ${isOpen ? "translate-x-0 w-80" : "-translate-x-full w-80"}
        border-r-4 border-[#5F6F65]/20`}
      >
        {/* Header */}
        <div className="pt-20 pb-6 px-6 border-b border-[#5F6F65]/10">
          <h1 className="text-2xl font-bold text-[#5F6F65] mb-1">InvoSys</h1>
          <p className="text-[#809FB8] text-sm font-medium">
            Invoice Automation
          </p>
        </div>

        {/* Menu Items */}
        <div className="flex-1 px-4 py-6 overflow-y-auto">
          <h2 className="text-[#809FB8] text-sm font-semibold mb-4 px-2 uppercase tracking-wider">
            Main Menu
          </h2>

          <ul className="space-y-2">
            {menuItems.map((item) => (
              <li key={item.id}>
                <NavLink
                  to={item.path}
                  onMouseEnter={() => setHovered(item.id)}
                  onMouseLeave={() => setHovered(null)}
                  className={({ isActive }) =>
                    `group flex items-center px-4 py-3 rounded-xl text-base font-semibold transition-all duration-200 
                    ${
                      isActive
                        ? "bg-[#5F6F65] text-white shadow-lg transform scale-105"
                        : "text-[#384455] hover:bg-[#99B2C6] hover:text-white hover:transform hover:scale-105"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <div className="flex-shrink-0 mr-4">
                        <img
                          src={
                            isActive || hovered === item.id
                              ? item.iconActive
                              : item.icon
                          }
                          alt={item.label}
                          className="w-6 h-6 transition-transform duration-200 group-hover:scale-110"
                        />
                      </div>
                      <span className="flex-1">{item.label}</span>
                      {isActive && (
                        <div className="w-2 h-2 bg-white rounded-full opacity-80" />
                      )}
                    </>
                  )}
                </NavLink>
              </li>
            ))}

            {/* Field Mapping Item */}
            <li>
              <NavLink
                to="/field-mapping"
                onMouseEnter={() => setHovered("field")}
                onMouseLeave={() => setHovered(null)}
                className={({ isActive }) =>
                  `group flex items-center px-4 py-3 rounded-xl text-base font-semibold transition-all duration-200 
                  ${
                    isActive
                      ? "bg-[#5F6F65] text-white shadow-lg transform scale-105"
                      : "text-[#384455] hover:bg-[#99B2C6] hover:text-white hover:transform hover:scale-105"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <div className="flex-shrink-0 mr-4">
                      <svg
                        className={`w-6 h-6 transition-all duration-200 group-hover:scale-110 ${
                          isActive || hovered === "field"
                            ? "text-white"
                            : "text-[#384455] group-hover:text-white"
                        }`}
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M3 7h18M3 12h18M3 17h18"
                        />
                      </svg>
                    </div>
                    <span className="flex-1">Field Mapping</span>
                    {isActive && (
                      <div className="w-2 h-2 bg-white rounded-full opacity-80" />
                    )}
                  </>
                )}
              </NavLink>
            </li>
          </ul>
        </div>

        {/* Logout Section */}
        <div className="p-6 border-t border-[#5F6F65]/10">
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center px-6 py-3 text-base font-bold text-white bg-gradient-to-r from-[#EA3A3D] to-[#C73E1D] hover:from-[#99B2C6] hover:to-[#809FB8] rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-red-300"
          >
            <svg
              className="w-5 h-5 mr-3"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
              />
            </svg>
            Logout
          </button>
        </div>
      </nav>
    </div>
  );
};

export default Sidebar;
