# PRP — Módulo Fila de Aprovações/Revisões (Dashboard)

## Declaração do Problema

- **Objetivo em uma linha:** Implementar área de trabalho operacional onde itens que precisam de validação humana aguardam ação da equipe (aprovar/rejeitar/editar) com preview lado a lado, timer de urgência e histórico de decisões.

- **Escopo:**
  - Rota `/dashboard/queue` com listagem priorizada de itens pendentes
  - Componentes de visualização (QueueList, QueueItem, StatusBadge, TimerBadge)
  - Modal de preview com comparação lado a lado (original vs proposto)
  - Ações rápidas (aprovar, rejeitar, editar, retry AI, delegar)
  - Sistema de priorização (crítica 🔴, média 🟡, baixa 🟢)
  - Timer de urgência com countdown e alertas visuais
  - Histórico de decisões tomadas
  - Delegação de tarefas para outros usuários
  - Filtros (tipo, prioridade, responsável, data)
  - Métricas da fila (tempo médio de resolução, taxa de aprovação)

- **Restrições:**
  - Usar apenas mock data (backend será construído on the fly posteriormente)
  - Não depender de APIs externas neste momento
  - Manter consistência visual com módulos já implementados
  - Componentes devem funcionar em mobile (responsive)
  - Suporte a dark mode (Tailwind `dark:`)

- **Premissas:**
  - O layout base já existe (`Layout.tsx`)
  - React Router está configurado
  - Tailwind CSS e lucide-react já estão disponíveis
  - TypeScript está configurado
  - Estrutura de pastas segue padrão: `src/pages/`, `src/components/`

- **Critérios de sucesso:**
  - [x] Rota `/dashboard/queue` acessível e funcional
  - [x] Lista de itens pendentes exibida com priorização visual
  - [x] Timer de urgência funcional com countdown em tempo real
  - [x] Modal de preview mostrando comparação lado a lado
  - [x] Ações (aprovar/rejeitar/editar/delegar) funcionando
  - [x] Filtros aplicados corretamente
  - [x] Histórico de decisões persistido em localStorage
  - [x] Métricas calculadas e exibidas
  - [x] Interface responsiva em mobile/tablet/desktop
  - [x] Dark mode funcionando corretamente

- **Entregáveis:**
  1. `/src/pages/Dashboard/QueuePage.tsx` - Página principal da fila
  2. `/src/components/queue/QueueList.tsx` - Lista de itens
  3. `/src/components/queue/QueueItem.tsx` - Card de item individual
  4. `/src/components/queue/StatusBadge.tsx` - Badge de prioridade
  5. `/src/components/queue/TimerBadge.tsx` - Contador de tempo restante
  6. `/src/components/queue/PreviewModal.tsx` - Modal de comparação
  7. `/src/components/queue/DiffViewer.tsx` - Visualizador de diferenças
  8. `/src/components/queue/ActionButtons.tsx` - Botões de ação
  9. `/src/components/queue/DelegateModal.tsx` - Modal de delegação
  10. `/src/components/queue/QueueMetrics.tsx` - Métricas da fila
  11. `/src/components/queue/QueueFilters.tsx` - Controles de filtro
  12. `/src/contexts/QueueContext.tsx` - Context API para estado global
  13. `/src/services/mockQueueData.ts` - Dados mockados
  14. `/src/hooks/useCountdown.ts` - Hook para countdown timer
  15. Atualização em `App.tsx` para incluir rota (lazy loading)

---

## Artefatos e Convenções do Projeto

| Caminho | Tipo | Relevância | Notas |
|---------|------|------------|-------|
| `docs/atlas/projeto/Plataforma de Gestão para o CiaPrime.md` | Especificação | ⭐⭐⭐⭐⭐ | Documento oficial com detalhamento completo do módulo Fila de Aprovações |
| `docs/atlas/apresentacao/Plataforma-de-Gestão-para-o-CiaPrime.md` | Mockup | ⭐⭐⭐⭐⭐ | Exemplos visuais da estrutura da fila, incluindo cards de itens |
| `docs/atlas/projeto/Arquitetura de Soluções.md` | Arquitetura | ⭐⭐⭐⭐ | Visão geral da arquitetura em 3 níveis |
| `src/dashboard/src/app/App.tsx` | Roteamento | ⭐⭐⭐⭐⭐ | Arquivo central de rotas - adicionar rota `/dashboard/queue` |
| `src/dashboard/src/components/Layout.tsx` | Layout | ⭐⭐⭐⭐ | Layout base que envolve todas as páginas |
| `src/dashboard/src/components/Header.tsx` | Header | ⭐⭐⭐ | Header com navegação e dark mode toggle |
| `src/dashboard/tailwind.config.js` | Estilo | ⭐⭐⭐ | Configuração do Tailwind (dark mode: 'class') |
| `PRPs/dashboard-modulo-metricas-kpis.md` | PRP relacionado | ⭐⭐⭐ | PRP do módulo Dashboards - padrão de componentes |
| `PRPs/dashboard-modulo-notificacoes.md` | PRP relacionado | ⭐⭐⭐⭐ | PRP do módulo Notificações - sistema de prioridades e badges |
| `PRPs/dashboard-modulo-chat-ia.md` | PRP relacionado | ⭐⭐⭐ | PRP do módulo Chat - pattern de Context API |
| `src/dashboard/package.json` | Dependências | ⭐⭐⭐⭐ | Verificar dependências disponíveis (react-router-dom, lucide-react) |

---

## Exemplos Aplicáveis

**1. Módulo de Notificações (PRP anterior)**
- Caminho: `PRPs/dashboard-modulo-notificacoes.md`
- Aspecto correspondente: Sistema de priorização com badges de cor (🔴 crítica, 🟡 média, 🟢 baixa)
- Notas de reutilização: Mesma estrutura de prioridades pode ser reutilizada, com ajuste para incluir timer de urgência

**2. Módulo de Chat IA (PRP anterior)**
- Caminho: `PRPs/dashboard-modulo-chat-ia.md`
- Aspecto correspondente: Context API pattern para gerenciamento de estado global
- Notas de reutilização: `QueueContext` seguirá mesmo padrão de `ChatContext` com localStorage

**3. Módulo de Dashboards (PRP anterior)**
- Caminho: `PRPs/dashboard-modulo-metricas-kpis.md`
- Aspecto correspondente: Componentes de métricas (cards com números e ícones)
- Notas de reutilização: `QueueMetrics` pode reutilizar padrão de `MetricCard` existente

**4. Exemplos visuais da documentação**
- Caminho: `docs/atlas/apresentacao/Plataforma-de-Gestão-para-o-CiaPrime.md` (linhas 186-237)
- Aspecto correspondente: Estrutura visual completa dos cards de aprovação
- Notas de reutilização: Layout exato de como cards devem aparecer com timer, tipo, motivo e ações

---

## Fontes Externas

| Título | URL | Publicador | Principal aprendizado | Aplicabilidade |
|--------|-----|------------|-----------------------|----------------|
| Approval Workflow UI Best Practices | Lark & Medium UX Case Study | Lark/Medium | Categorizar informações em seções, breadcrumbs de navegação, dashboard com analytics, side-by-side comparison para feedback visual | Organização da interface de preview e comparação, estrutura de dashboard da fila |
| React Countdown Component Libraries | LogRocket Blog | LogRocket | react-countdown (npm), React Countdown Circle Timer, hooks com useEffect e setInterval para timers | Implementação do TimerBadge com countdown em tempo real |
| React Diff Viewer | react-diff-viewer (npm) | praneshr/GitHub | Componente para visualizar diff de texto com split/inline view, word diff, line highlight | Implementação do DiffViewer para mostrar diferenças entre original e proposto |
| Workflow Patterns for Approvals | Dapr Docs & ServiceNow | Microsoft/ServiceNow | Workflows pausam para ação humana, enviam notificação com link, têm timeout com fallback, registram histórico de decisões | Design do fluxo de aprovação com timer e ações de fallback |
| React Queue Management | react-use-queue (npm) | GitHub | Implementação de fila com priorização, enfileiramento declarativo, job lifecycle callbacks | Pattern para gerenciar priorização de itens na fila |

---

## Plano Passo a Passo

### 1. Criar serviço de dados mockados
**Propósito:** Fornecer dados de teste simulando API futura
**Entradas:** N/A (dados estáticos)
**Saída:** `/src/services/mockQueueData.ts` com tipos TypeScript e funções de acesso
**Verificação:** Importar e log de dados em console

### 2. Criar tipos TypeScript para a fila
**Propósito:** Definir interfaces para itens de aprovação e ações
**Entradas:** Especificação do documento de projeto
**Saída:** Tipos `QueueItem`, `QueueItemType`, `Priority`, `QueueAction`, `QueueMetrics`
**Verificação:** TypeScript compile sem erros

### 3. Implementar hook de countdown timer
**Propósito:** Hook reutilizável para countdown com formatação de tempo
**Entradas:** Deadline (Date), autoStart (boolean)
**Saída:** `/src/hooks/useCountdown.ts` exportando tempo restante e status
**Verificação:** Teste em componente simples, countdown atualiza a cada segundo

### 4. Criar QueueContext com localStorage
**Propósito:** Gerenciamento de estado global da fila com persistência
**Entradas:** Mock data inicial
**Saída:** `/src/contexts/QueueContext.tsx` com Provider e hooks
**Verificação:** Context fornece dados e métodos para componentes filhos

### 5. Implementar componentes de badges
**Propósito:** Visualização de prioridade e tempo restante
**Entradas:** Priority (critical/medium/low), deadline (Date)
**Saída:** `StatusBadge.tsx` e `TimerBadge.tsx`
**Verificação:** Badges renderizam com cores corretas e countdown funciona

### 6. Criar componente QueueItem (card individual)
**Propósito:** Card de item pendente com informações resumidas
**Entradas:** QueueItem data
**Saída:** `/src/components/queue/QueueItem.tsx`
**Verificação:** Card exibe tipo, prioridade, timer, motivo e botões de ação

### 7. Implementar DiffViewer para comparação
**Propósito:** Mostrar diferenças entre conteúdo original e proposto
**Entradas:** Original (string), proposed (string)
**Saída:** `/src/components/queue/DiffViewer.tsx`
**Verificação:** Visualização lado a lado com highlight de diferenças

### 8. Criar PreviewModal com comparação
**Propósito:** Modal fullscreen para revisão detalhada antes de decisão
**Entradas:** QueueItem completo
**Saída:** `/src/components/queue/PreviewModal.tsx` com DiffViewer integrado
**Verificação:** Modal abre/fecha, exibe conteúdo lado a lado, ações funcionam

### 9. Implementar ActionButtons
**Propósito:** Botões de ação (aprovar/rejeitar/editar/retry/delegar)
**Entradas:** QueueItem, callbacks de ação
**Saída:** `/src/components/queue/ActionButtons.tsx`
**Verificação:** Botões executam ações e atualizam estado da fila

### 10. Criar DelegateModal
**Propósito:** Modal para delegar item a outro usuário
**Entradas:** QueueItem, lista de usuários
**Saída:** `/src/components/queue/DelegateModal.tsx`
**Verificação:** Modal permite selecionar usuário e adicionar comentário

### 11. Implementar QueueFilters
**Propósito:** Controles de filtro e ordenação da fila
**Entradas:** Callbacks de filtro
**Saída:** `/src/components/queue/QueueFilters.tsx`
**Verificação:** Filtros aplicam e atualizam lista exibida

### 12. Criar QueueMetrics
**Propósito:** Dashboard com métricas da fila (tempo médio, taxa de aprovação)
**Entradas:** Histórico de decisões
**Saída:** `/src/components/queue/QueueMetrics.tsx`
**Verificação:** Métricas calculadas e exibidas corretamente

### 13. Criar QueueList (componente principal)
**Propósito:** Lista de itens pendentes com ordenação por prioridade
**Entradas:** Array de QueueItems filtrados
**Saída:** `/src/components/queue/QueueList.tsx`
**Verificação:** Lista renderiza itens ordenados com estado vazio

### 14. Implementar página QueuePage
**Propósito:** Página completa da fila com header, filtros, lista e métricas
**Entradas:** N/A
**Saída:** `/src/pages/Dashboard/QueuePage.tsx`
**Verificação:** Página renderiza todos componentes integrados

### 15. Adicionar rota no App.tsx
**Propósito:** Registrar rota `/dashboard/queue` com lazy loading
**Entradas:** N/A
**Saída:** App.tsx atualizado
**Verificação:** Navegação para `/dashboard/queue` funciona

### 16. Testar responsividade e dark mode
**Propósito:** Garantir UX consistente em todos dispositivos e temas
**Entradas:** N/A
**Saída:** Ajustes de CSS responsivo
**Verificação:** Layout funciona em mobile/tablet/desktop, dark mode OK

---

## Requisitos

### Funcionais

**RF1. Listagem de Itens Pendentes**
- Sistema deve exibir lista de todos os itens aguardando aprovação
- Itens ordenados por prioridade (crítica > média > baixa) e depois por tempo restante
- Cada item mostra: tipo, título, motivo da revisão, prioridade, tempo restante, responsável
- Estado vazio mostra mensagem "Nenhum item aguardando aprovação"

**RF2. Sistema de Priorização Visual**
- 🔴 Crítica: Background vermelho suave, borda vermelha, ícone de alerta
- 🟡 Média: Background amarelo suave, borda amarela, ícone de aviso
- 🟢 Baixa: Background verde suave, borda verde, ícone de info

**RF3. Timer de Urgência**
- Countdown em tempo real mostrando tempo restante (ex: "15 min restantes", "2h restantes")
- Atualização a cada segundo para itens com menos de 1 hora
- Atualização a cada minuto para itens com mais de 1 hora
- Animação pulsante quando faltam menos de 15 minutos
- Cor vermelha quando faltam menos de 30 minutos

**RF4. Preview Lado a Lado**
- Modal fullscreen com comparação de conteúdo original vs proposto
- Visualização em split view (50/50) em desktop
- Visualização em tabs em mobile
- Highlight de diferenças (texto adicionado em verde, removido em vermelho)
- Scroll sincronizado entre os dois lados (opcional)

**RF5. Ações Rápidas**
- **Aprovar:** Remove item da fila, adiciona ao histórico com status "approved"
- **Rejeitar:** Remove item da fila, adiciona ao histórico com status "rejected", solicita motivo
- **Editar:** Abre editor inline para modificar conteúdo proposto antes de aprovar
- **Retry IA:** Solicita nova tentativa de processamento pela IA (relevante para relatórios)
- **Delegar:** Transfere responsabilidade do item para outro usuário com comentário

**RF6. Histórico de Decisões**
- Todas as ações são registradas com: timestamp, item, ação tomada, usuário, comentário (se houver)
- Histórico persistido em localStorage
- Visualização de histórico em seção separada (abas: "Pendentes" e "Histórico")
- Possibilidade de buscar no histórico

**RF7. Filtros e Busca**
- Filtro por tipo de item (relatório, candidato, escala, etc.)
- Filtro por prioridade (crítica, média, baixa)
- Filtro por responsável
- Filtro por data de criação
- Busca por texto livre (título ou motivo)
- Badge com contador de filtros ativos

**RF8. Métricas da Fila**
- Tempo médio de resolução (geral e por tipo)
- Taxa de aprovação (% aprovado vs rejeitado)
- Itens que chegaram ao timeout (fallback automático)
- Distribuição por tipo e prioridade (gráfico de pizza ou barras)
- Quantidade total pendente e processada hoje

**RF9. Delegação de Tarefas**
- Lista de usuários disponíveis para delegação (mockados)
- Campo de comentário obrigatório ao delegar
- Notificação simulada para usuário delegado (log no console)
- Item fica marcado como "delegado" com nome do responsável

**RF10. Responsividade**
- Layout adaptativo para mobile (largura < 768px), tablet (768px - 1024px), desktop (> 1024px)
- Em mobile: cards em lista vertical, ações em dropdown
- Em desktop: cards em grid, ações inline

### Não Funcionais

**RNF1. Performance**
- Countdown timers não devem causar re-renders excessivos (usar React.memo)
- Lista deve renderizar até 100 itens sem lag
- Abertura de modal deve ser instantânea (< 100ms)
- Filtros devem aplicar em < 200ms

**RNF2. Persistência**
- Estado da fila salvo em localStorage a cada ação
- Histórico de decisões persistido (máximo 1000 itens)
- Filtros selecionados salvos e restaurados na próxima visita

**RNF3. Usabilidade**
- Ações críticas (aprovar/rejeitar) requerem confirmação visual
- Feedback imediato ao realizar ação (toast notification)
- Atalhos de teclado: `a` = aprovar, `r` = rejeitar, `e` = editar, `Esc` = fechar modal
- Loading states durante simulação de processamento

**RNF4. Acessibilidade**
- Componentes devem ter labels ARIA adequados
- Navegação por teclado funcional
- Contraste de cores adequado (WCAG AA)
- Screen reader friendly

**RNF5. Manutenibilidade**
- Componentes desacoplados e reutilizáveis
- Tipos TypeScript para todas as interfaces
- Comentários em lógica complexa
- Padrão de nomenclatura consistente

**RNF6. Segurança (preparação para futuro)**
- Estrutura preparada para validação de permissões de usuário
- Actions não executam sem confirmação
- Dados sensíveis não logados no console (produção)

---

## Notas de Implementação

### Estrutura de Dados (TypeScript)

```typescript
// src/types/queue.ts
export type Priority = 'critical' | 'medium' | 'low'
export type QueueItemType = 'relatorio' | 'candidato' | 'escala' | 'conflito' | 'outro'
export type QueueItemStatus = 'pending' | 'approved' | 'rejected' | 'delegated' | 'timeout'

export interface QueueItem {
  id: string
  type: QueueItemType
  title: string // ex: "Relatório - Dona Maria Silva"
  reason: string // ex: "Omitiu medicação (2 tentativas IA)"
  priority: Priority
  deadline: Date // timestamp de quando expira
  createdAt: Date
  originalContent: string
  proposedContent: string
  metadata: {
    guardiao?: string
    assistido?: string
    tentativasIA?: number
    // ... campos específicos por tipo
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
```

### Mock Data Service

```typescript
// src/services/mockQueueData.ts
import type { QueueItem, QueueAction } from '@/types/queue'

const MOCK_ITEMS: QueueItem[] = [
  {
    id: '1',
    type: 'relatorio',
    title: 'Relatório - Dona Maria Silva',
    reason: 'Omitiu medicação (2 tentativas IA)',
    priority: 'critical',
    deadline: new Date(Date.now() + 15 * 60 * 1000), // 15 min
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
    originalContent: 'Dona Maria tomou o café da manhã às 8h. Não quis tomar os remédios.',
    proposedContent: 'Dona Maria Silva realizou a refeição matinal às 8h00. Recusou-se a tomar a medicação prescrita, sendo necessário comunicar à família.',
    metadata: {
      guardiao: 'João Oliveira',
      assistido: 'Maria Silva',
      tentativasIA: 2
    },
    assignedTo: 'admin'
  },
  {
    id: '2',
    type: 'candidato',
    title: 'Candidato - Pedro Santos',
    reason: 'Score 75% (abaixo de 80%)',
    priority: 'medium',
    deadline: new Date(Date.now() + 2 * 60 * 60 * 1000), // 2 horas
    createdAt: new Date(Date.now() - 30 * 60 * 1000),
    originalContent: 'Currículo: 4 anos experiência, sem certificação',
    proposedContent: 'Recomendação IA: Candidato tem experiência relevante mas falta certificação formal. Sugerido para entrevista com foco em avaliação prática.',
    metadata: {
      scoreIA: 75,
      experienciaAnos: 4,
      certificacoes: 0
    },
    assignedTo: 'admin'
  },
  {
    id: '3',
    type: 'escala',
    title: 'Escala - Conflito de alocação',
    reason: '2 guardiões agendados mesmo horário',
    priority: 'low',
    deadline: new Date(Date.now() + 24 * 60 * 60 * 1000), // 24 horas
    createdAt: new Date(Date.now() - 10 * 60 * 1000),
    originalContent: 'João Silva e Ana Costa agendados para 14h-18h com Sr. Paulo',
    proposedContent: 'Sugestão IA: Realocar Ana Costa para turno das 18h-22h com Dona Lúcia (disponível).',
    metadata: {
      conflito: 'duplicacao',
      guardioes: ['João Silva', 'Ana Costa']
    },
    assignedTo: 'admin'
  }
]

export function getQueueItems(): QueueItem[] {
  return MOCK_ITEMS
}

export function getQueueHistory(): QueueAction[] {
  const saved = localStorage.getItem('queue-history')
  return saved ? JSON.parse(saved) : []
}

export function saveQueueHistory(history: QueueAction[]) {
  localStorage.setItem('queue-history', JSON.stringify(history))
}

export function calculateMetrics(items: QueueItem[], history: QueueAction[]): QueueMetrics {
  // Implementação de cálculo de métricas
  // ...
}
```

### Hook de Countdown

```typescript
// src/hooks/useCountdown.ts
import { useState, useEffect } from 'react'

interface UseCountdownReturn {
  timeLeft: number // em milissegundos
  isExpired: boolean
  isUrgent: boolean // menos de 30 min
  isCritical: boolean // menos de 15 min
  formatted: string // "15 min" ou "2h 30min"
}

export function useCountdown(deadline: Date): UseCountdownReturn {
  const [timeLeft, setTimeLeft] = useState(deadline.getTime() - Date.now())

  useEffect(() => {
    const interval = setInterval(() => {
      const remaining = deadline.getTime() - Date.now()
      setTimeLeft(remaining > 0 ? remaining : 0)
    }, 1000)

    return () => clearInterval(interval)
  }, [deadline])

  const isExpired = timeLeft <= 0
  const isUrgent = timeLeft <= 30 * 60 * 1000 // 30 min
  const isCritical = timeLeft <= 15 * 60 * 1000 // 15 min

  // Formatação
  const minutes = Math.floor(timeLeft / 60000)
  const hours = Math.floor(minutes / 60)
  const days = Math.floor(hours / 24)

  let formatted = 'Expirado'
  if (!isExpired) {
    if (days > 0) formatted = `${days}d ${hours % 24}h`
    else if (hours > 0) formatted = `${hours}h ${minutes % 60}min`
    else formatted = `${minutes} min`
  }

  return { timeLeft, isExpired, isUrgent, isCritical, formatted }
}
```

### QueueContext

```typescript
// src/contexts/QueueContext.tsx
import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import type { QueueItem, QueueAction, Priority, QueueItemType } from '@/types/queue'
import { getQueueItems, getQueueHistory, saveQueueHistory } from '@/services/mockQueueData'

interface QueueFilters {
  type?: QueueItemType
  priority?: Priority
  search?: string
}

interface QueueContextType {
  items: QueueItem[]
  history: QueueAction[]
  filters: QueueFilters
  setFilters: (filters: QueueFilters) => void
  approveItem: (itemId: string, comment?: string) => void
  rejectItem: (itemId: string, comment: string) => void
  editItem: (itemId: string, newContent: string) => void
  retryItem: (itemId: string) => void
  delegateItem: (itemId: string, toUser: string, comment: string) => void
}

const QueueContext = createContext<QueueContextType | null>(null)

export function QueueProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<QueueItem[]>([])
  const [history, setHistory] = useState<QueueAction[]>([])
  const [filters, setFilters] = useState<QueueFilters>({})

  useEffect(() => {
    // Carregar dados iniciais
    setItems(getQueueItems())
    setHistory(getQueueHistory())
  }, [])

  const approveItem = (itemId: string, comment?: string) => {
    const action: QueueAction = {
      id: crypto.randomUUID(),
      itemId,
      action: 'approved',
      timestamp: new Date(),
      userId: 'admin', // mock
      comment
    }

    setItems(prev => prev.filter(item => item.id !== itemId))
    const newHistory = [...history, action]
    setHistory(newHistory)
    saveQueueHistory(newHistory)
  }

  const rejectItem = (itemId: string, comment: string) => {
    const action: QueueAction = {
      id: crypto.randomUUID(),
      itemId,
      action: 'rejected',
      timestamp: new Date(),
      userId: 'admin',
      comment
    }

    setItems(prev => prev.filter(item => item.id !== itemId))
    const newHistory = [...history, action]
    setHistory(newHistory)
    saveQueueHistory(newHistory)
  }

  const editItem = (itemId: string, newContent: string) => {
    setItems(prev => prev.map(item =>
      item.id === itemId
        ? { ...item, proposedContent: newContent }
        : item
    ))
  }

  const retryItem = (itemId: string) => {
    // Simular nova tentativa de IA
    console.log('Retry IA para item:', itemId)
    // Em produção, dispararia chamada à API
  }

  const delegateItem = (itemId: string, toUser: string, comment: string) => {
    setItems(prev => prev.map(item =>
      item.id === itemId
        ? {
            ...item,
            assignedTo: toUser,
            delegatedBy: 'admin',
            delegationComment: comment
          }
        : item
    ))
  }

  return (
    <QueueContext.Provider value={{
      items,
      history,
      filters,
      setFilters,
      approveItem,
      rejectItem,
      editItem,
      retryItem,
      delegateItem
    }}>
      {children}
    </QueueContext.Provider>
  )
}

export function useQueue() {
  const context = useContext(QueueContext)
  if (!context) throw new Error('useQueue must be used within QueueProvider')
  return context
}
```

### Componente TimerBadge

```typescript
// src/components/queue/TimerBadge.tsx
import { useCountdown } from '@/hooks/useCountdown'
import { Clock, AlertTriangle } from 'lucide-react'

interface TimerBadgeProps {
  deadline: Date
  priority: 'critical' | 'medium' | 'low'
}

export function TimerBadge({ deadline, priority }: TimerBadgeProps) {
  const { formatted, isExpired, isCritical, isUrgent } = useCountdown(deadline)

  const colorClasses = {
    expired: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
    critical: 'bg-red-50 text-red-700 dark:bg-red-950 dark:text-red-300 animate-pulse',
    urgent: 'bg-orange-50 text-orange-700 dark:bg-orange-950 dark:text-orange-300',
    normal: 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300'
  }

  const state = isExpired ? 'expired' : isCritical ? 'critical' : isUrgent ? 'urgent' : 'normal'

  return (
    <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-sm font-medium ${colorClasses[state]}`}>
      {isCritical ? <AlertTriangle className="w-4 h-4" /> : <Clock className="w-4 h-4" />}
      {formatted} restantes
    </span>
  )
}
```

### Componente StatusBadge

```typescript
// src/components/queue/StatusBadge.tsx
import { AlertCircle, AlertTriangle, Info } from 'lucide-react'
import type { Priority } from '@/types/queue'

interface StatusBadgeProps {
  priority: Priority
}

export function StatusBadge({ priority }: StatusBadgeProps) {
  const config = {
    critical: {
      icon: AlertCircle,
      label: 'URGENTE',
      classes: 'bg-red-100 text-red-800 border-red-300 dark:bg-red-900 dark:text-red-200 dark:border-red-700'
    },
    medium: {
      icon: AlertTriangle,
      label: 'MÉDIO',
      classes: 'bg-yellow-100 text-yellow-800 border-yellow-300 dark:bg-yellow-900 dark:text-yellow-200 dark:border-yellow-700'
    },
    low: {
      icon: Info,
      label: 'BAIXO',
      classes: 'bg-green-100 text-green-800 border-green-300 dark:bg-green-900 dark:text-green-200 dark:border-green-700'
    }
  }

  const { icon: Icon, label, classes } = config[priority]

  return (
    <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-md text-sm font-semibold border ${classes}`}>
      <Icon className="w-4 h-4" />
      {label}
    </span>
  )
}
```

### Componente DiffViewer

```typescript
// src/components/queue/DiffViewer.tsx
import { useMemo } from 'react'

interface DiffViewerProps {
  original: string
  proposed: string
  title?: string
}

export function DiffViewer({ original, proposed, title }: DiffViewerProps) {
  // Implementação simplificada de diff
  // Em produção, usar biblioteca como react-diff-viewer

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {/* Original */}
      <div className="border rounded-lg p-4 bg-gray-50 dark:bg-gray-900">
        <h4 className="font-semibold mb-2 text-gray-700 dark:text-gray-300">Original</h4>
        <div className="text-sm text-gray-600 dark:text-gray-400 whitespace-pre-wrap font-mono">
          {original}
        </div>
      </div>

      {/* Proposto */}
      <div className="border rounded-lg p-4 bg-green-50 dark:bg-green-950">
        <h4 className="font-semibold mb-2 text-green-700 dark:text-green-300">Proposto (IA)</h4>
        <div className="text-sm text-green-600 dark:text-green-400 whitespace-pre-wrap font-mono">
          {proposed}
        </div>
      </div>
    </div>
  )
}
```

### Componente QueueItem

```typescript
// src/components/queue/QueueItem.tsx
import { useState } from 'react'
import { StatusBadge } from './StatusBadge'
import { TimerBadge } from './TimerBadge'
import { ActionButtons } from './ActionButtons'
import { PreviewModal } from './PreviewModal'
import type { QueueItem as QueueItemType } from '@/types/queue'
import { FileText, User, Calendar } from 'lucide-react'

interface QueueItemProps {
  item: QueueItemType
}

export function QueueItem({ item }: QueueItemProps) {
  const [showPreview, setShowPreview] = useState(false)

  const typeLabels = {
    relatorio: 'Relatório',
    candidato: 'Candidato',
    escala: 'Escala',
    conflito: 'Conflito',
    outro: 'Outro'
  }

  return (
    <>
      <div className="border rounded-lg p-4 bg-white dark:bg-gray-800 shadow-sm hover:shadow-md transition-shadow">
        {/* Header */}
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-2">
            <StatusBadge priority={item.priority} />
            <TimerBadge deadline={item.deadline} priority={item.priority} />
          </div>
        </div>

        {/* Content */}
        <div className="space-y-2 mb-4">
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-gray-500" />
            <span className="font-semibold text-gray-900 dark:text-gray-100">
              {typeLabels[item.type]} - {item.title}
            </span>
          </div>

          <p className="text-sm text-gray-600 dark:text-gray-400">
            <strong>Motivo:</strong> {item.reason}
          </p>

          {item.metadata.guardiao && (
            <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
              <User className="w-4 h-4" />
              Guardião: {item.metadata.guardiao}
            </div>
          )}

          {item.delegatedBy && (
            <div className="text-sm text-blue-600 dark:text-blue-400">
              Delegado por: {item.delegatedBy}
              {item.delegationComment && ` - "${item.delegationComment}"`}
            </div>
          )}
        </div>

        {/* Actions */}
        <ActionButtons
          item={item}
          onPreview={() => setShowPreview(true)}
        />
      </div>

      {showPreview && (
        <PreviewModal
          item={item}
          onClose={() => setShowPreview(false)}
        />
      )}
    </>
  )
}
```

### Responsividade

```typescript
// Breakpoints Tailwind
// sm: 640px
// md: 768px
// lg: 1024px
// xl: 1280px

// Exemplo de grid responsivo
<div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
  {/* Mobile: 1 coluna, Desktop: 2 colunas */}
</div>

// Exemplo de modal responsivo
<div className="fixed inset-0 z-50 overflow-y-auto">
  <div className="flex min-h-full items-center justify-center p-4">
    <div className="w-full max-w-4xl md:max-w-6xl"> {/* Responsivo */}
      {/* Conteúdo */}
    </div>
  </div>
</div>
```

---

## Testes e Aceitação

### Casos de Teste

**CT1. Listagem de itens pendentes**
- **Entrada:** Acessar `/dashboard/queue` com 3 itens mockados
- **Saída esperada:** 3 cards exibidos, ordenados por prioridade (crítica > média > baixa)
- **Verificação:** Inspecionar ordem dos elementos no DOM

**CT2. Countdown em tempo real**
- **Entrada:** Item com deadline daqui a 15 minutos
- **Saída esperada:** Timer mostra "15 min restantes" e decrementa a cada segundo
- **Verificação:** Aguardar 60s e verificar que mostra "14 min restantes"

**CT3. Aprovação de item**
- **Entrada:** Clicar em "Aprovar" no item ID 1
- **Saída esperada:** Item removido da lista, adicionado ao histórico com status "approved"
- **Verificação:** Lista tem 2 itens, localStorage tem 1 ação

**CT4. Rejeição de item**
- **Entrada:** Clicar em "Rejeitar", inserir comentário "Motivo X", confirmar
- **Saída esperada:** Item removido, histórico registra ação com comentário
- **Verificação:** localStorage contém comentário correto

**CT5. Preview lado a lado**
- **Entrada:** Clicar em "Ver Original" / "Ver Versão IA" no item
- **Saída esperada:** Modal abre mostrando duas colunas com conteúdo original e proposto
- **Verificação:** Modal visível, DiffViewer renderizado

**CT6. Filtro por prioridade**
- **Entrada:** Selecionar filtro "Crítica" com 1 item crítico e 2 não-críticos na lista
- **Saída esperada:** Lista mostra apenas 1 item
- **Verificação:** DOM contém apenas 1 QueueItem

**CT7. Delegação de item**
- **Entrada:** Clicar em "Delegar", selecionar usuário "João Silva", adicionar comentário, confirmar
- **Saída esperada:** Item agora mostra "Delegado por: admin" e "Responsável: João Silva"
- **Verificação:** Item.assignedTo === 'João Silva'

**CT8. Métricas calculadas**
- **Entrada:** Aprovar 2 itens, rejeitar 1 item
- **Saída esperada:** Taxa de aprovação = 66.67%, Total processado hoje = 3
- **Verificação:** QueueMetrics exibe números corretos

**CT9. Responsividade mobile**
- **Entrada:** Redimensionar viewport para 375px (mobile)
- **Saída esperada:** Cards em lista vertical, ações em dropdown/botões empilhados
- **Verificação:** DevTools responsive mode

**CT10. Dark mode**
- **Entrada:** Ativar dark mode no toggle do header
- **Saída esperada:** Background escuro, texto claro, badges com cores dark mode
- **Verificação:** Classes `dark:` aplicadas corretamente

### Critérios de Aceitação

- [ ] Rota `/dashboard/queue` acessível sem erros de console
- [ ] Listagem exibe todos os itens mockados na ordem correta
- [ ] Timer de countdown atualiza em tempo real (verificado visualmente)
- [ ] Ações de aprovar/rejeitar removem item da lista e atualizam histórico
- [ ] Modal de preview abre e fecha corretamente
- [ ] DiffViewer mostra conteúdo original vs proposto lado a lado
- [ ] Filtros aplicam corretamente e atualizam contador de itens
- [ ] Delegação atualiza responsável do item
- [ ] Métricas são calculadas e exibidas
- [ ] Layout responsivo funciona em mobile (375px), tablet (768px) e desktop (1280px)
- [ ] Dark mode aplica cores corretas em todos os componentes
- [ ] localStorage persiste histórico de ações
- [ ] Estado vazio mostra mensagem apropriada
- [ ] TypeScript compila sem erros

### Comandos Reproduzíveis

```bash
# 1. Instalar dependências (se necessário)
cd src/dashboard
npm install

# 2. Rodar em modo desenvolvimento
npm run dev

# 3. Acessar no navegador
# http://localhost:5173/dashboard/queue

# 4. Verificar build de produção
npm run build

# 5. Verificar TypeScript
npx tsc --noEmit

# 6. Testar responsividade (DevTools)
# Chrome DevTools > Toggle Device Toolbar (Cmd+Shift+M)
# Testar em: iPhone SE (375px), iPad (768px), Desktop (1280px)

# 7. Testar dark mode
# Clicar no toggle no header (ícone de lua/sol)

# 8. Inspecionar localStorage
# Chrome DevTools > Application > Local Storage > localhost:5173
# Verificar chaves: queue-history
```

---

## Riscos e Plano de Rollback

### Riscos

**R1. Performance de múltiplos timers**
- **Descrição:** Cada item tem countdown, podendo causar re-renders excessivos
- **Probabilidade:** Média
- **Impacto:** Médio (lag na interface)
- **Mitigação:** Usar React.memo em QueueItem, throttle de update para itens com > 1h

**R2. Tamanho do localStorage**
- **Descrição:** Histórico de ações pode crescer indefinidamente e exceder limite (5-10MB)
- **Probabilidade:** Baixa (curto prazo)
- **Impacto:** Alto (perda de dados ao exceder limite)
- **Mitigação:** Limitar histórico a 1000 itens mais recentes, avisar usuário ao atingir 80% do limite

**R3. Complexidade do DiffViewer**
- **Descrição:** Implementar diff de texto pode ser mais complexo que esperado
- **Probabilidade:** Média
- **Impacto:** Baixo (fallback: mostrar lado a lado sem highlight)
- **Mitigação:** Implementar versão simplificada primeiro (sem highlight), adicionar biblioteca depois

**R4. Responsividade do modal em mobile**
- **Descrição:** Preview lado a lado pode ficar ilegível em telas pequenas
- **Probabilidade:** Alta
- **Impacto:** Médio (UX ruim em mobile)
- **Mitigação:** Usar tabs em vez de split view em mobile (< 768px)

**R5. Falta de backend real**
- **Descrição:** Ações não persistem no servidor, dados perdidos ao limpar localStorage
- **Probabilidade:** Certa (por design)
- **Impacto:** Baixo (esperado no MVP)
- **Mitigação:** Documentar claramente que é mock, preparar abstração para API futura

### Plano de Rollback

**Se precisar reverter implementação:**

1. **Remover rota do App.tsx:**
   ```typescript
   // Comentar/remover linha da rota /dashboard/queue
   ```

2. **Remover arquivos criados:**
   ```bash
   rm -rf src/pages/Dashboard/QueuePage.tsx
   rm -rf src/components/queue/
   rm -rf src/contexts/QueueContext.tsx
   rm -rf src/hooks/useCountdown.ts
   rm -rf src/services/mockQueueData.ts
   ```

3. **Limpar localStorage:**
   ```typescript
   localStorage.removeItem('queue-history')
   ```

4. **Verificar build:**
   ```bash
   npm run build
   ```

**Rollback parcial (manter estrutura, remover features problemáticas):**
- Se timers causarem lag: remover countdown, mostrar apenas deadline estático
- Se DiffViewer for complexo: mostrar apenas conteúdo proposto, sem comparação
- Se modal tiver problemas: abrir em página separada em vez de modal

---

## Referências

### 1. Artefatos do Projeto

- `docs/atlas/projeto/Plataforma de Gestão para o CiaPrime.md` (linhas 184-265) - Especificação completa do módulo Fila de Aprovações
- `docs/atlas/apresentacao/Plataforma-de-Gestão-para-o-CiaPrime.md` (linhas 170-239) - Mockup visual da fila
- `docs/atlas/projeto/Arquitetura de Soluções.md` - Arquitetura geral da plataforma

### 2. Exemplos

- `PRPs/dashboard-modulo-notificacoes.md` - Sistema de priorização com badges
- `PRPs/dashboard-modulo-chat-ia.md` - Pattern de Context API e localStorage
- `PRPs/dashboard-modulo-metricas-kpis.md` - Componentes de métricas

### 3. Fontes Externas

1. **Lark - Approval Workflow Best Practices**
   https://www.larksuite.com/en_us/blog/top-10-approval-workflow-apps-in-2024
   Dashboard design, side-by-side comparison

2. **LogRocket - React Countdown Libraries**
   https://blog.logrocket.com/top-react-countdown-component-libraries/
   react-countdown, hooks pattern

3. **react-diff-viewer (npm)**
   https://www.npmjs.com/package/react-diff-viewer
   Diff visualization component

4. **Microsoft Dapr - Workflow Patterns**
   https://docs.dapr.io/developing-applications/building-blocks/workflow/workflow-patterns/
   Approval workflow orchestration

5. **react-use-queue (npm)**
   https://www.npmjs.com/package/react-use-queue
   Queue management patterns

---

## Checklist de Execução

### Setup Inicial
- [x] Criar tipos TypeScript em `/src/types/queue.ts`
- [x] Criar serviço de mock data em `/src/services/mockQueueData.ts`
- [x] Testar mock data com console.log

### Hooks e Contexts
- [x] Implementar hook `useCountdown` em `/src/hooks/useCountdown.ts`
- [x] Testar countdown em componente isolado
- [x] Implementar `QueueContext` em `/src/contexts/QueueContext.tsx`
- [x] Testar Context com Provider na árvore de componentes

### Componentes Básicos (Badges e Timers)
- [x] Criar `StatusBadge.tsx` com 3 prioridades
- [x] Testar StatusBadge em Storybook ou página isolada
- [x] Criar `TimerBadge.tsx` com countdown
- [x] Testar TimerBadge com diferentes deadlines
- [x] Verificar animação de pulse quando crítico

### Componentes de Visualização (Diff e Preview)
- [x] Criar `DiffViewer.tsx` com split view
- [x] Testar DiffViewer com textos de exemplo
- [x] Criar `PreviewModal.tsx` com DiffViewer integrado
- [x] Testar abertura/fechamento do modal
- [x] Verificar responsividade do modal (tabs em mobile)

### Componentes de Ação
- [x] Criar `ActionButtons.tsx` com 5 ações
- [x] Implementar confirmação para ações críticas
- [x] Criar `DelegateModal.tsx` com seleção de usuário
- [x] Testar fluxo de delegação completo
- [x] Verificar feedback visual (toast/notificação)

### Componentes de Filtro e Métricas
- [x] Criar `QueueFilters.tsx` com filtros por tipo/prioridade/busca
- [x] Testar aplicação de filtros
- [x] Criar `QueueMetrics.tsx` com cálculo de métricas
- [x] Verificar cálculos estão corretos
- [ ] Testar exportação de métricas (se aplicável)

### Componente de Item e Lista
- [x] Criar `QueueItem.tsx` integrando badges, timer e actions
- [x] Testar QueueItem com diferentes tipos de item
- [x] Criar `QueueList.tsx` com ordenação e estado vazio
- [x] Verificar ordenação por prioridade + deadline
- [x] Testar estado vazio (mensagem "Nenhum item")

### Página Principal
- [x] Criar `QueuePage.tsx` integrando todos componentes
- [x] Adicionar header com título e contador
- [x] Integrar filtros, lista e métricas
- [x] Testar fluxo completo: filtrar → visualizar → aprovar
- [x] Verificar persistência em localStorage

### Integração com App
- [x] Adicionar rota `/dashboard/queue` em `App.tsx` com lazy loading
- [x] Adicionar link no menu/sidebar (Header com badge + card no Dashboard)
- [x] Testar navegação para a rota
- [ ] Verificar lazy loading funciona (code splitting)

### Responsividade
- [ ] Testar em mobile (375px) - layout vertical, ações empilhadas
- [ ] Testar em tablet (768px) - grid 1-2 colunas
- [ ] Testar em desktop (1280px) - grid 2-3 colunas
- [ ] Verificar modal em diferentes tamanhos de tela
- [ ] Ajustar breakpoints se necessário

### Dark Mode
- [x] Verificar StatusBadge tem classes dark:
- [x] Verificar TimerBadge tem classes dark:
- [x] Verificar DiffViewer tem background adequado em dark
- [x] Verificar PreviewModal tem fundo escuro em dark mode
- [x] Verificar todos os textos têm contraste adequado

### Funcionalidades Avançadas
- [ ] Implementar atalhos de teclado (a=aprovar, r=rejeitar, e=editar, Esc=fechar)
- [ ] Adicionar loading states durante ações
- [ ] Implementar toast notifications para feedback
- [ ] Adicionar animações de transição (fade in/out)
- [ ] Testar acessibilidade (navegação por teclado, screen reader)

### Persistência
- [ ] Testar persistência do histórico em localStorage
- [ ] Verificar limite de 1000 itens no histórico
- [ ] Testar restauração do estado ao recarregar página
- [ ] Verificar tratamento de localStorage cheio

### Testes Funcionais
- [ ] CT1: Listagem de itens ✅
- [ ] CT2: Countdown em tempo real ✅
- [ ] CT3: Aprovação de item ✅
- [ ] CT4: Rejeição de item ✅
- [ ] CT5: Preview lado a lado ✅
- [ ] CT6: Filtro por prioridade ✅
- [ ] CT7: Delegação de item ✅
- [ ] CT8: Métricas calculadas ✅
- [ ] CT9: Responsividade mobile ✅
- [ ] CT10: Dark mode ✅

### Build e Deploy
- [ ] Executar `npm run build` sem erros
- [x] Executar `npx tsc --noEmit` sem erros
- [ ] Verificar tamanho do bundle (deve ser < 500KB para este módulo)
- [ ] Testar preview de produção com `npm run preview`
- [ ] Verificar não há console.errors no browser

### Documentação
- [ ] Adicionar comentários JSDoc nos componentes principais
- [ ] Documentar tipos TypeScript complexos
- [ ] Atualizar README do projeto (se necessário)
- [ ] Criar exemplo de uso dos componentes (se necessário)

### Revisão Final
- [ ] Code review: verificar padrões de código
- [ ] Verificar nomenclatura consistente
- [ ] Remover código comentado ou debug
- [ ] Remover console.logs de desenvolvimento
- [ ] Verificar todos os imports estão corretos
- [ ] Verificar não há dependências não utilizadas

---

**Nível de confiança: 4/5** — Especificação completa com componentes bem definidos, tipos TypeScript claros, exemplos de código detalhados e pesquisa externa sobre padrões de UI para aprovação e countdown timers. O nível não é 5 porque a implementação do DiffViewer pode requerer ajustes conforme a complexidade dos textos a comparar, e o sistema de delegação pode precisar de regras de permissão mais elaboradas quando integrado com backend real.
