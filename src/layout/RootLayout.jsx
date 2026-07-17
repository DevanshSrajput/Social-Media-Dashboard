import { Outlet } from 'react-router-dom'
import { Sidebar } from './Sidebar'
import { Topbar } from './Topbar'

export function RootLayout() {
  return (
    <div className="min-h-screen transition-colors duration-200 bg-light-bg dark:bg-dark-bg text-light-textPrimary dark:text-dark-textPrimary">
      <Sidebar />
      <div className="pl-60 flex flex-col min-h-screen">
        <Topbar />
        <main className="flex-1 p-6 overflow-x-hidden">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
