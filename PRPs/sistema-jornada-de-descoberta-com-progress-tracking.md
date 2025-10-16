# PRP — Sistema de Jornada de Descoberta com Progress Tracking

## Declaração do Problema

**Objetivo em uma linha:** Implementar sistema de gamificação profissional com progress tracking persistente que guie usuários pela jornada de descoberta das soluções propostas.

**Escopo:**
- Hook customizado `useJourneyProgress` para gerenciar progresso via localStorage
- Barra de progresso global no header (4 fases com cores distintas)
- Checklist visual nos menus dropdown com ícones de status (✓, 📍, ⚪)
- Widget flutuante "Próxima Etapa" com lógica de timing (30s ou 70% scroll)
- Badge de conquista ao atingir 100% (modal + animação confete CSS)
- Página de configurações para gerenciar preferências da jornada
- 18 etapas mapeadas: Fundação (4) → Soluções (8) → Roadmap (2) → PoC (4) = 100%

**Restrições:**
- Visual sutil e profissional (sem elementos infantis ou sons)
- Performance a 60fps, sem lag perceptível (<16ms por frame)
- Acessibilidade WCAG AA mínimo (role="progressbar", aria-labels, keyboard nav)
- Funcionar em Chrome, Firefox, Safari, Edge (cross-browser)
- Privacidade: 100% localStorage, sem tracking externo ou analytics
- Responsivo: ocultar barra em mobile (<768px), manter funcionalidade
- **NÃO adicionar Framer Motion** - usar apenas CSS/Tailwind (transform + opacity)

**Premissas:**
- localStorage disponível nos browsers-alvo (fallback: modo degradado sem tracking)
- Stack atual: React 18.3, TypeScript, TailwindCSS, lucide-react
- Site já possui estrutura de menus e rotas organizadas
- Context API já utilizado em múltiplos providers (Theme, Notification, Queue, Chat)

**Critérios de Sucesso:**
- Progresso persiste entre sessões e sincroniza entre abas abertas
- Todos os indicadores visuais corretos (barra, ícones, widget) e sincronizados
- Modal de conquista aparece apenas uma vez ao completar 100%
- Zero lag perceptível em interações (<16ms por frame)
- Pode ser completamente desabilitado pelo usuário nas configurações
- **Meta de negócio:** +40% conclusão da jornada (baseado em benchmarks B2B SaaS)

**Entregáveis:**
- `JourneyProgressContext.tsx` - Context Provider (150-200 linhas)
- `useJourneyProgress.ts` - Hook principal (50-80 linhas)
- `journeyMap.ts` - Mapa de páginas e cálculos (200-250 linhas)
- `ProgressBar.tsx` - Barra global (100-150 linhas)
- `NextStepWidget.tsx` - Widget flutuante (150-200 linhas)
- `CompletionBadge.tsx` - Modal de conquista (100-150 linhas)
- `MenuItemStatus.tsx` - Ícone de status (30-50 linhas)
- `ConfettiEffect.tsx` - Animação CSS pura (80-100 linhas)
- Modificações em: `main.tsx`, `App.tsx`, `Header.tsx`, `Layout.tsx`, `SettingsPage.tsx`

---

## Artefatos e Convenções do Projeto

| Caminho | Tipo | Relevância | Notas |
|---------|------|------------|-------|
| `src/dashboard/package.json` | Config | Alta | React 18.3, TypeScript, TailwindCSS, lucide-react. **Framer Motion NÃO está instalado** |
| `src/dashboard/src/contexts/ThemeContext.tsx` | Exemplo | Alta | Padrão: Context + localStorage para theme persistence |
| `src/dashboard/src/contexts/NotificationContext.tsx` | Exemplo | Alta | Context complexo com múltiplas funções e state management |
| `src/dashboard/src/hooks/useNotifications.ts` | Exemplo | Alta | Hook customizado com validação de Provider |
| `src/dashboard/src/app/main.tsx` | Entry Point | Crítica | Hierarquia de Providers - adicionar `JourneyProgressProvider` aqui |
| `src/dashboard/src/app/App.tsx` | Rotas | Alta | Todas as rotas mapeadas - base para journey steps |
| `src/dashboard/src/components/Header.tsx` | Navegação | Crítica | Menus dropdown (fundacaoSections, solutions, roadmap, provaDeConceito) |
| `src/dashboard/src/components/Layout.tsx` | Layout | Média | Wrapper simples - trigger de tracking ao trocar rota |
| `src/dashboard/src/pages/SettingsPage.tsx` | Config | Alta | Página existente - adicionar seção "Jornada de Descoberta" |

**Convenções observadas:**
- Context e Hook em arquivos separados (`*Context.tsx` + `use*.ts`)
- Interfaces TypeScript exportadas de arquivos `types/*.ts`
- Utils e helpers em `utils/*.ts` ou `lib/*.ts`
- Componentes em subpastas temáticas (ex: `components/journey/`)

---

## Fontes Externas

| Título | URL | Publicador | Principal Aprendizado | Aplicabilidade |
|--------|-----|------------|----------------------|----------------|
| React Context + localStorage | stackoverflow.com/questions/71451505 | Stack Overflow | useEffect para side effects, JSON.stringify, custom hook pattern | Hook useJourneyProgress |
| Gamifying B2B Software | medium.com/neuronux/gamifying-b2b-software | Neuron UX | Progress bars aumentam engagement 20-40%, Zeigarnik Effect | Design visual |
| 60 FPS CSS3 Animations | medium.com/outsystems-experts | OutSystems | Apenas transform + opacity, evitar layout thrashing | Performance |
| WCAG Progressbar | w3.org/WAI/ARIA/apg/patterns/meter | W3C | role="progressbar", aria-valuenow/min/max, aria-live | Acessibilidade |
| Sync localStorage tabs | oakhtar147.medium.com/usesyncexternalstore | Medium | storage event + useSyncExternalStore (React 18+) | Sincronização |
| Tailwind Transitions | tailwindcss.com/docs/transition | Tailwind Labs | transition-colors/opacity/transform, evitar transition-all | Classes CSS |

---

## Plano Passo a Passo

### 1. Estrutura de Dados e Mapeamento
**Propósito:** Criar o modelo de dados e mapeamento das 18 etapas da jornada.

**Entradas:**
- Lista de páginas do PROMPT.md (Fundação, Soluções, Roadmap, PoC)
- Rotas do App.tsx

**Saída:** `src/dashboard/src/utils/journeyMap.ts`
- Interface `JourneyStep` com id, path, section, label, phase, weight
- Array `JOURNEY_MAP` com 18 steps configurados
- Funções: `calculateProgress()`, `getNextStep()`, `getCurrentPhase()`, `isJourneyComplete()`

**Verificação:**
```typescript
// Deve somar 100% de peso total
const totalWeight = JOURNEY_MAP.reduce((sum, step) => sum + step.weight, 0)
console.assert(totalWeight === 100, "Total weight deve ser 100")

// Deve ter exatamente 18 steps
console.assert(JOURNEY_MAP.length === 18, "Deve ter 18 steps")
```

---

### 2. Context Provider e Hook Principal
**Propósito:** Implementar gerenciamento de estado global com persistência em localStorage.

**Entradas:**
- `journeyMap.ts` (step 1)
- Padrão de `ThemeContext.tsx` e `NotificationContext.tsx`

**Saída:**
- `src/dashboard/src/contexts/JourneyProgressContext.tsx` - Provider com estado
- `src/dashboard/src/hooks/useJourneyProgress.ts` - Hook de acesso
- `src/dashboard/src/types/journey.ts` - Interfaces TypeScript

**Estrutura de dados em localStorage:**
```typescript
interface JourneyProgress {
  visitedPages: string[]        // IDs das páginas visitadas
  lastVisited: string            // ID da última página
  completionPercentage: number   // 0-100
  timestamp: number              // Data da última atualização
  currentPhase: 'fundacao' | 'solucoes' | 'roadmap' | 'poc' | 'completo'
  achievementShown: boolean      // Se já mostrou modal de conquista
  widgetDismissed: boolean       // Se usuário dispensou widget globalmente
  settings: {
    showProgressBar: boolean
    showNextStepWidget: boolean
  }
}
```

**Verificação:**
```bash
# Executar em DevTools Console
localStorage.setItem('test-journey', JSON.stringify({visitedPages: ['test']}))
const data = JSON.parse(localStorage.getItem('test-journey'))
console.log(data) // Deve retornar objeto correto
```

---

### 3. Sincronização Entre Abas
**Propósito:** Garantir que progresso sincronize em tempo real entre múltiplas abas abertas.

**Entradas:**
- `JourneyProgressContext.tsx` (step 2)
- Padrão `useSyncExternalStore` do React 18

**Saída:** Implementação de sync usando:
```typescript
// No Context Provider
useEffect(() => {
  const handleStorageChange = (e: StorageEvent) => {
    if (e.key === 'cia-cuidadores-journey-progress' && e.newValue) {
      setProgress(JSON.parse(e.newValue))
    }
  }

  window.addEventListener('storage', handleStorageChange)
  return () => window.removeEventListener('storage', handleStorageChange)
}, [])
```

**Verificação:**
1. Abrir 2 abas do site
2. Visitar página na aba A
3. Verificar se barra de progresso atualiza automaticamente na aba B

---

### 4. Barra de Progresso Global (Header)
**Propósito:** Adicionar indicador visual de progresso no topo da página.

**Entradas:**
- `Header.tsx` existente
- `useJourneyProgress()` hook
- Cores por fase (Fundação=azul, Soluções=verde, Roadmap=amarelo, PoC=roxo)

**Saída:** `src/dashboard/src/components/journey/ProgressBar.tsx`

**Implementação:**
```tsx
// ProgressBar.tsx
export function ProgressBar() {
  const { completionPercentage, currentPhase, settings } = useJourneyProgress()

  if (!settings.showProgressBar) return null

  const phaseColors = {
    fundacao: 'bg-blue-600',
    solucoes: 'bg-green-600',
    roadmap: 'bg-yellow-600',
    poc: 'bg-purple-600',
    completo: 'bg-emerald-600'
  }

  return (
    <div
      className="h-0.5 w-full bg-gray-200 dark:bg-slate-700 hidden md:block"
      role="progressbar"
      aria-valuenow={completionPercentage}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={`Progresso da jornada: ${completionPercentage}%`}
    >
      <div
        className={`h-full ${phaseColors[currentPhase]} transition-all duration-500 ease-out`}
        style={{ width: `${completionPercentage}%` }}
      />
    </div>
  )
}
```

**Modificação em Header.tsx:**
```tsx
// Adicionar após o </header> principal
<ProgressBar />
```

**Verificação:**
- Desktop (>768px): Barra visível
- Mobile (<768px): Barra oculta (display: none)
- Animação suave ao visitar páginas (transition 500ms)
- Cores corretas por fase

---

### 5. Ícones de Status nos Menus Dropdown
**Propósito:** Indicar visualmente quais páginas foram visitadas nos menus.

**Entradas:**
- `Header.tsx` (menus fundacaoSections, solutions, roadmap, provaDeConceito)
- `useJourneyProgress()` hook
- lucide-react icons (Check, Circle, MapPin)

**Saída:** `src/dashboard/src/components/journey/MenuItemStatus.tsx`

**Implementação:**
```tsx
// MenuItemStatus.tsx
import { Check, Circle, MapPin } from 'lucide-react'

interface Props {
  pageId: string
  isCurrent: boolean
}

export function MenuItemStatus({ pageId, isCurrent }: Props) {
  const { isPageVisited } = useJourneyProgress()
  const visited = isPageVisited(pageId)

  if (isCurrent) {
    return <MapPin className="w-4 h-4 text-blue-600 animate-pulse" />
  }

  if (visited) {
    return <Check className="w-4 h-4 text-green-600" />
  }

  return <Circle className="w-4 h-4 text-gray-300" />
}
```

**Modificação em Header.tsx:**
```tsx
// Exemplo em fundacaoSections map
{fundacaoSections.map((item) => (
  <Menu.Item key={item.section}>
    {({ active }) => (
      <button className="flex items-center gap-2 ...">
        <MenuItemStatus
          pageId={`fundacao-${item.section}`}
          isCurrent={location.pathname === '/' && location.hash === `#${item.section}`}
        />
        {item.label}
      </button>
    )}
  </Menu.Item>
))}
```

**Verificação:**
- Ícone ✓ verde em páginas visitadas
- Ícone 📍 azul pulsante em página atual
- Ícone ⚪ cinza em páginas não visitadas

---

### 6. Widget "Próxima Etapa" Flutuante
**Propósito:** Sugerir próxima página a visitar de forma não intrusiva.

**Entradas:**
- `useJourneyProgress()` - getNextRecommendedStep()
- Timing: aparecer após 30s OU scroll >70%
- Dismissível com preferência salva

**Saída:** `src/dashboard/src/components/journey/NextStepWidget.tsx`

**Implementação:**
```tsx
export function NextStepWidget() {
  const { getNextRecommendedStep, widgetDismissed, dismissWidget, settings } = useJourneyProgress()
  const [visible, setVisible] = useState(false)
  const [minimized, setMinimized] = useState(false)

  const nextStep = getNextRecommendedStep()

  useEffect(() => {
    if (!settings.showNextStepWidget || widgetDismissed || !nextStep) return

    // Timer de 30s
    const timer = setTimeout(() => setVisible(true), 30000)

    // Scroll >70%
    const handleScroll = () => {
      const scrollPercent = (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100
      if (scrollPercent > 70) setVisible(true)
    }

    window.addEventListener('scroll', handleScroll)
    return () => {
      clearTimeout(timer)
      window.removeEventListener('scroll', handleScroll)
    }
  }, [nextStep, widgetDismissed, settings.showNextStepWidget])

  if (!visible || !nextStep) return null

  return (
    <div className="fixed bottom-4 right-4 z-40 max-w-sm">
      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl border border-gray-200 dark:border-slate-700 p-4">
        <div className="flex items-start justify-between mb-2">
          <h3 className="font-semibold text-gray-900 dark:text-slate-100">
            📍 Próxima Etapa Recomendada
          </h3>
          <button
            onClick={() => dismissWidget()}
            className="text-gray-400 hover:text-gray-600"
            aria-label="Dispensar"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="text-sm text-gray-600 dark:text-slate-400 mb-3">
          {nextStep.label}
        </p>

        <Link
          to={nextStep.path}
          className="block w-full bg-primary text-white py-2 px-4 rounded-lg hover:bg-primary/90 transition-colors text-center"
        >
          Continuar →
        </Link>
      </div>
    </div>
  )
}
```

**Adição em App.tsx:**
```tsx
<>
  <Routes>...</Routes>
  <ChatWidget />
  <NextStepWidget /> {/* Adicionar aqui */}
</>
```

**Verificação:**
- Aparece após 30s OU scroll >70%
- Pode ser dispensado (salva em localStorage)
- Reaparece ao trocar de página (se não foi dispensado globalmente)
- Não aparece se jornada estiver completa

---

### 7. Modal de Conquista (100% Completo)
**Propósito:** Celebrar conclusão da jornada com modal e animação confete.

**Entradas:**
- `useJourneyProgress()` - isJourneyComplete()
- Animação confete CSS pura (sem bibliotecas externas)

**Saída:**
- `src/dashboard/src/components/journey/CompletionBadge.tsx` - Modal
- `src/dashboard/src/components/journey/ConfettiEffect.tsx` - Animação CSS

**ConfettiEffect.tsx (CSS puro):**
```tsx
export function ConfettiEffect() {
  return (
    <div className="fixed inset-0 pointer-events-none z-50">
      {Array.from({ length: 50 }).map((_, i) => (
        <div
          key={i}
          className="absolute w-2 h-2 rounded-full animate-confetti"
          style={{
            left: `${Math.random() * 100}%`,
            top: '-10px',
            backgroundColor: ['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6'][Math.floor(Math.random() * 4)],
            animationDelay: `${Math.random() * 2}s`,
            animationDuration: `${2 + Math.random() * 2}s`
          }}
        />
      ))}
    </div>
  )
}

// Adicionar em globals.css:
@keyframes confetti {
  0% { transform: translateY(0) rotate(0deg); opacity: 1; }
  100% { transform: translateY(100vh) rotate(720deg); opacity: 0; }
}

.animate-confetti {
  animation: confetti 3s ease-in forwards;
}
```

**CompletionBadge.tsx:**
```tsx
export function CompletionBadge() {
  const { isJourneyComplete, achievementShown, markAchievementShown } = useJourneyProgress()
  const [showModal, setShowModal] = useState(false)
  const [showConfetti, setShowConfetti] = useState(false)

  useEffect(() => {
    if (isJourneyComplete() && !achievementShown) {
      setShowConfetti(true)
      setShowModal(true)

      // Parar confete após 2s
      setTimeout(() => setShowConfetti(false), 2000)
    }
  }, [isJourneyComplete, achievementShown])

  const handleClose = () => {
    setShowModal(false)
    markAchievementShown()
  }

  if (!showModal) return null

  return (
    <>
      {showConfetti && <ConfettiEffect />}

      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl max-w-md w-full p-8 text-center">
          <div className="text-6xl mb-4">🎉</div>

          <h2 className="text-2xl font-bold text-gray-900 dark:text-slate-100 mb-2">
            Parabéns, Explorador Completo!
          </h2>

          <p className="text-gray-600 dark:text-slate-400 mb-6">
            Você concluiu toda a jornada de descoberta da solução de transformação digital.
          </p>

          <div className="flex gap-3">
            <a
              href="mailto:contato@exemplo.com"
              className="flex-1 bg-primary text-white py-3 px-4 rounded-lg hover:bg-primary/90 transition-colors"
            >
              📅 Agendar Conversa
            </a>

            <button
              onClick={handleClose}
              className="flex-1 bg-gray-200 dark:bg-slate-700 text-gray-900 dark:text-slate-100 py-3 px-4 rounded-lg hover:bg-gray-300 dark:hover:bg-slate-600 transition-colors"
            >
              Fechar
            </button>
          </div>
        </div>
      </div>
    </>
  )
}
```

**Adição em App.tsx:**
```tsx
<>
  <Routes>...</Routes>
  <ChatWidget />
  <NextStepWidget />
  <CompletionBadge /> {/* Adicionar aqui */}
</>
```

**Verificação:**
- Confete aparece por 2s ao completar 100%
- Modal aparece apenas uma vez (salva em localStorage)
- Animação a 60fps (usar Chrome DevTools Performance)

---

### 8. Página de Configurações
**Propósito:** Permitir que usuário gerencie preferências da jornada.

**Entradas:**
- `SettingsPage.tsx` existente
- `useJourneyProgress()` hook

**Saída:** Modificação em `SettingsPage.tsx` adicionando nova seção

**Implementação:**
```tsx
// Adicionar após seção de permissões em SettingsPage.tsx
<div className="mt-8 bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6">
  <h2 className="text-xl font-bold text-gray-900 dark:text-slate-100 mb-4">
    🗺️ Jornada de Descoberta
  </h2>

  <div className="space-y-4">
    {/* Progresso atual */}
    <div className="p-4 bg-gray-50 dark:bg-slate-700 rounded-lg">
      <p className="text-sm text-gray-600 dark:text-slate-400 mb-2">
        Progresso Atual
      </p>
      <div className="flex items-center gap-4">
        <div className="flex-1 h-2 bg-gray-200 dark:bg-slate-600 rounded-full overflow-hidden">
          <div
            className="h-full bg-primary transition-all duration-500"
            style={{ width: `${completionPercentage}%` }}
          />
        </div>
        <span className="text-lg font-bold text-primary">
          {completionPercentage}%
        </span>
      </div>
      <p className="text-xs text-gray-500 dark:text-slate-500 mt-2">
        {visitedPages.length} de 18 páginas visitadas
      </p>
    </div>

    {/* Toggles */}
    <label className="flex items-center justify-between">
      <span className="text-gray-700 dark:text-slate-300">Mostrar barra de progresso</span>
      <input
        type="checkbox"
        checked={settings.showProgressBar}
        onChange={(e) => updateSettings({ showProgressBar: e.target.checked })}
        className="w-5 h-5 rounded"
      />
    </label>

    <label className="flex items-center justify-between">
      <span className="text-gray-700 dark:text-slate-300">Mostrar sugestões de próxima etapa</span>
      <input
        type="checkbox"
        checked={settings.showNextStepWidget}
        onChange={(e) => updateSettings({ showNextStepWidget: e.target.checked })}
        className="w-5 h-5 rounded"
      />
    </label>

    {/* Botão de reset */}
    <button
      onClick={() => {
        if (confirm('Tem certeza que deseja reiniciar sua jornada? Todo o progresso será perdido.')) {
          resetJourney()
        }
      }}
      className="w-full bg-red-600 text-white py-2 px-4 rounded-lg hover:bg-red-700 transition-colors"
    >
      🔄 Reiniciar Jornada
    </button>
  </div>
</div>
```

**Verificação:**
- Exibe progresso atual corretamente
- Toggles salvam instantaneamente (optimistic update)
- Botão de reset exige confirmação
- Reset limpa localStorage completamente

---

### 9. Tracking Automático ao Trocar Rota
**Propósito:** Registrar automaticamente quando usuário visita uma página.

**Entradas:**
- `Layout.tsx` existente
- `useLocation()` do react-router-dom
- `useJourneyProgress()` hook

**Saída:** Modificação em `Layout.tsx`

**Implementação:**
```tsx
import { useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { useJourneyProgress } from '@/hooks/useJourneyProgress'

export function Layout({ children }: LayoutProps) {
  const location = useLocation()
  const { markPageVisited } = useJourneyProgress()

  useEffect(() => {
    // Identificar página atual e marcar como visitada
    const currentPath = location.pathname
    const currentSection = location.hash.replace('#', '')

    // Lógica de mapeamento path → journey step ID
    // Ex: "/" + "#proposta" → "fundacao-proposta"
    // Ex: "/recrutamento-automatizado" → "solucao-recrutamento"

    const stepId = identifyJourneyStep(currentPath, currentSection)
    if (stepId) {
      markPageVisited(stepId)
    }
  }, [location, markPageVisited])

  return (
    <div className="min-h-screen bg-white dark:bg-slate-900">
      <Header />
      <main>{children}</main>
      <Footer />
    </div>
  )
}
```

**Verificação:**
- Ao navegar para página, progresso atualiza automaticamente
- Funciona com rotas e sections (#hash)
- Sincroniza em todas as abas abertas

---

### 10. Integração no main.tsx
**Propósito:** Adicionar JourneyProgressProvider na hierarquia de Providers.

**Entradas:**
- `main.tsx` existente
- `JourneyProgressContext.tsx` (step 2)

**Saída:** Modificação em `main.tsx`

**Implementação:**
```tsx
import { JourneyProgressProvider } from '@/contexts/JourneyProgressContext'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider>
      <ToastProvider>
        <JourneyProgressProvider> {/* Adicionar aqui */}
          <NotificationProvider>
            <QueueProvider>
              <ChatProvider>
                <BrowserRouter>
                  <ScrollToTop />
                  <App />
                </BrowserRouter>
              </ChatProvider>
            </QueueProvider>
          </NotificationProvider>
        </JourneyProgressProvider>
      </ToastProvider>
    </ThemeProvider>
  </StrictMode>,
)
```

**Verificação:**
- Aplicação compila sem erros
- Context disponível em todos os componentes
- Não quebra Providers existentes

---

## Requisitos

### Funcionais

**RF01 - Tracking de Progresso:**
- Sistema deve rastrear 18 etapas da jornada (Fundação: 4, Soluções: 8, Roadmap: 2, PoC: 4)
- Progresso calculado como porcentagem (0-100%) baseado no peso de cada step
- Dados persistem em localStorage com chave `cia-cuidadores-journey-progress`
- Estrutura: `{ visitedPages: string[], lastVisited: string, completionPercentage: number, timestamp: number, currentPhase: string, achievementShown: boolean, widgetDismissed: boolean, settings: {...} }`

**RF02 - Barra de Progresso Global:**
- Barra horizontal de 2px abaixo do Header
- Cores por fase: Fundação (0-25% azul), Soluções (26-50% verde), Roadmap (51-75% amarelo), PoC (76-99% roxo), Completo (100% verde-sucesso)
- Animação suave ao atualizar (transition 500ms ease-out)
- Tooltip ao hover mostrando: fase atual, % completo, próxima sugestão
- Ocultar em mobile (<768px)

**RF03 - Checklist Visual nos Menus:**
- Ícone ✓ verde = Página visitada (Check icon)
- Ícone 📍 azul pulsante = Página atual (MapPin icon com animate-pulse)
- Ícone ⚪ cinza = Não visitada (Circle icon)
- Páginas visitadas com opacity 0.7
- Próximo item recomendado em negrito com ícone →

**RF04 - Widget "Próxima Etapa":**
- Card flutuante canto inferior direito (bottom-4 right-4)
- Aparecer após: 30s de permanência OU scroll >70% da página
- Conteúdo: título "📍 Próxima Etapa Recomendada", descrição, botões [Continuar →] [Dispensar ×]
- Pode ser minimizado (salva preferência em localStorage)
- Reaparece ao trocar de página (se não foi dispensado globalmente)
- Não aparece se: jornada completa OU usuário desabilitou nas configs

**RF05 - Badge de Conquista (100%):**
- Ao atingir 100%: animação confete CSS por 2s + modal de celebração
- Modal: emoji 🎉, título "Parabéns, Explorador Completo!", texto descritivo, botões [📅 Agendar Conversa] [Fechar]
- Modal aparece apenas UMA VEZ (salva `achievementShown: true` em localStorage)
- Badge permanente no AvatarMenu: "🏆 Explorador" (se 100% completo)

**RF06 - Página de Configurações:**
- Seção "🗺️ Jornada de Descoberta" em `/configuracoes`
- Exibir: barra de progresso atual, X de 18 páginas visitadas
- Toggles: "Mostrar barra de progresso", "Mostrar sugestões de próxima etapa"
- Botão "🔄 Reiniciar Jornada" (exige confirmação, limpa localStorage)

**RF07 - Sincronização Entre Abas:**
- Usar storage event listener do localStorage
- Quando progresso atualiza em uma aba, todas as outras sincronizam automaticamente
- Delay máximo de sincronização: 100ms

### Não Funcionais

**RNF01 - Performance:**
- Todas as animações a 60fps (16ms por frame)
- Usar apenas `transform` e `opacity` para animações (GPU-accelerated)
- Evitar layout thrashing (não animar left/top/right/bottom)
- Debounce ao salvar em localStorage (máx 1x por segundo)
- Memoização pesada em cálculos de progresso (useMemo)

**RNF02 - Acessibilidade (WCAG AA):**
- Barra de progresso: `role="progressbar"`, `aria-valuenow`, `aria-valuemin="0"`, `aria-valuemax="100"`, `aria-label`
- Navegação por teclado: Tab, Enter, Esc funcionam em todos os elementos
- Contraste: mínimo 4.5:1 (WCAG AA) em textos e ícones
- Screen readers: anúncios de progresso via aria-live="polite"
- Foco visível em todos os elementos interativos

**RNF03 - Compatibilidade:**
- Browsers: Chrome 90+, Firefox 88+, Safari 14+, Edge 90+
- Mobile: iOS 14+, Android 10+
- Graceful degradation se localStorage indisponível (modo sem tracking)

**RNF04 - Privacidade:**
- 100% localStorage (client-side only)
- Nenhum tracking externo ou analytics
- Usuário pode limpar dados a qualquer momento
- Dados não são enviados para servidor

**RNF05 - Responsividade:**
- Mobile (<768px): Ocultar barra global, manter ícones nos menus
- Tablet (768-1024px): Barra compacta
- Desktop (>1024px): Experiência completa

---

## Notas de Implementação

### Gotchas e Armadilhas

**1. Framer Motion NÃO está instalado**
- Usar apenas CSS Transitions do Tailwind
- Classe base: `transition-{property} duration-{time} ease-{function}`
- Exemplo: `transition-all duration-500 ease-out`
- Para confete: keyframes CSS customizados em globals.css

**2. localStorage e storage event**
- **Problema:** storage event NÃO dispara na aba que fez a mudança
- **Solução:** Dispatch manual de evento customizado ou usar `useSyncExternalStore`
```typescript
// Abordagem 1: Custom event
const saveProgress = (data: JourneyProgress) => {
  localStorage.setItem('key', JSON.stringify(data))
  window.dispatchEvent(new StorageEvent('storage', { key: 'key', newValue: JSON.stringify(data) }))
}

// Abordagem 2: useSyncExternalStore (React 18+)
const subscribe = (callback: () => void) => {
  window.addEventListener('storage', callback)
  return () => window.removeEventListener('storage', callback)
}
```

**3. Identificação de páginas com hash sections**
- Home "/" possui 4 sections: #proposta, #orquestracao, #plataforma, #api
- Usar `location.pathname + location.hash` para identificar corretamente
- Exemplo: "/" + "#proposta" → step ID "fundacao-proposta"

**4. Cálculo de peso (deve somar 100%)**
```typescript
const JOURNEY_MAP = [
  // Fundação: 4 × 16% = 64% (ajustar para 4 × 6.25% = 25%)
  { id: 'fundacao-proposta', weight: 6.25, phase: 'fundacao' },
  { id: 'fundacao-orquestracao', weight: 6.25, phase: 'fundacao' },
  { id: 'fundacao-plataforma', weight: 6.25, phase: 'fundacao' },
  { id: 'fundacao-api', weight: 6.25, phase: 'fundacao' },

  // Soluções: 8 × 3.125% = 25%
  { id: 'solucao-recrutamento', weight: 3.125, phase: 'solucoes' },
  // ... (8 total)

  // Roadmap: 2 × 12.5% = 25%
  { id: 'roadmap-jornada', weight: 12.5, phase: 'roadmap' },
  { id: 'roadmap-inventario', weight: 12.5, phase: 'roadmap' },

  // PoC: 4 × 6.25% = 25%
  { id: 'poc-dashboard', weight: 6.25, phase: 'poc' },
  // ... (4 total)
]

// Total: 25% + 25% + 25% + 25% = 100% ✓
```

**5. Performance - Evitar re-renders desnecessários**
```typescript
// ❌ Ruim: context value recriado a cada render
<Context.Provider value={{ progress, setProgress, markPageVisited }}>

// ✅ Bom: usar useMemo
const contextValue = useMemo(
  () => ({ progress, setProgress, markPageVisited }),
  [progress]
)
<Context.Provider value={contextValue}>
```

**6. TypeScript - Interfaces e tipos**
```typescript
// types/journey.ts
export type JourneyPhase = 'fundacao' | 'solucoes' | 'roadmap' | 'poc' | 'completo'

export interface JourneyStep {
  id: string
  path: string
  section?: string  // Opcional para seções com hash
  label: string
  phase: JourneyPhase
  weight: number
}

export interface JourneyProgress {
  visitedPages: string[]
  lastVisited: string
  completionPercentage: number
  timestamp: number
  currentPhase: JourneyPhase
  achievementShown: boolean
  widgetDismissed: boolean
  settings: {
    showProgressBar: boolean
    showNextStepWidget: boolean
  }
}

export interface JourneyProgressContextType {
  progress: JourneyProgress
  markPageVisited: (pageId: string) => void
  isPageVisited: (pageId: string) => boolean
  getNextRecommendedStep: () => JourneyStep | null
  resetJourney: () => void
  dismissWidget: () => void
  markAchievementShown: () => void
  updateSettings: (settings: Partial<JourneyProgress['settings']>) => void
  isJourneyComplete: () => boolean
}
```

**7. Tooltip na Barra de Progresso**
- Usar `title` attribute (nativo HTML) ou @headlessui/react Popover
- Exemplo com title (simples):
```tsx
<div
  className="..."
  title={`Jornada de Descoberta\n${completionPercentage}% completo\nPróximo: ${nextStep?.label || 'Nenhum'}`}
>
```

**8. Confete CSS puro (sem bibliotecas)**
```css
/* globals.css */
@keyframes confetti-fall {
  0% {
    transform: translateY(-10px) translateX(0) rotate(0deg);
    opacity: 1;
  }
  100% {
    transform: translateY(100vh) translateX(calc(var(--drift) * 1px)) rotate(720deg);
    opacity: 0;
  }
}

.confetti-piece {
  position: absolute;
  width: 8px;
  height: 8px;
  animation: confetti-fall var(--duration) ease-in forwards;
}
```

**9. Expiração de Progresso (feature futura)**
- Não implementar agora, mas deixar estrutura preparada
- Adicionar campo `expiresAt?: number` em JourneyProgress
- Após 60 dias, mostrar toast: "Quer continuar de onde parou ou reiniciar?"

---

## Testes e Aceitação

### Casos de Teste

**CT01 - Primeira Visita**
- **Entrada:** Usuário abre site pela primeira vez
- **Esperado:**
  - localStorage vazio → progresso 0%
  - Barra em 0%, todos menus com ⚪
  - Widget não aparece (aguardar 30s ou scroll >70%)
- **Comando:**
```javascript
// DevTools Console
localStorage.clear()
location.reload()
// Aguardar 30s
// Verificar: widget aparece
```

**CT02 - Visita de Página**
- **Entrada:** Navegar para `/recrutamento-automatizado`
- **Esperado:**
  - Ícone muda para ✓ verde em "Recrutamento Automatizado"
  - Progresso aumenta (ex: 0% → 3.125%)
  - Fase muda para "solucoes" (se primeira solução visitada após fundação)
- **Comando:**
```javascript
// Verificar localStorage
JSON.parse(localStorage.getItem('cia-cuidadores-journey-progress'))
// Deve conter: visitedPages: ['solucao-recrutamento']
```

**CT03 - Sincronização Entre Abas**
- **Entrada:**
  1. Abrir aba A e aba B
  2. Em aba A, visitar página nova
- **Esperado:**
  - Aba B atualiza progresso automaticamente (<100ms)
  - Barra de progresso sincroniza
  - Ícones sincronizam
- **Comando:**
```bash
# Aba A: navegar para /dashboard-analitico
# Aba B: verificar console
window.addEventListener('storage', (e) => console.log('Storage updated:', e.key))
```

**CT04 - Widget de Próxima Etapa**
- **Entrada:**
  1. Usuário em `/recrutamento-automatizado`
  2. Aguardar 30s
- **Esperado:**
  - Widget aparece no canto inferior direito
  - Mostra próxima sugestão: "Humanização de Relatórios"
  - Botões [Continuar →] [Dispensar ×] funcionam
- **Comando:**
```javascript
// Simular 30s
setTimeout(() => console.log('Widget should appear'), 30000)
```

**CT05 - Scroll >70% Trigger**
- **Entrada:**
  1. Página longa (>2000px de altura)
  2. Scroll até 70% da altura
- **Esperado:**
  - Widget aparece antes de 30s
- **Comando:**
```javascript
window.scrollTo(0, document.body.scrollHeight * 0.7)
// Widget deve aparecer
```

**CT06 - Conquista 100%**
- **Entrada:** Visitar a 18ª página (completar jornada)
- **Esperado:**
  - Confete aparece por 2s
  - Modal de celebração aparece
  - Badge "🏆 Explorador" no AvatarMenu
  - achievementShown = true em localStorage
- **Comando:**
```javascript
// Simular 100%
const progress = JSON.parse(localStorage.getItem('cia-cuidadores-journey-progress'))
progress.visitedPages = JOURNEY_MAP.map(s => s.id) // Todos os IDs
progress.completionPercentage = 100
localStorage.setItem('cia-cuidadores-journey-progress', JSON.stringify(progress))
location.reload()
```

**CT07 - Configurações**
- **Entrada:**
  1. Ir para `/configuracoes`
  2. Desabilitar "Mostrar barra de progresso"
- **Esperado:**
  - Barra desaparece do Header
  - setting salvo em localStorage
  - Mudança reflete em todas as abas
- **Comando:**
```javascript
const progress = JSON.parse(localStorage.getItem('cia-cuidadores-journey-progress'))
console.log(progress.settings.showProgressBar) // Deve ser false
```

**CT08 - Reset de Jornada**
- **Entrada:**
  1. Usuário com progresso 50%
  2. Clicar "🔄 Reiniciar Jornada"
  3. Confirmar no alert
- **Esperado:**
  - localStorage limpo
  - Progresso volta para 0%
  - Todos os ícones voltam para ⚪
  - Barra volta para 0%
- **Comando:**
```javascript
localStorage.getItem('cia-cuidadores-journey-progress') // Deve ser null
```

**CT09 - Performance (60fps)**
- **Entrada:** Visitar 5 páginas rapidamente (1 por segundo)
- **Esperado:**
  - Nenhum lag visual
  - Barra anima suavemente
  - DevTools Performance: nenhum frame >16ms
- **Comando:**
```bash
# Chrome DevTools > Performance
# Gravar enquanto navega rapidamente
# Verificar: FPS estável em 60
```

**CT10 - Acessibilidade (Screen Reader)**
- **Entrada:** Usar VoiceOver (Mac) ou NVDA (Windows)
- **Esperado:**
  - Barra de progresso anuncia: "Progresso da jornada: X por cento"
  - Navegação por Tab funciona em todos os botões
  - Enter ativa ações (continuar, dispensar, etc.)
- **Comando:**
```bash
# Mac: Cmd + F5 para ativar VoiceOver
# Navegar pela página e verificar anúncios
```

### Critérios de Aceitação

- ✅ **CA01:** Progresso persiste entre fechamento/abertura do browser
- ✅ **CA02:** Sincroniza entre múltiplas abas abertas (<100ms delay)
- ✅ **CA03:** Barra de progresso atualiza em tempo real com cores corretas por fase
- ✅ **CA04:** Ícones de status corretos em todos os menus (✓, 📍, ⚪)
- ✅ **CA05:** Widget "Próxima Etapa" aparece no timing correto (30s OU 70% scroll)
- ✅ **CA06:** Modal de conquista aparece só uma vez ao completar 100%
- ✅ **CA07:** Performance: nenhum lag perceptível, FPS estável a 60
- ✅ **CA08:** Funciona em Chrome, Firefox, Safari, Edge (testar em 4 browsers)
- ✅ **CA09:** Acessibilidade WCAG AA: role="progressbar", aria-labels, keyboard nav
- ✅ **CA10:** Pode ser desabilitado completamente nas configurações
- ✅ **CA11:** Responsivo: barra oculta em mobile, funcionalidade mantida
- ✅ **CA12:** Confete CSS a 60fps sem bibliotecas externas

---

## Riscos e Plano de Rollback

### Riscos Identificados

**R01 - localStorage Bloqueado (Safari Private Mode)**
- **Probabilidade:** Média (5-10% usuários)
- **Impacto:** Alto (perda de tracking)
- **Mitigação:**
  - Detectar disponibilidade: `try { localStorage.setItem('test', 'test') } catch (e) { /* fallback */ }`
  - Fallback: modo degradado (in-memory state, sem persistência)
  - Exibir toast: "Modo privado detectado. Progresso não será salvo."

**R02 - Performance em Dispositivos Antigos**
- **Probabilidade:** Baixa (2-5% usuários)
- **Impacto:** Médio (lag visual)
- **Mitigação:**
  - Debounce agressivo (salvar apenas 1x por 2s)
  - Lazy load de componentes pesados (CompletionBadge)
  - Reduzir partículas de confete em mobile (25 em vez de 50)

**R03 - Conflito com Extensions do Browser**
- **Probabilidade:** Baixa (1-3% usuários)
- **Impacto:** Médio (sync quebrado)
- **Mitigação:**
  - Namespace específico: `cia-cuidadores-journey-progress`
  - Validação de dados ao carregar do localStorage
  - Try-catch em todas as operações de localStorage

**R04 - Usuário Limpa Cache Acidentalmente**
- **Probabilidade:** Média (10-15% usuários)
- **Impacto:** Baixo (perde progresso, mas pode refazer)
- **Mitigação:**
  - Mostrar toast ao detectar reset: "Progresso perdido. Deseja recomeçar a jornada?"
  - (Fase 2) Sincronização opcional via backend

**R05 - Breaking Change em React Router**
- **Probabilidade:** Baixa (1-2%)
- **Impacto:** Alto (tracking quebrado)
- **Mitigação:**
  - Usar API estável do React Router v6 (useLocation, useNavigate)
  - Testes E2E cobrindo navegação

### Plano de Rollback

**Cenário 1: Bug Crítico em Produção**
```bash
# 1. Reverter commit do PRP
git revert <commit-hash> --no-edit

# 2. Remover Provider do main.tsx
# Comentar linha: <JourneyProgressProvider>

# 3. Deploy imediato
npm run build && npm run deploy

# 4. Limpar localStorage dos usuários (via hotfix)
# Adicionar script temporário em App.tsx:
if (localStorage.getItem('cia-cuidadores-journey-progress')) {
  localStorage.removeItem('cia-cuidadores-journey-progress')
  alert('Sistema de jornada temporariamente desabilitado. Voltamos em breve!')
}
```

**Cenário 2: Performance Degradada**
```typescript
// Desabilitar features pesadas via feature flag
const FEATURE_FLAGS = {
  confetti: false,        // Desabilitar confete
  nextStepWidget: false,  // Desabilitar widget
  progressBar: true       // Manter apenas barra (leve)
}

// Em cada componente:
if (!FEATURE_FLAGS.confetti) return null
```

**Cenário 3: Compatibilidade com Browser Específico**
```typescript
// Detectar browser problemático e desabilitar
const isProblematicBrowser = /Firefox\/88/.test(navigator.userAgent)

if (isProblematicBrowser) {
  console.warn('Journey tracking disabled due to browser compatibility')
  return null
}
```

**Tempo de Rollback Estimado:** 15-30 minutos

---

## Referências

### 1. Artefatos do Projeto

- `src/dashboard/src/contexts/ThemeContext.tsx` - Padrão de Context + localStorage
- `src/dashboard/src/contexts/NotificationContext.tsx` - Context complexo com múltiplas funções
- `src/dashboard/src/hooks/useNotifications.ts` - Hook customizado com validação
- `src/dashboard/src/app/main.tsx` - Hierarquia de Providers
- `src/dashboard/src/components/Header.tsx` - Menus dropdown e navegação
- `src/dashboard/src/pages/SettingsPage.tsx` - Página de configurações existente

### 2. Exemplos

Nenhum exemplo disponível (pasta `PRPs/exemplos/` não existe).

### 3. Fontes Externas

**React + localStorage:**
- https://stackoverflow.com/questions/71451505/use-react-context-with-local-storage
- https://felixgerschau.com/react-localstorage/
- https://oakhtar147.medium.com/sync-local-storage-state-across-tabs-in-react-using-usesyncexternalstore-613d2c22819e

**Gamificação B2B:**
- https://medium.com/neuronux/gamifying-b2b-software-strategies-and-benefits-for-improved-user-experience-beaba0896d8c
- https://userpilot.com/blog/onboarding-gamification/

**Performance CSS:**
- https://medium.com/outsystems-experts/how-to-achieve-60-fps-animations-with-css3-db7b98610108
- https://tailwindcss.com/docs/transition-property

**Acessibilidade:**
- https://www.w3.org/WAI/ARIA/apg/patterns/meter/
- https://www.digitala11y.com/progressbar-role/
- https://accessibilityinsights.io/info-examples/web/aria-progressbar-name/

---

## Checklist de Execução

### Fase 1: Estrutura e Dados
- [ ] Criar `src/dashboard/src/types/journey.ts` com interfaces TypeScript
- [ ] Criar `src/dashboard/src/utils/journeyMap.ts` com JOURNEY_MAP (18 steps)
- [ ] Implementar funções: `calculateProgress()`, `getNextStep()`, `getCurrentPhase()`, `isJourneyComplete()`
- [ ] Validar: soma de weights = 100%, 18 steps corretos

### Fase 2: Context e Estado
- [ ] Criar `src/dashboard/src/contexts/JourneyProgressContext.tsx`
- [ ] Implementar estado: `JourneyProgress` com localStorage
- [ ] Criar `src/dashboard/src/hooks/useJourneyProgress.ts`
- [ ] Adicionar `JourneyProgressProvider` em `main.tsx` (após ThemeProvider)
- [ ] Testar: localStorage persiste entre reloads

### Fase 3: Sincronização
- [ ] Implementar storage event listener no Context
- [ ] Testar: abrir 2 abas, visitar página em aba A, verificar sync em aba B (<100ms)
- [ ] Adicionar debounce para salvar em localStorage (máx 1x por segundo)

### Fase 4: Barra de Progresso
- [ ] Criar `src/dashboard/src/components/journey/ProgressBar.tsx`
- [ ] Implementar cores por fase (azul, verde, amarelo, roxo, verde-sucesso)
- [ ] Adicionar acessibilidade: role="progressbar", aria-valuenow/min/max, aria-label
- [ ] Adicionar em `Header.tsx` (abaixo do header principal)
- [ ] Testar: animação suave (500ms), oculta em mobile (<768px)

### Fase 5: Ícones de Status
- [ ] Criar `src/dashboard/src/components/journey/MenuItemStatus.tsx`
- [ ] Implementar lógica: ✓ (visitado), 📍 (atual pulsante), ⚪ (não visitado)
- [ ] Integrar em `Header.tsx` nos 4 menus (fundacaoSections, solutions, roadmap, provaDeConceito)
- [ ] Testar: ícones corretos, cores corretas, animação pulse na página atual

### Fase 6: Widget Próxima Etapa
- [ ] Criar `src/dashboard/src/components/journey/NextStepWidget.tsx`
- [ ] Implementar triggers: 30s timer OU scroll >70%
- [ ] Implementar dismissal (salvar em localStorage)
- [ ] Adicionar em `App.tsx` (após ChatWidget)
- [ ] Testar: aparece no timing, botões funcionam, não aparece se completo

### Fase 7: Modal de Conquista
- [ ] Criar `src/dashboard/src/components/journey/ConfettiEffect.tsx` (CSS puro)
- [ ] Adicionar keyframes em `globals.css` (@keyframes confetti)
- [ ] Criar `src/dashboard/src/components/journey/CompletionBadge.tsx`
- [ ] Implementar modal com botões [Agendar] [Fechar]
- [ ] Adicionar em `App.tsx` (após NextStepWidget)
- [ ] Testar: confete 60fps, modal aparece só 1x, achievementShown salvo

### Fase 8: Configurações
- [ ] Modificar `SettingsPage.tsx` adicionando seção "🗺️ Jornada de Descoberta"
- [ ] Implementar: exibição de progresso, toggles (barra, widget), botão reset
- [ ] Testar: toggles salvam instantaneamente, reset exige confirmação e limpa tudo

### Fase 9: Tracking Automático
- [ ] Modificar `Layout.tsx` adicionando useEffect com useLocation
- [ ] Implementar mapeamento: path + hash → journey step ID
- [ ] Chamar `markPageVisited(stepId)` ao detectar mudança de rota
- [ ] Testar: visitar páginas atualiza progresso automaticamente

### Fase 10: Polimento e Testes
- [ ] Adicionar tooltip na barra de progresso (title ou Popover)
- [ ] Adicionar badge "🏆 Explorador" no AvatarMenu (se completo)
- [ ] Testar em 4 browsers: Chrome, Firefox, Safari, Edge
- [ ] Testar acessibilidade: VoiceOver/NVDA, navegação por teclado
- [ ] Testar performance: Chrome DevTools Performance, verificar 60fps
- [ ] Testar mobile: barra oculta, menus funcionam
- [ ] Validar WCAG AA: contraste, aria-labels, keyboard nav
- [ ] Executar todos os casos de teste (CT01-CT10)

### Fase 11: Documentação e Entrega
- [ ] Atualizar README.md (se necessário)
- [ ] Adicionar comentários JSDoc em funções principais
- [ ] Validar TypeScript: `npm run build` sem erros
- [ ] Commit final seguindo convenção: `feat(journey): implementar sistema de jornada de descoberta com progress tracking`

---

**Nível de confiança: 5/5 — justificativa: PRP completo com pesquisa aprofundada, plano detalhado passo a passo, artefatos do projeto mapeados, fontes técnicas confiáveis, checklist exaustivo e mitigação de riscos identificados.**
