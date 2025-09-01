/**
 * @fileoverview Component for updating existing user information.
 * Provides form interface for editing user details including role, contact info, and credentials.
 * @author InvoSys Team
 * @version 1.0.0
 */

import React, { useState, useEffect } from "react";
import api from "../api";

/**
 * User update component with form validation and data persistence
 * @component
 * @param {Object} props - Component props
 * @param {string} props.userId - ID of the user to update
 * @returns {React.JSX.Element} User update form with validation and submission
 */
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

  /**
   * Fetches user data by ID and populates the form
   * @async
   * @function fetchUser
   * @param {string} id - User ID to fetch
   */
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
    const usernameRegex = /^[A-Za-z0-9 ]+$/;
    const requiredFields = [
      formData.userID,
      formData.name,
      formData.mobileNumber,
      formData.address,
      formData.hashed_password,
      formData.role,
    ];

    if (requiredFields.some((field) => !field.trim())) {
      setError("All fields are required.");
      return false;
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
      const response = await api.put(
        `/update/${formData.userID}`,
        formattedData
      );
      if (response.status === 200) {
        setError("User updated successfully!");
        setTimeout(() => setError(""), 2000);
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
    <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
      <div className="bg-gradient-to-r from-[#5F6F65] to-[#4A5A50] px-6 py-4">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          ✏️ Update User Information
        </h2>
      </div>

      <div className="p-6">
        {error && (
          <div
            className={`mb-6 p-4 rounded-lg text-center font-medium ${
              error.toLowerCase().includes("success")
                ? "bg-green-50 text-green-700 border border-green-200"
                : "bg-red-50 text-red-700 border border-red-200"
            }`}
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* User ID */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              User ID
            </label>
            <input
              type="text"
              name="userID"
              placeholder="User ID"
              value={formData.userID}
              onChange={handleChange}
              disabled
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg text-gray-500 bg-gray-50 cursor-not-allowed"
            />
          </div>

          {/* Name */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Full Name
            </label>
            <input
              type="text"
              name="name"
              placeholder="Enter full name..."
              value={formData.name}
              onChange={handleChange}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-[#5F6F65] focus:border-transparent transition-all duration-200 hover:border-gray-300"
              required
            />
          </div>

          {/* Mobile and Role Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Mobile Number
              </label>
              <input
                type="text"
                name="mobileNumber"
                placeholder="0XXXXXXXXX"
                value={formData.mobileNumber}
                onChange={handleChange}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-[#5F6F65] focus:border-transparent transition-all duration-200 hover:border-gray-300"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Role
              </label>
              <select
                name="role"
                value={formData.role}
                onChange={handleChange}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-[#5F6F65] focus:border-transparent transition-all duration-200 hover:border-gray-300"
                required
              >
                <option value="admin">Admin</option>
                <option value="user">User</option>
                <option value="approver">Approver</option>
              </select>
            </div>
          </div>

          {/* Address */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Address
            </label>
            <input
              type="text"
              name="address"
              placeholder="Enter address..."
              value={formData.address}
              onChange={handleChange}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-[#5F6F65] focus:border-transparent transition-all duration-200 hover:border-gray-300"
              required
            />
          </div>

          {/* Email and Username Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                placeholder="Enter email address..."
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-[#5F6F65] focus:border-transparent transition-all duration-200 hover:border-gray-300"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Username
              </label>
              <input
                type="text"
                name="username"
                placeholder="Enter username..."
                value={formData.username}
                onChange={handleChange}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-[#5F6F65] focus:border-transparent transition-all duration-200 hover:border-gray-300"
                required
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Password (minimum 12 characters)
            </label>
            <input
              type="password"
              name="hashed_password"
              placeholder="Enter new password..."
              value={formData.hashed_password}
              onChange={handleChange}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-[#5F6F65] focus:border-transparent transition-all duration-200 hover:border-gray-300"
              required
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-[#5F6F65] to-[#4A5A50] text-white py-3 px-4 rounded-lg font-semibold transition-all duration-200 hover:from-[#4A5A50] hover:to-[#3A4A40] transform hover:scale-105 shadow-lg hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-[#5F6F65]/30 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
          >
            {loading ? (
              <div className="flex items-center justify-center gap-2">
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                <span>Updating User...</span>
              </div>
            ) : (
              "✏️ Update User"
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default UpdateUser;
