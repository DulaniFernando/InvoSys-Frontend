import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./css/Login.css";

const ResetPassword = () => {
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const validateForm = () => {
    if (!userName || !email) {
      setError("Username and email are required");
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
        "http://localhost:8000/forgot-password",
        {
          username: userName,
          email: email,
        }
      );

      setLoading(false);

      if (response.status === 200) {
        navigate("/otp", { state: { username: userName } }); // Pass username to OTP page
      } else {
        setError("Failed to send OTP. Please try again.");
      }
    } catch (error) {
      setLoading(false);
      setError(
        error.response?.data?.message || "An error occurred. Please try again."
      );
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="flex flex-col justify-center items-center w-[400px] h-[420px] border-3 border-[#D9E1E7] rounded-[15px] bg-[#F1F5F7] px-6 py-12 lg:px-8">
        <h1 className="mt-10 text-center text-2xl/9 font-bold tracking-tight text-gray-900mt-10 text-center text-[32px] font-bold tracking-tight text-[#050505]">
          Change Password
        </h1>
        <form onSubmit={handleSubmit} className="space-y-4 mt-6">
          <input
            type="password"
            placeholder="New password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            required
            className="block w-[280px] h-[66px] rounded-[15px] bg-white px-3 py-1.5 text-[16px] text-[#809FB8] outline outline-2 outline-[#D9E1E7] placeholder:text-gray-400 focus:outline-2 focus:outline-[#217EFD]/[0.29]"
          />
          <input
            type="password"
            placeholder="Confirm password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
            className="block w-[280px] h-[66px] rounded-[15px] bg-white px-3 py-1.5 text-[16px] text-[#809FB8] outline outline-2 outline-[#D9E1E7] placeholder:text-gray-400 focus:outline-2 focus:outline-[#217EFD]/[0.29]"
          />
          {error && <p className="error">{error}</p>}
          <button
            type="submit"
            disabled={loading}
            className="flex w-[280px] h-[66px] items-center justify-center rounded-[15px] bg-[#5F6F65] px-3 py-1.5 text-[18px] font-bold text-white shadow-xs hover:bg-[#99B2C6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5F6F65] cursor-pointer
          "
          >
            {loading ? "Submiting" : "Submit"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ResetPassword;
