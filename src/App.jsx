import { Routes, Route, Navigate } from 'react-router-dom'
import { AppProvider } from './context/AppContext'
import { useApp } from './context/useApp'
import BottomNav from './components/BottomNav'
import Home from './pages/Home'
import Reels from './pages/Reels'
import Explore from './pages/Explore'
import Practice from './pages/Practice'
import Profile from './pages/Profile'
import Onboarding from './pages/Onboarding'

function AppRoutes() {
  const { isOnboarded } = useApp()

  return (
    <div className="max-w-lg mx-auto min-h-dvh bg-bg-dark relative">
      <Routes>
        <Route path="/onboarding" element={<Onboarding />} />
        <Route path="/" element={isOnboarded ? <Home /> : <Navigate to="/onboarding" />} />
        <Route path="/reels" element={isOnboarded ? <Reels /> : <Navigate to="/onboarding" />} />
        <Route path="/explore" element={isOnboarded ? <Explore /> : <Navigate to="/onboarding" />} />
        <Route path="/practice" element={isOnboarded ? <Practice /> : <Navigate to="/onboarding" />} />
        <Route path="/profile" element={isOnboarded ? <Profile /> : <Navigate to="/onboarding" />} />
      </Routes>
      <BottomNav />
    </div>
  )
}

export default function App() {
  return (
    <AppProvider>
      <AppRoutes />
    </AppProvider>
  )
}
