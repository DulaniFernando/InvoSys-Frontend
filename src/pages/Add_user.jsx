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

  const validateForm = () => {
    const nameRegex = /^[A-Za-z\s]+$/;
    const mobileRegex = /^0\d{9}$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const addressRegex = /^[A-Za-z0-9\s,.-]+$/;
    const usernameRegex = /^[A-Za-z0-9 ]+$/;

    const requiredFields = [formData.name, formData.mobileNumber, formData.role];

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
      setLoading(false);

      if (response.status === 200 || response.status === 201) {
        setError("User registered successfully!");
        setTimeout(() => setError(""), 2000);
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
        setMode("default");
      } else {
        setError("Registration failed!");
      }
    } catch (error) {
      setLoading(false);
      if (error.response?.data?.detail) {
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

  const handleDeleteClick = (userID) => {
    setUserToDelete(userID);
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
    <div className="flex flex-col min-h-screen ml-[320px] p-8">
      <Navbar isOpen={isNavbarOpen} toggleNavbar={toggleNavbar} />

      {mode === "add" ? (
        <AddUserForm
          formData={formData}
          handleChange={handleChange}
          handleSubmit={handleSubmit}
          error={error}
          loading={loading}
          setMode={setMode}
        />
      ) : mode === "update" && selectedUserId !== null ? (
        <div className="mt-6 flex flex-col items-center justify-center relative">
          <button
            onClick={() => {
              setMode("default");
              setSelectedUserId(null);
            }}
            className="absolute left-0 top-5"
          >
            <img src={arrow} alt="Back" className="w-12 h-12 hover:opacity-70" />
          </button>

          <UpdateUser userId={selectedUserId} />
        </div>
      ) : (
        <>
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-[#050708]">User Management</h1>
            <button
              onClick={() => setMode("add")}
              className="flex items-center justify-center bg-[#5f6f65] text-white p-3 rounded-lg w-[143px] h-12 font-nunito transition-all duration-200 hover:opacity-80"
            >
              <img src={add} alt="Add Icon" className="w-4 h-4 mr-2" />
              <span>Add User</span>
            </button>
          </div>

          <div className="mt-6 overflow-hidden border border-gray-300 rounded-md">
            <div className="overflow-y-auto max-h-[500px]">
              <table className="w-full table-auto text-sm">
                <thead className="bg-gray-100 sticky top-0 shadow-md">
                  <tr>
                    <th className="px-4 py-2 text-left uppercase">User ID</th>
                    <th className="px-4 py-2 text-left uppercase">Name</th>
                    <th className="px-4 py-2 text-left uppercase">Role</th>
                    <th className="px-4 py-2 text-left uppercase">Created By</th>
                    <th className="px-4 py-2 text-left uppercase whitespace-nowrap">
                      Created At
                    </th>
                    <th className="px-4 py-2 text-left uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-white">
                  {users.map((user, idx) => (
                    <tr key={idx} className="border-b">
                      <td className="px-4 py-2 whitespace-nowrap">{user.userID}</td>
                      <td className="px-4 py-2 break-words max-w-[200px]">{user.name}</td>
                      <td className="px-4 py-2 whitespace-nowrap">{user.role}</td>
                      <td className="px-4 py-2 break-words max-w-[180px]">{user.created_by || "N/A"}</td>
                      <td className="px-4 py-2 whitespace-nowrap">{user.created_at}</td>
                      <td className="px-4 py-2 flex justify-center gap-2">
                        <button
                          onClick={() => {
                            setSelectedUserId(user.userID);
                            setMode("update");
                          }}
                          className="bg-[#E6F4EA] border border-[#4CAF50] text-[#2E7D32] py-1 px-3 rounded-xl text-sm font-medium hover:bg-[#C8E6C9] transition-colors duration-200"
                        >
                          Update
                        </button>
                        <button
                          onClick={() => handleDeleteClick(user.userID)}
                          className="bg-[#FDECEA] border border-[#F44336] text-[#C62828] py-1 px-3 rounded-xl text-sm font-medium hover:bg-[#FFCDD2] transition-colors duration-200"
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

          {/* Delete Confirmation Modal */}
          {showDeleteModal && (
            <div className="fixed inset-0 z-50 flex justify-center items-center bg-black bg-opacity-30">
              <div className="bg-[#EDEDED] text-[#5F6F65] p-8 rounded-xl border border-gray-300 shadow-lg w-1/3">
                <h2 className="text-lg font-semibold mb-2 text-center">Are you sure?</h2>
                <p>Do you really want to delete this user?</p>
                <div className="flex justify-end space-x-3 mt-4">
                  <button
                    onClick={() => setShowDeleteModal(false)}
                    className="px-4 py-2 rounded-[15px] border border-[#5F6F65] bg-[#E8EEE6] text-[#5F6F65] hover:bg-[#DDE5DC] transition cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleDelete}
                    className="px-4 py-2 rounded-[15px] border border-[#B91C1C] bg-[#FEE2E2] text-[#B91C1C] hover:bg-[#FECACA] transition cursor-pointer"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};

const AddUserForm = ({ formData, handleChange, handleSubmit, error, loading, setMode }) => {
  return (
    <div className="flex justify-center items-center w-full h-full relative">
      <button
        onClick={() => setMode("default")}
        className="absolute top-0 left-0 z-10"
      >
        <img src={arrow} alt="Back" className="w-12 h-12 hover:opacity-70" />
      </button>
      <div className="bg-[#c9dabf4d] p-5 rounded-[15px] shadow-lg max-w-2xl w-full mx-auto overflow-y-auto transition-all duration-300">
        <h2 className="text-2xl font-bold text-center font-nunito mb-4">
          Add User
        </h2>
        <form onSubmit={handleSubmit} autoComplete="off">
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

          {/* Form fields here */}
          <label htmlFor="userID" className="block text-[18px] font-semibold text-[#050708]">
            User ID
          </label>
          <input
            type="text"
            name="userID"
            placeholder="User ID"
            value={formData.userID}
            onChange={handleChange}
            className="block w-[649px] h-[50px] px-3 py-2 mt-1 border border-[#D9E1E7] rounded-[15px] bg-white text-[#809FB8] text-[15px]"
          />
          {/* Add the rest of the inputs similarly... */}

          <label htmlFor="name" className="block text-[18px] font-semibold text-[#050708]">Name</label>
          <input
            type="text"
            name="name"
            placeholder="Name"
            value={formData.name}
            onChange={handleChange}
            className="block w-[649px] h-[50px] px-3 py-2 mt-1 border border-[#D9E1E7] rounded-[15px] bg-white text-[#809FB8] text-[15px]"
          />

          {/* Continue with other inputs like mobileNumber, role, address, email, username, hashed_password */}
          {/* ... */}

          <button
            type="submit"
            className="w-[649px] h-[50px] bg-[#5F6F65] rounded-[15px] text-white mt-4 text-[15px] font-semibold hover:bg-[#99B2C6] transition duration-300 disabled:opacity-50"
            disabled={loading}
          >
            {loading ? "Registering..." : "Register"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddUser;
