import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false); // Sidebar state

  return (
    <>

      {/* Sidebar */}
      <nav className={`navbar ${isOpen ? "open" : ""}`}>
        <div className="logo">MENU</div>
        <ul className="navlink">
          <li>
            <NavLink to="/" className={({ isActive }) => (isActive ? "active-link" : "")}>
              Dashboard
            </NavLink>
          </li>
          <li>
            <NavLink to="/field-manager" className={({ isActive }) => (isActive ? "active-link" : "")}>
              Field Manager
            </NavLink>
          </li>
          <li>
            <NavLink to="/user-manager" className={({ isActive }) => (isActive ? "active-link" : "")}>
              User Manager
            </NavLink>
          </li>
          <li>
            <NavLink to="/analytics" className={({ isActive }) => (isActive ? "active-link" : "")}>
              Analytics
            </NavLink>
          </li>
          <li>
            <NavLink to="/uploadedFiles" className={({ isActive }) => (isActive ? "active-link" : "")}>
              Document
            </NavLink>
          </li>
        </ul>
      </nav>

      {/* Overlay when sidebar is open */}
      {isOpen && <div className="overlay" onClick={() => setIsOpen(false)}></div>}
    </>
  );
};

export default Navbar;
