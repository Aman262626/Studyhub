import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/useApp'
import { SUBJECTS } from '../data/exams'
import { STORIES } from '../data/reels'
import { Heart, MessageCircle, Send, Bookmark, BookmarkCheck, Play, Bell, Search } from 'lucide-react'

function StoryCircle({ story }) {
  return (
    <div className="flex flex-col items-center gap-1.5 flex-shrink-0">
      <div className={`w-16 h-16 rounded-full p-[2px] ${story.isLive ? 'bg-gradient-to-br from-secondary via-danger to-primary-light' : 'bg-gradient-to-br from-primary to-primary-light'}`}>
        <div className="w-full h-full rounded-full bg-bg-dark p-[2px]">
          <div
            className="w-full h-full rounded-full flex items-center justify-center text-white font-bold text-lg"
            style={{ backgroundColor: story.color }}
          >
            {story.avatar}
          </div>
        </div>
      </div>
      <span className="text-[10px] text-text-secondary w-16 text-center truncate">{story.user}</span>
      {story.isLive && (
        <span className="text-[8px] bg-danger text-white px-1.5 py-0.5 rounded-full font-bold -mt-1">LIVE</span>
      )}
    </div>
  )
}

function FeedCard({ reel, onLike, onBookmark }) {
  const navigate = useNavigate()
  const subject = SUBJECTS.find(s => s.id === reel.subject)

  return (
    <div className="bg-bg-card border border-border rounded-2xl overflow-hidden animate-slide-up">
      <div className="flex items-center gap-3 px-4 py-3">
        <div
          className="w-9 h-9 rounded-full flex items-center justify-center text-white font-bold text-sm"
          style={{ backgroundColor: subject?.color || '#6C3CE1' }}
        >
          {reel.channelAvatar}
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="text-sm font-semibold text-white truncate">{reel.channel}</h4>
          <p className="text-xs text-text-muted">{subject?.name || 'Study'}</p>
        </div>
        <button className="text-primary text-xs font-bold px-3 py-1 rounded-full border border-primary">
          Follow
        </button>
      </div>

      <button
        onClick={() => navigate('/reels')}
        className="relative w-full aspect-video bg-bg-elevated group cursor-pointer"
      >
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-16 h-16 rounded-full bg-black/60 flex items-center justify-center backdrop-blur-sm group-hover:bg-primary/80 transition-all group-hover:scale-110">
            <Play className="w-7 h-7 text-white ml-1" fill="white" />
          </div>
        </div>
        <div className="absolute bottom-3 right-3 bg-black/70 text-white text-xs px-2 py-1 rounded-md backdrop-blur-sm">
          {reel.duration}
        </div>
        <div className="absolute top-3 left-3 bg-primary/90 text-white text-xs px-2 py-1 rounded-full backdrop-blur-sm font-medium">
          {subject?.icon} {subject?.name}
        </div>
        <div className="w-full h-full bg-gradient-to-br from-bg-elevated to-bg-card flex items-center justify-center">
          <span className="text-4xl">{subject?.icon || '📚'}</span>
        </div>
      </button>

      <div className="px-4 py-3">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-4">
            <button onClick={() => onLike(reel.id)} className="flex items-center gap-1.5 group">
              <Heart
                className={`w-6 h-6 transition-all group-active:scale-125 ${reel.isLiked ? 'text-danger fill-danger' : 'text-white'}`}
              />
            </button>
            <button className="flex items-center gap-1.5">
              <MessageCircle className="w-6 h-6 text-white" />
            </button>
            <button className="flex items-center gap-1.5">
              <Send className="w-5 h-5 text-white" />
            </button>
          </div>
          <button onClick={() => onBookmark(reel.id)}>
            {reel.isBookmarked ? (
              <BookmarkCheck className="w-6 h-6 text-primary fill-primary" />
            ) : (
              <Bookmark className="w-6 h-6 text-white" />
            )}
          </button>
        </div>

        <div className="space-y-1.5">
          <p className="text-sm font-semibold text-text-secondary">
            {formatNumber(reel.likes)} likes
          </p>
          <p className="text-sm text-white">
            <span className="font-bold">{reel.channel}</span>{' '}
            <span className="text-text-secondary">{reel.title}</span>
          </p>
          <p className="text-xs text-text-muted">
            {reel.views} views
          </p>
        </div>
      </div>
    </div>
  )
}

function formatNumber(num) {
  if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M'
  if (num >= 1000) return (num / 1000).toFixed(1) + 'K'
  return num.toString()
}

export default function Home() {
  const { reels, toggleBookmark, likeReel, unlikeReel, user, activeFilter, setFilter } = useApp()
  const navigate = useNavigate()
  const [showFilters] = useState(true)

  const subjects = [...new Set(reels.map(r => r.subject))]
  const subjectFilters = [
    { id: 'all', name: 'All', icon: '🔥' },
    ...subjects.map(s => {
      const sub = SUBJECTS.find(sub => sub.id === s)
      return { id: s, name: sub?.name || s, icon: sub?.icon || '📚' }
    }),
  ]

  const filteredReels = activeFilter === 'all'
    ? reels
    : reels.filter(r => r.subject === activeFilter)

  const handleLike = (id) => {
    const reel = reels.find(r => r.id === id)
    if (reel?.isLiked) unlikeReel(id)
    else likeReel(id)
  }

  return (
    <div className="min-h-dvh bg-bg-dark pb-20">
      <div className="sticky top-0 z-30 bg-bg-dark/95 backdrop-blur-lg border-b border-border">
        <div className="flex items-center justify-between px-4 py-3">
          <h1 className="text-2xl font-extrabold text-gradient">StudyHub</h1>
          <div className="flex items-center gap-3">
            <button onClick={() => navigate('/explore')} className="relative">
              <Search className="w-6 h-6 text-white" />
            </button>
            <button className="relative">
              <Bell className="w-6 h-6 text-white" />
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-danger rounded-full text-[8px] text-white flex items-center justify-center font-bold">3</span>
            </button>
          </div>
        </div>
      </div>

      <div className="px-4 py-3 overflow-x-auto hide-scrollbar">
        <div className="flex gap-3">
          <div className="flex flex-col items-center gap-1.5 flex-shrink-0">
            <div className="w-16 h-16 rounded-full border-2 border-dashed border-border flex items-center justify-center bg-bg-elevated">
              <span className="text-2xl">+</span>
            </div>
            <span className="text-[10px] text-text-secondary">Your Story</span>
          </div>
          {STORIES.map(story => (
            <StoryCircle key={story.id} story={story} />
          ))}
        </div>
      </div>

      {showFilters && (
        <div className="px-4 pb-2 overflow-x-auto hide-scrollbar">
          <div className="flex gap-2">
            {subjectFilters.map(f => (
              <button
                key={f.id}
                onClick={() => setFilter(f.id)}
                className={`flex-shrink-0 px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                  activeFilter === f.id
                    ? 'gradient-primary text-white shadow-md shadow-primary/20'
                    : 'bg-bg-elevated text-text-secondary border border-border'
                }`}
              >
                {f.icon} {f.name}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="px-4 space-y-4 mt-2">
        {user && (
          <div className="bg-gradient-to-r from-primary/20 to-primary-light/10 border border-primary/30 rounded-2xl p-4 flex items-center gap-3">
            <div className="w-12 h-12 rounded-full gradient-primary flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
              {user.avatar}
            </div>
            <div className="flex-1">
              <h3 className="text-white font-bold">Hi {user.name}! 👋</h3>
              <p className="text-xs text-text-secondary">Ready to study? Swipe through reels!</p>
            </div>
            <button
              onClick={() => navigate('/reels')}
              className="gradient-primary px-4 py-2 rounded-full text-xs font-bold text-white"
            >
              Watch
            </button>
          </div>
        )}

        {filteredReels.map(reel => (
          <FeedCard
            key={reel.id}
            reel={reel}
            onLike={handleLike}
            onBookmark={toggleBookmark}
          />
        ))}
      </div>
    </div>
  )
}
