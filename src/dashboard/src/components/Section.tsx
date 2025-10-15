import { ReactNode } from 'react'

interface SectionProps {
  id?: string
  title?: string
  subtitle?: string
  children: ReactNode
  background?: 'white' | 'gray' | 'gradient'
  className?: string
}

export function Section({ id, title, subtitle, children, background = 'white', className = '' }: SectionProps) {
  const bgClasses = {
    white: 'bg-white dark:bg-slate-900',
    gray: 'bg-gray-50 dark:bg-slate-800',
    gradient: 'bg-gradient-to-br from-purple-50 via-white to-indigo-50 dark:from-slate-800 dark:via-slate-900 dark:to-slate-800'
  }

  return (
    <section id={id} className={`py-20 px-4 ${bgClasses[background]} ${className}`}>
      <div className="container mx-auto max-w-6xl">
        {(title || subtitle) && (
          <div className="text-center mb-16">
            {subtitle && (
              <p className="text-primary dark:text-primary-light text-sm font-semibold uppercase tracking-wider mb-4">
                {subtitle}
              </p>
            )}
            {title && (
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-slate-100 mb-4">
                {title}
              </h2>
            )}
          </div>
        )}

        {children}
      </div>
    </section>
  )
}
