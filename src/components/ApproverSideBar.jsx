import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { FiMenu, FiX } from "react-icons/fi";
import approvals from "../assets/Approvals_Icon.svg";
import approvalsW from "../assets/approvals-White.svg";
import reject from "../assets/Field.svg";
import rejectW from "../assets/Field-White.svg";

const SidebarToApprove = ({ isOpen, toggleSidebar }) => {
  const navigate = useNavigate();
  const [hovered, setHovered] = useState(null); // Track hovered link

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

      {/* Sidebar */}
      <nav
        className={`fixed top-0 left-0 h-screen bg-[#C9DAC0] shadow-lg flex flex-col p-6 rounded-r-[15px] transition-transform duration-300 z-40 
        ${isOpen ? "translate-x-0 w-[320px]" : "-translate-x-full"}`}
      >
        <h2 className="mt-7 mb-6 text-[#809FB8] text-[18px]">MENU</h2>

        <ul className="flex flex-col space-y-3">
          <li>
            <NavLink
              to="/ToApprove"
              onMouseEnter={() => setHovered("approve")}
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
                    src={isActive || hovered === "approve" ? approvalsW : approvals}
                    alt="To Approve"
                    className="w-6 h-6 mr-3"
                  />
                  <span>To Approve</span>
                </>
              )}
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/rejected"
              onMouseEnter={() => setHovered("rejected")}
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
                    src={isActive || hovered === "rejected" ? rejectW : reject}
                    alt="Rejected"
                    className="w-6 h-6 mr-3"
                  />
                  <span>Rejected</span>
                </>
              )}
            </NavLink>
          </li>
        </ul>

        {/* Logout Button */}
        <div className="mt-auto">
          <button
            onClick={handleLogout}
            className="mx-auto flex items-center justify-center w-[160px] h-[50px] text-[18px] font-bold text-white bg-[#EA3A3D99] hover:bg-[#99B2C6] hover:text-white py-3 rounded-[15px] mt-4 cursor-pointer"
          >
            Logout
          </button>
        </div>
      </nav>
    </div>
  );
};

export default SidebarToApprove;
