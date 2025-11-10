import { useAuth } from "@/store/auth";
import { showErrorToast } from "@/utils/toastUtils";
import axios from "axios";
import { refreshTokenRequest } from "./apiFunctions";
import config from "@/config";

// const BASE_URL = "https://backend-883416679412.us-central1.run.app/api/v1";
const BASE_URL = `${config.baseURL}/api/v1`;

export const axiosInstance = axios.create({
  baseURL: BASE_URL,
  timeout: 300000,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

// Add types for the queue items
type QueueItem = {
  resolve: (value: unknown) => void;
  reject: (error: any) => void;
};

let isRefreshing = false;
let failedQueue: QueueItem[] = [];

function processQueue(error: any, token: string | null = null) {
  failedQueue.forEach((prom) => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(token!);
    }
  });
  failedQueue = [];
}

// Request interceptor - just adds the token if available
axiosInstance.interceptors.request.use(
  (config) => {
    const { token } = useAuth.getState();
    console.log("token---------->", token);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor - handles token refresh
axiosInstance.interceptors.response.use(
  (response) => {
    console.log("✅ API Response:", response.status, response.config.url);
    return response;
  },
  async (error) => {
    const originalRequest = error.config;
    const { refreshToken, setAuth, logout } = useAuth.getState();

    // Check if it's a 401 or 403 error and we haven't already retried
    if (
      (error.response?.status === 401 || error.response?.status === 403) &&
      !originalRequest._retry
    ) {
      originalRequest._retry = true;

      // If no refresh token available, logout immediately
      if (!refreshToken) {
        logout();
        showErrorToast("Your session has expired. Please log in again.");
        return Promise.reject(error);
      }

      // Token needs refresh
      if (!isRefreshing) {
        isRefreshing = true;

        try {
          const { access_token: newToken, refresh_token: newRefreshToken } =
            await refreshTokenRequest(refreshToken);

          setAuth(newToken, newRefreshToken);
          processQueue(null, newToken);

          // Update the original request headers
          originalRequest.headers.Authorization = `Bearer ${newToken}`;
          return axiosInstance(originalRequest);
        } catch (error) {
          processQueue(error, null);
          logout();
          showErrorToast("Session expired. Please log in again.");
          return Promise.reject(error);
        } finally {
          isRefreshing = false;
        }
      }

      // If refresh is in progress, queue the request
      return new Promise((resolve, reject) => {
        failedQueue.push({
          resolve: (newToken: string) => {
            originalRequest.headers.Authorization = `Bearer ${newToken}`;
            resolve(axiosInstance(originalRequest));
          },
          reject: (err: any) => {
            reject(err);
          },
        });
      });
    }

    // Handle other errors
    if (error.response) {
      const { status, config, data } = error.response;
      const detail = data?.detail;

      let errorMessage = "An unknown error occurred";
      let errorCode;

      if (typeof detail === "string") {
        errorMessage = detail;
      } else if (Array.isArray(detail) && detail.length > 0) {
        // Extract messages from all validation errors
        errorMessage = detail.map((d: any) => d.msg).join(", ");
      } else if (typeof detail === "object" && detail?.msg) {
        errorMessage = detail.msg;
      } else if (typeof detail === "object" && detail?.message) {
        errorMessage = detail.message;
      }

      if (typeof detail === "object" && !Array.isArray(detail)) {
        errorCode = detail?.error_code;
      }

      console.log("❌ API Error Response:");
      console.log("Status:", status);
      console.log("URL:", config?.url);
      console.log("Message:", errorMessage);
      console.log("Error Code:", errorCode);

      if (status === 403) {
        logout();
        showErrorToast("Your session has expired. Please log in again.");
      } else if (status !== 404) {
        showErrorToast(errorMessage);
      }
    } else if (error.request) {
      console.log("❌ No Response received:", error.message);
      showErrorToast("No response from server.");
    } else {
      console.log("❌ Unexpected Error:", error.message);
      showErrorToast("An unexpected error occurred.");
    }

    return Promise.reject(error);
  }
);
