import { useLocation } from 'react-router-dom'
import { useApp } from '../context/AppContext'

const routeConfig = {
  '/': { platform: 'overview', title: 'Overview', color: '#6366F1' },
  '/twitter': { platform: 'twitter', title: 'Twitter / X Analytics', color: '#1DA1F2' },
  '/instagram': { platform: 'instagram', title: 'Instagram Analytics', color: '#E1306C' },
  '/linkedin': { platform: 'linkedin', title: 'LinkedIn Analytics', color: '#0077B5' },
}

const ranges = [
  { label: '7D', value: '7d' },
  { label: '30D', value: '30d' },
  { label: '90D', value: '90d' },
]

export function Topbar() {
  const { timeRange, setTimeRange } = useApp()
  const { pathname } = useLocation()
  const { title, color } = routeConfig[pathname] || routeConfig['/']

  return (
    <header className="sticky top-0 z-40 w-full h-16 border-b flex items-center justify-between px-6 transition-colors duration-300 bg-light-surface/80 dark:bg-dark-surface/80 backdrop-blur-xl border-light-border dark:border-dark-border">
      <div className="flex items-center gap-3">
        <div className="w-1 h-5 rounded-full transition-colors duration-300" style={{ backgroundColor: color }} />
        <h1 className="text-lg font-semibold tracking-tight">{title}</h1>
      </div>
      <div className="flex items-center gap-1 p-1 rounded-lg bg-light-bg dark:bg-dark-bg border border-light-border dark:border-dark-border">
        {ranges.map((r) => (
          <button
            key={r.value}
            onClick={() => setTimeRange(r.value)}
            className={`px-3 py-1 text-xs font-semibold rounded-md transition-all duration-300 ${
              timeRange === r.value
                ? 'text-white shadow-sm'
                : 'text-light-textSecondary dark:text-dark-textSecondary hover:bg-black/5 dark:hover:bg-white/5'
            }`}
            style={timeRange === r.value ? { backgroundColor: color } : undefined}
          >
            {r.label}
          </button>
        ))}
      </div>
    </header>
  )
}
