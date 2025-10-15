/**
 * DashboardGrid - Sistema de grid responsivo para organizar cards
 * Adapta automaticamente para mobile (1 col), tablet (2 cols), desktop (3 cols)
 */

import { ReactNode } from 'react'

interface DashboardGridProps {
  children: ReactNode
  columns?: 1 | 2 | 3 | 4  // Número de colunas no desktop (padrão: 3)
}

export function DashboardGrid({ children, columns = 3 }: DashboardGridProps) {
  const gridCols = {
    1: 'lg:grid-cols-1',
    2: 'lg:grid-cols-2',
    3: 'lg:grid-cols-3',
    4: 'lg:grid-cols-4'
  }

  return (
    <div className={`grid grid-cols-1 md:grid-cols-2 ${gridCols[columns]} gap-6`}>
      {children}
    </div>
  )
}
