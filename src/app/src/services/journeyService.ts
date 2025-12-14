/**
 * Journey Service - Cliente HTTP para API de jornada de onboarding
 */

import type {
  JourneyConfigResponse,
  JourneyDocResponse,
} from '@/types/journey'

// Usa proxy local para evitar problemas de CORS
const API_BASE = '/api/1/journey'

/**
 * Busca configuração completa da jornada
 * Inclui steps enriquecidos com docFile e cardFile
 */
export async function getJourneyConfig(): Promise<JourneyConfigResponse> {
  const response = await fetch(`${API_BASE}/config`)
  if (!response.ok) {
    throw new Error('Failed to fetch journey config')
  }
  return response.json()
}

/**
 * Busca documento markdown por filename
 * Ex: chat.md, chat.card.md
 */
export async function getJourneyDoc(filename: string): Promise<JourneyDocResponse> {
  const response = await fetch(`${API_BASE}/doc/${encodeURIComponent(filename)}`)
  if (!response.ok) {
    if (response.status === 404) {
      throw new Error('Document not found')
    }
    throw new Error('Failed to fetch journey doc')
  }
  return response.json()
}

/**
 * Busca documento completo por step ID
 * Ex: getJourneyDocById('chat') -> carrega chat.md
 */
export async function getJourneyDocById(id: string): Promise<JourneyDocResponse> {
  const response = await fetch(`${API_BASE}/step/${encodeURIComponent(id)}/doc`)
  if (!response.ok) {
    if (response.status === 404) {
      throw new Error('Document not found')
    }
    throw new Error('Failed to fetch journey doc')
  }
  return response.json()
}

/**
 * Busca card (resumo) por step ID
 * Ex: getJourneyCard('chat') -> carrega chat.card.md
 */
export async function getJourneyCard(id: string): Promise<JourneyDocResponse> {
  const response = await fetch(`${API_BASE}/step/${encodeURIComponent(id)}/card`)
  if (!response.ok) {
    if (response.status === 404) {
      throw new Error('Card not found')
    }
    throw new Error('Failed to fetch journey card')
  }
  return response.json()
}
