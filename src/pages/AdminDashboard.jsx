import Navbar from "../components/Navbar";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../api"; // your custom axios instance
import analytics from "../assets/Analytics-d.svg";
import dms from "../assets/DMS-d.svg";

const AdminDashboard = () => {
  const [isNavbarOpen, setIsNavbarOpen] = useState(true);
  const [user, setUser] = useState({ name: "" });

  const toggleNavbar = () => setIsNavbarOpen(!isNavbarOpen);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await api.get("/me");
        setUser(response.data);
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
      className={`flex-1 flex justify-center items-start pt-20 transition-all duration-300 ${
        isNavbarOpen ? "ml-64" : "ml-20"
      }`}
    >
      <div className="text-center">
        <h1 className="text-[32px] font-bold text-gray-800 mb-6">
          Welcome, {user.name}!
        </h1>
        <div className="flex justify-center space-x-10">
          <Link to="/admin/error-dashboard">
            <img
              src={analytics}
              alt="Analytics Icon"
              className="h-60 w-auto cursor-pointer hover:scale-105 transition-transform"
            />
          </Link>
          <Link to="/invoices">
            <img
              src={dms}
              alt="DMS Icon"
              className="h-60 w-auto cursor-pointer hover:scale-105 transition-transform"
            />
          </Link>
        </div>

      </div>
    </div>
  </div>
);

};
export default AdminDashboard;
