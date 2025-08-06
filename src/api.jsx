import axios from "axios";

export const baseURL =
  window.location.hostname !== "localhost"
    ? "http://44.201.110.154:8000"
    : "http://localhost:8000";

const refreshToken = async () => {
  try {
    const response = await axios.post(`${baseURL}/refresh_token`, null, {
      withCredentials: true,
    });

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

const api = axios.create({
  baseURL,
  withCredentials: true,
});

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

const isExpired = (token) => {
  try {
    const payload = JSON.parse(atob(token.split(".")[1]));
    return Date.now() >= payload.exp * 1000;
  } catch (e) {
    return true;
  }
};

export default api;
