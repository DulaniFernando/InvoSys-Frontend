/**
 * @fileoverview Password reset page for completing password recovery workflow.
 * Allows users to set a new password after email verification.
 * @author InvoSys Team
 * @version 1.0.0
 */

import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import api, { baseURL } from "../api";
import backgroundSvg from "../assets/login_back.svg";
import { Eye, EyeOff, ArrowLeft } from "lucide-react";

/**
 * Password reset component for setting new password
 * @component
 * @returns {React.JSX.Element} Password reset form with validation
 */
const ResetPassword = () => {
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();
  const email = location.state?.email;

  /**
   * Validates password reset form inputs
   * @function validateForm
   * @returns {boolean} True if form is valid, false otherwise
   */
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
    <div className="relative flex min-h-screen items-center justify-center bg-[#f8f9fa] overflow-hidden">
      {/* Background SVG */}
      <img
        src={backgroundSvg}
        alt="Background Decoration"
        className="absolute bottom-0 w-full max-w-[1200px] opacity-60 left-0 animate-pulse"
      />

      {/* Main Container */}
      <div className="relative z-10 w-full max-w-md mx-auto px-4">
        <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl border border-gray-200/50 overflow-hidden">
          {/* Header Section */}
          <div className="bg-gradient-to-r from-[#EEF4EF] to-[#C9DAC0] px-8 py-8 text-center relative">
            {/* Back Button */}
            <button
              onClick={() => navigate("/otp", { state: { email } })}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 p-2 rounded-xl text-[#5F6F65] hover:bg-white/50 transition-all duration-200 flex items-center justify-center"
            >
              <ArrowLeft size={20} />
            </button>
            <h1 className="text-3xl font-bold text-[#050708] mb-2">
              Reset Password
            </h1>
            <p className="text-[#5F6F65] text-sm">
              Create a new secure password
            </p>
          </div>

          {/* Form Section */}
          <div className="px-8 py-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* New Password Input */}
              <div className="space-y-2">
                <label
                  htmlFor="newPassword"
                  className="block text-sm font-medium text-[#050708]"
                >
                  New Password
                </label>
                <div className="relative">
                  <input
                    id="newPassword"
                    type={showNewPassword ? "text" : "password"}
                    placeholder="Enter new password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    required
                    className="block w-full h-12 rounded-xl bg-[#f8f9fa] border border-gray-200 px-4 py-3 pr-12 text-[#050708] placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#5F6F65]/20 focus:border-[#5F6F65] transition-all duration-200"
                  />
                  <button
                    type="button"
                    onClick={() => setShowNewPassword(!showNewPassword)}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-[#5F6F65] focus:outline-none transition-colors"
                  >
                    {showNewPassword ? <Eye size={20} /> : <EyeOff size={20} />}
                  </button>
                </div>
              </div>

              {/* Confirm Password Input */}
              <div className="space-y-2">
                <label
                  htmlFor="confirmPassword"
                  className="block text-sm font-medium text-[#050708]"
                >
                  Confirm Password
                </label>
                <div className="relative">
                  <input
                    id="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="Confirm new password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                    className="block w-full h-12 rounded-xl bg-[#f8f9fa] border border-gray-200 px-4 py-3 pr-12 text-[#050708] placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#5F6F65]/20 focus:border-[#5F6F65] transition-all duration-200"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-[#5F6F65] focus:outline-none transition-colors"
                  >
                    {showConfirmPassword ? (
                      <Eye size={20} />
                    ) : (
                      <EyeOff size={20} />
                    )}
                  </button>
                </div>
              </div>

              {/* Error Message */}
              {error && (
                <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3">
                  <p className="text-sm text-red-700 font-medium">{error}</p>
                </div>
              )}

              {/* Reset Password Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full h-12 bg-[#5F6F65] text-white rounded-xl font-semibold text-lg shadow-lg hover:bg-[#99B2C6] focus:outline-none focus:ring-2 focus:ring-[#5F6F65]/20 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-[1.02] flex items-center justify-center gap-2"
              >
                {loading && (
                  <svg
                    className="animate-spin -ml-1 mr-2 h-5 w-5 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    ></path>
                  </svg>
                )}
                {loading ? "Resetting..." : "Reset Password"}
              </button>
            </form>

            {/* Footer */}
            <div className="mt-8 text-center">
              <p className="text-xs text-gray-500">
                Password must be at least 4 characters long
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResetPassword;
