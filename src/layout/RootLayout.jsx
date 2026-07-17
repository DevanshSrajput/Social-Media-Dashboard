import { Outlet, useLocation } from 'react-router-dom'
import { Sidebar } from './Sidebar'
import { Topbar } from './Topbar'

export function RootLayout() {
  const location = useLocation()

  return (
    <div className="min-h-screen transition-colors duration-300 bg-light-bg dark:bg-dark-bg text-light-textPrimary dark:text-dark-textPrimary">
      <Sidebar />
      <div className="pl-60 flex flex-col min-h-screen">
        <Topbar />
        <main className="flex-1 p-6 overflow-x-hidden">
          <div key={location.pathname} className="animate-fade-in-up">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  )
}
