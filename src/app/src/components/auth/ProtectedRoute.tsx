import { type ReactNode } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { Loader2, ShieldAlert } from 'lucide-react';

interface ProtectedRouteProps {
  children: ReactNode;
  requireSetupAdmin?: boolean;
}

export function ProtectedRoute({ children, requireSetupAdmin = false }: ProtectedRouteProps) {
  const { isAuthenticated, isLoading, isSetupAdmin } = useAuth();
  const location = useLocation();

  // Show loading while checking authentication
  if (isLoading) {
    return (
      <div className="min-h-screen bg-surface-subtle flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="animate-spin text-primary mx-auto mb-4" size={48} />
          <p className="text-gray-600 dark:text-gray-400">Verificando autenticacao...</p>
        </div>
      </div>
    );
  }

  // Redirect to login if not authenticated
  if (!isAuthenticated) {
    // Save the location they were trying to go to
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Check setup admin permission
  if (requireSetupAdmin && !isSetupAdmin) {
    return (
      <div className="min-h-screen bg-surface-subtle flex items-center justify-center">
        <div className="text-center max-w-md mx-auto p-6">
          <ShieldAlert className="w-16 h-16 text-semantic-error mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-gray-900 dark:text-slate-100 mb-2">
            Acesso Negado
          </h1>
          <p className="text-gray-600 dark:text-slate-400 mb-4">
            Voce nao tem permissao para acessar esta pagina.
            Apenas administradores de setup podem visualizar esta area.
          </p>
          <a
            href="/"
            className="inline-flex items-center gap-2 px-4 py-2 bg-primary hover:bg-primary-hover text-white rounded-lg text-sm font-medium transition-colors"
          >
            Voltar ao Inicio
          </a>
        </div>
      </div>
    );
  }

  // Render children if authenticated (and authorized if required)
  return <>{children}</>;
}
