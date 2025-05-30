import React, { useState, useEffect } from "react";
import "../../index.css";
import Navbar from "../components/Navbar";
import UpdateUser from "../components/UpdateUser";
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

  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [isNavbarOpen, setIsNavbarOpen] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [userToDelete, setUserToDelete] = useState(null);

  const [mode, setMode] = useState("default"); // "default", "add", "update"
  const [selectedUserId, setSelectedUserId] = useState(null);

  const toggleNavbar = () => setIsNavbarOpen(!isNavbarOpen);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    console.log("Form submitted");

    e.preventDefault();
    setError("");
    setLoading(true);

    const formattedData = {
      ...formData,
      userID: Number(formData.userID),
      role: formData.role.toLowerCase(),
      disabled: false,
    };
    console.log("Formatted data:", formattedData);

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
        fetchUsers();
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

  const fetchUsers = async () => {
    try {
      const response = await api.get("/users");
      const formatted = response.data.map((user) => ({
        ...user,
        created_at: user.created_at ? user.created_at.split("T")[0] : "N/A",
      }));
      setUsers(formatted);
    } catch (err) {
      console.error("Failed to fetch users", err);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleDelete = async () => {
    if (!userToDelete) return;

    try {
      await api.delete(`http://localhost:8000/users/${userToDelete}`);
      setShowDeleteModal(false);
      fetchUsers();
    } catch (error) {
      console.error("Error deleting user:", error);
      alert("Failed to delete user.");
    }
  };

  return (
    <div className="flex flex-col min-h-screen ml-[320px] p-8">
      <Navbar isOpen={isNavbarOpen} toggleNavbar={toggleNavbar} />
      <HeaderWithForm
        handleSubmit={handleSubmit}
        formData={formData}
        handleChange={handleChange}
        error={error}
        loading={loading}
        users={users}
        fetchUsers={fetchUsers}
        setShowDeleteModal={setShowDeleteModal}
        setUserToDelete={setUserToDelete}
        mode={mode}
        setMode={setMode}
        selectedUserId={selectedUserId}
        setSelectedUserId={setSelectedUserId}
      />

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 z-50 flex justify-center items-center bg-black bg-opacity-50">
          <div className="backdrop-blur-sm absolute inset-0 bg-black bg-opacity-30" />
          <div className="bg-white p-8 rounded-lg shadow-lg z-60 w-1/3">
            <h2 className="text-xl font-bold mb-4">Confirm Deletion</h2>
            <p>Are you sure you want to delete this user?</p>
            <div className="flex justify-end space-x-4 mt-4">
              <button
                onClick={() => setShowDeleteModal(false)}
                className="bg-gray-500 text-white py-2 px-4 rounded"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                className="bg-red-500 text-white py-2 px-4 rounded"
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

const HeaderWithForm = ({
  handleSubmit,
  formData,
  handleChange,
  error,
  loading,
  users,
  fetchUsers,
  setShowDeleteModal,
  setUserToDelete,
  mode,
  setMode,
  selectedUserId,
  setSelectedUserId,
}) => {
  const handleDeleteClick = (userID) => {
    setUserToDelete(userID);
    setShowDeleteModal(true);
  };

  if (mode === "add") {
    return (
      <div className="flex justify-center items-center w-full h-full relative">
        <button
          onClick={() => setMode("default")}
          className="absolute top-0 left-0 z-10"
        >
          <img src={arrow} alt="Back" className="w-12 h-12 hover:opacity-70" />
        </button>
        <div className="flex flex-col justify-center items-center px-6 py-12 w-[717px] h-[700px] bg-[#C9DABF]/[0.31] rounded-[15px]">
          <h2 className="mt-0 text-left text-[22px] font-bold tracking-tight text-[#050708]">
            Add User
          </h2>
          <form onSubmit={handleSubmit}>
            <label
              htmlFor="userID"
              className="block text-[18px] font-semibold text-[#050708]"
            >
              User ID
            </label>
            <input
              type="text"
              name="userID"
              placeholder="User ID"
              value={formData.userID}
              onChange={handleChange}
              required
              className="block w-[649px] h-[50px] px-3 py-2 mt-1 border border-[#D9E1E7] rounded-[15px] bg-white text-[#809FB8] text-[15px]"
            />

            <label
              htmlFor="name"
              className="block text-[18px] font-semibold text-[#050708]"
            >
              Name
            </label>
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
                <label
                  htmlFor="mobileNumber"
                  className="block text-[18px] font-semibold text-[#050708]"
                >
                  Mobile Number
                </label>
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
                <label
                  htmlFor="role"
                  className="block text-[18px] font-semibold text-[#050708]"
                >
                  Role
                </label>
                <select
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                  className="block w-full h-[50px] px-3 py-2 mt-1 border border-[#D9E1E7] rounded-[15px] bg-white text-[#809FB8] text-[15px]"
                >
                  <option
                    value="admin"
                    className="text-[15px] text-[#050708] font-semibold"
                  >
                    Admin
                  </option>
                  <option
                    value="user"
                    className="text-[15px] text-[#050708] font-semibold"
                  >
                    User
                  </option>
                </select>
              </div>
            </div>

            <label
              htmlFor="address"
              className="block text-[18px] font-semibold text-[#050708]"
            >
              Address
            </label>
            <input
              type="text"
              name="address"
              placeholder="Address"
              value={formData.address}
              onChange={handleChange}
              required
              className="block w-[649px] h-[50px] px-3 py-2 mt-1 border border-[#D9E1E7] rounded-[15px] bg-white text-[#809FB8] text-[15px]"
            />

            <label
              htmlFor="email"
              className="block text-[18px] font-semibold text-[#050708]"
            >
              Email
            </label>
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              required
              className="block w-[649px] h-[50px] px-3 py-2 mt-1 border border-[#D9E1E7] rounded-[15px] bg-white text-[#809FB8] text-[15px]"
            />

            <label
              htmlFor="username"
              className="block text-[18px] font-semibold text-[#050708]"
            >
              Username
            </label>
            <input
              type="text"
              name="username"
              placeholder="Username"
              value={formData.username}
              onChange={handleChange}
              required
              className="block w-[649px] h-[50px] px-3 py-2 mt-1 border border-[#D9E1E7] rounded-[15px] bg-white text-[#809FB8] text-[15px]"
            />

            <label
              htmlFor="hashed_password"
              className="block text-[18px] font-semibold text-[#050708]"
            >
              Hashed Password
            </label>
            <input
              type="password"
              name="hashed_password"
              placeholder="Password"
              value={formData.hashed_password}
              onChange={handleChange}
              required
              className="block w-[649px] h-[50px] px-3 py-2 mt-1 border border-[#D9E1E7] rounded-[15px] bg-white text-[#809FB8] text-[15px]"
            />

            <button
              type="submit"
              className="w-[649px] h-[50px] bg-[#4A8E4E] rounded-[15px] text-white mt-4 text-[15px] font-semibold"
              disabled={loading}
            >
              {loading ? "Registering..." : "Register"}
            </button>
            {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
          </form>
        </div>
      </div>
    );
  }

  if (mode === "update" && selectedUserId !== null) {
    return (
      <div className="mt-6 flex flex-col items-center justify-center relative">
        {/* Back button positioned relative to this container */}
        <button
          onClick={() => {
            setMode("default");
            setSelectedUserId(null);
          }}
          className="absolute left-[-0px] top-[20px]" // Adjust positioning as needed
        >
          <img src={arrow} alt="Back" className="w-12 h-12 hover:opacity-70" />
        </button>

        {/* Centered UpdateUser form */}
        <UpdateUser userId={selectedUserId} />
      </div>
    );
  }

  return (
    <div className="mb-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-[#050708]">User Management</h1>
        <button
          onClick={() => setMode("add")}
          className="flex items-center w-[143px] h-[50px] bg-[#5F6F65] text-white font-bold px-6 py-2 rounded-[15px] hover:bg-[#99B2C6]"
        >
          <img src={add} alt="Add Icon" className="w-4 h-4 mr-2" />
          Add User
        </button>
      </div>

      <div className="mt-6 overflow-x-auto">
        <table className="min-w-full bg-white border border-gray-300 rounded-lg">
          <thead>
            <tr className="bg-gray-100 text-left text-sm font-semibold text-gray-700">
              <th className="py-3 px-4 border-b">User ID</th>
              <th className="py-3 px-4 border-b">Name</th>
              <th className="py-3 px-4 border-b">Role</th>
              <th className="py-3 px-4 border-b">Created By</th>
              <th className="py-3 px-4 border-b">Created At</th>
              <th className="py-3 px-4 border-b">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user, idx) => (
              <tr key={idx} className="text-sm text-gray-700 hover:bg-gray-50">
                <td className="py-2 px-4 border-b">{user.userID}</td>
                <td className="py-2 px-4 border-b">{user.name}</td>
                <td className="py-2 px-4 border-b">{user.role}</td>
                <td className="py-2 px-4 border-b">
                  {user.created_by || "N/A"}
                </td>
                <td className="py-2 px-4 border-b">{user.created_at}</td>
                <td className="py-2 px-4 border-b space-x-2">
                  <button
                    onClick={() => {
                      setSelectedUserId(user.userID);
                      setMode("update");
                    }}
                    className="bg-[#7BA275] text-white px-3 py-1 rounded hover:bg-[#6C9067] cursor-pointer"
                  >
                    Update
                  </button>
                  <button
                    onClick={() => handleDeleteClick(user.userID)}
                    className="bg-[#D47272] text-white px-3 py-1 rounded hover:bg-[#C16060] cursor-pointer"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AddUser;
