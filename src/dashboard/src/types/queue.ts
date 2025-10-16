// src/types/queue.ts

export type Priority = 'critical' | 'medium' | 'low'
export type QueueItemType = 'relatorio' | 'candidato' | 'escala' | 'conflito' | 'outro'
export type QueueItemStatus = 'pending' | 'approved' | 'rejected' | 'delegated' | 'timeout'
export type ViewMode = 'list' | 'kanban'

export interface QueueItem {
  id: string
  type: QueueItemType
  title: string // ex: "Relatório - Dona Maria Silva"
  reason: string // ex: "Omitiu medicação (2 tentativas IA)"
  priority: Priority
  status: QueueItemStatus // Status atual do item
  deadline: Date // timestamp de quando expira
  createdAt: Date
  originalContent: string
  proposedContent: string
  metadata: {
    guardiao?: string
    assistido?: string
    tentativasIA?: number
    scoreIA?: number
    experienciaAnos?: number
    certificacoes?: number
    conflito?: string
    guardioes?: string[]
  }
  assignedTo: string // usuário responsável
  delegatedBy?: string
  delegationComment?: string
}

export interface QueueAction {
  id: string
  itemId: string
  action: QueueItemStatus
  timestamp: Date
  userId: string
  comment?: string
}

export interface QueueMetrics {
  totalPending: number
  totalProcessedToday: number
  avgResolutionTime: number // em minutos
  approvalRate: number // porcentagem
  timeoutCount: number
  byType: Record<QueueItemType, number>
  byPriority: Record<Priority, number>
}

export interface QueueContextType {
  items: QueueItem[]
  history: QueueAction[]
  approveItem: (itemId: string, comment?: string) => void
  rejectItem: (itemId: string, comment: string) => void
  editItem: (itemId: string, newContent: string) => void
  retryItem: (itemId: string) => void
  delegateItem: (itemId: string, toUser: string, comment: string) => void
}
