import axios, { type AxiosInstance, type InternalAxiosRequestConfig, type AxiosError } from 'axios';

// Frontend já tem proxy configurado para /api -> http://localhost:5000
const API_BASE_URL = '';

// Create axios instance with credentials for HTTP-only cookies
export const apiClient: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  // Sem timeout - permite requisições longas para agentes de IA
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true, // CRITICAL: Send HTTP-only cookies with every request
});

// No need for request interceptor - cookies are sent automatically by browser

// Response interceptor - Handle 401 errors
apiClient.interceptors.response.use(
  (response) => {
    return response;
  },
  async (error: AxiosError) => {
    const originalRequest = error.config as InternalAxiosRequestConfig & {
      _retry?: boolean;
    };

    // If 401 Unauthorized and haven't retried yet
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        // Try to refresh token using HTTP-only cookie
        await axios.post(
          `${API_BASE_URL}/api/1/auth/refresh`,
          {}, // Empty body, backend uses refresh_token cookie
          { withCredentials: true }
        );

        // Cookies were updated by backend, retry original request
        return apiClient(originalRequest);
      } catch (refreshError) {
        // Refresh failed, clear user data
        // NÃO redirecionar aqui - deixar o ProtectedRoute cuidar do redirect
        // Isso evita redirect em páginas públicas como a landing page
        localStorage.removeItem('user');
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

export default apiClient;
