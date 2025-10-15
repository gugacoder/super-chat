import { LucideIcon } from 'lucide-react'
import { ReactNode } from 'react'

interface FeatureCardProps {
  icon: LucideIcon
  title: string
  description: string
  gradient?: boolean
  children?: ReactNode
}

export function FeatureCard({ icon: Icon, title, description, gradient = false, children }: FeatureCardProps) {
  return (
    <div className={`
      group relative p-8 rounded-2xl transition-all duration-300 hover:scale-105 hover:shadow-2xl
      ${gradient
        ? 'bg-gradient-to-br from-primary to-purple-600 dark:from-primary-dark dark:to-purple-800 text-white dark:text-slate-100'
        : 'bg-white dark:bg-slate-800 border-2 border-gray-100 dark:border-slate-700 hover:border-primary/30 dark:hover:border-primary-light/30'
      }
    `}>
      {/* Icon container */}
      <div className={`
        inline-flex p-4 rounded-xl mb-6 transition-transform duration-300 group-hover:scale-110
        ${gradient ? 'bg-white/20 dark:bg-slate-100/20' : 'bg-primary/10 dark:bg-primary-light/10'}
      `}>
        <Icon className={`w-8 h-8 ${gradient ? 'text-white dark:text-slate-100' : 'text-primary dark:text-primary-light'}`} />
      </div>

      {/* Content */}
      <h3 className={`text-2xl font-bold mb-4 ${gradient ? 'text-white dark:text-slate-100' : 'text-gray-900 dark:text-slate-100'}`}>
        {title}
      </h3>

      <p className={`text-lg leading-relaxed mb-6 ${gradient ? 'text-purple-100 dark:text-purple-200' : 'text-gray-600 dark:text-slate-400'}`}>
        {description}
      </p>

      {children && (
        <div className="mt-6 pt-6 border-t border-current/10">
          {children}
        </div>
      )}
    </div>
  )
}
