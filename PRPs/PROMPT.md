# PROMPT: Visualizacao Kanban para Fila de Aprovacoes

## Contexto

A Fila de Aprovacoes (`/dashboard/queue`) atualmente exibe os itens em formato de **lista vertical**. Queremos adicionar uma **segunda forma de visualizacao em formato Kanban** com funcionalidade de **drag and drop**.

## Objetivo

Implementar alternancia entre duas visualizacoes da fila:

1. **Lista** (ja existe) - visualizacao vertical com cards empilhados
2. **Kanban** (nova) - visualizacao em colunas com drag and drop entre estados

## Requisitos

### Visualizacao Kanban

- **3 colunas fixas:**
  - Pendente (itens aguardando decisao)
  - Aprovado (itens aprovados)
  - Rejeitado (itens rejeitados)

- **Drag and Drop:**
  - Usuario pode arrastar cards entre colunas
  - Ao soltar em nova coluna, o item muda de status automaticamente
  - Feedback visual durante o arrasto (sombra, ghost, highlight da zona de drop)

- **Comportamento:**
  - Coluna "Pendente" mostra os itens atuais da fila
  - Colunas "Aprovado" e "Rejeitado" mostram historico (localStorage)
  - Contador no topo de cada coluna mostrando quantidade de itens
  - Cards mantem mesma aparencia (badges, timer, etc)

### Toggle de Visualizacao

- Botao de alternancia entre Lista/Kanban
- Icones sugestivos (lista = linhas horizontais, kanban = grid/colunas)
- Estado da preferencia salvo em localStorage
- Transicao suave entre visualizacoes

### Integracao

- Reutilizar componentes existentes (QueueItemCard, StatusBadge, TimerBadge)
- Manter filtros funcionando nas duas visualizacoes
- Manter todas as acoes existentes (aprovar, rejeitar, preview, editar, delegar)
- Dark mode totalmente suportado

## Resultado Esperado

Usuario pode escolher entre ver a fila como:
- **Lista:** mais compacta, scroll vertical, foco em itens pendentes
- **Kanban:** visao panoramica do fluxo, arraste intuitivo para mudar status

Quando usuario arrasta um card de "Pendente" para "Aprovado", o sistema deve:
1. Atualizar visualmente a posicao do card
2. Executar a acao de aprovacao (mesmo comportamento do botao)
3. Atualizar localStorage
4. Mostrar feedback (toast/notificacao)

## Observacoes

- Priorize UX fluida no drag and drop (sem lag, feedback imediato)
- Kanban deve ser responsivo (mobile: scroll horizontal ou collapse)
- Mantenha consistencia visual com resto do dashboard
- Use biblioteca de drag and drop se necessario (ex: dnd-kit, react-beautiful-dnd)

---

**Data:** 2025-10-15
**Modulo:** Dashboard - Fila de Aprovacoes
**Prioridade:** Media (enhancement)
