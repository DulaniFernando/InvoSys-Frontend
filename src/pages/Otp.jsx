import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import api from "../api";  // Use shared api instance
import backgroundSvg from "../assets/login_back.svg";

const OTPVerification = () => {
  const [otp, setOTP] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();
  const email = location.state?.email;

  const validateForm = () => {
    if (!otp.trim()) {
      setError("OTP is required");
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
      // Use shared api instance and relative URL
      const response = await api.post("/verify-otp", {
        email,
        otp,
      });

      setLoading(false);

      if (response.status === 200) {
        navigate("/reset-password", { state: { email } });
      } else {
        setError("Invalid OTP. Please try again.");
      }
    } catch (error) {
      setLoading(false);
      setError(
        error.response?.data?.detail || "An error occurred. Please try again."
      );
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

      {/* OTP Card */}
      <div className="relative z-10 flex flex-col justify-center items-center w-[400px] h-[420px] border-3 border-[#D9E1E7] rounded-[15px] bg-[#F1F5F7]/90 px-6 py-12 lg:px-8 shadow-md backdrop-blur-sm">
        <h1 className="text-center text-[32px] font-bold tracking-tight text-[#050505]">
          Enter OTP
        </h1>
        <form onSubmit={handleSubmit} className="space-y-4 mt-6">
          <input
            type="text"
            placeholder="Enter OTP"
            value={otp}
            onChange={(e) => setOTP(e.target.value)}
            required
            className="block w-[280px] h-[66px] rounded-[15px] bg-white px-3 py-1.5 text-[16px] text-[#809FB8]  outline-2 outline-[#D9E1E7] placeholder:text-gray-400 focus:outline-2 focus:outline-[#217EFD]/[0.29]"
          />
          {error && <p className="text-red-500 text-sm">{error}</p>}
          <button
            type="submit"
            disabled={loading}
            className="flex w-[280px] h-[66px] items-center justify-center rounded-[15px] bg-[#5F6F65] px-3 py-1.5 text-[18px] font-bold text-white shadow-xs hover:bg-[#99B2C6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5F6F65] cursor-pointer"
          >
            {loading ? "Verifying..." : "Submit OTP"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default OTPVerification;
