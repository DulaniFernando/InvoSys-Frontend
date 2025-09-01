/**
 * @fileoverview Login page component for user authentication.
 * Handles user login with form validation and JWT token management.
 * @author InvoSys Team
 * @version 1.0.0
 */

import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api";
import backgroundSvg from "../assets/login_back.svg";
import { Eye, EyeOff } from "lucide-react";

/**
 * Login page component that handles user authentication
 * @component
 * @returns {React.JSX.Element} Login page with form validation and authentication
 */
const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  /**
   * Validates the login form inputs
   * @function validateForm
   * @returns {boolean} True if form is valid, false otherwise
   */
  const validateForm = () => {
    if (!username || !password) {
      setError("Username and password are required");
      return false;
    }
    setError("");
    return true;
  };

  /**
   * Handles form submission and user authentication
   * @async
   * @function handleSubmit
   * @param {React.FormEvent} e - Form submission event
   */
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    setLoading(true);

    try {
      const formDetails = new URLSearchParams();
      formDetails.append("username", username);
      formDetails.append("password", password);

      const response = await api.post("/login", formDetails, {
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
      });

      const { access_token, refresh_token, token_type, role } = response.data;

      localStorage.setItem("access_token", access_token);
      localStorage.setItem("token_type", token_type);
      localStorage.setItem("role", role);

      navigate(
        role === "admin"
          ? "/admin/dashboard"
          : role === "approver"
          ? "/ToApprove"
          : "/home"
      );
    } catch (error) {
      setError(error.response?.data?.detail || "Authentication failed!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center bg-[#f8f9fa] overflow-hidden">
      {/* Bottom Positioned SVG */}
      <img
        src={backgroundSvg}
        alt="Background Decoration"
        className="absolute bottom-0 w-full max-w-[1200px] opacity-60 left-0 animate-pulse"
      />

      {/* Main Login Container */}
      <div className="relative z-10 w-full max-w-md mx-auto px-4">
        <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl border border-gray-200/50 overflow-hidden">
          {/* Header Section */}
          <div className="bg-gradient-to-r from-[#EEF4EF] to-[#C9DAC0] px-8 py-8 text-center">
            <h1 className="text-3xl font-bold text-[#050708] mb-2">
              Welcome Back
            </h1>
            <p className="text-[#5F6F65] text-sm">
              Sign in to access your dashboard
            </p>
          </div>

          {/* Form Section */}
          <div className="px-8 py-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Username Input */}
              <div className="space-y-2">
                <label
                  htmlFor="username"
                  className="block text-sm font-medium text-[#050708]"
                >
                  Username
                </label>
                <input
                  id="username"
                  type="text"
                  placeholder="Enter your username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                  className="block w-full h-12 rounded-xl bg-[#f8f9fa] border border-gray-200 px-4 py-3 text-[#050708] placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#5F6F65]/20 focus:border-[#5F6F65] transition-all duration-200"
                />
              </div>

              {/* Password Input */}
              <div className="space-y-2">
                <label
                  htmlFor="password"
                  className="block text-sm font-medium text-[#050708]"
                >
                  Password
                </label>
                <div className="relative">
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="block w-full h-12 rounded-xl bg-[#f8f9fa] border border-gray-200 px-4 py-3 pr-12 text-[#050708] placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#5F6F65]/20 focus:border-[#5F6F65] transition-all duration-200"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-[#5F6F65] focus:outline-none transition-colors"
                  >
                    {showPassword ? <Eye size={20} /> : <EyeOff size={20} />}
                  </button>
                </div>
              </div>

              {/* Forgot Password Link */}
              <div className="text-right">
                <Link
                  to="/forgot_password"
                  className="text-sm text-[#5F6F65] hover:text-[#99B2C6] hover:underline transition-colors font-medium"
                >
                  Forgot password?
                </Link>
              </div>

              {/* Error Message */}
              {error && (
                <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3">
                  <p className="text-sm text-red-700 font-medium">{error}</p>
                </div>
              )}

              {/* Login Button */}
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
                {loading ? "Signing in..." : "Sign In"}
              </button>
            </form>

            {/* Footer */}
            <div className="mt-8 text-center">
              <p className="text-xs text-gray-500">
                Secure login powered by InvoSys
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
