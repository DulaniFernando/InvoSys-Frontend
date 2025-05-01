import axios from "axios";

// Function to refresh the access token
const refreshToken = async () => {
  try {
    const refresh_token = localStorage.getItem("refresh_token");

    if (!refresh_token) {
      throw new Error("No refresh token found");
    }

    const response = await axios.post("http://localhost:8000/refresh_token", {
      refresh_token,
    });

    // Store the new access token
    localStorage.setItem("access_token", response.data.access_token);

    return response.data.access_token; // Return the new access token
  } catch (error) {
    console.error("Error refreshing token", error);
    // Optionally, log the user out if refresh fails
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    window.location.href = "/login"; // Redirect to login
    return null;
  }
};

// Axios instance for API requests
const api = axios.create({
  baseURL: "http://localhost:8000", // Backend URL
});

// Request interceptor to add the authorization header
api.interceptors.request.use(
  async (config) => {
    let token = localStorage.getItem("access_token");

    if (!token) {
      return config;
    }

    // If the token is expired, refresh it
    const isTokenExpired = isExpired(token);
    if (isTokenExpired) {
      token = await refreshToken();
    }

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Function to check if the token is expired
const isExpired = (token) => {
  const payload = JSON.parse(atob(token.split(".")[1])); // Decode JWT
  const expiration = payload.exp * 1000; // Expiration time in milliseconds
  return Date.now() >= expiration;
};

export default api;
