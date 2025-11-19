import { createContext, useState, useEffect, type ReactNode, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { authService } from '@/services/auth.service';
import { tokenManager } from '@/lib/tokenManager';
import type {
  AuthContextType,
  AuthState,
  LoginCredentials,
  User,
  TokenPayload,
} from '@/types/auth.types';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const navigate = useNavigate();

  const [state, setState] = useState<AuthState>({
    user: null,
    isAuthenticated: false,
    isLoading: true,
    error: null,
  });

  // Extract user from token payload
  const extractUser = useCallback((payload: TokenPayload): User => {
    return {
      id: payload.sub,
      name: payload.name,
      email: payload.email,
      roles: payload.roles,
      tenants: payload.tenant,
    };
  }, []);

  // Initialize auth state from tokens
  useEffect(() => {
    const initializeAuth = () => {
      const accessToken = tokenManager.getAccessToken();
      const refreshToken = tokenManager.getRefreshToken();

      if (accessToken && refreshToken) {
        // Check if access token is expired
        if (tokenManager.isTokenExpired(accessToken)) {
          // Try to refresh
          handleRefresh();
        } else {
          // Extract user from token
          try {
            const payload: TokenPayload = JSON.parse(
              atob(accessToken.split('.')[1])
            );
            const user = extractUser(payload);

            setState({
              user,
              isAuthenticated: true,
              isLoading: false,
              error: null,
            });
          } catch (error) {
            console.error('Failed to parse token:', error);
            tokenManager.clearAll();
            setState({
              user: null,
              isAuthenticated: false,
              isLoading: false,
              error: 'Sessão inválida',
            });
          }
        }
      } else {
        setState({
          user: null,
          isAuthenticated: false,
          isLoading: false,
          error: null,
        });
      }
    };

    initializeAuth();
  }, [extractUser]);

  // Auto-refresh token before expiration (SPEC-AU-ST-009 to 012)
  useEffect(() => {
    if (!state.isAuthenticated) return;

    const checkTokenExpiration = () => {
      const accessToken = tokenManager.getAccessToken();
      if (!accessToken) return;

      // Refresh 1 minute before expiration (SPEC-AU-ST-010)
      if (tokenManager.willExpireSoon(accessToken, 60000)) {
        handleRefresh();
      }
    };

    // Check every 30 seconds
    const interval = setInterval(checkTokenExpiration, 30000);

    return () => clearInterval(interval);
  }, [state.isAuthenticated]);

  const handleLogin = async (credentials: LoginCredentials) => {
    try {
      setState((prev) => ({ ...prev, isLoading: true, error: null }));

      const response = await authService.login(credentials);
      const { access_token, refresh_token, payload } = response.data;

      // Save tokens
      tokenManager.setAccessToken(access_token);
      tokenManager.setRefreshToken(refresh_token);

      // Extract user
      const user = extractUser(payload);

      setState({
        user,
        isAuthenticated: true,
        isLoading: false,
        error: null,
      });

      // Redirect to home or saved location
      navigate('/');
    } catch (error: any) {
      const errorMessage =
        error.response?.data?.message ||
        'Não foi possível fazer login. Verifique suas credenciais.';

      setState({
        user: null,
        isAuthenticated: false,
        isLoading: false,
        error: errorMessage,
      });

      throw new Error(errorMessage);
    }
  };

  const handleLogout = async () => {
    try {
      const refreshToken = tokenManager.getRefreshToken();
      if (refreshToken) {
        await authService.logout(refreshToken);
      }
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      // Always clear local state
      tokenManager.clearAll();
      setState({
        user: null,
        isAuthenticated: false,
        isLoading: false,
        error: null,
      });
      navigate('/login');
    }
  };

  const handleLogoutAll = async () => {
    try {
      const accessToken = tokenManager.getAccessToken();
      if (accessToken) {
        await authService.logoutAll(accessToken);
      }
    } catch (error) {
      console.error('Logout all error:', error);
    } finally {
      // Always clear local state
      tokenManager.clearAll();
      setState({
        user: null,
        isAuthenticated: false,
        isLoading: false,
        error: null,
      });
      navigate('/login');
    }
  };

  const handleRefresh = async () => {
    try {
      const refreshToken = tokenManager.getRefreshToken();
      if (!refreshToken) {
        throw new Error('No refresh token');
      }

      const response = await authService.refresh(refreshToken);
      const { access_token, refresh_token, payload } = response.data;

      // Update tokens
      tokenManager.setAccessToken(access_token);
      tokenManager.setRefreshToken(refresh_token);

      // Update user
      const user = extractUser(payload);
      setState((prev) => ({ ...prev, user, isAuthenticated: true }));
    } catch (error) {
      console.error('Token refresh failed:', error);
      // SPEC-AU-ST-012: If refresh fails, redirect to login
      tokenManager.clearAll();
      setState({
        user: null,
        isAuthenticated: false,
        isLoading: false,
        error: 'Sessão expirada. Faça login novamente.',
      });
      navigate('/login');
    }
  };

  const value: AuthContextType = {
    ...state,
    login: handleLogin,
    logout: handleLogout,
    logoutAll: handleLogoutAll,
    refreshToken: handleRefresh,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export { AuthContext };
