// src/services/mockQueueData.ts

import { QueueItem, QueueAction, QueueMetrics, Priority, QueueItemType } from '@/types/queue'

/**
 * Mock data for Queue/Approval system
 */

const MOCK_ITEMS: QueueItem[] = [
  {
    id: 'q1',
    type: 'relatorio',
    title: 'Relatório - Dona Maria Silva',
    reason: 'Omitiu medicação (2 tentativas IA)',
    priority: 'critical',
    status: 'pending',
    deadline: new Date(Date.now() + 15 * 60 * 1000), // 15 min
    createdAt: new Date(Date.now() - 5 * 60 * 1000), // 5 min atrás
    originalContent: 'Medicação das 14h não foi administrada.',
    proposedContent: 'Hoje às 14h, infelizmente não consegui administrar o medicamento conforme orientado pela equipe médica. A Dona Maria estava com náuseas e pediu para aguardar um momento. Retornei às 14h30 e ela aceitou bem a medicação, sem intercorrências.',
    metadata: {
      guardiao: 'Ana Paula Silva',
      assistido: 'Dona Maria Silva',
      tentativasIA: 2,
      scoreIA: 65,
    },
    assignedTo: 'Rachel Christine',
  },
  {
    id: 'q2',
    type: 'candidato',
    title: 'Candidato - Pedro Santos',
    reason: 'Experiência < 1 ano',
    priority: 'medium',
    status: 'pending',
    deadline: new Date(Date.now() + 2 * 60 * 60 * 1000), // 2h
    createdAt: new Date(Date.now() - 30 * 60 * 1000), // 30 min atrás
    originalContent: 'Candidato: Pedro Santos\nExperiência: 8 meses\nCertificações: Nenhuma',
    proposedContent: 'Candidato: Pedro Santos\nExperiência: 8 meses\nCertificações: Nenhuma\nRecomendação IA: Aprovar para assistidos de baixa complexidade.',
    metadata: {
      experienciaAnos: 0.67,
      certificacoes: 0,
      scoreIA: 72,
      tentativasIA: 1,
    },
    assignedTo: 'Rachel Christine',
  },
  {
    id: 'q3',
    type: 'escala',
    title: 'Escala - Conflito de alocação',
    reason: 'Guardião em 2 escalas simultâneas',
    priority: 'low',
    status: 'pending',
    deadline: new Date(Date.now() + 24 * 60 * 60 * 1000), // 24h
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2h atrás
    originalContent: 'João Souza alocado em 2 escalas:\n- Dona Maria (14h-22h)\n- Sr. José (18h-02h)',
    proposedContent: 'João Souza alocado em 2 escalas:\n- Dona Maria (14h-22h)\n- Sr. José (18h-02h)\n\nSugestão IA: Realocar Carla Mendes para Sr. José (compatibilidade: 89%)',
    metadata: {
      conflito: 'sobreposicao_horario',
      guardioes: ['João Souza', 'Carla Mendes'],
      scoreIA: 89,
    },
    assignedTo: 'Rachel Christine',
  },
]

const QUEUE_HISTORY_KEY = 'cia_queue_history'

/**
 * Retorna itens da fila (mock)
 */
export function getQueueItems(): QueueItem[] {
  return MOCK_ITEMS
}

/**
 * Recupera histórico de ações do localStorage
 */
export function getQueueHistory(): QueueAction[] {
  try {
    const stored = localStorage.getItem(QUEUE_HISTORY_KEY)
    if (!stored) return []

    const parsed = JSON.parse(stored)
    // Converter strings de data de volta para Date objects
    return parsed.map((action: any) => ({
      ...action,
      timestamp: new Date(action.timestamp),
    }))
  } catch (error) {
    console.error('Erro ao carregar histórico da fila:', error)
    return []
  }
}

/**
 * Salva histórico de ações no localStorage
 */
export function saveQueueHistory(history: QueueAction[]): void {
  try {
    localStorage.setItem(QUEUE_HISTORY_KEY, JSON.stringify(history))
  } catch (error) {
    console.error('Erro ao salvar histórico da fila:', error)
  }
}

/**
 * Calcula métricas da fila
 */
export function calculateMetrics(
  items: QueueItem[],
  history: QueueAction[]
): QueueMetrics {
  const now = Date.now()
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const todayTimestamp = today.getTime()

  // Total pendente
  const totalPending = items.filter(item =>
    !history.some(action => action.itemId === item.id && action.action !== 'pending')
  ).length

  // Total processado hoje
  const totalProcessedToday = history.filter(action =>
    action.timestamp.getTime() >= todayTimestamp &&
    ['approved', 'rejected', 'delegated'].includes(action.action)
  ).length

  // Tempo médio de resolução (em minutos)
  const resolutionTimes: number[] = []
  history.forEach(action => {
    if (['approved', 'rejected'].includes(action.action)) {
      const item = items.find(i => i.id === action.itemId)
      if (item) {
        const diffMs = action.timestamp.getTime() - item.createdAt.getTime()
        resolutionTimes.push(diffMs / (1000 * 60)) // converter para minutos
      }
    }
  })
  const avgResolutionTime = resolutionTimes.length > 0
    ? resolutionTimes.reduce((sum, time) => sum + time, 0) / resolutionTimes.length
    : 0

  // Taxa de aprovação (porcentagem)
  const approvals = history.filter(action => action.action === 'approved').length
  const rejections = history.filter(action => action.action === 'rejected').length
  const total = approvals + rejections
  const approvalRate = total > 0 ? (approvals / total) * 100 : 0

  // Contagem de timeouts
  const timeoutCount = items.filter(item =>
    item.deadline.getTime() < now &&
    !history.some(action => action.itemId === item.id && action.action !== 'pending')
  ).length

  // Por tipo
  const byType: Record<QueueItemType, number> = {
    relatorio: 0,
    candidato: 0,
    escala: 0,
    conflito: 0,
    outro: 0,
  }
  items.forEach(item => {
    byType[item.type]++
  })

  // Por prioridade
  const byPriority: Record<Priority, number> = {
    critical: 0,
    medium: 0,
    low: 0,
  }
  items.forEach(item => {
    byPriority[item.priority]++
  })

  return {
    totalPending,
    totalProcessedToday,
    avgResolutionTime,
    approvalRate,
    timeoutCount,
    byType,
    byPriority,
  }
}
