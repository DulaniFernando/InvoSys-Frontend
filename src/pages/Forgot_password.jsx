import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import backgroundSvg from "../assets/login_back.svg";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const validateForm = () => {
    if (!email) {
      setError("Email is required");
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
      const response = await axios.post("http://localhost:8000/forgot-password", {
        email: email,
      });

      setLoading(false);

      if (response.status === 200) {
        navigate("/otp", { state: { email: email } });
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
    <div className="relative flex min-h-screen items-center justify-center bg-[#F8FAFC] overflow-hidden">
      {/* Bottom Positioned SVG */}
      <img
        src={backgroundSvg}
        alt="Background Decoration"
        className="absolute bottom-0 w-[1200px] opacity-70 left-0"
      />

      {/* Main Card */}
      <div className="relative z-10 flex flex-col justify-center items-center w-[400px] h-[420px] border-3 border-[#D9E1E7] rounded-[15px] bg-[#F1F5F7]/90 px-6 py-12 lg:px-8 shadow-md backdrop-blur-sm">
        <h1 className="text-center text-2xl font-bold tracking-tight text-gray-900">
          Forgot Password
        </h1>
        <form onSubmit={handleSubmit} className="space-y-4 mt-7">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="block w-[280px] h-[66px] rounded-[15px] bg-white px-3 py-1.5 text-[16px] text-[#809FB8] outline outline-2 outline-[#D9E1E7] placeholder:text-gray-400 focus:outline-2 focus:outline-[#217EFD]/[0.29]"
          />
          {error && <p className="text-red-500 text-sm">{error}</p>}
          <button
            type="submit"
            disabled={loading}
            className="flex w-[280px] h-[66px] items-center justify-center rounded-[15px] bg-[#5F6F65] px-3 py-1.5 text-[18px] font-bold text-white shadow-xs hover:bg-[#99B2C6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5F6F65] cursor-pointer"
          >
            {loading ? "Sending OTP..." : "Send OTP"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ForgotPassword;
