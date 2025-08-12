import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import "../pages/css/Login.css";
import { FiMenu, FiX } from "react-icons/fi"; // For menu toggle
import dashboard from "../assets/Dashboard.svg";
import dashboardW from "../assets/Dashboard-White.svg";
import history from "../assets/History_Icon.svg";
import historyW from "../assets/history-White.svg";
import analytics from "../assets/Analytics_Icon.svg";
import analyticsW from "../assets/Analytics-White.svg";
import upload from "../assets/Upload_Icon.svg";
import uploadW from "../assets/upload-White.svg";
import approvals from "../assets/Approvals_Icon.svg";
import approvalsW from "../assets/approvals-White.svg";

const Sidebar = ({ isOpen, toggleSidebar }) => {
  const navigate = useNavigate();
  const [hovered, setHovered] = useState(null); // For hover tracking

  const handleLogout = () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    localStorage.removeItem("role");
    localStorage.removeItem("token_type");
    navigate("/");
  };

  return (
    <div>
      {/* Toggle Button */}
      <button
        onClick={toggleSidebar}
        className="fixed top-4 left-4 bg-[#5F6F65] text-white p-3 rounded-full shadow-lg z-50"
      >
        {isOpen ? <FiX size={15} /> : <FiMenu size={15} />}
      </button>

      {/* Sidebar Navigation */}
      <nav
        className={`fixed top-0 left-0 h-screen bg-[#C9DAC0] shadow-lg flex flex-col p-6 rounded-r-[15px] transition-transform duration-300 z-40 
        ${isOpen ? "translate-x-0 w-[320px]" : "-translate-x-full"}`}
      >
        <h2 className="mt-6 mb-6 text-[#809FB8] text-[18px]">MENU</h2>

        <ul className="flex flex-col space-y-3">
          <li>
            <NavLink
              to="/home"
              onMouseEnter={() => setHovered("dashboard")}
              onMouseLeave={() => setHovered(null)}
              className={({ isActive }) =>
                `block text-[18px] font-bold transition flex items-center rounded-[15px] p-3
                ${
                  isActive
                    ? "bg-[#5F6F65] text-white"
                    : "hover:bg-[#99B2C6] hover:text-white text-[#384455]"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <img
                    src={isActive || hovered === "dashboard" ? dashboardW : dashboard}
                    alt="Dashboard"
                    className="w-6 h-6 mr-3"
                  />
                  Dashboard
                </>
              )}
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/upload"
              onMouseEnter={() => setHovered("upload")}
              onMouseLeave={() => setHovered(null)}
              className={({ isActive }) =>
                `block text-[18px] font-bold transition flex items-center rounded-[15px] p-3
                ${
                  isActive
                    ? "bg-[#5F6F65] text-white"
                    : "hover:bg-[#99B2C6] hover:text-white text-[#384455]"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <img
                    src={isActive || hovered === "upload" ? uploadW : upload}
                    alt="Upload"
                    className="w-6 h-6 mr-3"
                  />
                  Upload
                </>
              )}
              {({ isActive }) => (
                <>
                  <img
                    src={isActive || hovered === "upload" ? uploadW : upload}
                    alt="Upload"
                    className="w-6 h-6 mr-3"
                  />
                  Upload
                </>
              )}
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/approvals"
              onMouseEnter={() => setHovered("approvals")}
              onMouseLeave={() => setHovered(null)}
              className={({ isActive }) =>
                `block text-[18px] font-bold transition flex items-center rounded-[15px] p-3
                ${
                  isActive
                    ? "bg-[#5F6F65] text-white"
                    : "hover:bg-[#99B2C6] hover:text-white text-[#384455]"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <img
                    src={isActive || hovered === "approvals" ? approvalsW : approvals}
                    alt="Approvals"
                    className="w-6 h-6 mr-3"
                  />
                  Approvals
                </>
              )}
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/analytics"
              onMouseEnter={() => setHovered("analytics")}
              onMouseLeave={() => setHovered(null)}
              className={({ isActive }) =>
                `block text-[18px] font-bold transition flex items-center rounded-[15px] p-3
                ${
                  isActive
                    ? "bg-[#5F6F65] text-white"
                    : "hover:bg-[#99B2C6] hover:text-white text-[#384455]"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <img
                    src={isActive || hovered === "analytics" ? analyticsW : analytics}
                    alt="Analytics"
                    className="w-6 h-6 mr-3"
                  />
                  Analytics
                </>
              )}
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/upload-history"
              onMouseEnter={() => setHovered("history")}
              onMouseLeave={() => setHovered(null)}
              className={({ isActive }) =>
                `block text-[18px] font-bold transition flex items-center rounded-[15px] p-3
                ${
                  isActive
                    ? "bg-[#5F6F65] text-white"
                    : "hover:bg-[#99B2C6] hover:text-white text-[#384455]"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <img
                    src={isActive || hovered === "history" ? historyW : history}
                    alt="History"
                    className="w-6 h-6 mr-3"
                  />
                  History
                </>
              )}
              {({ isActive }) => (
                <>
                  <img
                    src={isActive || hovered === "history" ? historyW : history}
                    alt="History"
                    className="w-6 h-6 mr-3"
                  />
                  History
                </>
              )}
            </NavLink>
          </li>

          {/* New Field Mapping Item */}
          <li>
            <NavLink
              to="/field-mapping"
              onMouseEnter={() => setHovered("field")}
              onMouseLeave={() => setHovered(null)}
              className={({ isActive }) =>
                `block text-[18px] font-bold transition flex items-center rounded-[15px] p-3
                ${
                  isActive
                    ? "bg-[#5F6F65] text-white"
                    : "hover:bg-[#99B2C6] hover:text-white text-[#384455]"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <svg
                    className={`w-6 h-6 mr-3 ${
                      isActive || hovered === "field" ? "text-white" : "text-[#384455]"
                    }`}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3 7h18M3 12h18M3 17h18"
                    ></path>
                  </svg>
                  Field Mapping
                </>
              )}
            </NavLink>
          </li>
        </ul>

        {/* Logout Button at the bottom */}
        <div className="mt-auto">
          <button
            onClick={handleLogout}
            className="mx-auto flex items-center justify-center w-[160px] h-[50px] text-center text-[18px] font-bold text-white bg-[#EA3A3D99] hover:bg-[#99B2C6] hover:text-white py-3 rounded-[15px] mt-4 cursor-pointer"
          >
            Logout
          </button>
        </div>
      </nav>
    </div>
  );
};

export default Sidebar;