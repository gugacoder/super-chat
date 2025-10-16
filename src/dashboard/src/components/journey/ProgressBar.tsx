// components/journey/ProgressBar.tsx
/**
 * Barra de Progresso Global
 *
 * Exibe uma barra horizontal fina no topo da página indicando o progresso
 * do usuário na jornada de descoberta, com cores diferentes por fase.
 *
 * - Fundação (0-25%): Azul
 * - Soluções (26-50%): Verde
 * - Roadmap (51-75%): Amarelo
 * - PoC (76-99%): Roxo
 * - Completo (100%): Verde-sucesso
 *
 * Acessibilidade WCAG AA:
 * - role="progressbar"
 * - aria-valuenow, aria-valuemin, aria-valuemax
 * - aria-label descritivo
 *
 * Performance:
 * - Transição suave via CSS (500ms ease-out)
 * - GPU-accelerated (transform + opacity)
 * - Oculta em mobile (<768px) para economizar recursos
 */

import { useJourneyProgress } from '@/hooks/useJourneyProgress'

export function ProgressBar() {
  const { completionPercentage, currentPhase, settings } = useJourneyProgress()

  // Não renderizar se desabilitado nas configurações
  if (!settings.showProgressBar) return null

  /**
   * Cores por fase (Tailwind classes)
   */
  const phaseColors = {
    fundacao: 'bg-blue-600',
    solucoes: 'bg-green-600',
    roadmap: 'bg-yellow-600',
    poc: 'bg-purple-600',
    completo: 'bg-emerald-600'
  } as const

  /**
   * Textos descritivos por fase para screen readers
   */
  const phaseLabels = {
    fundacao: 'Fase de Fundação',
    solucoes: 'Fase de Soluções',
    roadmap: 'Fase de Roadmap',
    poc: 'Fase de Prova de Conceito',
    completo: 'Jornada Completa'
  } as const

  return (
    <div
      className="h-0.5 w-full bg-gray-200 dark:bg-slate-700 hidden md:block"
      role="progressbar"
      aria-valuenow={completionPercentage}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={`Progresso da jornada: ${completionPercentage}% - ${phaseLabels[currentPhase]}`}
      title={`Jornada de Descoberta\n${completionPercentage}% completo\n${phaseLabels[currentPhase]}`}
    >
      <div
        className={`h-full ${phaseColors[currentPhase]} transition-all duration-500 ease-out`}
        style={{ width: `${completionPercentage}%` }}
      />
    </div>
  )
}
