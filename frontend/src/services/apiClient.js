import axios from 'axios';

// Resolve API Gateway URL: runtime window.__ENV__ takes precedence, then build-time Vite env, then localhost fallback
export const API_BASE_URL =
  (typeof window !== 'undefined' && window.__ENV__?.VITE_API_BASE_URL && window.__ENV__.VITE_API_BASE_URL.trim() !== '')
    ? window.__ENV__.VITE_API_BASE_URL.trim()
    : (import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api/v1');

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
});

apiClient.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const customError = {
      status: error.response?.status || 500,
      message: error.response?.data?.message || 'Unable to connect to HamaraShops.ai API Gateway services.',
      timestamp: error.response?.data?.timestamp || new Date().toISOString(),
    };
    return Promise.reject(customError);
  }
);

export default apiClient;
