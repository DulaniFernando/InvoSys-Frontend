import React, { useState } from "react";
import "../../index.css";
import Navbar from "../components/Navbar";
import api from "../api"; 
import arrow from "../assets/Arrow.svg";
import add from "../assets/add_icon.svg";

const AddUser = () => {
  const [formData, setFormData] = useState({
    userID: "",
    name: "",
    mobileNumber: "",
    role: "Admin",
    address: "",
    email: "",
    username: "",
    hashed_password: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const formattedData = {
      ...formData,
      userID: Number(formData.userID),
      role: formData.role.toLowerCase(),
    };

    try {
      const response = await api.post("/register", formattedData);
      setLoading(false);

      if (response.status === 200 || response.status === 201) {
        alert("User registered successfully!");
        setFormData({
          userID: "",
          name: "",
          mobileNumber: "",
          role: "Admin",
          address: "",
          email: "",
          username: "",
          hashed_password: "",
        });
      } else {
        setError("Registration failed!");
      }
    } catch (error) {
      setLoading(false);
      if (error.response && error.response.data && error.response.data.detail) {
        setError(error.response.data.detail);
      } else {
        setError("An error occurred. Please try again.");
      }
    }
  };

  return (
    <div className="flex flex-col min-h-screen ml-[320px] p-8">
      <Navbar />
      <HeaderWithForm
        handleSubmit={handleSubmit}
        formData={formData}
        handleChange={handleChange}
        error={error}
        loading={loading}
      />
    </div>
  );
};

const HeaderWithForm = ({ handleSubmit, formData, handleChange, error, loading }) => {
  const [showForm, setShowForm] = useState(false);

  return (
    <div>
      {!showForm ? (
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-[#050708]">User Management</h1>
          <button
            onClick={() => setShowForm(true)}
            className="flex items-center w-[143px] h-[50px] bg-[#5F6F65] text-white font-bold px-6 py-2 rounded-[15px] hover:bg-[#99B2C6]"
          >
            <img src={add} alt="Add Icon" className="w-4 h-4 mr-2" />
            Add User
          </button>

        </div>
      ) : (
        <div className="flex justify-center items-center w-full h-full relative">
          {/* Close Button as Image */}
          <button
            onClick={() => setShowForm(false)}
            className="absolute top-0 left-0 z-10"
          >
            <img src={arrow} alt="Back" className="w-12 h-12 hover:opacity-70" />
          </button>

          <div className="flex flex-col justify-center items-center px-6 py-12 w-[717px] h-[700px] bg-[#C9DABF]/[0.31] rounded-[15px]">
            <h2 className="mt-0 text-left text-[22px] font-bold tracking-tight text-[#050708]">
              Add User
            </h2>
            <form onSubmit={handleSubmit}>
              <label htmlFor="userID" className="block text-[18px] font-semibold text-[#050708]">User ID</label>
              <input type="text" name="userID" placeholder="User ID" value={formData.userID} onChange={handleChange} required className="block w-[649px] h-[50px] px-3 py-2 mt-1 border border-[#D9E1E7] rounded-[15px] bg-white text-[#809FB8] text-[15px]" />

              <label htmlFor="name" className="block text-[18px] font-semibold text-[#050708]">Name</label>
              <input type="text" name="name" placeholder="Name" value={formData.name} onChange={handleChange} required className="block w-[649px] h-[50px] px-3 py-2 mt-1 border border-[#D9E1E7] rounded-[15px] bg-white text-[#809FB8] text-[15px]" />

              <div className="flex space-x-4">
                <div className="flex flex-col w-[268px]">
                  <label htmlFor="mobileNumber" className="block text-[18px] font-semibold text-[#050708]">Mobile Number</label>
                  <input type="text" name="mobileNumber" placeholder="Mobile Number" value={formData.mobileNumber} onChange={handleChange} required className="block w-full h-[50px] px-3 py-2 mt-1 border border-[#D9E1E7] rounded-[15px] bg-white text-[#809FB8] text-[15px]" />
                </div>

                <div className="flex flex-col w-[364px]">
                  <label htmlFor="role" className="block text-[18px] font-semibold text-[#050708]">Role</label>
                  <select name="role" value={formData.role} onChange={handleChange} className="block w-full h-[50px] px-3 py-2 mt-1 border border-[#D9E1E7] rounded-[15px] bg-white text-[#809FB8] text-[15px]">
                    <option value="admin" className="text-[15px] text-[#050708] font-semibold">Admin</option>
                    <option value="user" className="text-[15px] text-[#050708] font-semibold">User</option>
                  </select>
                </div>
              </div>

              <label htmlFor="address" className="block text-[18px] font-semibold text-[#050708]">Address</label>
              <input type="text" name="address" placeholder="Address" value={formData.address} onChange={handleChange} required className="block w-[649px] h-[50px] px-3 py-2 mt-1 border border-[#D9E1E7] rounded-[15px] bg-white text-[#809FB8] text-[15px]" />

              <label htmlFor="email" className="block text-[18px] font-semibold text-[#050708]">Email</label>
              <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} required className="block w-[649px] h-[50px] px-3 py-2 mt-1 border border-[#D9E1E7] rounded-[15px] bg-white text-[#809FB8] text-[15px]" />

              <label htmlFor="username" className="block text-[18px] font-semibold text-[#050708]">Username</label>
              <input type="text" name="username" placeholder="Username" value={formData.username} onChange={handleChange} required className="block w-[649px] h-[50px] px-3 py-2 mt-1 border border-[#D9E1E7] rounded-[15px] bg-white text-[#809FB8] text-[15px]" />

              <label htmlFor="hashed_password" className="block text-[18px] font-semibold text-[#050708]">Password</label>
              <input type="password" name="hashed_password" placeholder="Password" value={formData.hashed_password} onChange={handleChange} required className="block w-[649px] h-[50px] px-3 py-2 mt-1 border border-[#D9E1E7] rounded-[15px] bg-white text-[#809FB8] text-[15px]" />

              {error && <p className="text-red-500 mt-2">{error}</p>}

              <button type="submit" disabled={loading} className="block w-[649px] h-[50px] mt-4 rounded-[15px] bg-[#5F6F65] px-3 py-1.5 text-[18px] font-bold text-white shadow-xs hover:bg-[#99B2C6]">
                {loading ? "Adding..." : "Add User"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AddUser;
