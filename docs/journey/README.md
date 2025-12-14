# Sistema de Jornada de Descoberta

Sistema de onboarding guiado que ajuda usuários a descobrirem as funcionalidades do Super Chat.

## Estrutura de Arquivos

```
docs/journey/
├── README.md           # Este arquivo (referência do sistema)
├── journey.json        # Configuração das etapas da jornada
├── index.md            # Página inicial da documentação da jornada
├── {step-id}.md        # Documentação completa de cada etapa
└── {step-id}.card.md   # Resumo curto de cada etapa (1-2 linhas)
```

### Convenção de Nomes

| Arquivo | Propósito | Exemplo |
|---------|-----------|---------|
| `{id}.md` | Documentação completa da página | `chat.md`, `docs.md`, `settings.md` |
| `{id}.card.md` | Resumo curto para o widget | `chat.card.md`, `docs.card.md` |

O `{id}` deve corresponder ao campo `id` em `journey.json`.

## Configuração (journey.json)

Define as etapas da jornada com seus metadados:

```json
{
  "version": "1.0",
  "steps": [
    {
      "id": "chat",           // Identificador único (usado nos nomes dos arquivos)
      "path": "/dashboard/chat",  // Rota da página
      "label": "Chat com IA",     // Nome exibido na UI
      "weight": 33                // Peso no cálculo de progresso (soma = 100)
    }
  ]
}
```

### Campos dos Steps

| Campo | Tipo | Descrição |
|-------|------|-----------|
| `id` | string | Identificador único, usado para buscar `.md` e `.card.md` |
| `path` | string | Rota React Router da página |
| `label` | string | Nome exibido no widget e índice |
| `weight` | number | Percentual de progresso ao visitar (soma total = 100) |

## Componentes da UI

### 1. NextStepWidget (Widget Flutuante)

**Localização:** Canto inferior esquerdo
**Arquivo:** `src/app/src/components/journey/NextStepWidget.tsx`

Exibe informações sobre a página atual:
- Nome da etapa atual
- Conteúdo do `.card.md` correspondente
- Botão "Ver detalhes" → abre JourneyDocsDrawer
- Botão "Avançar" → navega para próxima etapa
- Botão "Concluir jornada" → na última etapa, dispara confetes

**Estados:**
1. **Boas-vindas** - Primeira visita, explica a jornada
2. **Página atual** - Mostra info da página onde o usuário está
3. **Parabéns** - Jornada completa, exibe confetes

### 2. JourneyIndexModal (Índice da Jornada)

**Arquivo:** `src/app/src/components/journey/JourneyIndexModal.tsx`

Modal com lista de todas as etapas:
- Mostra progresso geral (X de Y etapas)
- Barra de progresso visual
- Lista de etapas com status (visitada/pendente)
- Clique navega direto para a página
- Botão de documentação em cada item

### 3. JourneyDocsDrawer (Drawer de Documentação)

**Arquivo:** `src/app/src/components/journey/JourneyDocsDrawer.tsx`

Drawer lateral com documentação completa:
- Carrega conteúdo do `.md` correspondente
- Renderiza markdown formatado
- Suporta links internos `[[id|label]]`

### 4. FloatingActionStack (FAB Stack)

**Arquivo:** `src/app/src/components/FloatingActionStack.tsx`

Botões flutuantes no canto inferior direito:

| Botão | Cor | Ação | Condição de exibição |
|-------|-----|------|---------------------|
| Chat | Azul (primary) | Abre ChatWidget | Sempre (exceto na página de chat) |
| Documentação do Aplicativo | Âmbar | Abre JourneyDocsDrawer | `showProgressBar && progresso < 100%` |
| Índice da Jornada | Azul | Abre JourneyIndexModal | `showProgressBar && progresso < 100%` |
| Reabrir Guia | Verde | Mostra NextStepWidget | `showNextStepWidget && progresso < 100%` |

**Ordem visual** (de baixo para cima): Chat → Documentação → Índice → Guia

### 5. ConfettiEffect (Confetes)

**Arquivo:** `src/app/src/components/journey/ConfettiEffect.tsx`

Animação de confetes ao concluir a jornada (50 partículas coloridas).

## Configurações do Usuário

Disponíveis em `/configuracoes` (SettingsPage):

- **Progresso da jornada**: Exibe visualmente quantas etapas foram concluídas
- **Reiniciar jornada**: Permite recomeçar do zero

Os botões da jornada (Índice, Documentação, Guia) aparecem automaticamente enquanto o progresso for < 100% e desaparecem quando a jornada é concluída.

## API Endpoints

Base: `/api/1/journey`

| Endpoint | Método | Descrição |
|----------|--------|-----------|
| `/config` | GET | Retorna journey.json com steps enriquecidos |
| `/doc/:filename` | GET | Retorna conteúdo de um arquivo markdown |
| `/step/:id/doc` | GET | Retorna `.md` do step |
| `/step/:id/card` | GET | Retorna `.card.md` do step |

## Persistência

O progresso é salvo em `localStorage` com a chave `superchat-journey-progress`.

### Arquitetura de Dados

**Dados PERSISTIDOS no localStorage** (apenas o essencial):
```typescript
interface PersistedProgress {
  visitedPages: string[]      // IDs das páginas visitadas
  lastVisited: string         // Último ID visitado
  achievementShown: boolean   // Modal de conquista exibido
  widgetDismissed: boolean    // Widget foi dispensado
  welcomeShown: boolean       // Boas-vindas exibidas
  journeyFinalized: boolean   // Usuário clicou em "Concluir" e viu confetes
}
```

**Dados CALCULADOS dinamicamente** (nunca armazenados):
```typescript
// Calculado via useMemo baseado em steps (API) + visitedPages (localStorage)
completionPercentage: number  // Soma dos pesos das páginas visitadas válidas
currentPhase: 'inicio' | 'em_progresso' | 'completo'  // Derivado do percentual
validVisitedPages: string[]   // visitedPages filtradas pelos steps atuais
```

### Por que essa arquitetura?

1. **Consistência garantida**: O percentual é sempre calculado com base nos steps atuais do `journey.json`
2. **Sem dados obsoletos**: Se o `journey.json` mudar (adicionar/remover steps), o progresso recalcula automaticamente
3. **Fonte única da verdade**: `journey.json` define os steps, localStorage apenas registra quais foram visitados

## Contextos React

### JourneyProgressContext

**Arquivo:** `src/app/src/contexts/JourneyProgressContext.tsx`

Gerencia estado do progresso com cálculo dinâmico:
- Carrega steps de `/api/1/journey/config`
- Persiste apenas `visitedPages` e `settings` em localStorage
- Calcula `completionPercentage` e `currentPhase` via `useMemo`
- Filtra `visitedPages` para manter apenas IDs válidos dos steps atuais
- Sincroniza entre abas via `storage` event

### NextStepWidgetContext

**Arquivo:** `src/app/src/contexts/NextStepWidgetContext.tsx`

Controla visibilidade do widget:
- `show()` / `hide()` / `toggle()`
- Usado pelo FloatingActionStack para "Reabrir Guia"

## Feature Flag

A jornada é controlada pela variável de ambiente:

```env
VITE_JOURNEY_ENABLED=true
```

Quando `false`, todo o sistema de jornada é desabilitado.

## Adicionando Nova Etapa

1. **Adicionar em journey.json:**
```json
{
  "id": "nova-pagina",
  "path": "/caminho/nova-pagina",
  "label": "Nova Página",
  "weight": 25
}
```

2. **Criar documentação:**
```bash
# Documentação completa
docs/journey/nova-pagina.md

# Resumo para widget (1-2 linhas)
docs/journey/nova-pagina.card.md
```

3. **Ajustar pesos:** Garanta que a soma dos `weight` de todos os steps seja 100.

## Links Internos (Wiki-style)

Nos arquivos `.md`, use a sintaxe `[[id|label]]` para links entre páginas da jornada:

```markdown
Visite as [[settings|Configurações]] para personalizar sua experiência.
```

Isso cria um link para a página do step com `id="settings"`.
