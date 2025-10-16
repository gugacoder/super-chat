# Sistema de Jornada de Descoberta com Progress Tracking

## Objetivo
Implementar um sistema de gamificação sutil e profissional que guie os usuários através da sequência de estudo da solução proposta, usando indicadores visuais de progresso que persistem entre sessões do browser.

## Contexto
O site possui menus organizados na ordem de leitura sugerida (Fundação → Soluções → Roadmap → Prova de Conceito), mas os usuários podem não perceber essa sequência lógica. Precisamos de orientação visual clara sem comprometer a aparência profissional.

## Requisitos Funcionais

### 1. Tracking de Progresso (localStorage)
- [ ] Criar hook `useJourneyProgress` que:
  - Carrega progresso do localStorage ao iniciar
  - Salva automaticamente quando usuário visita páginas
  - Persiste dados entre sessões do browser
  - Sincroniza entre abas abertas (storage event)

**Estrutura de dados:**
```typescript
interface JourneyProgress {
  visitedPages: string[]        // Caminhos das páginas visitadas
  lastVisited: string            // Última página visitada
  completionPercentage: number   // 0-100
  timestamp: number              // Data da última atualização
  currentPhase: 'fundacao' | 'solucoes' | 'roadmap' | 'poc' | 'completo'
}
```

### 2. Barra de Progresso Global (Header)
- [ ] Adicionar mini-barra de progresso no Header
  - Posição: Abaixo da navegação principal
  - Visual: Linha fina (2px), gradiente suave
  - Animação: Preenchimento smooth (transition 0.5s ease)
  - Responsivo: Ocultar em mobile (< 768px)

**Fases e cores:**
- 🔵 Fundação (0-25%) - Azul primário
- 🟢 Soluções (26-50%) - Verde
- 🟡 Roadmap (51-75%) - Amarelo/Laranja
- 🟣 Prova de Conceito (76-99%) - Roxo
- ✅ Completo (100%) - Verde sucesso

**Tooltip ao hover:**
```
Jornada de Descoberta
━━━━━━━━━━░░░░░░░░░░ 42%
✓ Fundação completa
✓ 3 de 8 soluções visitadas
→ Próximo: Dashboard Analítico
```

### 3. Checklist Visual nos Menus Dropdown
- [ ] Adicionar ícones de status em cada item do menu:
  - ✓ Verde = Página visitada
  - 📍 Azul (pulsante) = Página atual
  - ⚪ Cinza = Não visitada

- [ ] Ordenar visualmente:
  - Items visitados ficam com opacity 0.7
  - Próximo item recomendado destacado (bold + ícone →)

### 4. Widget "Próxima Etapa" (Floating)
- [ ] Card flutuante discreto no canto inferior direito
  - Aparece após: 30s de leitura OU scroll >70% da página
  - Pode ser minimizado (ícone X, salva preferência)
  - Reaparece ao trocar de página (se não foi dispensado globalmente)

**Conteúdo:**
```
┌─────────────────────────────────┐
│ 📍 Próxima Etapa Recomendada    │
│                                  │
│ Dashboard Analítico              │
│ Visualize dados em tempo real   │
│                                  │
│ [Continuar →]  [Dispensar ×]     │
└─────────────────────────────────┘
```

### 5. Badge de Conquista (100% Completo)
- [ ] Ao atingir 100% da jornada:
  - Animação de confete discreta (2s, só uma vez)
  - Modal de celebração profissional:
    ```
    🎉 Parabéns, Explorador Completo!

    Você concluiu toda a jornada de descoberta
    da solução de transformação digital.

    [📅 Agendar Conversa] [📥 Baixar Proposta Completa]
    ```
  - Badge permanente no avatar menu: "🏆 Explorador"
  - Salvar conquista no localStorage (não mostrar modal novamente)

### 6. Página de Configurações
- [ ] Adicionar seção "Jornada de Descoberta" em `/configuracoes`:
  - Ver progresso detalhado (lista de páginas visitadas)
  - Botão "Reiniciar Jornada" (confirmação obrigatória)
  - Toggle "Mostrar sugestões de próxima etapa"
  - Toggle "Mostrar barra de progresso"

## Mapa de Páginas e Sequência

### Fundação (4 páginas = 16% cada)
1. Home → seção `#proposta` (Fundação em 3 Camadas)
2. Home → seção `#orquestracao` (Orquestração de Agentes)
3. Home → seção `#plataforma` (Plataforma de Trabalho)
4. Home → seção `#api` (PrimeCare API)

### Soluções (8 páginas = 8% cada)
5. `/recrutamento-automatizado`
6. `/humanizacao-de-relatorios`
7. `/dashboard-analitico`
8. `/memoria-de-entrevista`
9. `/chat-analitico-com-ia`
10. `/assistente-de-expectativas-inteligente`
11. `/matching-inteligente-candidato-assistido`
12. `/plataforma-de-gestao-para-o-ciaprime`

### Roadmap (2 páginas = 8% cada)
13. Home → seção `#roadmap` (Jornada de Transformação)
14. `/inventario` (Setup: Mapa de Recursos)

### Prova de Conceito (4 páginas = 8% cada)
15. `/dashboard` (Dashboard Analítico)
16. `/dashboard/queue` (Tarefas de Aprovação)
17. `/dashboard/chat` (Chat Analítico Multi-Tarefa)
18. `/analise-de-entrevista` (Análise de Entrevista por Transcrição)

**Total: 18 etapas = 100%**

## Requisitos Técnicos

### Stack
- React Context API para estado global do progresso
- localStorage para persistência (chave: `cia-cuidadores-journey-progress`)
- Framer Motion para animações suaves
- TailwindCSS para estilos responsivos
- Lucide React para ícones

### Arquivos a criar/modificar

**Novos arquivos:**
```
src/dashboard/src/
├── contexts/
│   └── JourneyProgressContext.tsx    # Context Provider
├── hooks/
│   └── useJourneyProgress.ts         # Hook principal
├── components/
│   ├── journey/
│   │   ├── ProgressBar.tsx           # Barra global
│   │   ├── NextStepWidget.tsx        # Widget flutuante
│   │   ├── CompletionBadge.tsx       # Modal de conquista
│   │   └── MenuItemStatus.tsx        # Ícone de status
│   └── confetti/
│       └── ConfettiEffect.tsx        # Animação de celebração
└── utils/
    └── journeyMap.ts                 # Mapa de páginas e cálculos
```

**Arquivos a modificar:**
```
src/dashboard/src/
├── app/App.tsx                       # Wrap com JourneyProgressProvider
├── components/Header.tsx             # Adicionar ProgressBar e status nos menus
├── pages/SettingsPage.tsx            # Seção de configurações da jornada
└── components/Layout.tsx             # Trigger tracking ao trocar rota
```

### Funções principais

**journeyMap.ts:**
```typescript
export const JOURNEY_MAP = [
  { id: 'fundacao-proposta', path: '/', section: 'proposta', label: 'Fundação em 3 Camadas', phase: 'fundacao', weight: 16 },
  { id: 'fundacao-orquestracao', path: '/', section: 'orquestracao', label: 'Orquestração de Agentes', phase: 'fundacao', weight: 16 },
  // ... (18 total)
]

export function calculateProgress(visitedPages: string[]): number
export function getNextStep(visitedPages: string[]): JourneyStep | null
export function getCurrentPhase(percentage: number): Phase
export function isJourneyComplete(visitedPages: string[]): boolean
```

**useJourneyProgress.ts:**
```typescript
export function useJourneyProgress() {
  const loadProgress = (): JourneyProgress
  const saveProgress = (progress: JourneyProgress): void
  const markPageVisited = (pageId: string): void
  const resetJourney = (): void
  const isPageVisited = (pageId: string): boolean
  const getProgressPercentage = (): number
  const getNextRecommendedStep = (): JourneyStep | null

  return { ... }
}
```

## Requisitos de UX

### Design Principles
1. **Sutil, não intrusivo** - Deve guiar sem atrapalhar
2. **Profissional** - Evitar elementos infantis (sem mascotes, sons, explosões)
3. **Opcional** - Usuário pode desabilitar/dispensar
4. **Não-bloqueante** - Navegação livre continua possível
5. **Performático** - Animações a 60fps, sem lag

### Acessibilidade
- [ ] Aria-labels em todos os elementos de progresso
- [ ] Contraste WCAG AAA nos indicadores
- [ ] Navegação por teclado (Tab, Enter, Esc)
- [ ] Screen reader friendly (anúncios de progresso)

### Responsive
- Mobile (<768px): Ocultar barra global, manter status nos menus
- Tablet (768-1024px): Barra compacta
- Desktop (>1024px): Experiência completa

## Comportamentos Especiais

### Expiração de Progresso
- Progresso não expira automaticamente
- Usuário pode resetar manualmente nas configurações
- Após 60 dias de inatividade, mostrar toast: "Quer continuar de onde parou ou reiniciar a jornada?"

### Sincronização entre Abas
```typescript
window.addEventListener('storage', (e) => {
  if (e.key === 'cia-cuidadores-journey-progress') {
    // Recarregar progresso em todas as abas abertas
  }
})
```

### Privacy
- Dados ficam 100% no localStorage do browser
- Nenhum tracking externo ou analytics
- Usuário pode limpar a qualquer momento

## Casos de Uso

### Caso 1: Primeira Visita
1. Usuário chega ao site
2. Vê barra em 0%, todos menus com ⚪
3. Lê "Fundação" → seções marcadas ✓
4. Widget sugere próxima seção
5. Fecha browser → Progresso salvo (25%)

### Caso 2: Retorno (2ª visita)
1. Usuário reabre site (3 dias depois)
2. Barra mostra 25% (Fundação completa)
3. Menus mostram ✓ nas páginas lidas
4. Widget sugere: "Próximo: Recrutamento Automatizado"

### Caso 3: Conclusão
1. Usuário visita última página (18/18)
2. Confete discreto aparece
3. Modal de celebração com CTAs
4. Badge "🏆 Explorador" no avatar
5. Progresso salvo como "completo"

## Critérios de Aceitação

- [ ] Progresso persiste entre fechamento/abertura do browser
- [ ] Sincroniza entre múltiplas abas
- [ ] Barra de progresso atualiza em tempo real
- [ ] Ícones de status corretos em todos os menus
- [ ] Widget "Próxima Etapa" aparece no timing correto
- [ ] Modal de conquista aparece só uma vez ao completar
- [ ] Performance: nenhum lag perceptível (<16ms por frame)
- [ ] Funciona em Chrome, Firefox, Safari, Edge
- [ ] Acessibilidade WCAG AA mínimo
- [ ] Pode ser desabilitado completamente nas configurações

## Estimativa de Esforço
- Implementação: ~6-8 horas
- Testes: ~2 horas
- Ajustes visuais: ~2 horas
- **Total: ~10-12 horas**

## Notas de Implementação

### Performance
- Debounce ao salvar no localStorage (máx 1x por segundo)
- Memoização pesada em cálculos de progresso
- Lazy load do modal de conquista

### Fallbacks
- Se localStorage não disponível → modo degradado (sem tracking)
- Se JavaScript desabilitado → site funciona normalmente

### Future Enhancements (Fase 2)
- Sincronização via backend (login opcional)
- Exportar certificado de conclusão (PDF)
- Compartilhar progresso (link único)
- A/B testing de mensagens de incentivo

---

**Status:** Pronto para implementação
**Prioridade:** Alta
**Impacto esperado:** +40% conclusão da jornada de descoberta (baseado em benchmarks)
