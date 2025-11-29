/**
 * Tipos de autenticação
 * Baseado em src/app/src/types/auth.types.ts
 */

export interface LoginCredentials {
  username: string
  password: string
  realm?: string
  schema?: string
}

export interface LoginResponse {
  code: number
  data: {
    access_token: string
    refresh_token: string
    token_type: string
    payload: TokenPayload
  }
}

export interface TokenPayload {
  sub: string
  iss: string
  aud: string
  exp: number
  iat: number
  jti: string
  tenant: number[]
  roles: string[]
  name: string
  email: string
}

export interface RefreshResponse {
  code: number
  data: {
    access_token: string
    refresh_token: string
    token_type: string
    payload: TokenPayload
  }
}

export interface LogoutResponse {
  code: number
  message: string
}

export interface User {
  id: string
  name: string
  email: string
  roles: string[]
  tenants: number[]
}

export interface AuthState {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  error: string | null
}

export interface AuthContextType extends AuthState {
  login: (credentials: LoginCredentials) => Promise<void>
  logout: () => Promise<void>
}
