import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import "../pages/css/Login.css";
import { FiMenu, FiX } from "react-icons/fi"; 
import dashboard from "../assets/Dashboard.svg";
import history from "../assets/History_Icon.svg";
import analytics from "../assets/Analytics_Icon.svg";
import upload from "../assets/Upload_Icon.svg";
import approvals from "../assets/Approvals_Icon.svg";

const Navbar = ({ isOpen,toggleNavbar }) => {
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
              to="/home"
              className={({ isActive }) =>
                `block text-[18px] font-bold transition flex items-center rounded-[15px] p-3
                ${
                  isActive
                    ? "bg-[#5F6F65] text-white"
                    : "hover:bg-[#99B2C6] hover:text-white text-[#384455]"
                }`
              }
            >
              <img src={dashboard} alt="Dashboard" className="w-6 h-6 mr-3" />
              Dashboard
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/upload"
              className={({ isActive }) =>
                `block text-[18px] font-bold transition flex items-center rounded-[15px] p-3
                ${
                  isActive
                    ? "bg-[#5F6F65] text-white"
                    : "hover:bg-[#99B2C6] hover:text-white text-[#384455]"
                }`
              }
            >
              <img src={upload} alt="Upload" className="w-6 h-6 mr-3" />
              Field Manager
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/approvals"
              className={({ isActive }) =>
                `block text-[18px] font-bold transition flex items-center rounded-[15px] p-3
                ${
                  isActive
                    ? "bg-[#5F6F65] text-white"
                    : "hover:bg-[#99B2C6] hover:text-white text-[#384455]"
                }`
              }
            >
              <img src={approvals} alt="Approvals" className="w-6 h-6 mr-3" />
               User Manager
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/analytics"
              className={({ isActive }) =>
                `block text-[18px] font-bold transition flex items-center rounded-[15px] p-3
                ${
                  isActive
                    ? "bg-[#5F6F65] text-white"
                    : "hover:bg-[#99B2C6] hover:text-white text-[#384455]"
                }`
              }
            >
              <img src={analytics} alt="Analytics" className="w-6 h-6 mr-3" />
              Analytics

            </NavLink>
          </li>

          <li>
            <NavLink
              to="/invoices"
              className={({ isActive }) =>
                `block text-[18px] font-bold transition flex items-center rounded-[15px] p-3
                ${
                  isActive
                    ? "bg-[#5F6F65] text-white"
                    : "hover:bg-[#99B2C6] hover:text-white text-[#384455]"
                }`
              }
            >
              <img src={history} alt="History" className="w-6 h-6 mr-3" />
              Documents
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/ToApprove"
              className={({ isActive }) =>
                `block text-[18px] font-bold transition flex items-center rounded-[15px] p-3
                ${
                  isActive
                    ? "bg-[#5F6F65] text-white"
                    : "hover:bg-[#99B2C6] hover:text-white text-[#384455]"
                }`
              }
            >
              <img src={upload} alt="Upload" className="w-6 h-6 mr-3" />
              To Approve
            </NavLink>
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default Navbar;