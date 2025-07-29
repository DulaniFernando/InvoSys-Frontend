import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api";
import backgroundSvg from "../assets/login_back.svg";
import { Eye, EyeOff } from "lucide-react";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const validateForm = () => {
    if (!username || !password) {
      setError("Username and password are required");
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
    <div className="relative flex min-h-screen items-center justify-center bg-[#F8FAFC] overflow-hidden">
      {/* Bottom Positioned SVG */}
      <img
        src={backgroundSvg}
        alt="Background Decoration"
        className="absolute bottom-0 w-[1200px] opacity-70 left-0"
      />
      <div className="relative z-10 flex flex-col justify-center items-center w-[400px] h-[420px] border-3 border-[#D9E1E7] rounded-[15px] bg-[#F1F5F7]/90 px-6 py-12 lg:px-8 shadow-md backdrop-blur-sm">
        <h1 className="mt-10 text-center text-2xl font-bold tracking-tight text-gray-900">
          Login
        </h1>
        <form onSubmit={handleSubmit} className="space-y-4 mt-6">
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            className="block w-[280px] h-[66px] rounded-[15px] bg-white px-3 py-1.5 text-[16px] text-[#809FB8] outline outline-2 outline-[#D9E1E7] placeholder:text-gray-400 focus:outline-2 focus:outline-[#217EFD]/[0.29]"
          />
          <div className="relative w-[280px]">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="block w-full h-[66px] rounded-[15px] bg-white px-3 py-1.5 text-[16px] text-[#809FB8] outline outline-2 outline-[#D9E1E7] placeholder:text-gray-400 focus:outline-2 focus:outline-[#217EFD]/[0.29] pr-12"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-500 focus:outline-none"
            >
              {showPassword ? <Eye size={20} /> : <EyeOff size={20} />}
            </button>
          </div>
          <div className="text-center w-[280px] color-[#050505]">
            <Link
              to="/forgot_password"
              className="text-sm text-600 hover:underline"
            >
              Forgot password?
            </Link>
          </div>
          {error && <p style={{ color: "red" }}>{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="flex w-[280px] h-[66px] items-center justify-center rounded-[15px] bg-[#5F6F65] px-3 py-1.5 text-[18px] font-bold text-white shadow-xs hover:bg-[#99B2C6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5F6F65] cursor-pointer"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
