import axios from 'axios';
import type {
  LoginCredentials,
  LoginResponse,
  RefreshResponse,
  LogoutResponse,
} from '@/types/auth.types';

// Frontend já tem proxy configurado para /api -> http://localhost:5000
// Então podemos usar caminhos relativos
const API_BASE_URL = '';

// Don't use apiClient here to avoid circular dependency with interceptors
const authApi = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const authService = {
  // SPEC-AU-RO-005: POST /api/1/auth/login
  async login(credentials: LoginCredentials): Promise<LoginResponse> {
    const response = await authApi.post<LoginResponse>(
      '/api/1/auth/login',
      credentials
    );
    return response.data;
  },

  // SPEC-AU-RO-006: POST /api/1/auth/refresh
  async refresh(refreshToken: string): Promise<RefreshResponse> {
    const response = await authApi.post<RefreshResponse>('/api/1/auth/refresh', {
      refresh_token: refreshToken,
    });
    return response.data;
  },

  // SPEC-AU-RO-007: POST /api/1/auth/logout
  async logout(refreshToken: string): Promise<LogoutResponse> {
    const response = await authApi.post<LogoutResponse>('/api/1/auth/logout', {
      refresh_token: refreshToken,
    });
    return response.data;
  },

  // SPEC-AU-RO-008: POST /api/1/auth/logout-all
  async logoutAll(accessToken: string): Promise<LogoutResponse> {
    const response = await authApi.post<LogoutResponse>(
      '/api/1/auth/logout-all',
      {},
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      }
    );
    return response.data;
  },
};
