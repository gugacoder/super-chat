import { LucideIcon } from 'lucide-react'
import { ReactNode } from 'react'

interface ProcessStepProps {
  number: number
  icon: LucideIcon
  title: string
  description: string
  children?: ReactNode
  isLast?: boolean
}

export function ProcessStep({ number, icon: Icon, title, description, children, isLast = false }: ProcessStepProps) {
  return (
    <div className="relative">
      {/* Connector Line */}
      {!isLast && (
        <div className="absolute left-8 top-16 w-0.5 h-full bg-gradient-to-b from-primary/30 dark:from-primary-light/30 to-transparent -z-10" />
      )}

      <div className="flex gap-6">
        {/* Number + Icon */}
        <div className="flex-shrink-0">
          <div className="relative">
            <div className="w-16 h-16 bg-gradient-to-br from-primary to-purple-600 dark:from-primary-dark dark:to-purple-800 rounded-2xl flex items-center justify-center shadow-lg">
              <Icon className="w-8 h-8 text-white dark:text-slate-100" />
            </div>
            <div className="absolute -top-2 -right-2 w-8 h-8 bg-white dark:bg-slate-800 rounded-full flex items-center justify-center text-primary dark:text-primary-light font-bold text-sm border-2 border-primary dark:border-primary-light shadow-md">
              {number}
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 pb-12">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-slate-100 mb-3">
            {title}
          </h3>
          <p className="text-lg text-gray-600 dark:text-slate-400 leading-relaxed mb-4">
            {description}
          </p>
          {children && (
            <div className="mt-6">
              {children}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
