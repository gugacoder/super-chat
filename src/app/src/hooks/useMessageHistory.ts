/**
 * useMessageHistory - Hook para gerenciar navegação no histórico de mensagens
 * Permite navegar com setas ↑/↓ através das mensagens anteriores do usuário
 */

import { useState, useMemo, useCallback } from 'react'
import { Message } from '@/types/chat'

export interface UseMessageHistoryReturn {
  currentIndex: number | null
  totalUserMessages: number
  navigateHistory: (direction: 'up' | 'down', currentText: string) => string | null
  resetHistory: () => void
  isNavigating: boolean
}

export function useMessageHistory(messages: Message[]): UseMessageHistoryReturn {
  // Estado do índice atual no histórico (-1 = não navegando, 0 = mensagem mais recente)
  const [historyIndex, setHistoryIndex] = useState<number | null>(null)

  // Rascunho salvo quando o usuário começa a navegar
  const [savedDraft, setSavedDraft] = useState<string>('')

  // Flag indicando se está em modo de navegação
  const [isNavigating, setIsNavigating] = useState(false)

  // Filtrar apenas mensagens do usuário, em ordem reversa (mais recente primeiro)
  const userMessages = useMemo(() => {
    return messages
      .filter(msg => msg.role === 'user')
      .map(msg => {
        // Extrair texto da mensagem (suporta formato string e MessageContent)
        if (typeof msg.content === 'string') {
          return msg.content
        }
        // Para MessageContent, concatenar texto de todos os blocos
        const blocks = msg.content.blocks || []
        return blocks
          .filter(block => block.type === 'block')
          .map(block => block.text)
          .join('\n')
      })
      .filter(text => text.trim().length > 0) // Ignorar mensagens vazias
      .reverse() // Ordem reversa para navegação (0 = mais recente)
  }, [messages])

  /**
   * Navega pelo histórico de mensagens
   * @param direction - 'up' para mensagem anterior, 'down' para próxima
   * @param currentText - Texto atual no input (será salvo como rascunho na primeira navegação)
   * @returns Texto da mensagem histórica ou null se não houver navegação
   */
  const navigateHistory = useCallback((direction: 'up' | 'down', currentText: string): string | null => {
    // Se não há mensagens no histórico, não fazer nada
    if (userMessages.length === 0) {
      return null
    }

    // Navegando para cima (mensagens mais antigas)
    if (direction === 'up') {
      // Primeira navegação - salvar rascunho atual
      if (historyIndex === null) {
        setSavedDraft(currentText)
        setIsNavigating(true)
        setHistoryIndex(0)
        return userMessages[0] // Retornar mensagem mais recente
      }

      // Já está navegando - ir para próxima mensagem mais antiga
      if (historyIndex < userMessages.length - 1) {
        const newIndex = historyIndex + 1
        setHistoryIndex(newIndex)
        return userMessages[newIndex]
      }

      // Já está na mensagem mais antiga
      return null
    }

    // Navegando para baixo (mensagens mais recentes)
    if (direction === 'down') {
      // Não está navegando ainda
      if (historyIndex === null) {
        return null
      }

      // Voltar para mensagem mais recente
      if (historyIndex > 0) {
        const newIndex = historyIndex - 1
        setHistoryIndex(newIndex)
        return userMessages[newIndex]
      }

      // Está na primeira mensagem, voltar para o rascunho
      if (historyIndex === 0) {
        setHistoryIndex(null)
        setIsNavigating(false)
        const draft = savedDraft
        setSavedDraft('')
        return draft
      }
    }

    return null
  }, [userMessages, historyIndex, savedDraft])

  /**
   * Reseta o estado de navegação do histórico
   * Deve ser chamado após enviar uma mensagem
   */
  const resetHistory = useCallback(() => {
    setHistoryIndex(null)
    setSavedDraft('')
    setIsNavigating(false)
  }, [])

  return {
    currentIndex: historyIndex,
    totalUserMessages: userMessages.length,
    navigateHistory,
    resetHistory,
    isNavigating
  }
}