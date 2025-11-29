/**
 * Contexto de autenticação
 * Baseado em src/app/src/contexts/AuthContext.tsx
 */

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { authService } from '@/services/auth.service'
import type { AuthContextType, LoginCredentials, User } from '@/types/auth.types'

const AuthContext = createContext<AuthContextType | undefined>(undefined)

const USER_STORAGE_KEY = 'codr-chat-user'

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Verificar se há usuário salvo no localStorage ao carregar
  useEffect(() => {
    const savedUser = localStorage.getItem(USER_STORAGE_KEY)
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser))
      } catch {
        localStorage.removeItem(USER_STORAGE_KEY)
      }
    }
    setIsLoading(false)
  }, [])

  const login = async (credentials: LoginCredentials) => {
    setIsLoading(true)
    setError(null)

    try {
      const response = await authService.login(credentials)

      // Extrair dados do usuário do payload
      const { payload } = response.data
      const userData: User = {
        id: payload.sub,
        name: payload.name,
        email: payload.email,
        roles: payload.roles,
        tenants: payload.tenant
      }

      // Salvar usuário no localStorage (NÃO o token - ele está no cookie http-only)
      localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(userData))
      setUser(userData)

    } catch (err) {
      const message = err instanceof Error ? err.message : 'Erro ao fazer login'
      setError(message)
      throw err
    } finally {
      setIsLoading(false)
    }
  }

  const logout = async () => {
    try {
      await authService.logout()
    } catch (err) {
      console.error('Erro ao fazer logout:', err)
    } finally {
      localStorage.removeItem(USER_STORAGE_KEY)
      setUser(null)
    }
  }

  const value: AuthContextType = {
    user,
    isAuthenticated: !!user,
    isLoading,
    error,
    login,
    logout
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
