import { Routes, Route } from 'react-router-dom'
import { AppProvider } from './context/AppContext'
import { RootLayout } from './layout/RootLayout'
import { Overview } from './pages/Overview'
import { TwitterPage } from './pages/TwitterPage'
import { InstagramPage } from './pages/InstagramPage'
import { LinkedInPage } from './pages/LinkedInPage'

function App() {
  return (
    <AppProvider>
      <Routes>
        <Route path="/" element={<RootLayout />}>
          <Route index element={<Overview />} />
          <Route path="twitter" element={<TwitterPage />} />
          <Route path="instagram" element={<InstagramPage />} />
          <Route path="linkedin" element={<LinkedInPage />} />
        </Route>
      </Routes>
    </AppProvider>
  )
}

export default App
