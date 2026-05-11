import { useLocation, useNavigate } from 'react-router-dom'
import { Home, Search, BookOpen, User, Film } from 'lucide-react'
import { useApp } from '../context/useApp'

const NAV_ITEMS = [
  { path: '/', icon: Home, label: 'Home' },
  { path: '/reels', icon: Film, label: 'Reels' },
  { path: '/explore', icon: Search, label: 'Explore' },
  { path: '/practice', icon: BookOpen, label: 'Practice' },
  { path: '/profile', icon: User, label: 'Profile' },
]

export default function BottomNav() {
  const location = useLocation()
  const navigate = useNavigate()
  const { user } = useApp()

  if (location.pathname === '/onboarding') return null
  if (location.pathname === '/reels') return null

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-bg-dark/95 backdrop-blur-lg border-t border-border">
      <div className="flex items-center justify-around px-2 py-1 max-w-lg mx-auto">
        {NAV_ITEMS.map(item => {
          const isActive = location.pathname === item.path
          const Icon = item.icon

          if (item.path === '/profile') {
            return (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className="flex flex-col items-center gap-0.5 py-2 px-3 min-w-[56px]"
              >
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${
                  isActive ? 'ring-2 ring-primary gradient-primary text-white' : 'bg-bg-elevated text-text-muted'
                }`}>
                  {user?.avatar || 'S'}
                </div>
                <span className={`text-[10px] font-medium ${isActive ? 'text-white' : 'text-text-muted'}`}>
                  {item.label}
                </span>
              </button>
            )
          }

          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className="flex flex-col items-center gap-0.5 py-2 px-3 min-w-[56px] group"
            >
              {item.path === '/reels' ? (
                <div className={`p-1.5 rounded-xl transition-all ${isActive ? 'gradient-primary shadow-lg shadow-primary/30' : ''}`}>
                  <Icon className={`w-6 h-6 transition-all ${isActive ? 'text-white' : 'text-text-muted group-hover:text-white'}`} />
                </div>
              ) : (
                <Icon className={`w-6 h-6 transition-all ${isActive ? 'text-white' : 'text-text-muted group-hover:text-white'}`} />
              )}
              <span className={`text-[10px] font-medium transition-all ${isActive ? 'text-white' : 'text-text-muted'}`}>
                {item.label}
              </span>
              {isActive && <div className="w-1 h-1 rounded-full bg-primary" />}
            </button>
          )
        })}
      </div>
    </div>
  )
}
