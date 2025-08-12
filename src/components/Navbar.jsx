import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import "../pages/css/Login.css";
import { FiMenu, FiX } from "react-icons/fi";
import dashboard from "../assets/Dashboard.svg";
import dashboardW from "../assets/Dashboard-White.svg";
import fieldManager from "../assets/Field.svg";
import fieldW from "../assets/Field-White.svg";
import analytics from "../assets/Analytics_Icon.svg";
import analyticsW from "../assets/Analytics-White.svg";
import document from "../assets/Document.svg";
import documentW from "../assets/Document-White.svg";
import userManager from "../assets/User.svg";
import userW from "../assets/User-White.svg";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(true);
  const [hovered, setHovered] = useState(null);
  const navigate = useNavigate();

  const toggleNavbar = () => {
    setIsOpen((prev) => !prev);
  };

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
        onClick={toggleNavbar}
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
              to="/admin/dashboard"
              className={navLinkStyle}
              onMouseEnter={() => setHovered("dashboard")}
              onMouseLeave={() => setHovered(null)}
            >
              {({ isActive }) => (
                <>
                  <img
                    src={
                      isActive || hovered === "dashboard"
                        ? dashboardW
                        : dashboard
                    }
                    src={
                      isActive || hovered === "dashboard"
                        ? dashboardW
                        : dashboard
                    }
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
              to="/admin/add-field"
              className={navLinkStyle}
              onMouseEnter={() => setHovered("field")}
              onMouseLeave={() => setHovered(null)}
            >
              {({ isActive }) => (
                <>
                  <img
                    src={
                      isActive || hovered === "field" ? fieldW : fieldManager
                    }
                    src={
                      isActive || hovered === "field" ? fieldW : fieldManager
                    }
                    alt="Field"
                    className="w-6 h-6 mr-3"
                  />
                  Field Manager
                </>
              )}
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/admin/add_user"
              className={navLinkStyle}
              onMouseEnter={() => setHovered("user")}
              onMouseLeave={() => setHovered(null)}
            >
              {({ isActive }) => (
                <>
                  <img
                    src={isActive || hovered === "user" ? userW : userManager}
                    alt="User Manager"
                    className="w-6 h-6 mr-3"
                  />
                  User Manager
                </>
              )}
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/admin/error-dashboard"
              className={navLinkStyle}
              onMouseEnter={() => setHovered("analytics")}
              onMouseLeave={() => setHovered(null)}
            >
              {({ isActive }) => (
                <>
                  <img
                    src={
                      isActive || hovered === "analytics"
                        ? analyticsW
                        : analytics
                    }
                    src={
                      isActive || hovered === "analytics"
                        ? analyticsW
                        : analytics
                    }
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
              to="/invoices"
              className={navLinkStyle}
              onMouseEnter={() => setHovered("documents")}
              onMouseLeave={() => setHovered(null)}
            >
              {({ isActive }) => (
                <>
                  <img
                    src={
                      isActive || hovered === "documents" ? documentW : document
                    }
                    src={
                      isActive || hovered === "documents" ? documentW : document
                    }
                    alt="Documents"
                    className="w-6 h-6 mr-3"
                  />
                  Documents
                </>
              )}
            </NavLink>
          </li>
          
        </ul>

        {/* Logout Button */}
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

const navLinkStyle = ({ isActive }) =>
  `block text-[18px] font-bold transition flex items-center rounded-[15px] p-3 ${
    isActive
      ? "bg-[#5F6F65] text-white"
      : "hover:bg-[#99B2C6] hover:text-white text-[#384455]"
  }`;

export default Navbar;
