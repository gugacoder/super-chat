interface StatsCardProps {
  value: string
  label: string
  trend?: string
  icon?: string
}

export function StatsCard({ value, label, trend, icon }: StatsCardProps) {
  return (
    <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-shadow duration-300 border border-gray-100">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <p className="text-4xl md:text-5xl font-bold text-primary mb-2">
            {value}
          </p>
          <p className="text-gray-600 text-lg font-medium">
            {label}
          </p>
        </div>
        {icon && (
          <div className="text-4xl opacity-20">
            {icon}
          </div>
        )}
      </div>
      {trend && (
        <div className="mt-4 pt-4 border-t border-gray-100">
          <p className="text-sm text-green-600 font-semibold">
            {trend}
          </p>
        </div>
      )}
    </div>
  )
}
