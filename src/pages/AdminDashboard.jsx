import Navbar from "../components/Navbar";
import { useState } from "react";
const AdminDashboard = () => {
  const [isNavbarOpen, setIsNavbarOpen] = useState(true);
  
    const toggleNavbar = () => setIsNavbarOpen(!isNavbarOpen);
  return (
    <div>
      <Navbar isOpen={isNavbarOpen} toggleNavbar={toggleNavbar} />
      <h1>Admin Dashboard</h1>
    </div>
  );
};

export default AdminDashboard;
