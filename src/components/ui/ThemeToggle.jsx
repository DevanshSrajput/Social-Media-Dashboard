import { Sun, Moon } from 'lucide-react'
import { useApp } from '../../context/AppContext'

export function ThemeToggle() {
  const { theme, toggleTheme } = useApp()
  const isDark = theme === 'dark'

  return (
    <button
      onClick={toggleTheme}
      className="relative flex items-center w-14 h-7 rounded-full cursor-pointer transition-colors duration-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-overview/50 bg-light-border dark:bg-dark-border"
      aria-label="Toggle Theme"
    >
      <div
        className={`absolute w-5 h-5 rounded-full shadow-lg transform transition-all duration-500 ease-[cubic-bezier(0.68,-0.6,0.32,1.6)] ${
          isDark
            ? 'translate-x-[30px] bg-slate-700 shadow-blue-500/20'
            : 'translate-x-[4px] bg-white shadow-amber-400/30'
        }`}
      />
      <Sun className={`w-3.5 h-3.5 ml-1.5 z-10 transition-all duration-500 ${isDark ? 'text-dark-textSecondary opacity-50 rotate-0' : 'text-amber-500 opacity-100 rotate-90'}`} />
      <Moon className={`w-3.5 h-3.5 ml-auto mr-1.5 z-10 transition-all duration-500 ${isDark ? 'text-blue-400 opacity-100 -rotate-12' : 'text-light-textSecondary opacity-50 rotate-0'}`} />
    </button>
  )
}
