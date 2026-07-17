import { useLocation } from 'react-router-dom'
import { useApp } from '../context/AppContext'

export function Topbar() {
  const { timeRange, setTimeRange } = useApp()
  const location = useLocation()

  let activePlatform = 'overview'
  let title = 'Overview'

  if (location.pathname === '/twitter') {
    activePlatform = 'twitter'
    title = 'Twitter / X Analytics'
  } else if (location.pathname === '/instagram') {
    activePlatform = 'instagram'
    title = 'Instagram Analytics'
  } else if (location.pathname === '/linkedin') {
    activePlatform = 'linkedin'
    title = 'LinkedIn Analytics'
  }

  const activeBg = {
    overview: 'bg-brand-overview',
    twitter: 'bg-brand-twitter',
    instagram: 'bg-brand-instagram',
    linkedin: 'bg-brand-linkedin'
  }[activePlatform]

  const ranges = [
    { label: '7D', value: '7d' },
    { label: '30D', value: '30d' },
    { label: '90D', value: '90d' }
  ]

  return (
    <header className="sticky top-0 z-40 w-full h-16 border-b flex items-center justify-between px-6 transition-colors duration-200 bg-light-surface border-light-border dark:bg-dark-surface dark:border-dark-border text-light-textPrimary dark:text-dark-textPrimary">
      <h1 className="text-lg font-semibold tracking-tight font-sans">{title}</h1>
      <div className="flex items-center gap-1.5 p-1 rounded-lg bg-light-bg dark:bg-dark-bg border border-light-border dark:border-dark-border">
        {ranges.map((r) => {
          const isActive = timeRange === r.value
          return (
            <button
              key={r.value}
              onClick={() => setTimeRange(r.value)}
              className={`px-3 py-1 text-xs font-semibold rounded-md transition-all duration-200 ${
                isActive
                  ? `${activeBg} text-white`
                  : 'text-light-textSecondary dark:text-dark-textSecondary hover:bg-black/5 dark:hover:bg-white/5'
              }`}
            >
              {r.label}
            </button>
          )
        })}
      </div>
    </header>
  )
}
