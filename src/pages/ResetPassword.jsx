import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import api, { baseURL } from "../api"; // use your shared api instance
import backgroundSvg from "../assets/login_back.svg";

const ResetPassword = () => {
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();
  const email = location.state?.email;

  const validateForm = () => {
    if (!newPassword || !confirmPassword) {
      setError("Both fields are required");
      return false;
    }
    if (newPassword.length < 4) {
      setError("Password must be at least 4 characters");
      return false;
    }
    if (newPassword !== confirmPassword) {
      setError("Passwords do not match");
      return false;
    }
    if (!email) {
      setError("Email not found. Please restart the process.");
      return false;
    }
    setError("");
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);
    try {
      // Use the shared api instance with relative URL
      const response = await api.post("/reset-password", {
        email,
        new_password: newPassword,
      });

      setLoading(false);
      if (response.status === 200) {
        navigate("/"); // Redirect to login
      } else {
        setError("Failed to reset password. Try again.");
      }
    } catch (err) {
      setLoading(false);
      setError(err.response?.data?.detail || "An error occurred.");
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center bg-[#F8FAFC] overflow-hidden">
      {/* Background SVG */}
      <img
        src={backgroundSvg}
        alt="Background Decoration"
        className="absolute bottom-0 w-[1200px] opacity-70 left-0"
      />

      {/* Reset Password Card */}
      <div className="relative z-10 flex flex-col justify-center items-center w-[400px] h-auto border-3 border-[#D9E1E7] rounded-[15px] bg-[#F1F5F7]/90 px-6 py-10 shadow-md backdrop-blur-sm">
        <h1 className="text-[28px] font-bold text-[#050505] mb-6 text-center">
          Reset Password
        </h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="password"
            placeholder="New Password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            className="block w-[280px] h-[60px] rounded-[15px] bg-white px-3 py-1.5 text-[16px] text-[#809FB8] outline-2 outline-[#D9E1E7] placeholder:text-gray-400 focus:outline-[#217EFD]/[0.29]"
            required
          />
          <input
            type="password"
            placeholder="Confirm Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="block w-[280px] h-[60px] rounded-[15px] bg-white px-3 py-1.5 text-[16px] text-[#809FB8]  outline-2 outline-[#D9E1E7] placeholder:text-gray-400 focus:outline-[#217EFD]/[0.29]"
            required
          />
          {error && <p className="text-red-500 text-sm">{error}</p>}
          <button
            type="submit"
            disabled={loading}
            className="w-[280px] h-[60px] flex items-center justify-center rounded-[15px] bg-[#5F6F65] text-white font-bold text-[18px] hover:bg-[#99B2C6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5F6F65] cursor-pointer"
          >
            {loading ? "Resetting..." : "Reset Password"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ResetPassword;
