import React, { useState, useEffect } from "react";
import api from "../api";

const UpdateUser = ({ userId }) => {
  const [formData, setFormData] = useState({
    userID: "",
    name: "",
    mobileNumber: "",
    role: "admin",
    address: "",
    email: "",
    username: "",
    hashed_password: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchUser = async (id) => {
    try {
      setLoading(true);
      const response = await api.get(`/users/${id}`);
      const fetchedUser = response.data;
      setFormData({
        userID: fetchedUser.userID.toString(),
        name: fetchedUser.name,
        mobileNumber: fetchedUser.mobileNumber,
        role: fetchedUser.role,
        address: fetchedUser.address,
        email: fetchedUser.email,
        username: fetchedUser.username,
        hashed_password: "",
      });
    } catch (err) {
      console.error("Failed to fetch user data", err);
      alert("User not found or error fetching user data.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (userId) fetchUser(userId);
  }, [userId]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validateForm = () => {
    const nameRegex = /^[A-Za-z\s]+$/;
    const mobileRegex = /^0\d{9}$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const addressRegex = /^[A-Za-z0-9\s,.-]+$/;
    const usernameRegex = /^[A-Za-z0-9_]+$/;
    const requiredFields = [formData.userID, formData.name, formData.mobileNumber, formData.address, formData.hashed_password, formData.role];

    if (requiredFields.some(field => !field.trim())) {
      setError("All fields are required.");
      return;
    }

    if (!nameRegex.test(formData.name)) {
      setError("Invalid Name.");
      return false;
    }

    if (!mobileRegex.test(formData.mobileNumber)) {
      setError("Invalid Mobile number.");
      return false;
    }

    if (!emailRegex.test(formData.email)) {
      setError("Invalid email address.");
      return false;
    }

    if (!addressRegex.test(formData.address)) {
      setError("Invalid address format.");
      return false;
    }

    if (!usernameRegex.test(formData.username)) {
      setError("Invalid username.");
      return false;
    }

    if (formData.hashed_password.length < 12) {
      setError("Password must be at least 12 characters long.");
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!validateForm()) return;

    setLoading(true);

    const formattedData = {
      ...formData,
      userID: Number(formData.userID),
      role: formData.role.toLowerCase(),
    };

    try {
      const response = await api.put(`/update/${formData.userID}`, formattedData);
      if (response.status === 200) {
        setError("User updated successfully!");
        setTimeout(() => setError(""), 2000);
        setFormData({
          userID: "",
          name: "",
          mobileNumber: "",
          role: "admin",
          address: "",
          email: "",
          username: "",
          hashed_password: "",
        });
      }
    } catch (error) {
      if (error.response?.data?.detail) {
        setError(error.response.data.detail);
      } else {
        setError("An error occurred. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#c9dabf4d] p-5 rounded-[15px] shadow-lg max-w-2xl w-full mx-auto overflow-y-auto transition-all duration-300">
      <h2 className="text-2xl font-bold text-center font-nunito mb-4">
        Update User
      </h2>

      <div className={error ? "mb-6" : "mb-2"}>
        {error && (
          <div
            className={`p-3 rounded-md text-center transition-all duration-300 ${
              error.toLowerCase().includes("success")
                ? "bg-[#1ad5981a] text-[#384455]"
                : "bg-[#ea3a3d1a] text-[#384455]"
            }`}
          >
            {error}
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit}>
        <label htmlFor="userID" className="block text-[18px] font-semibold text-[#050708]">User ID</label>
        <input
          type="text"
          name="userID"
          placeholder="User ID"
          value={formData.userID}
          onChange={handleChange}
          required
          disabled
          className="block w-[649px] h-[50px] px-3 py-2 mt-1 border border-[#D9E1E7] rounded-[15px] bg-white text-[#809FB8] text-[15px] cursor-not-allowed"
        />

        <label htmlFor="name" className="block text-[18px] font-semibold text-[#050708]">Name</label>
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={formData.name}
          onChange={handleChange}
          required
          className="block w-[649px] h-[50px] px-3 py-2 mt-1 border border-[#D9E1E7] rounded-[15px] bg-white text-[#809FB8] text-[15px]"
        />

        <div className="flex space-x-4">
          <div className="flex flex-col w-[268px]">
            <label htmlFor="mobileNumber" className="block text-[18px] font-semibold text-[#050708]">Mobile Number</label>
            <input
              type="text"
              name="mobileNumber"
              placeholder="Mobile Number"
              value={formData.mobileNumber}
              onChange={handleChange}
              required
              className="block w-full h-[50px] px-3 py-2 mt-1 border border-[#D9E1E7] rounded-[15px] bg-white text-[#809FB8] text-[15px]"
            />
          </div>

          <div className="flex flex-col w-[364px]">
            <label htmlFor="role" className="block text-[18px] font-semibold text-[#050708]">Role</label>
            <select
              name="role"
              value={formData.role}
              onChange={handleChange}
              className="block w-full h-[50px] px-3 py-2 mt-1 border border-[#D9E1E7] rounded-[15px] bg-white text-[#809FB8] text-[15px]"
            >
              <option value="admin" className="text-[15px] text-[#050708] font-semibold">Admin</option>
              <option value="user" className="text-[15px] text-[#050708] font-semibold">User</option>
            </select>
          </div>
        </div>

        <label htmlFor="address" className="block text-[18px] font-semibold text-[#050708]">Address</label>
        <input
          type="text"
          name="address"
          placeholder="Address"
          value={formData.address}
          onChange={handleChange}
          required
          className="block w-[649px] h-[50px] px-3 py-2 mt-1 border border-[#D9E1E7] rounded-[15px] bg-white text-[#809FB8] text-[15px]"
        />

        <label htmlFor="email" className="block text-[18px] font-semibold text-[#050708]">Email</label>
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          required
          className="block w-[649px] h-[50px] px-3 py-2 mt-1 border border-[#D9E1E7] rounded-[15px] bg-white text-[#809FB8] text-[15px]"
        />

        <label htmlFor="username" className="block text-[18px] font-semibold text-[#050708]">Username</label>
        <input
          type="text"
          name="username"
          placeholder="Username"
          value={formData.username}
          onChange={handleChange}
          required
          className="block w-[649px] h-[50px] px-3 py-2 mt-1 border border-[#D9E1E7] rounded-[15px] bg-white text-[#809FB8] text-[15px]"
        />

        <label htmlFor="hashed_password" className="block text-[18px] font-semibold text-[#050708]">New Password</label>
        <input
          type="password"
          name="hashed_password"
          placeholder="New Password"
          value={formData.hashed_password}
          onChange={handleChange}
          className="block w-[649px] h-[50px] px-3 py-2 mt-1 border border-[#D9E1E7] rounded-[15px] bg-white text-[#809FB8] text-[15px]"
        />

        <button
          type="submit"
          className="w-[649px] h-[50px] bg-[#4A8E4E] rounded-[15px] text-white mt-4 text-[15px] font-semibold"
          disabled={loading}
        >
          {loading ? "Updating..." : "Update"}
        </button>

      </form>
    </div>
  );
};

export default UpdateUser;
