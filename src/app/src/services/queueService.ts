/**
 * Queue Service - Consultas reais ao MongoDB
 * Substitui mockQueueData.ts com dados reais
 */

import { QueueItem, QueueAction, QueueMetrics, Priority, QueueItemType, QueueItemStatus } from '@/types/queue'

const API_BASE = '/api'
const QUEUE_HISTORY_KEY = 'superchat_queue_history'

/**
 * Executa query no MongoDB através do proxy /api/query
 */
async function executeQuery<T = any>(collection: string, command: any): Promise<T> {
  const response = await fetch(`${API_BASE}/query`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      collection,
      command
    })
  })

  if (!response.ok) {
    const error = await response.json()
    throw new Error(error.error || `Failed to query ${collection}`)
  }

  const result = await response.json()
  return result.data
}

/**
 * Buscar itens da fila de aprovações
 */
export async function getQueueItems(): Promise<QueueItem[]> {
  const itens = await executeQuery<any[]>('fila_aprovacoes', {
    find: {},
    sort: { deadline: 1 } // Mais urgentes primeiro
  })

  return (itens || []).map(mapQueueItem)
}

/**
 * Buscar itens pendentes da fila
 */
export async function getPendingQueueItems(): Promise<QueueItem[]> {
  const itens = await executeQuery<any[]>('fila_aprovacoes', {
    find: { status: 'pendente' }, // MongoDB usa português
    sort: { deadline: 1 }
  })

  return (itens || []).map(mapQueueItem)
}

/**
 * Buscar item por ID
 */
export async function getQueueItemById(id: string): Promise<QueueItem | null> {
  const item = await executeQuery<any>('fila_aprovacoes', {
    findOne: { _id: id }
  })

  return item ? mapQueueItem(item) : null
}

/**
 * Aprovar item da fila
 */
export async function approveItem(itemId: string, userId: string, comment?: string): Promise<void> {
  // Atualizar status do item
  await executeQuery('fila_aprovacoes', {
    updateOne: {
      filter: { _id: itemId },
      update: {
        $set: {
          status: 'approved',
          approved_by: userId,
          approved_at: new Date().toISOString(),
          approval_comment: comment
        }
      }
    }
  })

  // Registrar ação no histórico
  const action: QueueAction = {
    id: `action-${Date.now()}`,
    itemId,
    action: 'approved',
    timestamp: new Date(),
    userId,
    comment
  }

  saveActionToHistory(action)
}

/**
 * Rejeitar item da fila
 */
export async function rejectItem(itemId: string, userId: string, comment: string): Promise<void> {
  // Atualizar status do item
  await executeQuery('fila_aprovacoes', {
    updateOne: {
      filter: { _id: itemId },
      update: {
        $set: {
          status: 'rejected',
          rejected_by: userId,
          rejected_at: new Date().toISOString(),
          rejection_comment: comment
        }
      }
    }
  })

  // Registrar ação no histórico
  const action: QueueAction = {
    id: `action-${Date.now()}`,
    itemId,
    action: 'rejected',
    timestamp: new Date(),
    userId,
    comment
  }

  saveActionToHistory(action)
}

/**
 * Editar conteúdo proposto do item
 */
export async function editItem(itemId: string, newContent: string, userId: string): Promise<void> {
  await executeQuery('fila_aprovacoes', {
    updateOne: {
      filter: { _id: itemId },
      update: {
        $set: {
          proposedContent: newContent,
          updated_at: new Date().toISOString(),
          updated_by: userId
        }
      }
    }
  })
}

/**
 * Reenviar item para IA (retry)
 */
export async function retryItem(itemId: string, userId: string): Promise<void> {
  const item = await getQueueItemById(itemId)
  if (!item) throw new Error('Item não encontrado')

  // Incrementar tentativas e resetar para pending
  const tentativasAtuais = item.metadata.tentativasIA || 0

  await executeQuery('fila_aprovacoes', {
    updateOne: {
      filter: { _id: itemId },
      update: {
        $set: {
          status: 'pending',
          'metadata.tentativasIA': tentativasAtuais + 1,
          retry_by: userId,
          retry_at: new Date().toISOString()
        }
      }
    }
  })
}

/**
 * Delegar item para outro usuário
 */
export async function delegateItem(itemId: string, toUser: string, fromUser: string, comment: string): Promise<void> {
  await executeQuery('fila_aprovacoes', {
    updateOne: {
      filter: { _id: itemId },
      update: {
        $set: {
          status: 'delegated',
          assignedTo: toUser,
          delegatedBy: fromUser,
          delegationComment: comment,
          delegated_at: new Date().toISOString()
        }
      }
    }
  })

  // Registrar ação no histórico
  const action: QueueAction = {
    id: `action-${Date.now()}`,
    itemId,
    action: 'delegated',
    timestamp: new Date(),
    userId: fromUser,
    comment: `Delegado para ${toUser}: ${comment}`
  }

  saveActionToHistory(action)
}

/**
 * Recuperar histórico de ações do localStorage
 */
export function getQueueHistory(): QueueAction[] {
  try {
    const stored = localStorage.getItem(QUEUE_HISTORY_KEY)
    if (!stored) return []

    const parsed = JSON.parse(stored)
    return parsed.map((action: any) => ({
      ...action,
      timestamp: new Date(action.timestamp)
    }))
  } catch (error) {
    console.error('Erro ao carregar histórico da fila:', error)
    return []
  }
}

/**
 * Salvar histórico de ações no localStorage
 */
export function saveQueueHistory(history: QueueAction[]): void {
  try {
    localStorage.setItem(QUEUE_HISTORY_KEY, JSON.stringify(history))
  } catch (error) {
    console.error('Erro ao salvar histórico da fila:', error)
  }
}

/**
 * Salvar ação individual no histórico
 */
function saveActionToHistory(action: QueueAction): void {
  const history = getQueueHistory()
  history.push(action)
  saveQueueHistory(history)
}

/**
 * Calcular métricas da fila
 */
export async function calculateMetrics(): Promise<QueueMetrics> {
  const items = await getQueueItems()
  const history = getQueueHistory()

  const now = Date.now()
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const todayTimestamp = today.getTime()

  // Total pendente (inclui delegated como pendente)
  const totalPending = items.filter(item =>
    item.status === 'pending' || item.status === 'delegated'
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
        resolutionTimes.push(diffMs / (1000 * 60))
      }
    }
  })
  const avgResolutionTime = resolutionTimes.length > 0
    ? Math.round(resolutionTimes.reduce((sum, time) => sum + time, 0) / resolutionTimes.length)
    : 0

  // Taxa de aprovação (porcentagem)
  const approvals = history.filter(action => action.action === 'approved').length
  const rejections = history.filter(action => action.action === 'rejected').length
  const total = approvals + rejections
  const approvalRate = total > 0 ? Math.round((approvals / total) * 100) : 0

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
    outro: 0
  }
  items.forEach(item => {
    byType[item.type]++
  })

  // Por prioridade
  const byPriority: Record<Priority, number> = {
    critical: 0,
    medium: 0,
    low: 0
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
    byPriority
  }
}

/**
 * Criar novo item na fila
 */
export async function createQueueItem(data: Partial<QueueItem>): Promise<QueueItem> {
  const item = await executeQuery<any>('fila_aprovacoes', {
    insertOne: {
      type: data.type || 'outro',
      title: data.title || 'Item sem título',
      reason: data.reason || '',
      priority: data.priority || 'medium',
      deadline: data.deadline || new Date(Date.now() + 24 * 60 * 60 * 1000),
      createdAt: new Date(),
      originalContent: data.originalContent || '',
      proposedContent: data.proposedContent || '',
      metadata: data.metadata || {},
      assignedTo: data.assignedTo || '(Não atribuído)',
      status: 'pending'
    }
  })

  return mapQueueItem(item)
}

/**
 * Mapeia status do MongoDB (português) para tipos TypeScript (inglês)
 */
function mapStatus(mongoStatus: string): QueueItemStatus {
  const statusMap: Record<string, QueueItemStatus> = {
    'pendente': 'pending',
    'aprovado': 'approved',
    'rejeitado': 'rejected',
    'delegado': 'delegated',
    'timeout': 'timeout',
    // Fallback para status em inglês (se já vier correto)
    'pending': 'pending',
    'approved': 'approved',
    'rejected': 'rejected',
    'delegated': 'delegated',
  }

  return statusMap[mongoStatus] || 'pending'
}

/**
 * Mapeia documento do MongoDB para tipo QueueItem
 */
function mapQueueItem(doc: any): QueueItem {
  return {
    id: doc._id,
    type: doc.type || 'outro',
    title: doc.title || 'Item sem título',
    reason: doc.reason || '',
    priority: doc.priority || 'medium',
    status: mapStatus(doc.status || 'pendente'), // Mapeia status PT→EN
    deadline: new Date(doc.deadline),
    createdAt: new Date(doc.createdAt || doc.created_at),
    originalContent: doc.originalContent || '',
    proposedContent: doc.proposedContent || '',
    metadata: doc.metadata || {},
    assignedTo: doc.assignedTo || 'Rachel Christine',
    delegatedBy: doc.delegatedBy,
    delegationComment: doc.delegationComment
  }
}

/**
 * Verificar e marcar itens expirados como timeout
 */
export async function checkTimeouts(): Promise<void> {
  const now = new Date()

  await executeQuery('fila_aprovacoes', {
    updateMany: {
      filter: {
        status: 'pending',
        deadline: { $lt: now.toISOString() }
      },
      update: {
        $set: { status: 'timeout' }
      }
    }
  })
}

/**
 * Atualizar status de um item da fila (para Kanban drag-and-drop)
 */
export async function updateItemStatus(
  itemId: string,
  newStatus: QueueItemStatus,
  userId: string
): Promise<void> {
  await executeQuery('fila_aprovacoes', {
    updateOne: {
      filter: { _id: itemId },
      update: {
        $set: {
          status: newStatus,
          updatedAt: new Date().toISOString(),
          updatedBy: userId
        }
      }
    }
  })

  // Registrar ação no histórico
  const action: QueueAction = {
    id: `action-${Date.now()}`,
    itemId,
    action: newStatus,
    timestamp: new Date(),
    userId,
    comment: `Status alterado para ${newStatus}`
  }

  saveActionToHistory(action)
}
