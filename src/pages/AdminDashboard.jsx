import Navbar from "../components/Navbar";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../api";
import analytics from "../assets/Analytics-d.svg";
import dms from "../assets/DMS-d.svg";
import user from "../assets/user-d.svg";
import field from "../assets/field-d.svg";

const AdminDashboard = () => {
  const [isNavbarOpen, setIsNavbarOpen] = useState(true);
  const [userData, setUserData] = useState({ name: "" });

  const toggleNavbar = () => setIsNavbarOpen(!isNavbarOpen);

  useEffect(() => {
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

  return (
    <div className="flex h-screen">
      {/* Sidebar/Navbar */}
      <Navbar isOpen={isNavbarOpen} toggleNavbar={toggleNavbar} />

      {/* Main Content */}
      <div
        className={`flex-1 flex justify-center items-start pt-8 transition-all duration-300 ${
          isNavbarOpen ? "ml-64" : "ml-20"
        }`}
      >
        <div className="text-center pb-10">
          <h1 className="text-[32px] font-bold text-gray-800 mb-10">
            Welcome, {userData.name}!
          </h1>

          {/* First Row */}
          <div className="flex justify-center space-x-10 mb-10">
            <Link to="/admin/add_user">
              <img
                src={user}
                alt="User Icon"
                className="h-55 w-auto cursor-pointer hover:scale-105 transition-transform"
              />
            </Link>
            <Link to="/admin/add-field">
              <img
                src={field}
                alt="Field Icon"
                className="h-55 w-auto cursor-pointer hover:scale-105 transition-transform"
              />
            </Link>
          </div>

          {/* Second Row */}
          <div className="flex justify-center space-x-10">
            <Link to="/admin/error-dashboard">
              <img
                src={analytics}
                alt="Analytics Icon"
                className="h-55 w-auto cursor-pointer hover:scale-105 transition-transform"
              />
            </Link>
            <Link to="/invoices">
              <img
                src={dms}
                alt="DMS Icon"
                className="h-55 w-auto cursor-pointer hover:scale-105 transition-transform"
              />
            </Link>
          </div>
        </div>
      </div>

    </div>
  );
};

export default AdminDashboard;
