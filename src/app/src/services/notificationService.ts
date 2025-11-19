/**
 * Notification Service - Consultas reais ao MongoDB
 * Substitui mockNotifications.ts com dados reais
 */

import { Notification, NotificationPriority, NotificationSource } from '@/types/notifications'

const API_BASE = '/api'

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
 * Buscar todas as notificações do MongoDB
 */
export async function getNotifications(): Promise<Notification[]> {
  const notificacoes = await executeQuery<any[]>('notificacoes', {
    find: {},
    sort: { timestamp: -1 }, // Mais recentes primeiro
    limit: 50
  })

  return (notificacoes || []).map(mapNotification)
}

/**
 * Buscar notificações não lidas
 */
export async function getUnreadNotifications(): Promise<Notification[]> {
  const notificacoes = await executeQuery<any[]>('notificacoes', {
    find: { read: false },
    sort: { timestamp: -1 },
    limit: 50
  })

  return (notificacoes || []).map(mapNotification)
}

/**
 * Marcar notificação como lida
 */
export async function markAsRead(id: string): Promise<void> {
  await fetch(`${API_BASE}/query`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      collection: 'notificacoes',
      command: {
        updateOne: {
          filter: { _id: id },
          update: { $set: { read: true } }
        }
      }
    })
  })
}

/**
 * Marcar todas as notificações como lidas
 */
export async function markAllAsRead(): Promise<void> {
  await fetch(`${API_BASE}/query`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      collection: 'notificacoes',
      command: {
        updateMany: {
          filter: { read: false },
          update: { $set: { read: true } }
        }
      }
    })
  })
}

/**
 * Deletar notificação
 */
export async function deleteNotification(id: string): Promise<void> {
  await fetch(`${API_BASE}/query`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      collection: 'notificacoes',
      command: {
        deleteOne: { _id: id }
      }
    })
  })
}

/**
 * Criar nova notificação
 */
export async function addNotification(
  data: Omit<Notification, 'id' | 'timestamp' | 'read'>
): Promise<Notification> {
  const response = await fetch(`${API_BASE}/query`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      collection: 'notificacoes',
      command: {
        insertOne: {
          ...data,
          timestamp: new Date().toISOString(),
          read: false
        }
      }
    })
  })

  const result = await response.json()
  return mapNotification(result.data)
}

/**
 * Gerar notificação aleatória para testes
 */
export function generateRandomNotification(): Notification {
  const priorities: NotificationPriority[] = ['critica', 'media', 'baixa']
  const sources: NotificationSource[] = ['recrutamento', 'relatorios', 'expectativas', 'matching', 'dashboard']

  const messages = {
    critica: [
      'Candidato score alto há 2h',
      'Relatório reprovado 2x',
      'Guardião em risco crítico',
      'Assistido com padrão crítico detectado'
    ],
    media: [
      'Candidato faltou entrevista',
      'Relatório precisa revisão',
      'Mudança de padrão detectada',
      'Conflito de escala detectado'
    ],
    baixa: [
      'Novo candidato cadastrado',
      'Relatório semanal pronto',
      'Meta atingida',
      'Análise concluída'
    ]
  }

  const titles = {
    critica: [
      'Ação urgente necessária',
      'Alerta crítico',
      'Situação crítica detectada'
    ],
    media: [
      'Atenção necessária',
      'Alerta médio',
      'Revisão solicitada'
    ],
    baixa: [
      'Informativo',
      'Atualização',
      'Novidade'
    ]
  }

  const priority = priorities[Math.floor(Math.random() * priorities.length)]
  const source = sources[Math.floor(Math.random() * sources.length)]
  const message = messages[priority][Math.floor(Math.random() * messages[priority].length)]
  const title = titles[priority][Math.floor(Math.random() * titles[priority].length)]

  return {
    id: `notif-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    priority,
    source,
    title: `${title} - ${source}`,
    message,
    timestamp: new Date(),
    read: false
  }
}

/**
 * Mapeia documento do MongoDB para tipo Notification
 */
function mapNotification(doc: any): Notification {
  return {
    id: doc._id,
    priority: doc.priority || 'baixa',
    source: doc.source || 'dashboard',
    title: doc.title || 'Notificação',
    message: doc.message || '',
    timestamp: new Date(doc.timestamp),
    read: doc.read || false,
    actionLabel: doc.actionLabel,
    actionUrl: doc.actionUrl
  }
}

/**
 * Criar notificações automáticas baseadas em eventos do sistema
 */
export async function createAutomaticNotifications(): Promise<void> {
  // Verificar fila de aprovações com itens críticos
  const filaItens = await executeQuery<any[]>('fila_aprovacoes', {
    find: {
      priority: 'critical',
      status: 'pending'
    },
    limit: 5
  })

  for (const item of (filaItens || [])) {
    const existing = await executeQuery<any[]>('notificacoes', {
      find: {
        source: 'relatorios',
        title: { $regex: item.title }
      }
    })

    // Criar notificação se ainda não existe
    if (!existing || existing.length === 0) {
      await addNotification({
        priority: 'critica',
        source: 'relatorios',
        title: item.title,
        message: item.reason,
        actionLabel: 'Revisar Agora',
        actionUrl: '/dashboard/queue'
      })
    }
  }

  // Verificar candidatos com score alto aguardando
  const candidatos = await executeQuery<any[]>('candidatos', {
    find: {
      score: { $gte: 85 },
      status: 'aguardando_aprovacao'
    },
    limit: 5
  })

  for (const candidato of (candidatos || [])) {
    const tempoEspera = new Date().getTime() - new Date(candidato.created_at).getTime()
    const horasEspera = Math.floor(tempoEspera / (1000 * 60 * 60))

    if (horasEspera >= 2) {
      await addNotification({
        priority: 'critica',
        source: 'recrutamento',
        title: 'Candidato aguardando aprovação',
        message: `Candidato com score ${candidato.score} aguardando há ${horasEspera}h`,
        actionLabel: 'Ver Candidato',
        actionUrl: `/admin/candidatos/${candidato._id}`
      })
    }
  }

  // Verificar guardiões em risco
  const guardioesRisco = await executeQuery<any[]>('comportamento_guardiao', {
    find: {
      nivel_risco: 'vermelho'
    },
    limit: 5
  })

  for (const guardiao of (guardioesRisco || [])) {
    const existing = await executeQuery<any[]>('notificacoes', {
      find: {
        source: 'expectativas',
        message: { $regex: guardiao.guardiao_id }
      }
    })

    if (!existing || existing.length === 0) {
      await addNotification({
        priority: 'critica',
        source: 'expectativas',
        title: 'Guardião em risco crítico',
        message: `Guardião nível vermelho não bateu ponto e está em risco de perder prêmio`,
        actionLabel: 'Ver Detalhes',
        actionUrl: '/dashboard'
      })
    }
  }
}
