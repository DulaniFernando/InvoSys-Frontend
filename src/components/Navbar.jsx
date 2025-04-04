import React from "react";
import { NavLink } from "react-router-dom";
import "../pages/css/Login.css";

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 h-screen w-[320px] bg-[#C9DAC0] shadow-lg flex flex-col p-6 rounded-r-[15px]">
      <h2 className="mt-6 mb-6 text-[#809FB8]">MENU</h2>
      <ul className="flex flex-col space-y-3">
        <li>
          <NavLink
            to="/admin/dashboard"
            className={({ isActive }) =>
              `block text-[18px] font-bold transition flex items-center justify-center rounded-[15px] ${
                isActive
                  ? "bg-[#5F6F65] w-[270px] h-[55px] text-white"
                  : "hover:bg-[#99B2C6] w-[270px] h-[55px] hover:text-white text-[#384455]"
              }`
            }
          >
            Dashboard
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/admin/add-field"
            className={({ isActive }) =>
              `block text-[18px] font-bold transition flex items-center justify-center rounded-[15px] ${
                isActive
                  ? "bg-[#5F6F65] w-[270px] h-[55px] text-white"
                  : "hover:bg-[#99B2C6] w-[270px] h-[55px] hover:text-white text-[#384455]"
              }`
            }
          >
            Field Manager
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/admin/add_user"
            className={({ isActive }) =>
              `block text-[18px] font-bold transition flex items-center justify-center rounded-[15px] ${
                isActive
                  ? "bg-[#5F6F65] w-[270px] h-[55px] text-white"
                  : "hover:bg-[#99B2C6] w-[270px] h-[55px] hover:text-white text-[#384455]"
              }`
            }
          >
            User Manager
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/admin/error-dashboard"
            className={({ isActive }) =>
              `block text-[18px] font-bold transition flex items-center justify-center rounded-[15px] ${
                isActive
                  ? "bg-[#5F6F65] w-[270px] h-[55px] text-white"
                  : "hover:bg-[#99B2C6] w-[270px] h-[55px] hover:text-white text-[#384455]"
              }`
            }
          >
            Analytics
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/admin/viewFiles"
            className={({ isActive }) =>
              `block text-[18px] font-bold transition flex items-center justify-center rounded-[15px] ${
                isActive
                  ? "bg-[#5F6F65] w-[270px] h-[55px] text-white"
                  : "hover:bg-[#99B2C6] w-[270px] h-[55px] hover:text-white text-[#384455]"
              }`
            }
          >
            Document
          </NavLink>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
