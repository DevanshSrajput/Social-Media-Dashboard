import { NavLink } from 'react-router-dom'
import { LayoutDashboard } from 'lucide-react'
import { TwitterIcon as Twitter, InstagramIcon as Instagram, LinkedinIcon as Linkedin } from '../components/ui/BrandIcons'
import { ThemeToggle } from '../components/ui/ThemeToggle'

export function Sidebar() {
  const links = [
    { path: '/', name: 'Overview', icon: LayoutDashboard, color: 'text-brand-overview border-brand-overview bg-brand-overview/10' },
    { path: '/twitter', name: 'Twitter / X', icon: Twitter, color: 'text-brand-twitter border-brand-twitter bg-brand-twitter/10' },
    { path: '/instagram', name: 'Instagram', icon: Instagram, color: 'text-brand-instagram border-brand-instagram bg-brand-instagram/10' },
    { path: '/linkedin', name: 'LinkedIn', icon: Linkedin, color: 'text-brand-linkedin border-brand-linkedin bg-brand-linkedin/10' },
  ]

  return (
    <aside className="w-60 h-screen fixed left-0 top-0 border-r transition-colors duration-200 flex flex-col justify-between p-4 bg-light-surface border-light-border dark:bg-dark-surface dark:border-dark-border text-light-textPrimary dark:text-dark-textPrimary">
      <div>
        <div className="flex items-center gap-2 px-3 py-4 mb-6">
          <div className="w-8 h-8 rounded-lg bg-brand-overview flex items-center justify-center text-white font-bold text-lg font-mono">S</div>
          <span className="font-bold text-xl tracking-tight">SocialPulse</span>
        </div>
        <nav className="flex flex-col gap-1">
          {links.map((link) => {
            const Icon = link.icon
            return (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-2.5 rounded-r-md border-l-0 text-sm font-medium transition-all duration-150 ${
                    isActive
                      ? `border-l-[3px] ${link.color}`
                      : 'text-light-textSecondary dark:text-dark-textSecondary hover:bg-black/5 dark:hover:bg-white/5'
                  }`
                }
              >
                <Icon className="w-5 h-5" />
                {link.name}
              </NavLink>
            )
          })}
        </nav>
      </div>
      <div className="flex items-center justify-between border-t p-3 border-light-border dark:border-dark-border">
        <span className="text-xs text-light-textSecondary dark:text-dark-textSecondary font-semibold">Theme</span>
        <ThemeToggle />
      </div>
    </aside>
  )
}
