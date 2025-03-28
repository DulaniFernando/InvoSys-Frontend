import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api"; // Import the axios instance

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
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

      // Send login request
      const response = await api.post("/login", formDetails, {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
      });

      const data = response.data;

      // Store tokens in localStorage
      localStorage.setItem("access_token", data.access_token);
      localStorage.setItem("refresh_token", data.refresh_token);
      localStorage.setItem("token_type", data.token_type);

      //heshani added
      // Fetch the logged in user's details using the /me endpoint
      const userResponse = await api.get("/me", {
        headers: {
          Authorization: `Bearer ${data.access_token}`,
        },
      });
      const userDetails = userResponse.data;
      // Save user details to localStorage for later use in dashboards
      localStorage.setItem("user", JSON.stringify(userDetails));

      setLoading(false);

      // Redirect user to protected route
       // Redirect based on user role
       if (userDetails.role === "admin") {
        navigate("/admin/");
      } else {
        navigate("/home");
      }
    } catch (error) {
      setLoading(false);
      setError(error.response?.data?.detail || "Authentication failed!");
    }
  };

  //heshani added end

  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="flex flex-col justify-center items-center w-[400px] h-[420px] border-3 border-[#D9E1E7] rounded-[15px] bg-[#F1F5F7] px-6 py-12 lg:px-8">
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
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="block w-[280px] h-[66px] rounded-[15px] bg-white px-3 py-1.5 text-[16px] text-[#809FB8] outline outline-2 outline-[#D9E1E7] placeholder:text-gray-400 focus:outline-2 focus:outline-[#217EFD]/[0.29]"
          />
          <a
            href="/forgot_password"
            className="flex justify-center font-semibold text-[12px] text-[#050505] hover:text-[#050505]"
          >
            Forgot password?
          </a>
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
