import { ReactNode } from 'react'

interface HeroProps {
  title: string
  subtitle?: string
  description?: string
  children?: ReactNode
  gradient?: boolean
}

export function Hero({ title, subtitle, description, children, gradient = true }: HeroProps) {
  return (
    <section className={`relative py-20 px-4 overflow-hidden ${
      gradient
        ? 'bg-gradient-to-br from-primary via-purple-600 to-indigo-700 dark:from-primary-dark dark:via-purple-800 dark:to-indigo-900'
        : 'bg-primary dark:bg-primary-dark'
    }`}>
      {/* Decorative elements */}
      <div className="absolute inset-0 opacity-10 dark:opacity-5">
        <div className="absolute top-10 right-10 w-72 h-72 bg-white dark:bg-slate-200 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 left-10 w-96 h-96 bg-white dark:bg-slate-200 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="text-center text-white dark:text-slate-100">
          {subtitle && (
            <p className="text-purple-200 dark:text-purple-300 text-sm font-semibold uppercase tracking-wider mb-4">
              {subtitle}
            </p>
          )}

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
            {title}
          </h1>

          {description && (
            <p className="text-xl md:text-2xl text-purple-100 dark:text-purple-200 mb-8 max-w-3xl mx-auto leading-relaxed">
              {description}
            </p>
          )}

          {children && (
            <div className="mt-10">
              {children}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
