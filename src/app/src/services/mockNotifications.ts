// src/services/mockNotifications.ts

import { Notification, NotificationPriority, NotificationSource } from '@/types/notifications'

const MOCK_NOTIFICATIONS: Notification[] = [
  {
    id: '1',
    priority: 'critica',
    source: 'recrutamento',
    title: 'Candidato aguardando aprovação',
    message: 'Candidato com score alto aguardando aprovação há 2h',
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2h atrás
    read: false,
    actionLabel: 'Ver Candidato',
    actionUrl: '/admin/candidatos/123'
  },
  {
    id: '2',
    priority: 'critica',
    source: 'relatorios',
    title: 'Relatório reprovado 2x',
    message: 'Relatório de Dona Maria Silva foi reprovado pelo validador IA duas vezes',
    timestamp: new Date(Date.now() - 45 * 60 * 1000), // 45min atrás
    read: false,
    actionLabel: 'Revisar Agora',
    actionUrl: '/dashboard/queue'
  },
  {
    id: '3',
    priority: 'media',
    source: 'relatorios',
    title: 'Relatório precisa de revisão',
    message: 'Relatório de Sr. Paulo omitiu administração de medicação',
    timestamp: new Date(Date.now() - 30 * 60 * 1000), // 30min atrás
    read: false,
    actionLabel: 'Revisar',
    actionUrl: '/dashboard/queue'
  },
  {
    id: '4',
    priority: 'media',
    source: 'recrutamento',
    title: 'Candidato faltou à entrevista',
    message: 'Ana Costa não compareceu à entrevista agendada para 14h',
    timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000), // 1h atrás
    read: false,
    actionLabel: 'Reagendar',
    actionUrl: '/admin/candidatos'
  },
  {
    id: '5',
    priority: 'baixa',
    source: 'expectativas',
    title: 'Meta de adesão atingida',
    message: '95% dos guardiões bateram ponto no horário esta semana',
    timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000), // 3h atrás
    read: true
  },
  {
    id: '6',
    priority: 'baixa',
    source: 'recrutamento',
    title: 'Novo candidato cadastrado',
    message: 'Pedro Santos se inscreveu para a vaga de Cuidador',
    timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000), // 5h atrás
    read: true,
    actionLabel: 'Ver Perfil',
    actionUrl: '/admin/candidatos'
  },
  {
    id: '7',
    priority: 'media',
    source: 'expectativas',
    title: 'Mudança de padrão detectada',
    message: 'Guardião João Silva: apetite reduzido nos últimos 2 dias',
    timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000), // 4h atrás
    read: false
  },
  {
    id: '8',
    priority: 'baixa',
    source: 'dashboard',
    title: 'Relatório semanal disponível',
    message: 'Análise de desempenho da semana 15-21/10 está pronta',
    timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000), // 1 dia atrás
    read: true
  },
  {
    id: '9',
    priority: 'critica',
    source: 'expectativas',
    title: 'Guardião em risco crítico',
    message: 'Guardião nível vermelho não bateu ponto e está em risco de perder prêmio',
    timestamp: new Date(Date.now() - 20 * 60 * 1000), // 20min atrás
    read: false,
    actionLabel: 'Ver Detalhes',
    actionUrl: '/dashboard'
  },
  {
    id: '10',
    priority: 'baixa',
    source: 'matching',
    title: 'Análise de matching concluída',
    message: 'Matching entre Candidato José Silva e Assistido Dona Rosa: 94% compatibilidade',
    timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000), // 6h atrás
    read: true
  }
]

export function getNotifications(): Notification[] {
  return MOCK_NOTIFICATIONS.map(n => ({
    ...n,
    timestamp: new Date(n.timestamp) // Garantir que são objetos Date
  }))
}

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
