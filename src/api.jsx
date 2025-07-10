import axios from "axios";

// Function to refresh the access token
const refreshToken = async () => {
  try {
    const response = await axios.post(
      "http://localhost:8000/refresh_token",
      null,
      {
        withCredentials: true,
      }
    );

    const newAccessToken = response.data.access_token;
    localStorage.setItem("access_token", newAccessToken);
    return newAccessToken;
  } catch (error) {
    console.error("Error refreshing token", error);
    localStorage.removeItem("access_token");
    window.location.href = "/";
    return null;
  }
};

// Axios instance for API requests
const api = axios.create({
  baseURL: "http://localhost:8000",
  withCredentials: true,
});

// Request interceptor to add the authorization header
api.interceptors.request.use(
  async (config) => {
    let token = localStorage.getItem("access_token");

    if (!token) return config;

    const isTokenExpired = isExpired(token);
    if (isTokenExpired) {
      token = await refreshToken();
    }

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Check if JWT is expired
const isExpired = (token) => {
  try {
    const payload = JSON.parse(atob(token.split(".")[1]));
    return Date.now() >= payload.exp * 1000;
  } catch (e) {
    return true;
  }
};

export default api;
