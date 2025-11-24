/**
 * useModels Hook
 * Gerencia lista de modelos de IA com cache local e network-first strategy
 * Persiste escolha do usuário no localStorage
 */

import { useState, useEffect } from 'react'
import { apiClient } from '@/lib/apiClient'

const CACHE_KEY = 'ciaprime:models:cache'
const SELECTED_MODEL_KEY = 'ciaprime:models:selected'
const CACHE_TTL = 1000 * 60 * 60 * 24 // 24 horas

export interface ModelMetadata {
  icon?: string[]  // Array de fallbacks: ["base", "fa-*", "mdi-*", "luc-*", "emoji-*", "🎨"]
  title?: string   // Nome amigável para UI
  description?: string  // Descrição curta do modelo
}

export interface Model {
  id: string
  name: string
  description: string
  provider?: string
  capabilities?: string[]
  metadata?: ModelMetadata  // Metadados opcionais do padrão CODR Studio
}

interface ModelsCache {
  models: Model[]
  default: string
  timestamp: number
}

interface UseModelsReturn {
  models: Model[]
  selectedModel: Model | null
  isLoading: boolean
  error: string | null
  setSelectedModel: (model: Model) => void
}

/**
 * Hook para gerenciar modelos de IA disponíveis
 *
 * Estratégia network-first com cache local:
 * 1. Tenta buscar da API
 * 2. Se falhar, usa cache local
 * 3. Cache é atualizado sempre que API responde com sucesso
 * 4. Persiste escolha do usuário no localStorage
 */
export function useModels(): UseModelsReturn {
  const [models, setModels] = useState<Model[]>([])
  const [selectedModel, setSelectedModelState] = useState<Model | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Carrega cache do localStorage
  const loadCache = (): ModelsCache | null => {
    try {
      const cached = localStorage.getItem(CACHE_KEY)
      if (!cached) return null

      const data: ModelsCache = JSON.parse(cached)

      // Verifica se cache expirou
      if (Date.now() - data.timestamp > CACHE_TTL) {
        localStorage.removeItem(CACHE_KEY)
        return null
      }

      return data
    } catch (err) {
      console.error('Error loading models cache:', err)
      return null
    }
  }

  // Salva cache no localStorage
  const saveCache = (data: ModelsCache) => {
    try {
      localStorage.setItem(CACHE_KEY, JSON.stringify(data))
    } catch (err) {
      console.error('Error saving models cache:', err)
    }
  }

  // Carrega modelo selecionado do localStorage
  const loadSelectedModel = (availableModels: Model[]): Model | null => {
    try {
      const savedId = localStorage.getItem(SELECTED_MODEL_KEY)
      if (savedId) {
        const found = availableModels.find(m => m.id === savedId)
        if (found) return found
      }
    } catch (err) {
      console.error('Error loading selected model:', err)
    }
    return null
  }

  // Salva modelo selecionado no localStorage
  const setSelectedModel = (model: Model) => {
    try {
      localStorage.setItem(SELECTED_MODEL_KEY, model.id)
      setSelectedModelState(model)
    } catch (err) {
      console.error('Error saving selected model:', err)
    }
  }

  // Busca modelos da API (network-first)
  useEffect(() => {
    let isMounted = true

    const fetchModels = async () => {
      try {
        setIsLoading(true)
        setError(null)

        // Tenta buscar da API usando apiClient (envia cookies automaticamente)
        const response = await apiClient.get('/api/1/models')

        if (!isMounted) return

        const data = response.data

        // Valida resposta
        if (!data.models || !Array.isArray(data.models)) {
          throw new Error('Invalid API response format')
        }

        // Atualiza estado
        setModels(data.models)

        // Salva em cache
        saveCache({
          models: data.models,
          default: data.default || data.models[0]?.id,
          timestamp: Date.now(),
        })

        // Restaura modelo selecionado ou usa default
        const saved = loadSelectedModel(data.models)
        if (saved) {
          setSelectedModelState(saved)
        } else {
          const defaultModel = data.models.find((m: Model) => m.id === data.default) || data.models[0]
          setSelectedModelState(defaultModel)
        }

      } catch (err: any) {
        console.error('Error fetching models from API:', err)

        if (!isMounted) return

        // Fallback para cache local
        const cached = loadCache()
        if (cached && cached.models.length > 0) {
          setModels(cached.models)

          const saved = loadSelectedModel(cached.models)
          if (saved) {
            setSelectedModelState(saved)
          } else {
            const defaultModel = cached.models.find(m => m.id === cached.default) || cached.models[0]
            setSelectedModelState(defaultModel)
          }

          setError('Usando cache local (sem conexão com API)')
        } else {
          // Se for 401, redireciona para login (já tratado pelo apiClient interceptor)
          if (err.response?.status === 401) {
            setError('Sessão expirada. Redirecionando...')
          } else {
            setError('Não foi possível carregar modelos')
          }
        }
      } finally {
        if (isMounted) {
          setIsLoading(false)
        }
      }
    }

    fetchModels()

    return () => {
      isMounted = false
    }
  }, [])

  return {
    models,
    selectedModel,
    isLoading,
    error,
    setSelectedModel,
  }
}
