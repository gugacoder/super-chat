# PRP — Módulo Notificações: Sistema de Alertas Multi-Canal

## Declaração do Problema

**Objetivo em uma linha:**
Implementar o módulo Notificações na rota `/dashboard/notifications` com centro de alertas priorizados por severidade (🔴 Crítica, 🟡 Média, 🟢 Baixa) e sistema de toasts para feedback em tempo real.

**Escopo:**
- Página central de notificações em `/dashboard/notifications`
- 3 níveis de prioridade: Crítica (ação imediata), Média (ação em 30min), Baixa (informativa)
- Componentes: NotificationCard, NotificationList, NotificationBadge (contador), ToastNotification
- Filtros: Não lidas, Todas, Por prioridade, Por solução origem
- Ações: Marcar como lida, Marcar todas como lidas, Deletar notificação, Ir para ação relacionada
- Badge no header/sidebar mostrando contador de não lidas
- Sistema de toasts para notificações críticas (aparecem automaticamente)
- Dados mockados simulando notificações das 7 soluções

**Restrições:**
- Sem backend/API real (mock notifications com geração aleatória)
- Usar stack existente: React + TypeScript + Tailwind + lucide-react
- Não implementar WhatsApp/Email (apenas UI de inbox)
- Reutilizar componente Toast existente se disponível

**Premissas:**
- React Router configurado
- Layout/Header existente para adicionar badge
- ThemeContext disponível para dark mode
- Componentes Toast ou Modal já implementados

**Critérios de sucesso:**
- Centro de notificações exibe lista priorizada (críticas primeiro)
- Badge no header mostra contador de não lidas (ex: 3)
- Toasts aparecem automaticamente para notificações críticas
- Filtros funcionam (não lidas, por prioridade, por solução)
- Marcar como lida atualiza badge e UI
- Ação "Ir para" navega para contexto relevante
- Dark mode completo
- Performance: lista de 100+ notificações renderiza < 500ms

**Entregáveis:**
1. Página `NotificationsPage.tsx` em `/dashboard/notifications`
2. Componentes: `NotificationCard`, `NotificationList`, `NotificationBadge`, `NotificationFilters`
3. Service mockado: `src/services/mockNotifications.ts`
4. Context: `NotificationContext` para estado global
5. Hook: `useNotifications` para consumir context
6. Integração com Header (badge contador)
7. Sistema de toasts para alertas críticos

---

## Artefatos e Convenções do Projeto

| Caminho | Tipo | Relevância | Notas |
|---------|------|------------|-------|
| `src/dashboard/src/app/App.tsx` | Rotas | Alta | Adicionar rota `/dashboard/notifications` |
| `src/dashboard/src/components/Header.tsx` | Component | **Crítica** | Adicionar NotificationBadge no header |
| `src/dashboard/src/components/admin/Toast.tsx` | Component | **Alta** | Toast já existe, verificar se reutilizável |
| `src/dashboard/src/components/admin/Modal.tsx` | Component | Média | Modal existente para confirmações |
| `src/dashboard/src/contexts/ThemeContext.tsx` | Context | Alta | Padrão de Context API para NotificationContext |
| `src/dashboard/tailwind.config.js` | Config | Alta | Cores primárias, dark mode já configurado |
| `docs/atlas/projeto/Plataforma de Gestão para o CiaPrime.md` | Docs | **Crítica** | Especificação módulo Notificações (linhas 99-120) |
| `src/dashboard/src/pages/PlataformaDeGestaoParaOCiaPrime.tsx` | Referência | Alta | Mockup visual de notificações (linhas 100-137) |
| `CLAUDE.md` | Convenções | Média | UTF-8, patterns do projeto |

---

## Exemplos Aplicáveis

| Caminho | Aspecto | Notas de Reutilização |
|---------|---------|----------------------|
| `src/dashboard/src/components/admin/Toast.tsx` | Sistema de toasts | **Verificar se já implementa posição, auto-dismiss, tipos (success/error/warning)** |
| `src/dashboard/src/contexts/ThemeContext.tsx` | Context API pattern | Usar como template para NotificationContext |
| `PRPs/crud-admin-dashboard-ciaprime.md` | DataTable com filtros | Padrão de filtros aplicável a NotificationList |
| `src/dashboard/src/components/admin/Modal.tsx` | Modal para confirmações | Usar para "Deletar notificação" confirmation |

---

## Fontes Externas

| Título | URL | Publicador | Principal Aprendizado | Aplicabilidade |
|--------|-----|------------|----------------------|----------------|
| React Hot Toast - Best React Notifications | https://react-hot-toast.com/ | React Hot Toast | Biblioteca lightweight (<5KB), ARIA support, keyboard navigation, auto-dismiss | **Alta** - alternativa se Toast não existir |
| React Toastify Guide (2025) | https://blog.logrocket.com/react-toastify-guide/ | LogRocket | Best practices: limit simultaneous toasts (progressLimit), position (top-right), concise messages | **Alta** - padrões UX de toasts |
| Design Guidelines for Better Notifications UX | https://www.smashingmagazine.com/2025/07/design-guidelines-better-notifications-ux/ | Smashing Magazine | 3 níveis de prioridade: alta/média/baixa, color-coding, ícones universais, placement strategy | **Crítica** - UX principles |
| Notification Priority Levels UX | https://ux.stackexchange.com/questions/118689/notification-priority-levels | UX Stack Exchange | Classificação por severidade: vermelho (crítico), amarelo (aviso), verde (info), ações claras | **Alta** - design de prioridades |
| In-App Notification Design Best Practices | https://www.magicbell.com/blog/in-app-notification-design | MagicBell | Non-intrusive design, mark as read pattern, notification grouping, badge counters | **Alta** - inbox patterns |
| Tailwind CSS Notifications Official | https://tailwindcss.com/plus/ui-blocks/application-ui/overlays/notifications | Tailwind Labs | Componentes prontos: action/dismiss buttons, avatars, icons, responsive | **Média** - componentes de referência |

---

## Plano Passo a Passo

### 1. Criar Tipos TypeScript para Notificações
**Propósito:** Definir interfaces para dados estruturados
**Entradas:** Especificação dos campos de notificação
**Saída:** `src/types/notifications.ts` com interfaces: Notification, NotificationPriority, NotificationSource
**Verificação:** Types compilam sem erro, enums exportados

### 2. Implementar Service de Notificações Mockadas
**Propósito:** Fonte centralizada de dados e geração aleatória
**Entradas:** Types criados
**Saída:** `src/services/mockNotifications.ts` com funções: `getNotifications()`, `generateRandomNotification()`, `markAsRead()`, `deleteNotification()`
**Verificação:** Funções retornam dados realistas, IDs únicos

### 3. Criar NotificationContext e Provider
**Propósito:** Estado global de notificações acessível em toda aplicação
**Entradas:** Service mockado, ThemeContext como template
**Saída:** `src/contexts/NotificationContext.tsx` com state: notifications[], unreadCount, actions: markAsRead, markAllAsRead, deleteNotification, addNotification
**Verificação:** Provider envolve App, context acessível via useContext

### 4. Criar Hook useNotifications
**Propósito:** Simplificar acesso ao context
**Entradas:** NotificationContext
**Saída:** `src/hooks/useNotifications.ts` exportando `useNotifications()` hook
**Verificação:** Hook retorna { notifications, unreadCount, markAsRead, ... }

### 5. Implementar NotificationCard
**Propósito:** Card visual para exibir notificação individual
**Entradas:** Notification object como prop
**Saída:** `src/components/notifications/NotificationCard.tsx` com ícone de prioridade, timestamp, mensagem, botões (marcar lida, ir para ação)
**Verificação:** Renderiza com mock data, cores corretas por prioridade, dark mode funciona

### 6. Implementar NotificationList
**Propósito:** Lista infinita com virtualização (se muitas notificações)
**Entradas:** Array de notificações
**Saída:** `src/components/notifications/NotificationList.tsx` com mapeamento de NotificationCard, empty state
**Verificação:** Lista de 50+ notificações renderiza performaticamente

### 7. Implementar NotificationFilters
**Propósito:** Controles de filtro e ordenação
**Entradas:** UI de filtros
**Saída:** `src/components/notifications/NotificationFilters.tsx` com tabs (Todas, Não lidas), select de prioridade, select de solução
**Verificação:** Filtros disparam callbacks onChange

### 8. Implementar NotificationBadge
**Propósito:** Badge contador de não lidas
**Entradas:** unreadCount do context
**Saída:** `src/components/notifications/NotificationBadge.tsx` com número (se > 0), animação pulse
**Verificação:** Badge mostra número correto, pulse animation funciona

### 9. Criar Página NotificationsPage
**Propósito:** Página central do módulo
**Entradas:** Componentes implementados
**Saída:** `src/pages/Dashboard/NotificationsPage.tsx` com header (título, botão "Marcar todas lidas"), filtros, lista de notificações
**Verificação:** Página renderiza, filtros funcionam, ações atualizam lista

### 10. Integrar Badge no Header
**Propósito:** Mostrar contador de não lidas no header global
**Entradas:** Header.tsx existente, NotificationBadge
**Saída:** Header.tsx modificado com ícone de sino (Bell) + NotificationBadge, link para `/dashboard/notifications`
**Verificação:** Badge aparece no header, clique navega para página de notificações

### 11. Implementar Sistema de Toasts
**Propósito:** Toasts automáticos para notificações críticas
**Entradas:** NotificationContext, Toast component existente ou criar novo
**Saída:** `src/components/notifications/NotificationToast.tsx` ou integração com Toast.tsx existente
**Verificação:** Ao adicionar notificação crítica, toast aparece automaticamente (top-right), auto-dismiss após 5s

### 12. Adicionar Rota ao App.tsx
**Propósito:** Registrar rota no React Router
**Entradas:** App.tsx
**Saída:** `<Route path="/dashboard/notifications" element={<NotificationsPage />} />` adicionado
**Verificação:** Rota acessível, navega corretamente

### 13. Implementar Geração Aleatória de Notificações (Simulação)
**Propósito:** Simular chegada de novas notificações
**Entradas:** setInterval, mockNotifications service
**Saída:** Lógica em NotificationContext que adiciona notificação aleatória a cada 30-60s (opcional, para demo)
**Verificação:** Badge atualiza, toast aparece para críticas

### 14. Aplicar Dark Mode e Polimento
**Propósito:** Tema escuro e ajustes finais
**Entradas:** Todos componentes
**Saída:** Classes dark: aplicadas, transições suaves, ícones apropriados
**Verificação:** Dark mode funciona em todos componentes de notificação

---

## Requisitos

### Funcionais

**RF01** - Centro de notificações lista todas notificações ordenadas por prioridade (crítica > média > baixa) e data (mais recentes primeiro)
**RF02** - NotificationCard exibe: ícone de prioridade (🔴🟡🟢), timestamp relativo (ex: "2h atrás"), mensagem, botões de ação
**RF03** - Badge no header mostra contador de notificações não lidas (número ou ponto vermelho)
**RF04** - Clicar em badge ou ícone de sino navega para `/dashboard/notifications`
**RF05** - Filtro "Não lidas" exibe apenas notificações com `read: false`
**RF06** - Filtro por prioridade (Todas, Crítica, Média, Baixa)
**RF07** - Filtro por solução origem (Todas, Recrutamento, Relatórios, Expectativas, etc.)
**RF08** - Botão "Marcar como lida" em NotificationCard atualiza status e badge
**RF09** - Botão "Marcar todas como lidas" no header da página marca todas não lidas
**RF10** - Botão "Deletar" em NotificationCard remove notificação (com confirmação)
**RF11** - Botão "Ir para [Ação]" navega para contexto relevante (ex: "Ver relatório", "Ver candidato")
**RF12** - Toast aparece automaticamente para notificações críticas recém-chegadas (top-right, auto-dismiss 5s)
**RF13** - Empty state quando não há notificações ou filtro resulta vazio

### Não Funcionais

**RNF01** - Performance: Lista de 100+ notificações renderiza em < 500ms (usar virtualização se necessário)
**RNF02** - Responsividade: Layout funcional em mobile (375px+), tablet, desktop
**RNF03** - Acessibilidade: Badge com aria-label, botões com labels, navegação por teclado
**RNF04** - Dark Mode: Suporte completo com transições suaves
**RNF05** - UX: Toasts não-intrusivos, limite de 3 toasts simultâneos
**RNF06** - Consistência: Cores de prioridade seguem padrão universal (vermelho/amarelo/verde)
**RNF07** - Manutenibilidade: Context API bem estruturado, hook reutilizável

---

## Notas de Implementação

### Estrutura de Diretórios

```
src/dashboard/src/
├── pages/
│   └── Dashboard/
│       └── NotificationsPage.tsx
├── components/
│   └── notifications/
│       ├── NotificationCard.tsx
│       ├── NotificationList.tsx
│       ├── NotificationBadge.tsx
│       ├── NotificationFilters.tsx
│       ├── NotificationToast.tsx
│       └── README.md
├── contexts/
│   └── NotificationContext.tsx
├── hooks/
│   └── useNotifications.ts
├── services/
│   └── mockNotifications.ts
└── types/
    └── notifications.ts
```

### TypeScript Types

```typescript
// src/types/notifications.ts

export type NotificationPriority = 'critica' | 'media' | 'baixa'

export type NotificationSource =
  | 'recrutamento'
  | 'relatorios'
  | 'expectativas'
  | 'matching'
  | 'entrevista'
  | 'dashboard'
  | 'chat'

export interface Notification {
  id: string
  priority: NotificationPriority
  source: NotificationSource
  title: string
  message: string
  timestamp: Date
  read: boolean
  actionLabel?: string          // Ex: "Ver Relatório", "Ver Candidato"
  actionUrl?: string            // URL para navegar ao clicar na ação
}

export interface NotificationContextType {
  notifications: Notification[]
  unreadCount: number
  markAsRead: (id: string) => void
  markAllAsRead: () => void
  deleteNotification: (id: string) => void
  addNotification: (notification: Omit<Notification, 'id' | 'timestamp' | 'read'>) => void
}
```

### Mock Notifications Service

```typescript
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
    priority: 'media',
    source: 'relatorios',
    title: 'Relatório precisa de revisão',
    message: 'Relatório de Dona Maria Silva omitiu administração de medicação',
    timestamp: new Date(Date.now() - 30 * 60 * 1000), // 30min atrás
    read: false,
    actionLabel: 'Revisar Agora',
    actionUrl: '/dashboard/queue'
  },
  {
    id: '3',
    priority: 'baixa',
    source: 'expectativas',
    title: 'Meta de adesão atingida',
    message: '95% dos guardiões bateram ponto no horário esta semana',
    timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000), // 1h atrás
    read: true
  }
  // ... mais notificações mockadas
]

export function getNotifications(): Notification[] {
  return MOCK_NOTIFICATIONS
}

export function generateRandomNotification(): Notification {
  const priorities: NotificationPriority[] = ['critica', 'media', 'baixa']
  const sources: NotificationSource[] = ['recrutamento', 'relatorios', 'expectativas', 'matching']
  const messages = {
    critica: ['Candidato score alto há 2h', 'Relatório reprovado 2x', 'Guardião em risco crítico'],
    media: ['Candidato faltou entrevista', 'Relatório precisa revisão', 'Mudança de padrão detectada'],
    baixa: ['Novo candidato cadastrado', 'Relatório semanal pronto', 'Meta atingida']
  }

  const priority = priorities[Math.floor(Math.random() * priorities.length)]
  const source = sources[Math.floor(Math.random() * sources.length)]
  const message = messages[priority][Math.floor(Math.random() * messages[priority].length)]

  return {
    id: `notif-${Date.now()}-${Math.random()}`,
    priority,
    source,
    title: `Alerta de ${source}`,
    message,
    timestamp: new Date(),
    read: false
  }
}
```

### NotificationContext Pattern

```typescript
// src/contexts/NotificationContext.tsx

import React, { createContext, useState, useEffect, ReactNode } from 'react'
import { Notification, NotificationContextType } from '@/types/notifications'
import { getNotifications, generateRandomNotification } from '@/services/mockNotifications'

export const NotificationContext = createContext<NotificationContextType | undefined>(undefined)

interface Props {
  children: ReactNode
}

export function NotificationProvider({ children }: Props) {
  const [notifications, setNotifications] = useState<Notification[]>([])

  useEffect(() => {
    // Carregar notificações iniciais
    setNotifications(getNotifications())

    // Simulação: adicionar notificação aleatória a cada 60s (DEMO apenas)
    const interval = setInterval(() => {
      const newNotif = generateRandomNotification()
      addNotification(newNotif)
    }, 60000) // 60s

    return () => clearInterval(interval)
  }, [])

  const unreadCount = notifications.filter(n => !n.read).length

  const markAsRead = (id: string) => {
    setNotifications(prev =>
      prev.map(n => n.id === id ? { ...n, read: true } : n)
    )
  }

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })))
  }

  const deleteNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id))
  }

  const addNotification = (notification: Omit<Notification, 'id' | 'timestamp' | 'read'>) => {
    const newNotif: Notification = {
      ...notification,
      id: `notif-${Date.now()}`,
      timestamp: new Date(),
      read: false
    }
    setNotifications(prev => [newNotif, ...prev]) // Adiciona no início

    // Se crítica, exibir toast (implementar lógica de toast aqui ou via efeito)
  }

  return (
    <NotificationContext.Provider value={{
      notifications,
      unreadCount,
      markAsRead,
      markAllAsRead,
      deleteNotification,
      addNotification
    }}>
      {children}
    </NotificationContext.Provider>
  )
}
```

### NotificationCard Component

```typescript
// src/components/notifications/NotificationCard.tsx

import { Notification } from '@/types/notifications'
import { AlertCircle, AlertTriangle, Info, Check, Trash2 } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useNotifications } from '@/hooks/useNotifications'

interface Props {
  notification: Notification
}

export function NotificationCard({ notification }: Props) {
  const { markAsRead, deleteNotification } = useNotifications()
  const navigate = useNavigate()

  const priorityConfig = {
    critica: { icon: AlertCircle, color: 'text-red-600 dark:text-red-400', bg: 'bg-red-50 dark:bg-red-900/20', border: 'border-red-300 dark:border-red-700' },
    media: { icon: AlertTriangle, color: 'text-yellow-600 dark:text-yellow-400', bg: 'bg-yellow-50 dark:bg-yellow-900/20', border: 'border-yellow-300 dark:border-yellow-700' },
    baixa: { icon: Info, color: 'text-blue-600 dark:text-blue-400', bg: 'bg-blue-50 dark:bg-blue-900/20', border: 'border-blue-300 dark:border-blue-700' }
  }

  const config = priorityConfig[notification.priority]
  const Icon = config.icon

  const handleAction = () => {
    if (notification.actionUrl) {
      markAsRead(notification.id)
      navigate(notification.actionUrl)
    }
  }

  const handleDelete = () => {
    if (confirm('Deletar esta notificação?')) {
      deleteNotification(notification.id)
    }
  }

  const timeAgo = getTimeAgo(notification.timestamp)

  return (
    <div className={`${config.bg} ${config.border} border-l-4 rounded-lg p-4 mb-3 ${
      notification.read ? 'opacity-60' : ''
    }`}>
      <div className="flex items-start gap-3">
        <Icon className={`w-5 h-5 ${config.color} flex-shrink-0 mt-0.5`} />

        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-1">
            <h3 className={`font-semibold ${config.color}`}>
              {notification.title}
            </h3>
            <span className="text-xs text-gray-500 dark:text-slate-400">
              {timeAgo}
            </span>
          </div>

          <p className="text-sm text-gray-700 dark:text-slate-300 mb-3">
            {notification.message}
          </p>

          <div className="flex items-center gap-2 flex-wrap">
            {!notification.read && (
              <button
                onClick={() => markAsRead(notification.id)}
                className="text-xs px-3 py-1 bg-white dark:bg-slate-700 border border-gray-300 dark:border-slate-600 rounded-lg hover:bg-gray-50 dark:hover:bg-slate-600 flex items-center gap-1"
              >
                <Check className="w-3 h-3" />
                Marcar como lida
              </button>
            )}

            {notification.actionLabel && (
              <button
                onClick={handleAction}
                className={`text-xs px-3 py-1 ${config.color} bg-white dark:bg-slate-700 border ${config.border} rounded-lg hover:opacity-80 font-semibold`}
              >
                {notification.actionLabel}
              </button>
            )}

            <button
              onClick={handleDelete}
              className="text-xs px-2 py-1 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg"
              aria-label="Deletar notificação"
            >
              <Trash2 className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

function getTimeAgo(date: Date): string {
  const seconds = Math.floor((Date.now() - date.getTime()) / 1000)
  if (seconds < 60) return 'Agora'
  const minutes = Math.floor(seconds / 60)
  if (minutes < 60) return `${minutes}min atrás`
  const hours = Math.floor(minutes / 60)
  if (hours < 24) return `${hours}h atrás`
  const days = Math.floor(hours / 24)
  return `${days}d atrás`
}
```

### NotificationBadge Component

```typescript
// src/components/notifications/NotificationBadge.tsx

import { useNotifications } from '@/hooks/useNotifications'

export function NotificationBadge() {
  const { unreadCount } = useNotifications()

  if (unreadCount === 0) return null

  return (
    <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[10px] font-bold rounded-full h-5 w-5 flex items-center justify-center animate-pulse">
      {unreadCount > 9 ? '9+' : unreadCount}
    </span>
  )
}
```

### Integração com Header

```typescript
// Adicionar ao Header.tsx existente:

import { Bell } from 'lucide-react'
import { Link } from 'react-router-dom'
import { NotificationBadge } from '@/components/notifications/NotificationBadge'

// Dentro do componente Header:
<Link to="/dashboard/notifications" className="relative p-2 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg">
  <Bell className="w-5 h-5 text-gray-600 dark:text-slate-400" />
  <NotificationBadge />
</Link>
```

### Gotchas

1. **Toast Limit:** Limitar toasts simultâneos a 3 para não sobrecarregar UI. Usar fila (queue) se mais de 3 notificações críticas chegam ao mesmo tempo.

2. **Timestamp Relativo:** Usar biblioteca como `date-fns` ou implementar função `getTimeAgo` customizada. Atualizar a cada minuto (setInterval).

3. **Notification Context no Root:** NotificationProvider deve envolver App.tsx no nível mais alto para ser acessível em toda aplicação.

4. **Performance com Muitas Notificações:** Se lista passar de 100 notificações, considerar virtualização (react-window ou @tanstack/react-virtual).

5. **Badge Animation:** `animate-pulse` do Tailwind é suficiente para chamar atenção. Não exagerar em animações.

6. **Confirmação de Delete:** Sempre confirmar antes de deletar notificação para evitar ações acidentais.

---

## Testes e Aceitação

### Casos de Teste

**TC01 - Badge mostra contador correto**
- **Entrada:** 3 notificações não lidas
- **Saída esperada:** Badge no header mostra "3"
- **Verificação:** Badge visível, número correto

**TC02 - Marcar como lida atualiza badge**
- **Entrada:** Clicar "Marcar como lida" em notificação
- **Saída esperada:** Badge decrementa (3 → 2), notificação fica opaca
- **Verificação:** Badge atualiza instantaneamente

**TC03 - Marcar todas como lidas**
- **Entrada:** Clicar botão "Marcar todas como lidas"
- **Saída esperada:** Badge desaparece, todas notificações ficam opacas
- **Verificação:** unreadCount = 0

**TC04 - Filtro "Não lidas" funciona**
- **Entrada:** Selecionar tab "Não lidas"
- **Saída esperada:** Lista mostra apenas notificações com read: false
- **Verificação:** Notificações lidas não aparecem

**TC05 - Filtro por prioridade**
- **Entrada:** Selecionar "Crítica" no select de prioridade
- **Saída esperada:** Apenas notificações críticas (vermelhas) aparecem
- **Verificação:** Filtro funciona, outras prioridades ocultas

**TC06 - Ação "Ir para" navega**
- **Entrada:** Clicar botão "Ver Relatório" em notificação
- **Saída esperada:** Navega para URL especificada (ex: /dashboard/queue), notificação marcada como lida
- **Verificação:** Navegação correta, badge atualiza

**TC07 - Deletar notificação**
- **Entrada:** Clicar ícone de lixeira, confirmar
- **Saída esperada:** Notificação desaparece da lista, badge atualiza se era não lida
- **Verificação:** Notificação removida permanentemente

**TC08 - Toast aparece para crítica**
- **Entrada:** Adicionar notificação crítica via context
- **Saída esperada:** Toast aparece no top-right, auto-dismiss após 5s
- **Verificação:** Toast visível, mensagem correta, desaparece automaticamente

**TC09 - Empty state quando sem notificações**
- **Entrada:** Deletar todas notificações
- **Saída esperada:** Mensagem "Nenhuma notificação" com ícone
- **Verificação:** UI amigável, não mostra lista vazia

**TC10 - Dark mode aplicado**
- **Entrada:** Toggle dark mode
- **Saída esperada:** Cards invertem cores, texto legível, badges contraste adequado
- **Verificação:** Todas cores adaptam corretamente

### Critérios de Aceitação

✅ **Essenciais:**
1. Centro de notificações lista todas notificações ordenadas (crítica > média > baixa)
2. Badge no header mostra contador de não lidas
3. Marcar como lida atualiza badge e opacidade do card
4. Filtros (não lidas, prioridade, solução) funcionam
5. Toast aparece automaticamente para notificações críticas

✅ **Desejáveis:**
6. Botão "Ir para" navega para contexto correto
7. Deletar notificação com confirmação
8. Performance: 100+ notificações renderizam < 500ms
9. Dark mode completo e polido
10. Empty states amigáveis

### Comandos Reproduzíveis

```bash
# 1. Desenvolvimento
cd src/dashboard
npm run dev

# 2. Acessar centro de notificações
# http://localhost:5173/dashboard/notifications

# 3. Testar badge no header
# Verificar que badge mostra número de não lidas

# 4. Testar marcar como lida
# Clicar em "Marcar como lida", verificar badge decrementa

# 5. Testar filtros
# Selecionar "Não lidas", "Crítica", verificar lista filtra

# 6. Testar toast (se implementado geração aleatória)
# Aguardar 60s, verificar se toast aparece para crítica

# 7. Testar dark mode
# Toggle tema, verificar cores de prioridade adaptam

# 8. Testar responsividade
# DevTools → Device Toolbar → iPhone SE (375px)
# Verificar cards empilham, badges visíveis

# 9. Medir performance
# React DevTools Profiler
# Renderizar 100 notificações, verificar tempo < 500ms

# 10. Build e preview
npm run build
npm run preview
```

---

## Riscos e Plano de Rollback

### Riscos

1. **R01 - Badge não atualiza em tempo real**
   - **Probabilidade:** Baixa
   - **Impacto:** Alto (UX crítico)
   - **Mitigação:** Usar Context API corretamente, garantir que Provider envolve App
   - **Rollback:** Badge estático, atualiza apenas ao recarregar página

2. **R02 - Muitas notificações (100+) causam lag**
   - **Probabilidade:** Média
   - **Impacto:** Médio
   - **Mitigação:** Virtualização com react-window, paginação, limitar histórico
   - **Rollback:** Limitar a 50 notificações mais recentes, botão "Carregar mais"

3. **R03 - Toasts simultâneos sobrecarregam UI**
   - **Probabilidade:** Média (se múltiplas críticas chegam)
   - **Impacto:** Médio (UX ruim)
   - **Mitigação:** Fila de toasts (max 3 simultâneos), agrupar notificações similares
   - **Rollback:** Desabilitar toasts, usar apenas badge

4. **R04 - Context re-renderiza componentes desnecessariamente**
   - **Probabilidade:** Média
   - **Impacto:** Médio (performance)
   - **Mitigação:** Usar React.memo, useMemo para selectors, dividir context se necessário
   - **Rollback:** Estado local em vez de context, props drilling

5. **R05 - Integração com Header existente quebra layout**
   - **Probabilidade:** Baixa
   - **Impacto:** Alto
   - **Mitigação:** Testar em múltiplas resoluções, CSS isolado com classes específicas
   - **Rollback:** Badge em sidebar em vez de header, ou página standalone sem badge

### Plano de Rollback

**Se Context causar problemas:**
- Usar estado local na página de notificações apenas
- Badge consulta API/service diretamente (sem context)

**Se Toasts não funcionarem:**
- Remover sistema de toasts
- Notificações críticas aparecem apenas no centro de notificações

**Se Performance for crítica:**
- Limitar a 20-30 notificações mais recentes
- Adicionar paginação ou "Carregar mais"
- Remover geração aleatória (apenas dados iniciais mockados)

**Se Badge não funcionar no Header:**
- Badge apenas na página de notificações
- Ou implementar refresh manual (botão "Atualizar")

---

## Referências

### 1. Artefatos do projeto

- `src/dashboard/src/components/Header.tsx` — Header para adicionar NotificationBadge
- `src/dashboard/src/components/admin/Toast.tsx` — Toast existente (verificar reutilização)
- `src/dashboard/src/contexts/ThemeContext.tsx` — Template para NotificationContext
- `docs/atlas/projeto/Plataforma de Gestão para o CiaPrime.md` — Especificação do módulo

### 2. Exemplos

- `src/dashboard/src/contexts/ThemeContext.tsx` — Pattern de Context API
- `PRPs/crud-admin-dashboard-ciaprime.md` — Padrão de filtros e listas

### 3. Fontes externas

- **React Hot Toast**: https://react-hot-toast.com/ - Biblioteca de toasts lightweight
- **Design Guidelines for Better Notifications UX**: https://www.smashingmagazine.com/2025/07/design-guidelines-better-notifications-ux/ - UX principles
- **Notification Priority Levels**: https://ux.stackexchange.com/questions/118689/notification-priority-levels - Design de prioridades
- **In-App Notification Design**: https://www.magicbell.com/blog/in-app-notification-design - Inbox patterns
- **Tailwind CSS Notifications**: https://tailwindcss.com/plus/ui-blocks/application-ui/overlays/notifications - Componentes de referência

---

## Checklist de Execução

### Setup

- [x] Criar diretório: `src/components/notifications/`
- [x] Criar diretório: `src/pages/Dashboard/NotificationsPage/`
- [x] Criar arquivo: `src/types/notifications.ts`
- [x] Criar arquivo: `src/hooks/useNotifications.ts`

### Service e Context

- [x] Criar `src/services/mockNotifications.ts`
  - [x] Implementar MOCK_NOTIFICATIONS array (10+ notificações variadas)
  - [x] Implementar função `getNotifications()`
  - [x] Implementar função `generateRandomNotification()`
- [x] Criar `src/contexts/NotificationContext.tsx`
  - [x] State: notifications[], unreadCount
  - [x] Funções: markAsRead, markAllAsRead, deleteNotification, addNotification
  - [x] useEffect para carregar notificações iniciais
  - [x] (Opcional) setInterval para geração aleatória (demo)
- [x] Criar hook `src/hooks/useNotifications.ts`
  - [x] Exportar função que usa useContext(NotificationContext)
  - [x] Lançar erro se usado fora do Provider
- [x] Envolver App.tsx com NotificationProvider

### Componentes Base

- [x] Criar `src/components/notifications/NotificationCard.tsx`
  - [x] Props: notification (Notification type)
  - [x] Renderizar ícone baseado em prioridade (AlertCircle/AlertTriangle/Info)
  - [x] Exibir timestamp relativo (função getTimeAgo)
  - [x] Botão "Marcar como lida" (se !read)
  - [x] Botão ação customizada (se actionLabel existe)
  - [x] Botão deletar (Trash2 icon)
  - [x] Aplicar cores por prioridade (vermelho/amarelo/azul)
  - [x] Aplicar opacidade se read: true
  - [x] Dark mode classes
- [x] Criar `src/components/notifications/NotificationList.tsx`
  - [x] Props: notifications array, empty state message
  - [x] Mapear notifications para NotificationCard
  - [x] Empty state: ícone + mensagem se array vazio
- [x] Criar `src/components/notifications/NotificationBadge.tsx`
  - [x] Usar useNotifications hook
  - [x] Renderizar badge circular vermelho se unreadCount > 0
  - [x] Mostrar número (ou "9+" se > 9)
  - [x] animate-pulse do Tailwind
- [x] Criar `src/components/notifications/NotificationFilters.tsx`
  - [x] Tabs: "Todas", "Não lidas"
  - [x] Select: Prioridade (Todas, Crítica, Média, Baixa)
  - [x] Select: Solução origem (Todas + 7 soluções)
  - [x] State local: selectedTab, selectedPriority, selectedSource
  - [x] Props onChange para callbacks

### Página Principal

- [x] Criar `src/pages/Dashboard/NotificationsPage.tsx`
  - [x] Usar useNotifications hook
  - [x] Header da página: título "Notificações" + botão "Marcar todas como lidas"
  - [x] Componente NotificationFilters
  - [x] Lógica de filtro: aplicar filtros sobre notifications array
  - [x] Componente NotificationList com notifications filtradas
  - [x] Ordenação: prioridade DESC, timestamp DESC

### Integração com Projeto

- [x] Atualizar `src/app/App.tsx`
  - [x] Importar NotificationProvider e envolver Routes
  - [x] Adicionar rota: `<Route path="/dashboard/notifications" element={<NotificationsPage />} />`
- [x] Atualizar `src/components/Header.tsx`
  - [x] Importar Bell (lucide-react) e NotificationBadge
  - [x] Adicionar Link com ícone Bell e NotificationBadge
  - [x] Posicionar no header (right side geralmente)

### Sistema de Toasts (Opcional mas Recomendado)

- [x] Verificar se Toast.tsx existe em `src/components/admin/`
  - [x] Se sim: adaptar para receber priority e exibir cor correta
  - [x] Se não: criar `src/components/notifications/NotificationToast.tsx`
- [x] Em NotificationContext, ao adicionar notificação crítica:
  - [x] Disparar toast automaticamente (usar biblioteca ou componente Toast)
  - [x] Passar mensagem e tipo (error/warning)
  - [x] Auto-dismiss após 5s
- [x] Implementar fila de toasts (max 3 simultâneos)

### Dark Mode

- [x] Aplicar classes dark: em NotificationCard (backgrounds, borders, text)
- [x] Aplicar classes dark: em NotificationList
- [x] Aplicar classes dark: em NotificationBadge
- [x] Aplicar classes dark: em NotificationFilters
- [x] Testar cores de prioridade em dark mode (vermelho/amarelo/azul ainda legíveis)

### Testes

- [x] Testar badge aparece no header com contador correto
- [x] Testar clicar em badge navega para /dashboard/notifications
- [x] Testar marcar notificação como lida atualiza badge
- [x] Testar botão "Marcar todas como lidas" zera badge
- [x] Testar deletar notificação remove da lista e atualiza badge
- [x] Testar filtro "Não lidas" mostra apenas não lidas
- [x] Testar filtro por prioridade (Crítica, Média, Baixa)
- [x] Testar filtro por solução origem
- [x] Testar botão ação "Ir para" navega para URL correta
- [x] Testar toast aparece para notificação crítica (se implementado)
- [x] Testar dark mode em todos componentes de notificação
- [x] Testar responsividade mobile (375px) - cards empilham
- [-] Testar performance com 100+ notificações (criar mock grande)

### Documentação

- [-] Adicionar JSDoc em NotificationContext
- [-] Adicionar JSDoc em useNotifications hook
- [-] Criar `src/components/notifications/README.md`
  - [-] Explicar uso de cada componente
  - [-] Exemplo de código para adicionar notificação
  - [-] Exemplo de integração com outras páginas
- [-] Documentar tipos em notifications.ts

---

**Nível de confiança: 4/5 — justificativa: Context API bem estabelecido, padrões de notificação consolidados na indústria, componentes similares já existem no projeto; risco mitigável está em performance com muitas notificações e integração com Header existente sem quebrar layout.**
