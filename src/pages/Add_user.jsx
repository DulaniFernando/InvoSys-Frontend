import React, { useState } from "react";
import "../../index.css";
import Navbar from "../components/Navbar";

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
  const [success, setSuccess] = useState(false);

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
      userID: Number(formData.userID), // Convert userID to an integer
      role: formData.role.toLowerCase(),
      disabled: false,
    };
    console.log("Formatted data:", formattedData);

    try {
      const response = await fetch("http://localhost:8000/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formattedData), //  Send the entire form
      });

      const data = await response.json();
      setLoading(false);

      if (response.ok) {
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
        setError(data.detail || "Registration failed!");
      }
    } catch (error) {
      setLoading(false);
      setError("An error occurred. Please try again.");
    }
  };

  return (
    <div
      className="flex min-h-screen items-center justify-center w-[calc(100vw-320px)] ml-[320px]
"
    >
      <Navbar />
      <div>
        <div className="flex flex-col justify-center items-center px-6 py-12 lg:px-8 w-[717px] h-[700px] bg-[#C9DABF]/[0.31] rounded-[15px]">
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
              className="block w-[649px] h-[50px] px-3 py-2 mt-1 border border-[#D9E1E7] rounded-[15px] bg-white text-[#809FB8]   text-[15px]"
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
              Password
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
            {error && <p style={{ color: "red" }}>{error?.msg}</p>}
            {success && (
              <p style={{ color: "green" }}>User added successfully!</p>
            )}
            <button
              type="submit"
              disabled={loading}
              className="block w-[649px] h-[50px] justify-center items-center mt-4 rounded-[15px] bg-[#5F6F65] px-3 py-1.5 text-[18px] font-bold text-white shadow-xs hover:bg-[#99B2C6] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5F6F65]"
            >
              {loading ? "Adding..." : "Add User"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddUser;
