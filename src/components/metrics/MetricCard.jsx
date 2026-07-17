import { ArrowUpRight, ArrowDownRight } from 'lucide-react'

export function MetricCard({ label, value, delta, icon: Icon, isPercent = false, platformColor }) {
  const isPositive = delta >= 0
  const formattedValue = isPercent
    ? `${value.toFixed(1)}%`
    : new Intl.NumberFormat().format(value)

  const formattedDelta = delta !== undefined
    ? `${isPositive ? '+' : ''}${delta.toFixed(1)}%`
    : ''

  return (
    <div
      className="p-5 rounded-xl border relative overflow-hidden transition-all duration-200 hover:scale-[1.01] hover:shadow-md bg-light-card border-light-border dark:bg-dark-card dark:border-dark-border text-light-textPrimary dark:text-dark-textPrimary"
      style={{ borderBottom: `3px solid ${platformColor}` }}
    >
      <div className="flex justify-between items-center mb-3">
        <span className="text-sm font-medium text-light-textSecondary dark:text-dark-textSecondary font-sans">
          {label}
        </span>
        {Icon && <Icon className="w-5 h-5" style={{ color: platformColor }} />}
      </div>
      <div className="text-3xl font-semibold font-mono tracking-tight mb-2">
        {formattedValue}
      </div>
      <div className="flex items-center gap-1 text-xs font-semibold">
        {delta !== undefined && (
          <>
            <span
              className={`flex items-center font-mono ${
                isPositive ? 'text-delta-positive' : 'text-delta-negative'
              }`}
            >
              {isPositive ? (
                <ArrowUpRight className="w-3.5 h-3.5" />
              ) : (
                <ArrowDownRight className="w-3.5 h-3.5" />
              )}
              {formattedDelta}
            </span>
            <span className="text-light-textSecondary dark:text-dark-textSecondary font-sans">
              vs last period
            </span>
          </>
        )}
      </div>
    </div>
  )
}
