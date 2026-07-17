import { NavLink } from 'react-router-dom'
import { LayoutDashboard } from 'lucide-react'
import { TwitterIcon as Twitter, InstagramIcon as Instagram, LinkedinIcon as Linkedin } from '../components/ui/BrandIcons'
import { ThemeToggle } from '../components/ui/ThemeToggle'

const links = [
  { path: '/', name: 'Overview', icon: LayoutDashboard, color: '#6366F1' },
  { path: '/twitter', name: 'Twitter / X', icon: Twitter, color: '#1DA1F2' },
  { path: '/instagram', name: 'Instagram', icon: Instagram, color: '#E1306C' },
  { path: '/linkedin', name: 'LinkedIn', icon: Linkedin, color: '#0077B5' },
]

function Logo() {
  return (
    <svg viewBox="0 0 32 32" className="w-8 h-8 shrink-0" aria-hidden="true">
      <defs>
        <linearGradient id="logo-g" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
          <stop stopColor="#818CF8"/><stop offset="1" stopColor="#6366F1"/>
        </linearGradient>
      </defs>
      <rect width="32" height="32" rx="8" fill="url(#logo-g)"/>
      <path d="M10 22V14l6-4 6 4v8" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M13 22v-5h6v5" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <circle cx="16" cy="13" r="1.5" fill="#fff"/>
    </svg>
  )
}

export function Sidebar() {
  return (
    <aside className="w-60 h-screen fixed left-0 top-0 border-r transition-colors duration-300 flex flex-col justify-between p-4 bg-light-surface border-light-border dark:bg-dark-surface dark:border-dark-border">
      <div>
        <div className="flex items-center gap-2.5 px-3 py-4 mb-6">
          <Logo />
          <div className="flex flex-col">
            <span className="font-bold text-lg tracking-tight leading-none">SocialPulse</span>
            <span className="text-[10px] font-medium text-light-textSecondary dark:text-dark-textSecondary tracking-wider uppercase">Analytics</span>
          </div>
        </div>
        <nav className="flex flex-col gap-1">
          {links.map((link) => {
            const Icon = link.icon
            return (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === '/'}
                className={({ isActive }) =>
                  `group flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'text-white'
                      : 'text-light-textSecondary dark:text-dark-textSecondary hover:translate-x-1'
                  }`
                }
                style={({ isActive }) =>
                  isActive
                    ? { backgroundColor: link.color + '18', color: link.color, boxShadow: `inset 3px 0 0 ${link.color}` }
                    : undefined
                }
              >
                <Icon className="w-5 h-5 transition-transform duration-200 group-hover:scale-110" />
                {link.name}
              </NavLink>
            )
          })}
        </nav>
      </div>
      <div className="space-y-3">
        <div className="flex items-center gap-2 px-3">
          <span className="w-2 h-2 rounded-full bg-delta-positive animate-pulse-glow text-delta-positive" />
          <span className="text-[10px] font-semibold text-light-textSecondary dark:text-dark-textSecondary tracking-wider uppercase">Live Mock Data</span>
        </div>
        <div className="flex items-center justify-between border-t p-3 border-light-border dark:border-dark-border">
          <span className="text-xs text-light-textSecondary dark:text-dark-textSecondary font-semibold">Theme</span>
          <ThemeToggle />
        </div>
      </div>
    </aside>
  )
}
