/**
 * @fileoverview API configuration and interceptors for the InvoSys frontend application.
 * Provides axios instance with automatic token refresh and authorization handling.
 * @author InvoSys Team
 * @version 1.0.0
 */

import axios from "axios";

/**
 * Base URL for the API server
 * @constant {string}
 */
export const baseURL =
  import.meta.env.VITE_API_BASE_URL;

/**
 * Refreshes the access token using the refresh token stored in cookies
 * @async
 * @function refreshToken
 * @returns {Promise<string|null>} The new access token or null if refresh failed
 */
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

/**
 * Axios instance configured with base URL and credentials
 * @constant {AxiosInstance}
 */
const api = axios.create({
  baseURL,
  withCredentials: true,
});

/**
 * Request interceptor to add authorization header and handle token refresh
 */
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

/**
 * Checks if a JWT token is expired
 * @function isExpired
 * @param {string} token - The JWT token to check
 * @returns {boolean} True if token is expired, false otherwise
 */
const isExpired = (token) => {
  try {
    const payload = JSON.parse(atob(token.split(".")[1]));
    return Date.now() >= payload.exp * 1000;
  } catch (e) {
    return true;
  }
};

export default api;
