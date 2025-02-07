import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./css/Login.css";

const OTPVerification = () => {
  const [otp, setOTP] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const validateForm = () => {
    if (!otp.trim()) {
      setError("OTP is required");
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
      const response = await axios.post("http://localhost:8000/verify-otp", {
        otp,
      });

      setLoading(false);

      if (response.status === 200) {
        navigate("/dashboard"); // Redirect on successful OTP verification
      } else {
        setError("Invalid OTP. Please try again.");
      }
    } catch (error) {
      setLoading(false);
      setError(
        error.response?.data?.message || "An error occurred. Please try again."
      );
    }
  };

  return (
    <div className="loginPage">
      <div className="loginContainer">
        <h1>Enter OTP</h1>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Enter OTP"
            value={otp}
            onChange={(e) => setOTP(e.target.value)}
            required
          />
          {error && <p className="error">{error}</p>}
          <button type="submit" disabled={loading}>
            {loading ? "Verifying..." : "Submit OTP"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default OTPVerification;
