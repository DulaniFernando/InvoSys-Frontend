import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8000", // Update with your backend URL
});

// Add Authorization header to all requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("access_token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default api;
