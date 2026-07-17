import { createContext, useContext, useState, useEffect } from 'react'

const AppContext = createContext()

export function AppProvider({ children }) {
  const [theme, setTheme] = useState(
    () => localStorage.getItem('theme') || 'dark'
  )
  const [timeRange, setTimeRange] = useState('30d')

  useEffect(() => {
    localStorage.setItem('theme', theme)
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [theme])

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
  }

  return (
    <AppContext.Provider value={{ theme, toggleTheme, timeRange, setTimeRange }}>
      {children}
    </AppContext.Provider>
  )
}

export const useApp = () => useContext(AppContext)
