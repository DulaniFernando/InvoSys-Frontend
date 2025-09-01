/**
 * @fileoverview User management page for admins to add, update, and delete users.
 * Provides comprehensive user management interface with form validation and user listing.
 * @author InvoSys Team
 * @version 1.0.0
 */

import React, { useState, useEffect } from "react";
import "../../index.css";
import Navbar from "../components/Navbar";
import UpdateUser from "../components/UpdateUser";
import api from "../api";

/**
 * User management page component for admin operations
 * @component
 * @returns {React.JSX.Element} User management interface with CRUD operations
 */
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

  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [isNavbarOpen, setIsNavbarOpen] = useState(true);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [userToDelete, setUserToDelete] = useState(null);

  const [mode, setMode] = useState("default");
  const [selectedUserId, setSelectedUserId] = useState(null);

  /**
   * Toggles the navbar visibility state
   * @function toggleNavbar
   */
  const toggleNavbar = () => setIsNavbarOpen(!isNavbarOpen);

  /**
   * Handles form input changes and updates state
   * @function handleChange
   * @param {React.ChangeEvent} e - Input change event
   */
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  /**
   * Validates form data using regex patterns for different field types
   * @function validateForm
   * @returns {boolean} True if form is valid, false otherwise
   */
  const validateForm = () => {
    const nameRegex = /^[A-Za-z\s]+$/;
    const mobileRegex = /^0\d{9}$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const addressRegex = /^[A-Za-z0-9\s,.-]+$/;
    const usernameRegex = /^[A-Za-z0-9 ]+$/;

    const requiredFields = [
      formData.name,
      formData.mobileNumber,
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

    if (formData.email && !emailRegex.test(formData.email)) {
      setError("Invalid email address.");
      return false;
    }

    if (formData.address && !addressRegex.test(formData.address)) {
      setError("Invalid address format.");
      return false;
    }

    if (formData.username && !usernameRegex.test(formData.username)) {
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
      disabled: false,
    };

    try {
      const response = await api.post("/register", formattedData);
      if (response.status === 201) {
        setError("User registered successfully!");
        setTimeout(() => {
          setError("");
          setMode("default");
          fetchUsers();
        }, 2000);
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

  const fetchUsers = async () => {
    try {
      const response = await api.get("/users");
      setUsers(response.data);
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleDeleteClick = (userId) => {
    setUserToDelete(userId);
    setShowDeleteModal(true);
  };

  const handleDelete = async () => {
    if (!userToDelete) return;

    try {
      await api.delete(`/users/${userToDelete}`);
      setShowDeleteModal(false);
      fetchUsers();
    } catch (error) {
      console.error("Error deleting user:", error);
      alert("Failed to delete user.");
    }
  };

  return (
    <div className="flex bg-[#f8f9fa] h-screen overflow-hidden">
      {/* Sidebar */}
      <div
        className={`fixed md:relative z-50 transition-transform duration-300 ease-in-out ${
          isNavbarOpen ? "translate-x-0" : "-translate-x-full"
        } md:translate-x-0`}
      >
        <Navbar isOpen={isNavbarOpen} toggleNavbar={toggleNavbar} />
      </div>

      {/* Mobile overlay */}
      {isNavbarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={toggleNavbar}
        />
      )}

      {/* Main content */}
      <div
        className={`flex-1 transition-all duration-300 h-screen overflow-hidden ${
          isNavbarOpen ? "md:ml-80" : "md:ml-0"
        }`}
      >
        <div className="p-4 sm:p-6 lg:p-8 h-full overflow-y-auto">
          {mode === "add" ? (
            <AddUserForm
              formData={formData}
              handleChange={handleChange}
              handleSubmit={handleSubmit}
              error={error}
              loading={loading}
              setMode={setMode}
              toggleNavbar={toggleNavbar}
            />
          ) : mode === "update" && selectedUserId !== null ? (
            <UpdateUserView
              selectedUserId={selectedUserId}
              setMode={setMode}
              toggleNavbar={toggleNavbar}
            />
          ) : (
            <div className="flex flex-col items-center justify-start min-h-full">
              {/* Header */}
              <div className="w-full max-w-7xl flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                <div className="flex items-center gap-3">
                  <button
                    onClick={toggleNavbar}
                    className="md:hidden text-gray-600 focus:outline-none mr-4"
                  >
                    ☰
                  </button>
                  <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold flex items-center gap-3 text-gray-800">
                    👥 User Management
                  </h1>
                </div>

                <button
                  onClick={() => setMode("add")}
                  className="bg-[#E3F2FD] border border-[#2196F3] text-[#1565C0] px-6 py-2 rounded-xl text-sm font-medium hover:bg-[#BBDEFB] transition-all duration-200 transform hover:scale-105 shadow-sm hover:shadow-md"
                >
                  ➕ Add User
                </button>
              </div>

              {/* Users Table */}
              <UserTable
                users={users}
                setMode={setMode}
                setSelectedUserId={setSelectedUserId}
                handleDeleteClick={handleDeleteClick}
                showDeleteModal={showDeleteModal}
                setShowDeleteModal={setShowDeleteModal}
                handleDelete={handleDelete}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// Component for the user table
const UserTable = ({
  users,
  setMode,
  setSelectedUserId,
  handleDeleteClick,
  showDeleteModal,
  setShowDeleteModal,
  handleDelete,
}) => {
  return (
    <div className="w-full max-w-7xl rounded-xl shadow-lg bg-white overflow-hidden border border-gray-200">
      <div className="bg-gradient-to-r from-[#5F6F65] to-[#4A5A50] px-6 py-4">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          📊 Users List ({users.length} total)
        </h2>
      </div>

      <div className="overflow-x-auto">
        <div className="min-w-[800px]">
          <div
            className="grid grid-cols-5 gap-4 bg-[#eef4e9] text-sm font-semibold text-gray-700 px-6 py-4 border-b border-gray-200"
            style={{ gridTemplateColumns: "100px 200px 150px 120px 200px" }}
          >
            <div className="flex items-center justify-center">
              <span>User ID</span>
            </div>
            <div className="flex items-center justify-center">
              <span>Name</span>
            </div>
            <div className="flex items-center justify-center">
              <span>Mobile</span>
            </div>
            <div className="flex items-center justify-center">
              <span>Role</span>
            </div>
            <div className="flex items-center justify-center">
              <span>Actions</span>
            </div>
          </div>

          <div className="max-h-[500px] overflow-y-auto">
            {users.length > 0 ? (
              users.map((user, index) => (
                <div
                  key={user.userID}
                  className="grid grid-cols-5 gap-4 items-center border-b border-gray-100 px-6 py-4 hover:bg-gray-50 transition-all duration-200"
                  style={{
                    gridTemplateColumns: "100px 200px 150px 120px 200px",
                  }}
                >
                  <div className="flex items-center justify-center">
                    <span className="text-sm font-mono text-gray-800">
                      {user.userID}
                    </span>
                  </div>
                  <div className="flex items-center justify-center">
                    <span className="text-sm text-gray-700 truncate">
                      {user.name}
                    </span>
                  </div>
                  <div className="flex items-center justify-center">
                    <span className="text-sm text-gray-600">
                      {user.mobileNumber}
                    </span>
                  </div>
                  <div className="flex items-center justify-center">
                    <span className="text-xs px-3 py-1 bg-[#EEF4EF] text-[#5F6F65] rounded-full font-medium">
                      {user.role}
                    </span>
                  </div>
                  <div className="flex items-center justify-center gap-2">
                    <button
                      onClick={() => {
                        setSelectedUserId(user.userID);
                        setMode("update");
                      }}
                      className="bg-[#E6F4EA] border border-[#4CAF50] text-[#2E7D32] px-3 py-1.5 rounded-lg text-xs font-medium hover:bg-[#C8E6C9] transition-all duration-200 transform hover:scale-105 shadow-sm hover:shadow-md"
                    >
                      ✏️ Update
                    </button>
                    <button
                      onClick={() => handleDeleteClick(user.userID)}
                      className="bg-[#FDECEA] border border-[#F44336] text-[#C62828] px-3 py-1.5 rounded-lg text-xs font-medium hover:bg-[#FFCDD2] transition-all duration-200 transform hover:scale-105 shadow-sm hover:shadow-md"
                    >
                      🗑️ Delete
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="flex flex-col items-center justify-center py-12 text-gray-500">
                <div className="text-4xl mb-4">👥</div>
                <p className="text-lg font-medium">No users found</p>
                <p className="text-sm mt-1">
                  Add your first user to get started
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 z-50 flex justify-center items-center bg-black/50 backdrop-blur-sm">
          <div className="bg-white p-8 rounded-xl border border-gray-200 shadow-xl w-96">
            <h2 className="text-lg font-semibold mb-4 text-center text-gray-800">
              Confirm Deletion
            </h2>
            <p className="text-gray-600 text-center mb-6">
              Are you sure you want to delete this user? This action cannot be
              undone.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowDeleteModal(false)}
                className="flex-1 px-4 py-2 rounded-lg border border-gray-300 bg-gray-50 text-gray-700 hover:bg-gray-100 transition-all duration-200 font-medium"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                className="flex-1 px-4 py-2 rounded-lg bg-red-500 text-white hover:bg-red-600 transition-all duration-200 font-medium"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// Component for the update user view
const UpdateUserView = ({ selectedUserId, setMode, toggleNavbar }) => {
  return (
    <div className="flex flex-col items-center justify-start min-h-full">
      {/* Header */}
      <div className="w-full max-w-7xl flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div className="flex items-center gap-3">
          <button
            onClick={toggleNavbar}
            className="md:hidden text-gray-600 focus:outline-none mr-4"
          >
            ☰
          </button>
          <button
            onClick={() => setMode("default")}
            className="flex items-center justify-center p-2 text-gray-600 bg-gray-200 rounded-full hover:bg-gray-300 transition-colors"
            aria-label="Go back"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 19l-7-7m0 0l7-7m-7 7h18"
              />
            </svg>
          </button>
          <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold flex items-center gap-3 text-gray-800">
            ✏️ Update User
          </h1>
        </div>
      </div>

      {/* Update User Form */}
      <div className="w-full max-w-4xl">
        <UpdateUser userId={selectedUserId} />
      </div>
    </div>
  );
};

// Component for the add user form
const AddUserForm = ({
  formData,
  handleChange,
  handleSubmit,
  error,
  loading,
  setMode,
  toggleNavbar,
}) => {
  return (
    <div className="flex flex-col items-center justify-start min-h-full">
      {/* Header */}
      <div className="w-full max-w-7xl flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div className="flex items-center gap-3">
          <button
            onClick={toggleNavbar}
            className="md:hidden text-gray-600 focus:outline-none mr-4"
          >
            ☰
          </button>
          <button
            onClick={() => setMode("default")}
            className="flex items-center justify-center p-2 text-gray-600 bg-gray-200 rounded-full hover:bg-gray-300 transition-colors"
            aria-label="Go back"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 19l-7-7m0 0l7-7m-7 7h18"
              />
            </svg>
          </button>
          <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold flex items-center gap-3 text-gray-800">
            ➕ Add New User
          </h1>
        </div>
      </div>

      {/* Add User Form */}
      <div className="w-full max-w-4xl">
        <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
          <div className="bg-gradient-to-r from-[#5F6F65] to-[#4A5A50] px-6 py-4">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              👤 User Information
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
                  placeholder="Enter user ID..."
                  value={formData.userID}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-[#5F6F65] focus:border-transparent transition-all duration-200 hover:border-gray-300"
                  required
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
                    <option value="Admin">Admin</option>
                    <option value="User">User</option>
                    <option value="Approver">Approver</option>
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
                  placeholder="Enter password..."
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
                    <span>Creating User...</span>
                  </div>
                ) : (
                  "➕ Create User"
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddUser;
