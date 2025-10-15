# PRP — Módulo Dashboards: Métricas e KPIs em Tempo Real

## Declaração do Problema

**Objetivo em uma linha:**
Implementar o módulo Dashboards da Plataforma de Gestão CiaPrime na rota `/dashboard`, exibindo métricas e KPIs em tempo real das 7+ soluções de automação com visualizações reutilizáveis.

**Escopo:**
- Página principal `/dashboard` com visão geral consolidada
- Grid responsivo exibindo métricas de 3 áreas: Recrutamento, Relatórios, Operação
- Componentes reutilizáveis: MetricCard (KPI numérico), ChartCard (gráficos), StatsList
- Integração com 10 componentes indicadores existentes (`dashboard-indicators/`)
- Filtros: período (hoje/semana/mês), solução específica
- Suporte a dark mode completo
- Dados mockados inicialmente (preparação para API futura)

**Restrições:**
- Usar stack existente: React 18 + TypeScript + Tailwind + Vite
- Não implementar backend/API (mock data apenas)
- Seguir sistema de cores primárias #8053BA (já configurado)
- Reutilizar componentes existentes quando possível
- Dark mode via ThemeContext existente

**Premissas:**
- React Router v6 já configurado em App.tsx
- Tailwind com dark mode 'class' funcionando
- ThemeContext disponível para toggle de tema
- Componentes base (Hero, Section, StatsCard) disponíveis
- 10 componentes dashboard-indicators prontos para uso

**Critérios de sucesso:**
- Dashboard exibe métricas de Recrutamento, Relatórios e Operação
- Layout responsivo funciona em mobile (375px+), tablet (768px+), desktop (1920px+)
- Filtros de período atualizam dados exibidos
- Dark mode aplicado em todos componentes
- Performance: First Contentful Paint < 1.5s
- Componentes reutilizáveis por outras soluções

**Entregáveis:**
1. Página `DashboardPage.tsx` na rota `/dashboard`
2. Componentes: `MetricCard`, `ChartCard`, `StatsList`, `DashboardFilters`, `DashboardGrid`
3. Service de dados mockados: `src/services/mockDashboardData.ts`
4. Integração com dashboard-indicators existentes
5. Testes manuais documentados

---

## Artefatos e Convenções do Projeto

| Caminho | Tipo | Relevância | Notas |
|---------|------|------------|-------|
| `src/dashboard/src/app/App.tsx` | Rotas | Alta | React Router v6 configurado, adicionar rota `/dashboard` |
| `src/dashboard/package.json` | Config | Alta | Stack: React 18, Vite 5, TypeScript, Tailwind, lucide-react, react-router-dom |
| `src/dashboard/tailwind.config.js` | Config | Alta | Dark mode 'class', cor primária #8053BA já definida |
| `src/dashboard/src/contexts/ThemeContext.tsx` | Context | Alta | Dark mode já implementado, usar para toggle |
| `src/dashboard/src/components/Hero.tsx` | Component | Média | Componente reutilizável para hero sections |
| `src/dashboard/src/components/Section.tsx` | Component | Média | Wrapper com background gradient/white |
| `src/dashboard/src/components/StatsCard.tsx` | Component | **Alta** | Card existente para stats, pode ser base para MetricCard |
| `src/dashboard/src/components/dashboard-indicators/*` | Components | **Crítica** | 10 componentes de indicadores já criados (FunnelChart, KPITable, TimelineChart, NoShowCard, TimeToHireCard, ChannelPerformance, BestTimeSchedule, CandidateReactivation, OperationalStatus, SmartAlerts) |
| `docs/atlas/projeto/Plataforma de Gestão para o CiaPrime.md` | Docs | **Crítica** | Especificação detalhada do módulo Dashboards (linhas 80-96) |
| `src/dashboard/src/pages/PlataformaDeGestaoParaOCiaPrime.tsx` | Referência | Alta | Mockup visual dos 4 módulos, mostra estrutura esperada (linhas 50-82) |
| `CLAUDE.md` | Convenções | Média | Padrões do projeto, UTF-8, LYT, git commit rules |

---

## Exemplos Aplicáveis

| Caminho | Aspecto | Notas de Reutilização |
|---------|---------|----------------------|
| `PRPs/site-apresentacao-dashboard.md` | Estrutura de rotas React Router v6 | Padrão de rotas com `<Route path="/dashboard" element={<DashboardPage />} />` |
| `PRPs/crud-admin-dashboard-ciaprime.md` | Layout administrativo com sidebar | AdminLayout pattern: grid com sidebar + main content |
| `src/dashboard/src/components/dashboard-indicators/FunnelChart.tsx` | Componente de visualização Recharts | Exemplo de uso de BarChart com Tailwind styling |
| `src/dashboard/src/components/dashboard-indicators/KPITable.tsx` | Tabela de métricas | Padrão de tabela responsiva com dark mode |
| `src/dashboard/src/components/StatsCard.tsx` | Card de estatística | Base para MetricCard, já tem estrutura de ícone + valor + label |

---

## Fontes Externas

| Título | URL | Publicador | Principal Aprendizado | Aplicabilidade |
|--------|-----|------------|----------------------|----------------|
| Tremor - Tailwind UI Components for Dashboards | https://www.tremor.so/ | Tremor | Biblioteca open-source com 35+ componentes React styled com Tailwind, built on Recharts | **Alta** - alternativa a criar do zero, componentes prontos Tailwind+Recharts |
| Building Responsive React Dashboard with TailwindCSS | https://medium.com/@codisy.co/building-a-responsive-react-dashboard-with-tailwindcss-59e85a6f8756 | Medium/Codisy | Grid responsivo com Tailwind: `grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3`, cards adaptativos | **Alta** - layout responsivo pattern |
| Real-Time Dashboards with React and WebSockets | https://www.wildnetedge.com/blogs/building-real-time-dashboards-with-react-and-websockets | WildNet Edge | Polling vs WebSockets para updates, batching de eventos (100-200ms), Snapshot + Delta pattern | **Média** - futuro (Fase 2 com API real) |
| ReactJS for Dashboards and Data Visualization | https://www.bacancytechnology.com/blog/reactjs-for-dashboards-and-data-visualization | Bacancy | Best practices: componentização, React.memo, lazy loading, limitar renders a 10-15fps | **Alta** - otimização performance |
| GitHub: react-tailwind-dashboard | https://github.com/luck18210/react-tailwind-dashboard | luck18210 | Exemplo prático completo: Tailwind+Recharts+React, estrutura de pastas, components | **Alta** - referência de código open-source |
| Recharts Tutorial | https://levelup.gitconnected.com/react-recharts-tutorial-199c51dbcbbd | Level Up Coding | Tutorial Recharts: BarChart, LineChart, AreaChart, customização colors/tooltips | **Alta** - implementação de gráficos |

---

## Plano Passo a Passo

### 1. Instalar Dependências de Visualização
**Propósito:** Adicionar biblioteca de charts ao projeto
**Entradas:** `package.json` existente
**Saída:** Recharts instalado via npm
**Verificação:** `npm list recharts` mostra versão instalada, import `import { BarChart } from 'recharts'` funciona

### 2. Criar Estrutura de Diretórios Dashboard
**Propósito:** Organizar componentes do módulo Dashboards de forma modular
**Entradas:** Estrutura `src/dashboard/src/` existente
**Saída:** Diretórios criados: `src/pages/Dashboard/`, `src/components/dashboard/`, `src/services/`
**Verificação:** Estrutura existe, alias `@` funciona para imports

### 3. Criar Service de Dados Mockados
**Propósito:** Fonte centralizada de dados mockados para métricas
**Entradas:** Especificações das métricas da documentação
**Saída:** `src/services/mockDashboardData.ts` com funções `getRecruitmentMetrics()`, `getReportsMetrics()`, `getOperationMetrics()`
**Verificação:** Funções retornam objetos tipados com dados realistas

### 4. Implementar MetricCard Reutilizável
**Propósito:** Componente base para exibir KPI numérico com ícone
**Entradas:** StatsCard existente como referência
**Saída:** `src/components/dashboard/MetricCard.tsx` com props: icon, label, value, change (%, trend)
**Verificação:** Renderiza com mock props, suporta dark mode, ícone lucide-react

### 5. Implementar ChartCard Reutilizável
**Propósito:** Card wrapper para gráficos Recharts
**Entradas:** Exemplos dashboard-indicators
**Saída:** `src/components/dashboard/ChartCard.tsx` com title, children (chart), actions (filtros)
**Verificação:** Aceita children (BarChart, LineChart), estilo consistente

### 6. Criar DashboardGrid Layout
**Propósito:** Sistema de grid responsivo para organizar cards
**Entradas:** Padrões Tailwind grid
**Saída:** `src/components/dashboard/DashboardGrid.tsx` com breakpoints: `grid-cols-1 md:grid-cols-2 lg:grid-cols-3`
**Verificação:** Layout adapta corretamente em mobile/tablet/desktop

### 7. Implementar DashboardFilters
**Propósito:** Controles de filtro: período (hoje/semana/mês), solução
**Entradas:** UI de filtros com select/tabs
**Saída:** `src/components/dashboard/DashboardFilters.tsx` com state management (useState)
**Verificação:** Selecionar filtro dispara callback onChange com valores

### 8. Criar Página Principal DashboardPage
**Propósito:** Página raiz `/dashboard` montando todos componentes
**Entradas:** Componentes implementados
**Saída:** `src/pages/Dashboard/DashboardPage.tsx` com 3 seções: Recrutamento, Relatórios, Operação
**Verificação:** Página renderiza com dados mockados, filtros funcionam

### 9. Integrar Componentes dashboard-indicators
**Propósito:** Reutilizar 10 componentes existentes no dashboard
**Entradas:** `src/components/dashboard-indicators/*`
**Saída:** Imports e uso de FunnelChart, KPITable, NoShowCard, etc no DashboardPage
**Verificação:** Componentes renderizam integrados ao layout

### 10. Adicionar Rota ao App.tsx
**Propósito:** Registrar rota `/dashboard` no React Router
**Entradas:** `src/app/App.tsx` existente
**Saída:** `<Route path="/dashboard" element={<DashboardPage />} />` adicionado
**Verificação:** Navegar para `/dashboard` carrega página corretamente

### 11. Aplicar Dark Mode Completo
**Propósito:** Garantir suporte a tema escuro em todos componentes
**Entradas:** ThemeContext existente, classes `dark:`
**Saída:** Todos componentes com classes `bg-white dark:bg-slate-800`, `text-gray-900 dark:text-slate-100`, etc
**Verificação:** Toggle dark mode atualiza cores em tempo real

### 12. Otimizar Performance
**Propósito:** Aplicar React.memo, lazy loading
**Entradas:** Componentes implementados
**Saída:** `React.memo()` em MetricCard, ChartCard; `React.lazy()` para DashboardPage
**Verificação:** React DevTools Profiler mostra redução de re-renders

### 13. Testes de Responsividade
**Propósito:** Validar layout em múltiplos tamanhos
**Entradas:** Dashboard completo
**Saída:** Testes manuais em 375px (mobile), 768px (tablet), 1920px (desktop)
**Verificação:** Grid adapta, cards redimensionam, scrolls funcionam

### 14. Documentar Componentes
**Propósito:** JSDoc e README para reutilização
**Entradas:** Componentes finalizados
**Saída:** Comentários JSDoc, `src/components/dashboard/README.md` com exemplos
**Verificação:** Outro desenvolvedor consegue usar componentes seguindo README

---

## Requisitos

### Funcionais

**RF01** - Dashboard exibe 3 seções principais: Recrutamento, Relatórios, Operação
**RF02** - Seção Recrutamento mostra: Currículos hoje, Entrevistas agendadas, Taxa de conversão
**RF03** - Seção Relatórios mostra: Enviados hoje, Aprovação automática, Aguardando revisão
**RF04** - Seção Operação mostra: Guardiões ativos, Assistidos ativos, Escalas hoje, Em risco de perder prêmio
**RF05** - Filtro de período: Hoje, Esta Semana, Este Mês
**RF06** - Filtro por solução específica (dropdown com 7 opções)
**RF07** - Componente MetricCard exibe: ícone, label, valor, mudança percentual (trend ↗️↘️)
**RF08** - Componente ChartCard aceita qualquer gráfico Recharts como children
**RF09** - Integração com 10 componentes dashboard-indicators existentes
**RF10** - Navegação: Link "Dashboard" no header/sidebar leva para `/dashboard`

### Não Funcionais

**RNF01** - Performance: First Contentful Paint < 1.5s
**RNF02** - Responsividade: Layout funcional em mobile (375px+), tablet (768px+), desktop (1920px+)
**RNF03** - Acessibilidade: Navegação por teclado, labels em ícones, contraste WCAG AA
**RNF04** - Dark Mode: Suporte completo com ThemeContext, smooth transition
**RNF05** - Componentização: Componentes reutilizáveis por outros módulos (Notificações, Chat, Fila)
**RNF06** - Manutenibilidade: TypeScript typed, JSDoc comentado, README com exemplos
**RNF07** - Escalabilidade: Estrutura preparada para integração futura com API real

---

## Notas de Implementação

### Estrutura de Diretórios

```
src/dashboard/src/
├── pages/
│   └── Dashboard/
│       ├── DashboardPage.tsx           # Página principal /dashboard
│       └── sections/
│           ├── RecruitmentSection.tsx  # Seção Recrutamento
│           ├── ReportsSection.tsx      # Seção Relatórios
│           └── OperationSection.tsx    # Seção Operação
├── components/
│   └── dashboard/
│       ├── MetricCard.tsx              # Card de KPI numérico
│       ├── ChartCard.tsx               # Wrapper para gráficos
│       ├── StatsList.tsx               # Lista de estatísticas
│       ├── DashboardGrid.tsx           # Grid responsivo
│       ├── DashboardFilters.tsx        # Filtros período + solução
│       └── README.md                   # Documentação de uso
├── services/
│   └── mockDashboardData.ts            # Dados mockados
└── types/
    └── dashboard.ts                    # Interfaces TypeScript
```

### TypeScript Types

```typescript
// src/types/dashboard.ts

export interface MetricData {
  label: string
  value: number | string
  change?: number          // Percentual de mudança
  trend?: 'up' | 'down'    // Direção da mudança
  icon?: string            // Nome do ícone lucide-react
}

export interface RecruitmentMetrics {
  curriculosHoje: number
  entrevistasAgendadas: number
  taxaConversao: number    // Percentual
}

export interface ReportsMetrics {
  enviadosHoje: number
  totalEsperados: number
  aprovacaoAutomatica: number  // Percentual
  aguardandoRevisao: number
}

export interface OperationMetrics {
  guardioesAtivos: number
  assistidosAtivos: number
  escalasHoje: number
  emRisco: number          // Guardiões em risco de perder prêmio
}

export type PeriodFilter = 'hoje' | 'semana' | 'mes'

export type SolutionFilter = 'todas' | 'recrutamento' | 'relatorios' | 'expectativas' | 'matching' | 'entrevista' | 'dashboard' | 'chat'
```

### Mock Data Service

```typescript
// src/services/mockDashboardData.ts

import { RecruitmentMetrics, ReportsMetrics, OperationMetrics, PeriodFilter } from '@/types/dashboard'

export function getRecruitmentMetrics(period: PeriodFilter): RecruitmentMetrics {
  // Dados variam por período
  const data = {
    hoje: { curriculosHoje: 38, entrevistasAgendadas: 12, taxaConversao: 87 },
    semana: { curriculosHoje: 142, entrevistasAgendadas: 45, taxaConversao: 82 },
    mes: { curriculosHoje: 580, entrevistasAgendadas: 198, taxaConversao: 85 }
  }
  return data[period]
}

export function getReportsMetrics(period: PeriodFilter): ReportsMetrics {
  const data = {
    hoje: { enviadosHoje: 285, totalEsperados: 300, aprovacaoAutomatica: 94, aguardandoRevisao: 3 },
    semana: { enviadosHoje: 1420, totalEsperados: 1500, aprovacaoAutomatica: 92, aguardandoRevisao: 12 },
    mes: { enviadosHoje: 6200, totalEsperados: 6500, aprovacaoAutomatica: 93, aguardandoRevisao: 35 }
  }
  return data[period]
}

export function getOperationMetrics(): OperationMetrics {
  // Métricas operacionais são em tempo real (não variam por período de análise)
  return {
    guardioesAtivos: 167,
    assistidosAtivos: 81,
    escalasHoje: 145,
    emRisco: 8
  }
}
```

### MetricCard Component Pattern

```typescript
// src/components/dashboard/MetricCard.tsx

import { LucideIcon } from 'lucide-react'
import { ArrowUp, ArrowDown } from 'lucide-react'

interface MetricCardProps {
  icon: LucideIcon
  label: string
  value: number | string
  change?: number          // ex: 23 para +23%
  trend?: 'up' | 'down'
  colorClass?: string      // ex: 'text-blue-500' para ícone
}

export function MetricCard({ icon: Icon, label, value, change, trend, colorClass = 'text-primary' }: MetricCardProps) {
  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-slate-700">
      <div className="flex items-center justify-between mb-4">
        <Icon className={`w-8 h-8 ${colorClass}`} />
        {change !== undefined && (
          <div className={`flex items-center gap-1 text-sm font-semibold ${
            trend === 'up' ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
          }`}>
            {trend === 'up' ? <ArrowUp className="w-4 h-4" /> : <ArrowDown className="w-4 h-4" />}
            {Math.abs(change)}%
          </div>
        )}
      </div>
      <h3 className="text-sm text-gray-600 dark:text-slate-400 mb-1">{label}</h3>
      <p className="text-3xl font-bold text-gray-900 dark:text-slate-100">{value}</p>
    </div>
  )
}
```

### Recharts Integration Pattern

```typescript
// Exemplo de uso dentro de ChartCard

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

const data = [
  { name: 'Seg', curriculos: 32 },
  { name: 'Ter', curriculos: 45 },
  { name: 'Qua', curriculos: 38 },
  // ...
]

<ChartCard title="Currículos por Dia">
  <ResponsiveContainer width="100%" height={250}>
    <BarChart data={data}>
      <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
      <XAxis dataKey="name" stroke="#6b7280" />
      <YAxis stroke="#6b7280" />
      <Tooltip
        contentStyle={{
          backgroundColor: 'white',
          border: '1px solid #e5e7eb',
          borderRadius: '8px'
        }}
      />
      <Bar dataKey="curriculos" fill="#8053BA" radius={[8, 8, 0, 0]} />
    </BarChart>
  </ResponsiveContainer>
</ChartCard>
```

### Dark Mode Pattern

Aplicar em todos componentes:

```typescript
// Classes Tailwind com dark:
className="bg-white dark:bg-slate-800
           text-gray-900 dark:text-slate-100
           border-gray-200 dark:border-slate-700"

// Recharts colors dinâmicos
const { theme } = useTheme()
const chartColors = {
  grid: theme === 'dark' ? '#334155' : '#e5e7eb',
  text: theme === 'dark' ? '#94a3b8' : '#6b7280'
}
```

### Gotchas

1. **Recharts com Dark Mode:** Recharts não detecta dark mode automaticamente. Precisa passar cores manualmente baseado em `theme`.

2. **Responsive Container Height:** `ResponsiveContainer` precisa de height explícito ou parent com height definida:
   ```tsx
   <div className="h-64"> {/* Parent com height */}
     <ResponsiveContainer width="100%" height="100%">
       {/* Chart */}
     </ResponsiveContainer>
   </div>
   ```

3. **Grid Responsivo Tailwind:** Usar breakpoints corretos:
   ```
   grid-cols-1        // Mobile: 1 coluna
   md:grid-cols-2     // Tablet: 2 colunas
   lg:grid-cols-3     // Desktop: 3 colunas
   ```

4. **Performance com Recharts:** Charts são pesados. Usar React.memo() nos ChartCards e limitar re-renders.

5. **Lucide Icons:** Importar apenas ícones usados para otimizar bundle:
   ```typescript
   import { Users, FileText, Calendar } from 'lucide-react'
   // ❌ NÃO: import * as Icons from 'lucide-react'
   ```

---

## Testes e Aceitação

### Casos de Teste

**TC01 - Dashboard renderiza com dados mockados**
- **Entrada:** Navegar para `/dashboard`
- **Saída esperada:** Página carrega com 3 seções (Recrutamento, Relatórios, Operação), dados mockados visíveis
- **Verificação:** Valores aparecem em MetricCards, sem erros de console

**TC02 - Filtro de período atualiza métricas**
- **Entrada:** Selecionar "Esta Semana" no filtro
- **Saída esperada:** Valores de Recrutamento mudam (38 → 142 currículos)
- **Verificação:** Dados refletem período selecionado

**TC03 - MetricCard exibe mudança percentual**
- **Entrada:** MetricCard com props `change={23} trend="up"`
- **Saída esperada:** Badge verde com seta ↗️ e "23%"
- **Verificação:** Cor e ícone corretos (verde = up, vermelho = down)

**TC04 - ChartCard renderiza gráfico Recharts**
- **Entrada:** ChartCard com BarChart como children
- **Saída esperada:** Gráfico renderiza com dados, tooltip funciona ao hover
- **Verificação:** Gráfico interativo, sem erros

**TC05 - Componentes dashboard-indicators integrados**
- **Entrada:** Dashboard usa FunnelChart, KPITable
- **Saída esperada:** Componentes renderizam integrados ao layout
- **Verificação:** Estilos consistentes, dark mode funciona

**TC06 - Dark mode aplicado**
- **Entrada:** Toggle dark mode no header
- **Saída esperada:** Background muda para escuro, texto para claro, gráficos adaptam cores
- **Verificação:** Todas cores invertem corretamente

**TC07 - Layout responsivo mobile**
- **Entrada:** Resize viewport para 375px
- **Saída esperada:** Grid vira 1 coluna, cards empilham verticalmente, gráficos redimensionam
- **Verificação:** Sem overflow horizontal, scrolls funcionam

**TC08 - Layout responsivo tablet**
- **Entrada:** Viewport 768px
- **Saída esperada:** Grid vira 2 colunas
- **Verificação:** Distribuição equilibrada

**TC09 - Layout responsivo desktop**
- **Entrada:** Viewport 1920px
- **Saída esperada:** Grid vira 3 colunas, usa espaço completo
- **Verificação:** Não há espaço vazio excessivo

**TC10 - Performance FCP**
- **Entrada:** Abrir `/dashboard` com cache limpo
- **Saída esperada:** First Contentful Paint < 1.5s
- **Verificação:** Medir com Lighthouse ou Chrome DevTools Performance

### Critérios de Aceitação

✅ **Essenciais:**
1. Rota `/dashboard` acessível e renderiza sem erros
2. 3 seções principais exibem dados mockados realistas
3. Filtro de período funciona e atualiza métricas
4. Dark mode completo e suave (transition)
5. Layout responsivo em mobile, tablet, desktop

✅ **Desejáveis:**
6. 10 componentes dashboard-indicators integrados
7. MetricCard mostra trends com cores e ícones corretos
8. ChartCard aceita qualquer gráfico Recharts
9. Performance: FCP < 1.5s, re-renders otimizados
10. Documentação JSDoc + README completos

### Comandos Reproduzíveis

```bash
# 1. Instalar dependência Recharts
cd src/dashboard
npm install recharts

# 2. Rodar dev server
npm run dev
# Abre em http://localhost:5173

# 3. Navegar para dashboard
# Abrir navegador: http://localhost:5173/dashboard

# 4. Testar filtros
# Clicar em "Esta Semana", verificar valores mudam

# 5. Testar dark mode
# Clicar no toggle de tema no header, verificar cores invertem

# 6. Testar responsividade
# DevTools → Device Toolbar
# - iPhone SE (375px)
# - iPad (768px)
# - Desktop (1920px)
# Verificar grid adapta corretamente

# 7. Medir performance
# DevTools → Lighthouse
# Rodar audit, verificar Performance score
# FCP deve ser < 1.5s

# 8. Build de produção
npm run build

# 9. Preview produção
npm run preview
# Verificar funcionamento em produção

# 10. Verificar bundle size
ls -lh dist/assets/
# Bundle JS principal deve ser < 500KB
```

---

## Riscos e Plano de Rollback

### Riscos

1. **R01 - Recharts aumenta muito o bundle size**
   - **Probabilidade:** Média
   - **Impacto:** Médio (performance)
   - **Mitigação:** Tree-shaking de Recharts, importar apenas componentes usados, lazy load de charts
   - **Rollback:** Usar biblioteca mais leve (chart.js) ou CSS puro para gráficos simples

2. **R02 - Performance ruim com muitos re-renders**
   - **Probabilidade:** Média
   - **Impacto:** Alto
   - **Mitigação:** React.memo em componentes, useMemo para computações, limitar updates a 10-15fps
   - **Rollback:** Remover filtros em tempo real, usar botão "Aplicar"

3. **R03 - Dark mode inconsistente em Recharts**
   - **Probabilidade:** Alta (comum com Recharts)
   - **Impacto:** Baixo (UX)
   - **Mitigação:** Passar cores dinamicamente baseado em theme, testar todos charts
   - **Rollback:** Fixar tema claro apenas ou usar biblioteca com dark mode nativo (Tremor)

4. **R04 - Layout quebra em mobile**
   - **Probabilidade:** Baixa
   - **Impacto:** Alto
   - **Mitigação:** Testar cedo em múltiplos dispositivos, usar Tailwind breakpoints padrão
   - **Rollback:** Layout fixo para desktop, redirecionar mobile para versão simplificada

5. **R05 - Integração com dashboard-indicators existentes falha**
   - **Probabilidade:** Baixa
   - **Impacto:** Médio
   - **Mitigação:** Verificar props compatíveis, adaptar wrappers se necessário
   - **Rollback:** Criar versões simplificadas desses componentes

### Plano de Rollback

**Se Recharts causar problemas:**
- Usar Tremor (https://tremor.so) - biblioteca pronta com Tailwind
- Ou Chart.js com react-chartjs-2 (mais leve)

**Se performance for crítica:**
- Reduzir número de metrics exibidos
- Desabilitar atualização em tempo real (dados estáticos)
- Lazy load de seções (carregar sob demanda)

**Se dark mode não funcionar:**
- Manter apenas light mode por enquanto
- Adicionar dark mode em iteração futura

**Se layout responsivo falhar:**
- Priorizar desktop (90% dos usuários administrativos)
- Mobile mostra mensagem "Melhor visualização em desktop"

---

## Referências

### 1. Artefatos do projeto

- `src/dashboard/src/app/App.tsx` — Sistema de rotas React Router v6
- `src/dashboard/tailwind.config.js` — Configuração Tailwind com dark mode
- `src/dashboard/src/contexts/ThemeContext.tsx` — Context para dark mode toggle
- `src/dashboard/src/components/dashboard-indicators/` — 10 componentes prontos (FunnelChart, KPITable, etc.)
- `docs/atlas/projeto/Plataforma de Gestão para o CiaPrime.md` — Especificação do módulo Dashboards
- `src/dashboard/src/pages/PlataformaDeGestaoParaOCiaPrime.tsx` — Mockup visual de referência

### 2. Exemplos

- `PRPs/site-apresentacao-dashboard.md` — Estrutura de rotas e componentes React
- `PRPs/crud-admin-dashboard-ciaprime.md` — Layout admin com sidebar pattern
- `src/dashboard/src/components/StatsCard.tsx` — Base para MetricCard

### 3. Fontes externas

- **Tremor**: https://www.tremor.so/ - Componentes Tailwind+Recharts prontos
- **Building Responsive React Dashboard with TailwindCSS**: https://medium.com/@codisy.co/building-a-responsive-react-dashboard-with-tailwindcss-59e85a6f8756 - Grid responsivo
- **Recharts Tutorial**: https://levelup.gitconnected.com/react-recharts-tutorial-199c51dbcbbd - Implementação de gráficos
- **Real-Time Dashboards with WebSockets**: https://www.wildnetedge.com/blogs/building-real-time-dashboards-with-react-and-websockets - Atualização de dados (futuro)
- **react-tailwind-dashboard GitHub**: https://github.com/luck18210/react-tailwind-dashboard - Referência de código

---

## Checklist de Execução

### Setup e Dependências

- [ ] Instalar Recharts: `cd src/dashboard && npm install recharts`
- [ ] Criar diretório: `src/pages/Dashboard/`
- [ ] Criar diretório: `src/components/dashboard/`
- [ ] Criar diretório: `src/services/`
- [ ] Criar arquivo: `src/types/dashboard.ts` com interfaces TypeScript

### Service de Dados Mockados

- [ ] Criar `src/services/mockDashboardData.ts`
- [ ] Implementar função `getRecruitmentMetrics(period: PeriodFilter): RecruitmentMetrics`
- [ ] Implementar função `getReportsMetrics(period: PeriodFilter): ReportsMetrics`
- [ ] Implementar função `getOperationMetrics(): OperationMetrics`
- [ ] Adicionar dados realistas para períodos: hoje, semana, mês

### Componentes Base

- [ ] Criar `src/components/dashboard/MetricCard.tsx`
  - [ ] Props: icon, label, value, change, trend, colorClass
  - [ ] Renderizar ícone lucide-react
  - [ ] Exibir badge de mudança (% com seta)
  - [ ] Aplicar dark mode classes
- [ ] Criar `src/components/dashboard/ChartCard.tsx`
  - [ ] Props: title, children, actions (opcional)
  - [ ] Wrapper com padding e border
  - [ ] Header com title e actions
  - [ ] Body aceita children (Recharts components)
- [ ] Criar `src/components/dashboard/StatsList.tsx`
  - [ ] Lista vertical de estatísticas
  - [ ] Props: items array
- [ ] Criar `src/components/dashboard/DashboardGrid.tsx`
  - [ ] Grid responsivo: `grid-cols-1 md:grid-cols-2 lg:grid-cols-3`
  - [ ] Gap e padding adequados
- [ ] Criar `src/components/dashboard/DashboardFilters.tsx`
  - [ ] Select de período: Hoje, Esta Semana, Este Mês
  - [ ] Select de solução: Todas, Recrutamento, Relatórios, etc.
  - [ ] State management com useState
  - [ ] Props onChange para callbacks

### Seções do Dashboard

- [ ] Criar `src/pages/Dashboard/sections/RecruitmentSection.tsx`
  - [ ] Usar MetricCard para: Currículos, Entrevistas, Taxa Conversão
  - [ ] Integrar FunnelChart de dashboard-indicators
  - [ ] Aplicar grid layout
- [ ] Criar `src/pages/Dashboard/sections/ReportsSection.tsx`
  - [ ] Usar MetricCard para: Enviados, Aprovação, Aguardando Revisão
  - [ ] Integrar KPITable ou SmartAlerts
  - [ ] Aplicar grid layout
- [ ] Criar `src/pages/Dashboard/sections/OperationSection.tsx`
  - [ ] Usar MetricCard para: Guardiões, Assistidos, Escalas, Em Risco
  - [ ] Integrar OperationalStatus component
  - [ ] Aplicar grid layout

### Página Principal

- [ ] Criar `src/pages/Dashboard/DashboardPage.tsx`
  - [ ] Importar e usar DashboardFilters no topo
  - [ ] State para período selecionado (useState)
  - [ ] Buscar dados mockados com `getMethods(selectedPeriod)`
  - [ ] Renderizar RecruitmentSection com dados
  - [ ] Renderizar ReportsSection com dados
  - [ ] Renderizar OperationSection com dados
  - [ ] Aplicar padding e spacing adequados

### Integração com Projeto

- [ ] Atualizar `src/app/App.tsx`
  - [ ] Importar DashboardPage: `import { DashboardPage } from '@/pages/Dashboard/DashboardPage'`
  - [ ] Adicionar rota: `<Route path="/dashboard" element={<Layout><DashboardPage /></Layout>} />`
- [ ] Atualizar navegação (Header ou Sidebar)
  - [ ] Adicionar link "Dashboard" que navega para `/dashboard`

### Dark Mode

- [ ] Aplicar classes dark: em MetricCard
- [ ] Aplicar classes dark: em ChartCard
- [ ] Aplicar classes dark: em DashboardGrid
- [ ] Aplicar classes dark: em DashboardFilters
- [ ] Aplicar classes dark: em todas sections
- [ ] Testar Recharts com cores dinâmicas (theme context)
  - [ ] CartesianGrid stroke={isDark ? '#334155' : '#e5e7eb'}
  - [ ] XAxis/YAxis stroke={isDark ? '#94a3b8' : '#6b7280'}
  - [ ] Tooltip background dinâmico

### Otimização

- [ ] Aplicar `React.memo()` em MetricCard
- [ ] Aplicar `React.memo()` em ChartCard
- [ ] Aplicar `React.lazy()` em DashboardPage
- [ ] Usar `useMemo()` para computações pesadas (ex: filtros)
- [ ] Limitar imports de lucide-react (apenas ícones usados)

### Testes

- [ ] Testar rota `/dashboard` carrega sem erros
- [ ] Testar filtro de período atualiza valores
- [ ] Testar filtro de solução (se implementado)
- [ ] Testar MetricCard com todas props (icon, change, trend)
- [ ] Testar ChartCard com BarChart e LineChart
- [ ] Testar integração com 3+ componentes dashboard-indicators
- [ ] Testar dark mode toggle (todas cores invertem)
- [ ] Testar responsividade mobile (375px) - grid 1 coluna
- [ ] Testar responsividade tablet (768px) - grid 2 colunas
- [ ] Testar responsividade desktop (1920px) - grid 3 colunas
- [ ] Medir performance com Lighthouse (FCP < 1.5s)
- [ ] Verificar bundle size: `npm run build && ls -lh dist/assets/`

### Documentação

- [ ] Adicionar JSDoc comments em todos componentes
- [ ] Criar `src/components/dashboard/README.md`
  - [ ] Explicar uso de MetricCard com exemplos
  - [ ] Explicar uso de ChartCard com exemplos
  - [ ] Listar props de cada componente
  - [ ] Incluir screenshots (opcional)
- [ ] Documentar estrutura de dados mockados
- [ ] Documentar como adicionar novas métricas

---

**Nível de confiança: 4/5 — justificativa: Stack bem definido e testado, componentes dashboard-indicators já existentes facilitam integração, padrões Tailwind+Recharts consolidados na indústria; risco mitigável está em performance com múltiplos gráficos e dark mode do Recharts.**
