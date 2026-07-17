import { Sun, Moon } from 'lucide-react'
import { useApp } from '../../context/AppContext'

export function ThemeToggle() {
  const { theme, toggleTheme } = useApp()
  const isDark = theme === 'dark'

  return (
    <button
      onClick={toggleTheme}
      className="relative flex items-center justify-between w-14 h-8 p-1 rounded-full bg-light-border dark:bg-dark-border cursor-pointer transition-colors duration-200"
      aria-label="Toggle Theme"
    >
      <div
        className={`absolute w-6 h-6 rounded-full bg-light-surface dark:bg-dark-card shadow-md transform transition-transform duration-200 ease-in-out ${
          isDark ? 'translate-x-6' : 'translate-x-0'
        }`}
      />
      <Sun className="w-4 h-4 text-brand-overview z-10 ml-1" />
      <Moon className="w-4 h-4 text-brand-twitter z-10 mr-1" />
    </button>
  )
}
