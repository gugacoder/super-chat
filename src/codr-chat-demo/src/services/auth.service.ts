/**
 * Serviço de autenticação
 * Baseado em src/app/src/services/auth.service.ts
 */

import type {
  LoginCredentials,
  LoginResponse,
  LogoutResponse,
} from '@/types/auth.types'

// URL base do backbone
const API_BASE_URL = import.meta.env.VITE_BACKBONE_PREFIX || 'https://n8n.cia.codr.studio/webhook/api/v1'

export const authService = {
  async login(credentials: LoginCredentials): Promise<LoginResponse> {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include', // Importante: envia e recebe cookies
      body: JSON.stringify(credentials)
    })

    if (!response.ok) {
      const error = await response.json().catch(() => ({ message: 'Erro de autenticação' }))
      throw new Error(error.message || `Erro ${response.status}`)
    }

    return response.json()
  },

  async logout(): Promise<LogoutResponse> {
    const response = await fetch(`${API_BASE_URL}/auth/logout`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include'
    })

    if (!response.ok) {
      throw new Error(`Erro ao fazer logout: ${response.status}`)
    }

    return response.json()
  },

  async refresh(): Promise<LoginResponse> {
    const response = await fetch(`${API_BASE_URL}/auth/refresh`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include'
    })

    if (!response.ok) {
      throw new Error('Sessão expirada')
    }

    return response.json()
  }
}
