import { useState, useRef, useMemo, useEffect, useCallback } from 'react'
import { useApp } from '../context/useApp'
import { SUBJECTS } from '../data/exams'
import { Heart, MessageCircle, Send, Bookmark, BookmarkCheck, MoreVertical, Volume2, VolumeX, ChevronUp, Play, Pause } from 'lucide-react'

function formatNumber(num) {
  if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M'
  if (num >= 1000) return (num / 1000).toFixed(1) + 'K'
  return num.toString()
}

function ReelCard({ reel, isActive, onLike, onBookmark }) {
  const [isMuted, setIsMuted] = useState(true)
  const [showPlayPause, setShowPlayPause] = useState(false)
  const [userPaused, setUserPaused] = useState(false)
  const iframeRef = useRef(null)
  const subject = SUBJECTS.find(s => s.id === reel.subject)
  const timeoutRef = useRef(null)

  const isPlaying = useMemo(() => {
    if (!isActive) return false
    return !userPaused
  }, [isActive, userPaused])

  const togglePlay = () => {
    setUserPaused(prev => !prev)
    setShowPlayPause(true)
    if (timeoutRef.current) clearTimeout(timeoutRef.current)
    timeoutRef.current = setTimeout(() => setShowPlayPause(false), 800)
  }

  const handleDoubleTap = useCallback(() => {
    if (!reel.isLiked) onLike(reel.id)
  }, [reel.id, reel.isLiked, onLike])

  let lastTap = useRef(0)
  const handleTap = () => {
    const now = Date.now()
    if (now - lastTap.current < 300) {
      handleDoubleTap()
    } else {
      togglePlay()
    }
    lastTap.current = now
  }

  return (
    <div className="w-full h-dvh relative bg-black reel-snap flex-shrink-0">
      <div className="absolute inset-0" onClick={handleTap}>
        {isActive && (
          <iframe
            ref={iframeRef}
            src={`https://www.youtube.com/embed/${reel.videoId}?autoplay=1&mute=${isMuted ? 1 : 0}&loop=1&playlist=${reel.videoId}&controls=0&modestbranding=1&rel=0&showinfo=0&fs=0&playsinline=1`}
            className="w-full h-full object-cover"
            allow="autoplay; encrypted-media"
            allowFullScreen
            title={reel.title}
          />
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 pointer-events-none" />

        {showPlayPause && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none animate-fade-in">
            <div className="w-20 h-20 rounded-full bg-black/50 flex items-center justify-center backdrop-blur-sm">
              {isPlaying ? <Pause className="w-10 h-10 text-white" fill="white" /> : <Play className="w-10 h-10 text-white ml-1" fill="white" />}
            </div>
          </div>
        )}
      </div>

      <div className="absolute right-3 bottom-28 flex flex-col items-center gap-5 z-20">
        <div className="flex flex-col items-center">
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold border-2 border-primary"
            style={{ backgroundColor: subject?.color || '#6C3CE1' }}
          >
            {reel.channelAvatar}
          </div>
          <div className="w-5 h-5 rounded-full bg-primary flex items-center justify-center text-white text-xs -mt-2.5 border border-black">
            +
          </div>
        </div>

        <button onClick={() => onLike(reel.id)} className="flex flex-col items-center gap-1">
          <Heart className={`w-7 h-7 ${reel.isLiked ? 'text-danger fill-danger' : 'text-white'} active:scale-125 transition-transform`} />
          <span className="text-white text-xs font-medium">{formatNumber(reel.likes)}</span>
        </button>

        <button className="flex flex-col items-center gap-1">
          <MessageCircle className="w-7 h-7 text-white" />
          <span className="text-white text-xs font-medium">{formatNumber(reel.comments)}</span>
        </button>

        <button className="flex flex-col items-center gap-1">
          <Send className="w-6 h-6 text-white" />
          <span className="text-white text-xs font-medium">{formatNumber(reel.shares)}</span>
        </button>

        <button onClick={() => onBookmark(reel.id)} className="flex flex-col items-center gap-1">
          {reel.isBookmarked ? (
            <BookmarkCheck className="w-7 h-7 text-primary fill-primary" />
          ) : (
            <Bookmark className="w-7 h-7 text-white" />
          )}
          <span className="text-white text-xs font-medium">Save</span>
        </button>

        <button onClick={() => setIsMuted(!isMuted)}>
          {isMuted ? (
            <VolumeX className="w-6 h-6 text-white" />
          ) : (
            <Volume2 className="w-6 h-6 text-white" />
          )}
        </button>

        <button>
          <MoreVertical className="w-6 h-6 text-white" />
        </button>
      </div>

      <div className="absolute bottom-24 left-4 right-16 z-20">
        <div className="flex items-center gap-2 mb-2">
          <span className="px-2 py-1 rounded-full text-[10px] font-bold text-white" style={{ backgroundColor: subject?.color || '#6C3CE1' }}>
            {subject?.icon} {subject?.name}
          </span>
          <span className="px-2 py-1 rounded-full text-[10px] font-bold bg-white/20 text-white backdrop-blur-sm">
            {reel.exam?.toUpperCase()}
          </span>
        </div>
        <h3 className="text-white font-bold text-base leading-tight mb-1">{reel.title}</h3>
        <p className="text-white/70 text-xs leading-tight line-clamp-2">{reel.description}</p>
        <div className="flex items-center gap-2 mt-2">
          <span className="text-white/60 text-xs font-medium">@{reel.channel.replace(/\s/g, '').toLowerCase()}</span>
          <span className="text-white/40">•</span>
          <span className="text-white/60 text-xs">{reel.views} views</span>
        </div>
      </div>

      <div className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between px-4 pt-12 pb-4">
        <h2 className="text-white font-extrabold text-xl">Reels</h2>
        <div className="flex items-center gap-1 bg-white/10 rounded-full px-3 py-1.5 backdrop-blur-sm">
          <ChevronUp className="w-4 h-4 text-white animate-bounce" />
          <span className="text-white text-xs font-medium">Swipe</span>
        </div>
      </div>
    </div>
  )
}

export default function Reels() {
  const { reels, toggleBookmark, likeReel, unlikeReel } = useApp()
  const [currentIndex, setCurrentIndex] = useState(0)
  const containerRef = useRef(null)

  const handleLike = (id) => {
    const reel = reels.find(r => r.id === id)
    if (reel?.isLiked) unlikeReel(id)
    else likeReel(id)
  }

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const index = Number(entry.target.dataset.index)
            setCurrentIndex(index)
          }
        })
      },
      { root: container, threshold: 0.7 }
    )

    const items = container.querySelectorAll('[data-index]')
    items.forEach(item => observer.observe(item))

    return () => observer.disconnect()
  }, [reels])

  return (
    <div
      ref={containerRef}
      className="h-dvh overflow-y-scroll snap-container hide-scrollbar bg-black"
    >
      {reels.map((reel, index) => (
        <div key={reel.id} data-index={index}>
          <ReelCard
            reel={reel}
            isActive={index === currentIndex}
            onLike={handleLike}
            onBookmark={toggleBookmark}
          />
        </div>
      ))}
    </div>
  )
}
