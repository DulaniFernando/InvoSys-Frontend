import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";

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
      const response = await axios.post(
        "http://localhost:8000/reset-password",
        {
          email,
          new_password: newPassword,
        }
      );

      setLoading(false);
      if (response.status === 200) {
        navigate("/"); // Redirect to login page
      } else {
        setError("Failed to reset password. Try again.");
      }
    } catch (err) {
      setLoading(false);
      setError(err.response?.data?.detail || "An error occurred.");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="flex flex-col justify-center items-center w-[400px] h-auto border-3 border-[#D9E1E7] rounded-[15px] bg-[#F1F5F7] px-6 py-10">
        <h1 className="text-[28px] font-bold text-[#050505] mb-6">
          Reset Password
        </h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="password"
            placeholder="New Password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            className="block w-[280px] h-[60px] rounded-[15px] bg-white px-3 py-1.5 text-[16px] text-[#809FB8] outline outline-2 outline-[#D9E1E7] placeholder:text-gray-400 focus:outline-[#217EFD]/[0.29]"
            required
          />
          <input
            type="password"
            placeholder="Confirm Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="block w-[280px] h-[60px] rounded-[15px] bg-white px-3 py-1.5 text-[16px] text-[#809FB8] outline outline-2 outline-[#D9E1E7] placeholder:text-gray-400 focus:outline-[#217EFD]/[0.29]"
            required
          />
          {error && <p className="text-red-500 text-sm">{error}</p>}
          <button
            type="submit"
            disabled={loading}
            className="w-[280px] h-[60px] rounded-[15px] bg-[#5F6F65] text-white font-bold text-[18px] hover:bg-[#99B2C6] focus:outline-none"
          >
            {loading ? "Resetting..." : "Reset Password"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ResetPassword;
