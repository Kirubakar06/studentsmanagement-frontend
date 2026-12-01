import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "/api",
  headers: { "Content-Type": "application/json" },
  timeout: 15000,
});

api.interceptors.request.use((config) => {
  const token = window.sessionStorage.getItem("educare:token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(undefined, (error) => {
  const isLoginRequest = String(error.config?.url || "").endsWith("/auth/login");
  if (error.response?.status === 401 && !isLoginRequest && window.sessionStorage.getItem("educare:token")) {
    window.sessionStorage.removeItem("educare:token");
    window.sessionStorage.removeItem("educare:user");
    window.dispatchEvent(new Event("educare:session-expired"));
  }
  return Promise.reject(error);
});

export default api;

export async function apiRequest(path, config = {}) {
  const response = await api.request({ url: path, ...config });
  return response.data;
}
