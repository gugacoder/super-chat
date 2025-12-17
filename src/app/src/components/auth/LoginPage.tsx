import { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { LoginForm } from './LoginForm';
import { Loader2 } from 'lucide-react';
import { ThemeAwareLogo } from '@/components/ui/ThemeAwareLogo';

interface LocationState {
  from?: {
    pathname: string;
    search?: string;
    hash?: string;
  };
}

export function LoginPage() {
  const { isAuthenticated, isLoading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Get the original destination from state (set by ProtectedRoute)
  const state = location.state as LocationState | null;
  const from = state?.from;

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated && !isLoading) {
      // Redirect to original destination or home
      if (from) {
        const destination = from.pathname + (from.search || '') + (from.hash || '');
        navigate(destination, { replace: true });
      } else {
        navigate('/');
      }
    }
  }, [isAuthenticated, isLoading, navigate, from]);

  // Show loading while checking authentication
  if (isLoading) {
    return (
      <div className="min-h-screen bg-surface-subtle flex items-center justify-center">
        <Loader2 className="animate-spin text-primary" size={48} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-surface-subtle flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-md space-y-8">
        {/* Logo */}
        <div className="text-center">
          <ThemeAwareLogo
            variant="auto"
            alt={window.__THEME__?.branding?.title || 'Logo'}
            className="mx-auto h-16 w-auto"
          />
          <h2 className="mt-6 text-3xl font-bold text-gray-900 dark:text-gray-100">
            Bem-vindo
          </h2>
          <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
            Faça login para acessar o sistema
          </p>
        </div>

        {/* Login Form */}
        <div className="bg-surface-elevated py-8 px-6 shadow-lg rounded-lg border border-surface-border">
          <LoginForm />
        </div>

        {/* Footer */}
        <p className="text-center text-sm text-gray-500 dark:text-gray-400">
          © 2025 CODR Studio. Todos os direitos reservados.
        </p>
      </div>
    </div>
  );
}
