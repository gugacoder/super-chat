# Componentes Dashboard

Biblioteca de componentes reutilizáveis para construção de dashboards analíticos.

## Componentes Disponíveis

### MetricCard

Card para exibir KPIs numéricos com ícone, valor e indicador de mudança.

**Props:**
- `icon` (LucideIcon) - Ícone do lucide-react
- `label` (string) - Rótulo descritivo da métrica
- `value` (number | string) - Valor principal a exibir
- `change?` (number) - Percentual de mudança (ex: 23 para +23%)
- `trend?` ('up' | 'down') - Direção da mudança (seta verde/vermelha)
- `colorClass?` (string) - Classe CSS para cor do ícone (padrão: 'text-primary')

**Exemplo:**
```tsx
import { MetricCard } from '@/components/dashboard/MetricCard'
import { Users } from 'lucide-react'

<MetricCard
  icon={Users}
  label="Usuários Ativos"
  value={167}
  change={12}
  trend="up"
  colorClass="text-blue-600 dark:text-blue-400"
/>
```

---

### ChartCard

Wrapper para gráficos que fornece layout consistente com título e ações opcionais.

**Props:**
- `title` (string) - Título do card
- `children` (ReactNode) - Conteúdo do card (geralmente um gráfico Recharts)
- `actions?` (ReactNode) - Elementos opcionais para o header (filtros, botões)

**Exemplo:**
```tsx
import { ChartCard } from '@/components/dashboard/ChartCard'
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer } from 'recharts'

<ChartCard title="Vendas por Mês">
  <ResponsiveContainer width="100%" height={250}>
    <BarChart data={data}>
      <XAxis dataKey="month" />
      <YAxis />
      <Bar dataKey="sales" fill="#8053BA" />
    </BarChart>
  </ResponsiveContainer>
</ChartCard>
```

---

### DashboardGrid

Sistema de grid responsivo que adapta automaticamente o layout.

**Props:**
- `children` (ReactNode) - Elementos filhos a serem organizados no grid
- `columns?` (1 | 2 | 3 | 4) - Número de colunas no desktop (padrão: 3)

**Breakpoints:**
- Mobile (< 768px): 1 coluna
- Tablet (768px - 1024px): 2 colunas
- Desktop (> 1024px): 3 colunas (ou conforme prop `columns`)

**Exemplo:**
```tsx
import { DashboardGrid } from '@/components/dashboard/DashboardGrid'
import { MetricCard } from '@/components/dashboard/MetricCard'

<DashboardGrid columns={3}>
  <MetricCard {...metricProps1} />
  <MetricCard {...metricProps2} />
  <MetricCard {...metricProps3} />
</DashboardGrid>
```

---

### DashboardFilters

Controles de filtro para período e soluções.

**Props:**
- `selectedPeriod` (PeriodFilter) - Período selecionado ('hoje' | 'semana' | 'mes')
- `selectedSolution` (SolutionFilter) - Solução selecionada
- `onPeriodChange` ((period: PeriodFilter) => void) - Callback quando período muda
- `onSolutionChange` ((solution: SolutionFilter) => void) - Callback quando solução muda

**Exemplo:**
```tsx
import { DashboardFilters } from '@/components/dashboard/DashboardFilters'
import { useState } from 'react'

const [period, setPeriod] = useState<PeriodFilter>('hoje')
const [solution, setSolution] = useState<SolutionFilter>('todas')

<DashboardFilters
  selectedPeriod={period}
  selectedSolution={solution}
  onPeriodChange={setPeriod}
  onSolutionChange={setSolution}
/>
```

---

## Dark Mode

Todos os componentes suportam dark mode automaticamente via ThemeContext.

As classes Tailwind com prefixo `dark:` alternam automaticamente quando o tema é 'dark'.

---

## Performance

- **MetricCard** e **ChartCard** usam `React.memo()` para evitar re-renders desnecessários
- **DashboardPage** usa `React.lazy()` para code-splitting

---

## Integração com Recharts

Para gráficos Recharts com dark mode:

```tsx
import { useTheme } from '@/contexts/ThemeContext'

const { theme } = useTheme()

const chartColors = {
  grid: theme === 'dark' ? '#334155' : '#e5e7eb',
  text: theme === 'dark' ? '#94a3b8' : '#6b7280',
  bar: '#8053BA'
}

<BarChart data={data}>
  <CartesianGrid stroke={chartColors.grid} />
  <XAxis stroke={chartColors.text} />
  <YAxis stroke={chartColors.text} />
  <Tooltip
    contentStyle={{
      backgroundColor: theme === 'dark' ? '#1e293b' : 'white',
      border: `1px solid ${chartColors.grid}`
    }}
  />
  <Bar dataKey="value" fill={chartColors.bar} />
</BarChart>
```

---

## Dados Mockados

Use o service `mockDashboardData` para obter dados de demonstração:

```tsx
import {
  getRecruitmentMetrics,
  getReportsMetrics,
  getOperationMetrics
} from '@/services/mockDashboardData'

const metrics = getRecruitmentMetrics('semana')
```

---

**Criado por:** Módulo Dashboard - Plataforma de Gestão CiaPrime
**Versão:** 1.0.0
**Data:** 2025-10-15
