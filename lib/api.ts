import axios, { type AxiosError, type InternalAxiosRequestConfig } from 'axios';
import { getToken } from './secure-store';

/**
 * Base Axios instance for all API calls.
 *
 * Configure `API_BASE_URL` to point at your backend.
 * The request interceptor automatically injects the Bearer token
 * from expo-secure-store into every outgoing request.
 */
const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL ?? 'https://api.example.com';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15_000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

// ── Request Interceptor ─────────────────────────────────────────────
api.interceptors.request.use(
  async (config: InternalAxiosRequestConfig) => {
    const token = await getToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error: AxiosError) => Promise.reject(error),
);

// ── Response Interceptor ────────────────────────────────────────────
api.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    if (error.response?.status === 401) {
      // Token expired or invalid – you can trigger a logout or refresh here.
      // Example: useAuthStore.getState().logout();
    }
    return Promise.reject(error);
  },
);

export default api;
