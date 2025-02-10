import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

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

    // Use URLSearchParams to encode the form data in a format that FastAPI expects
    const formDetails = new URLSearchParams();
    formDetails.append("username", username);
    formDetails.append("password", password);

    try {
      // Send the form data using POST request
      const response = await fetch("http://localhost:8000/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded", // Ensure content type matches FastAPI expectations
        },
        body: formDetails,
      });

      const data = await response.json();
      setLoading(false);

      if (response.ok) {
        // Successful login, redirect to home or dashboard
        localStorage.setItem("access_token", data.access_token);
        localStorage.setItem("refresh_token", data.refresh_token);
        localStorage.setItem("token_type", data.token_type);
        navigate("/dashboard"); // Redirect to home after successful login
      } else {
        setError(data.detail || "Authentication failed!");
      }
    } catch (error) {
      setLoading(false);
      setError("An error occurred. Please try again later.");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center">
      <div
        className="flex flex-col justify-center items-center w-[400px] h-[420px] border-3 border-[#D9E1E7] rounded-[15px] bg-[#F1F5F7] px-6 py-12 lg:px-8
"
      >
        <h1
          className="mt-10 text-center text-2xl/9 font-bold tracking-tight text-gray-900mt-10 text-center text-[32px] font-bold tracking-tight text-[#050505]
"
        >
          Login
        </h1>
        <form onSubmit={handleSubmit} className="space-y-4 mt-6">
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            className="block w-[280px] h-[66px] rounded-[15px] bg-white px-3 py-1.5 text-[16px] text-[#809FB8] outline outline-2 outline-[#D9E1E7] placeholder:text-gray-400 focus:outline-2 focus:outline-[#217EFD]/[0.29]
"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="block w-[280px] h-[66px] rounded-[15px] bg-white px-3 py-1.5 text-[16px] text-[#809FB8] outline outline-2 outline-[#D9E1E7] placeholder:text-gray-400 focus:outline-2 focus:outline-[#217EFD]/[0.29]
"
          />
          <a
            href="/forgot_password"
            className="flex justify-center font-semibold text-[12px] text-[#050505] hover:text-[#050505]

"
          >
            Forgot password?
          </a>
          {error && <p style={{ color: "red" }}>{error}</p>}
          <button
            type="submit"
            disabled={loading}
            className="flex w-[280px] h-[66px] items-center justify-center rounded-[15px] bg-[#5F6F65] px-3 py-1.5 text-[18px] font-bold text-white shadow-xs hover:bg-[#99B2C6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5F6F65] cursor-pointer
"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
