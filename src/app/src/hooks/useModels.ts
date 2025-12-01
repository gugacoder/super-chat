/**
 * useModels Hook
 *
 * Estratégia híbrida simples:
 * 1. Inicializa com cache (síncrono, antes do primeiro render)
 * 2. Dispara fetch em background (apenas se autenticado)
 * 3. Atualiza se receber dados novos
 *
 * O combo SEMPRE mostra dados se existir cache.
 */

import { useState, useEffect, useCallback } from 'react'
import { apiClient } from '@/lib/apiClient'
import { useAuth } from '@/hooks/useAuth'

const CACHE_KEY = 'ciaprime:models:cache'
const SELECTED_MODEL_KEY = 'ciaprime:models:selected'

export interface ModelMetadata {
  icon?: string[]
  title?: string
  description?: string
}

export interface Model {
  id: string
  name: string
  description: string
  provider?: string
  capabilities?: string[]
  metadata?: ModelMetadata
}

interface CachedData {
  models: Model[]
  default?: string
  timestamp: number
}

// Funções puras para ler/escrever cache (fora do hook para evitar re-criação)
function readCache(): CachedData | null {
  try {
    const raw = localStorage.getItem(CACHE_KEY)
    if (!raw) return null
    return JSON.parse(raw)
  } catch {
    return null
  }
}

function writeCache(models: Model[], defaultId?: string): void {
  try {
    const data: CachedData = { models, default: defaultId, timestamp: Date.now() }
    localStorage.setItem(CACHE_KEY, JSON.stringify(data))
  } catch { /* ignore */ }
}

function readSelectedId(): string | null {
  try {
    return localStorage.getItem(SELECTED_MODEL_KEY)
  } catch {
    return null
  }
}

function writeSelectedId(id: string): void {
  try {
    localStorage.setItem(SELECTED_MODEL_KEY, id)
  } catch { /* ignore */ }
}

// Seleciona o melhor modelo baseado em prioridade
function selectBest(models: Model[], savedId: string | null, apiDefault?: string): Model | null {
  if (models.length === 0) return null

  // 1. Modelo salvo pelo usuário
  if (savedId) {
    const saved = models.find(m => m.id === savedId)
    if (saved) return saved
  }

  // 2. Prioridade fixa: analista > assistente > chat
  for (const id of ['analista', 'assistente', 'chat']) {
    const found = models.find(m => m.id === id)
    if (found) return found
  }

  // 3. Default da API
  if (apiDefault) {
    const def = models.find(m => m.id === apiDefault)
    if (def) return def
  }

  // 4. Primeiro disponível
  return models[0]
}

export function useModels() {
  // Estado de autenticação (segue padrão do SessionContext)
  const { isAuthenticated, isLoading: isAuthLoading } = useAuth()

  // Estado inicial SÍNCRONO - lê cache antes do primeiro render
  const [models, setModels] = useState<Model[]>(() => {
    const cached = readCache()
    return cached?.models || []
  })

  const [selectedModel, setSelectedModelState] = useState<Model | null>(() => {
    const cached = readCache()
    if (!cached?.models?.length) return null
    return selectBest(cached.models, readSelectedId(), cached.default)
  })

  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Selecionar modelo (salva no localStorage)
  const setSelectedModel = useCallback((model: Model) => {
    writeSelectedId(model.id)
    setSelectedModelState(model)
  }, [])

  // Fetch em background - apenas se autenticado
  useEffect(() => {
    // Aguarda auth resolver e só faz fetch se autenticado
    if (isAuthLoading || !isAuthenticated) {
      return
    }

    let cancelled = false

    async function fetchFromApi() {
      setIsLoading(true)
      setError(null)

      try {
        const response = await apiClient.get('/api/1/models')
        if (cancelled) return

        const data = response.data
        if (!data?.models || !Array.isArray(data.models)) {
          throw new Error('Resposta inválida da API')
        }

        // Atualiza estado e cache
        setModels(data.models)
        writeCache(data.models, data.default)

        // Atualiza modelo selecionado se necessário
        setSelectedModelState(prev => {
          // Se já tem um selecionado válido, mantém
          if (prev && data.models.some((m: Model) => m.id === prev.id)) {
            return prev
          }
          // Senão, seleciona o melhor
          return selectBest(data.models, readSelectedId(), data.default)
        })

      } catch (err: any) {
        if (cancelled) return

        // Se já tem cache, não mostra erro (usa silenciosamente)
        const cached = readCache()
        if (cached?.models?.length) {
          // Já está usando cache, tudo bem
          return
        }

        // Sem cache - mostra erro
        if (err.response?.status === 401) {
          setError('Sessão expirada')
        } else {
          setError('Não foi possível carregar modelos')
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false)
        }
      }
    }

    fetchFromApi()

    return () => { cancelled = true }
  }, [isAuthenticated, isAuthLoading])

  return {
    models,
    selectedModel,
    isLoading,
    error,
    setSelectedModel,
  }
}
