import { createContext, useState, useEffect, useRef, type ReactNode, useCallback, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import { authService } from '@/services/auth.service';
import { tokenManager } from '@/lib/tokenManager';
import { executeLogoutCleanup, clearUserStorage } from '@/lib/logoutCleanup';
import type {
  AuthContextType,
  AuthState,
  LoginCredentials,
  User,
  TokenPayload,
} from '@/types/auth.types';

// Lista de emails com acesso ao Setup (configurado via env)
const SETUP_ADMIN_EMAILS = (import.meta.env.VITE_SETUP_ADMIN_EMAILS || '')
  .split(',')
  .map((e: string) => e.trim().toLowerCase())
  .filter(Boolean);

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

  // Guard para evitar chamadas duplicadas de refresh (StrictMode causa 2 renderizações)
  const isRefreshing = useRef(false);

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

  // Initialize auth state - validate session with backend
  // localStorage has user data, but cookies (HTTP-only) have the actual tokens
  // We need to verify if cookies are still valid
  useEffect(() => {
    const initializeAuth = async () => {
      // Guard: evitar chamadas duplicadas (StrictMode renderiza 2x)
      if (isRefreshing.current) {
        return;
      }

      const savedUser = localStorage.getItem('user');

      // Se não tem user salvo, não está autenticado
      if (!savedUser) {
        setState({
          user: null,
          isAuthenticated: false,
          isLoading: false,
          error: null,
        });
        return;
      }

      // Tem user salvo - precisa validar se os cookies ainda existem
      // Tenta fazer refresh para validar a sessão
      try {
        isRefreshing.current = true;
        const response = await authService.refresh('');
        const { payload } = response.data;

        // Sessão válida - atualizar user data
        const user = extractUser(payload);
        localStorage.setItem('user', JSON.stringify(user));
        setState({
          user,
          isAuthenticated: true,
          isLoading: false,
          error: null,
        });
      } catch (error) {
        // Sessão inválida (cookie expirou ou não existe)
        // Limpar localStorage e marcar como não autenticado
        localStorage.removeItem('user');
        setState({
          user: null,
          isAuthenticated: false,
          isLoading: false,
          error: null,
        });
      } finally {
        isRefreshing.current = false;
      }
    };

    initializeAuth();
  }, [extractUser]);

  // FIXME: Proactive token refresh disabled due to premature session expiration issue
  // This interval was causing automatic logout every 10 minutes when refresh failed with 401
  // The JWT token has 7 days validity, but this refresh mechanism was forcing logout prematurely
  // Root cause: Cookie maxAge was hardcoded to 15 minutes, now synced with JWT exp
  // TODO: Re-enable this after verifying cookie/JWT synchronization is working correctly
  /*
  useEffect(() => {
    if (!state.isAuthenticated) return;

    // Refresh token every 10 minutes (before 15 min expiration)
    const intervalId = setInterval(async () => {
      try {
        console.log('AuthContext: Proactive token refresh attempt');
        await handleRefresh();
        console.log('AuthContext: Proactive refresh successful');
      } catch (error: any) {
        console.error('AuthContext: Proactive refresh failed', error);

        // Only logout if it's a 401 (token truly expired)
        // Network errors, timeouts, etc. should not force logout
        if (error.response?.status === 401) {
          console.warn('AuthContext: Token expired (401), logging out');
          await handleLogout();
        } else {
          // Temporary error (network, server down, etc.) - just log and retry next cycle
          console.warn('AuthContext: Temporary refresh error, will retry in next cycle');
        }
      }
    }, 10 * 60 * 1000); // 10 minutes

    return () => clearInterval(intervalId);
  }, [state.isAuthenticated]);
  */

  const handleLogin = async (credentials: LoginCredentials) => {
    try {
      setState((prev) => ({ ...prev, isLoading: true, error: null }));

      const response = await authService.login(credentials);
      const { payload } = response.data;

      // Tokens are now in HTTP-only cookies (set by backend)
      // We only save user data in localStorage for UI persistence
      const user = extractUser(payload);
      localStorage.setItem('user', JSON.stringify(user));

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
      // Backend will use refresh_token from HTTP-only cookie
      await authService.logout(''); // Empty string, backend uses cookie
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      // Execute registered cleanup functions (contexts, etc.)
      await executeLogoutCleanup();

      // Clear all user-specific storage data
      clearUserStorage();

      // Clear local user data (cookies are cleared by backend)
      localStorage.removeItem('user');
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
      // Backend will use access_token from HTTP-only cookie
      await authService.logoutAll(''); // Empty string, backend uses cookie
    } catch (error) {
      console.error('Logout all error:', error);
    } finally {
      // Execute registered cleanup functions (contexts, etc.)
      await executeLogoutCleanup();

      // Clear all user-specific storage data
      clearUserStorage();

      // Clear local user data (cookies are cleared by backend)
      localStorage.removeItem('user');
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
      // Backend will use refresh_token from HTTP-only cookie
      const response = await authService.refresh(''); // Empty string, backend uses cookie
      const { payload } = response.data;

      // Tokens are updated in HTTP-only cookies by backend
      // We only update user data
      const user = extractUser(payload);
      localStorage.setItem('user', JSON.stringify(user));
      setState((prev) => ({ ...prev, user, isAuthenticated: true }));
    } catch (error) {
      console.error('Token refresh failed:', error);
      // If refresh fails, redirect to login
      localStorage.removeItem('user');
      setState({
        user: null,
        isAuthenticated: false,
        isLoading: false,
        error: 'Sessão expirada. Faça login novamente.',
      });
      navigate('/login');
    }
  };

  // Verifica se o usuario atual e admin de setup
  const isSetupAdmin = useMemo(() => {
    if (!state.user?.email) return false;
    return SETUP_ADMIN_EMAILS.includes(state.user.email.toLowerCase());
  }, [state.user?.email]);

  const value: AuthContextType = {
    ...state,
    login: handleLogin,
    logout: handleLogout,
    logoutAll: handleLogoutAll,
    refreshToken: handleRefresh,
    isSetupAdmin,
  };

  // Tela de loading enquanto valida sessão
  if (state.isLoading) {
    return (
      <div className="min-h-screen bg-surface-subtle flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="animate-spin text-primary" size={48} />
          <p className="text-gray-600 dark:text-gray-400 text-sm">Carregando...</p>
        </div>
      </div>
    );
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export { AuthContext };
