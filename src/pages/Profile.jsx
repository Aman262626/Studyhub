import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/useApp'
import { EXAMS, SUBJECTS } from '../data/exams'
import {
  ChevronRight, BookOpen, Target, Award, Flame,
  Zap, Edit3, Grid3X3, Bookmark, Heart, Share2,
  Moon, Bell, Shield, HelpCircle, LogOut, TrendingUp
} from 'lucide-react'

export default function Profile() {
  const { user, selectedExam, selectedSubjects, bookmarks, xp, level, streakDays, quizHistory, reels } = useApp()
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('stats')

  const examData = EXAMS.find(e => e.id === selectedExam)
  const bookmarkedReels = reels.filter(r => bookmarks.includes(r.id) || r.isBookmarked)
  const totalQuizzes = quizHistory.length
  const avgScore = totalQuizzes > 0
    ? Math.round(quizHistory.reduce((sum, q) => sum + (q.score / q.total) * 100, 0) / totalQuizzes)
    : 0

  const xpForNextLevel = level * 500
  const xpProgress = (xp % 500) / 500

  return (
    <div className="min-h-dvh bg-bg-dark pb-20">
      <div className="relative">
        <div className="h-32 gradient-primary" />
        <div className="px-4 -mt-16 relative z-10">
          <div className="flex items-end gap-4">
            <div className="w-24 h-24 rounded-full bg-bg-dark p-1 shadow-xl">
              <div className="w-full h-full rounded-full gradient-primary flex items-center justify-center text-white text-3xl font-bold">
                {user?.avatar || 'S'}
              </div>
            </div>
            <div className="pb-2 flex-1">
              <h1 className="text-xl font-bold text-white">{user?.name || 'Student'}</h1>
              <p className="text-sm text-text-secondary flex items-center gap-1">
                {examData?.icon} {examData?.name || 'General'} Aspirant
              </p>
            </div>
            <button className="pb-2">
              <Edit3 className="w-5 h-5 text-text-secondary" />
            </button>
          </div>
        </div>
      </div>

      <div className="px-4 mt-4">
        <div className="bg-bg-card rounded-2xl border border-border p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-bold text-text-secondary">Level {level} Progress</h3>
            <span className="text-xs text-primary font-bold">{xp}/{xpForNextLevel} XP</span>
          </div>
          <div className="h-2.5 bg-bg-elevated rounded-full overflow-hidden mb-3">
            <div
              className="h-full gradient-primary rounded-full transition-all duration-500"
              style={{ width: `${xpProgress * 100}%` }}
            />
          </div>
          <div className="grid grid-cols-4 gap-2">
            <div className="text-center">
              <div className="flex items-center justify-center gap-1">
                <Flame className="w-4 h-4 text-secondary" />
                <span className="text-lg font-bold text-white">{streakDays}</span>
              </div>
              <p className="text-[10px] text-text-muted">Streak</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-1">
                <Zap className="w-4 h-4 text-primary" />
                <span className="text-lg font-bold text-white">{xp}</span>
              </div>
              <p className="text-[10px] text-text-muted">XP</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-1">
                <Target className="w-4 h-4 text-accent" />
                <span className="text-lg font-bold text-white">{totalQuizzes}</span>
              </div>
              <p className="text-[10px] text-text-muted">Quizzes</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-1">
                <TrendingUp className="w-4 h-4 text-secondary" />
                <span className="text-lg font-bold text-white">{avgScore}%</span>
              </div>
              <p className="text-[10px] text-text-muted">Avg Score</p>
            </div>
          </div>
        </div>
      </div>

      <div className="px-4 mt-4">
        <div className="flex border border-border rounded-xl overflow-hidden">
          {[
            { id: 'stats', icon: <Grid3X3 className="w-5 h-5" /> },
            { id: 'saved', icon: <Bookmark className="w-5 h-5" /> },
            { id: 'liked', icon: <Heart className="w-5 h-5" /> },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 py-3 flex items-center justify-center transition-all ${
                activeTab === tab.id
                  ? 'bg-primary/20 text-primary border-b-2 border-primary'
                  : 'bg-bg-card text-text-muted'
              }`}
            >
              {tab.icon}
            </button>
          ))}
        </div>
      </div>

      <div className="px-4 mt-4">
        {activeTab === 'stats' && (
          <div className="space-y-4 animate-fade-in">
            <div className="bg-bg-card rounded-2xl border border-border p-4">
              <h3 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-primary" /> My Exam
              </h3>
              {examData ? (
                <div className="flex items-center gap-3 p-3 bg-bg-elevated rounded-xl">
                  <span className="text-2xl">{examData.icon}</span>
                  <div className="flex-1">
                    <h4 className="font-bold text-white">{examData.name}</h4>
                    <p className="text-xs text-text-muted">{examData.fullName}</p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-text-muted" />
                </div>
              ) : (
                <button
                  onClick={() => navigate('/onboarding')}
                  className="w-full p-3 bg-bg-elevated rounded-xl text-primary text-sm font-medium text-center border border-dashed border-primary/30"
                >
                  + Select Your Exam
                </button>
              )}
            </div>

            <div className="bg-bg-card rounded-2xl border border-border p-4">
              <h3 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
                <Target className="w-4 h-4 text-accent" /> My Subjects
              </h3>
              <div className="flex flex-wrap gap-2">
                {selectedSubjects.length > 0 ? (
                  selectedSubjects.map(subId => {
                    const sub = SUBJECTS.find(s => s.id === subId)
                    return (
                      <span
                        key={subId}
                        className="px-3 py-1.5 rounded-full text-xs font-medium bg-bg-elevated text-text-secondary border border-border"
                      >
                        {sub?.icon} {sub?.name}
                      </span>
                    )
                  })
                ) : (
                  <button
                    onClick={() => navigate('/onboarding')}
                    className="px-4 py-2 border border-dashed border-primary/30 rounded-full text-primary text-xs font-medium"
                  >
                    + Add Subjects
                  </button>
                )}
              </div>
            </div>

            <div className="bg-bg-card rounded-2xl border border-border p-4">
              <h3 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
                <Award className="w-4 h-4 text-secondary" /> Achievements
              </h3>
              <div className="grid grid-cols-4 gap-3">
                {[
                  { icon: '🔥', label: 'First Quiz', unlocked: totalQuizzes > 0 },
                  { icon: '⚡', label: '100 XP', unlocked: xp >= 100 },
                  { icon: '📚', label: 'Bookworm', unlocked: bookmarkedReels.length >= 3 },
                  { icon: '🏆', label: 'Champion', unlocked: avgScore >= 80 },
                  { icon: '🎯', label: '5 Quizzes', unlocked: totalQuizzes >= 5 },
                  { icon: '💎', label: '500 XP', unlocked: xp >= 500 },
                  { icon: '🌟', label: 'All Star', unlocked: level >= 3 },
                  { icon: '👑', label: 'Legend', unlocked: streakDays >= 7 },
                ].map((badge, i) => (
                  <div key={i} className={`text-center ${!badge.unlocked ? 'opacity-30' : ''}`}>
                    <div className="w-12 h-12 rounded-xl bg-bg-elevated flex items-center justify-center text-xl mx-auto mb-1">
                      {badge.icon}
                    </div>
                    <p className="text-[10px] text-text-muted">{badge.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'saved' && (
          <div className="animate-fade-in">
            {bookmarkedReels.length > 0 ? (
              <div className="grid grid-cols-3 gap-1">
                {bookmarkedReels.map(reel => {
                  const sub = SUBJECTS.find(s => s.id === reel.subject)
                  return (
                    <button
                      key={reel.id}
                      onClick={() => navigate('/reels')}
                      className="aspect-[9/16] bg-bg-card rounded-lg overflow-hidden relative"
                    >
                      <div className="w-full h-full flex items-center justify-center" style={{ backgroundColor: (sub?.color || '#6C3CE1') + '20' }}>
                        <span className="text-3xl">{sub?.icon}</span>
                      </div>
                      <div className="absolute bottom-0 left-0 right-0 p-2 bg-gradient-to-t from-black/80">
                        <p className="text-[10px] text-white font-medium line-clamp-2">{reel.title}</p>
                      </div>
                    </button>
                  )
                })}
              </div>
            ) : (
              <div className="text-center py-12">
                <Bookmark className="w-12 h-12 text-text-muted mx-auto mb-3" />
                <p className="text-text-muted">No saved reels yet</p>
                <p className="text-xs text-text-muted mt-1">Bookmark reels to watch later</p>
              </div>
            )}
          </div>
        )}

        {activeTab === 'liked' && (
          <div className="animate-fade-in">
            {reels.filter(r => r.isLiked).length > 0 ? (
              <div className="grid grid-cols-3 gap-1">
                {reels.filter(r => r.isLiked).map(reel => {
                  const sub = SUBJECTS.find(s => s.id === reel.subject)
                  return (
                    <button
                      key={reel.id}
                      onClick={() => navigate('/reels')}
                      className="aspect-[9/16] bg-bg-card rounded-lg overflow-hidden relative"
                    >
                      <div className="w-full h-full flex items-center justify-center" style={{ backgroundColor: (sub?.color || '#6C3CE1') + '20' }}>
                        <span className="text-3xl">{sub?.icon}</span>
                      </div>
                      <div className="absolute bottom-0 left-0 right-0 p-2 bg-gradient-to-t from-black/80">
                        <p className="text-[10px] text-white font-medium line-clamp-2">{reel.title}</p>
                      </div>
                    </button>
                  )
                })}
              </div>
            ) : (
              <div className="text-center py-12">
                <Heart className="w-12 h-12 text-text-muted mx-auto mb-3" />
                <p className="text-text-muted">No liked reels yet</p>
                <p className="text-xs text-text-muted mt-1">Double-tap reels to like them</p>
              </div>
            )}
          </div>
        )}
      </div>

      <div className="px-4 mt-6">
        <h3 className="text-sm font-bold text-text-secondary mb-3">Settings</h3>
        <div className="bg-bg-card rounded-2xl border border-border overflow-hidden">
          {[
            { icon: <Bell className="w-5 h-5" />, label: 'Notifications', color: 'text-primary' },
            { icon: <Moon className="w-5 h-5" />, label: 'Dark Mode', color: 'text-secondary', badge: 'ON' },
            { icon: <Share2 className="w-5 h-5" />, label: 'Share Profile', color: 'text-accent' },
            { icon: <Shield className="w-5 h-5" />, label: 'Privacy', color: 'text-primary-light' },
            { icon: <HelpCircle className="w-5 h-5" />, label: 'Help & Support', color: 'text-text-secondary' },
            { icon: <LogOut className="w-5 h-5" />, label: 'Log Out', color: 'text-danger' },
          ].map((item, i) => (
            <button
              key={i}
              className="w-full flex items-center gap-3 px-4 py-3.5 hover:bg-bg-elevated transition-all border-b border-border last:border-b-0"
            >
              <span className={item.color}>{item.icon}</span>
              <span className="flex-1 text-sm text-white text-left">{item.label}</span>
              {item.badge && (
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-accent/20 text-accent">{item.badge}</span>
              )}
              <ChevronRight className="w-4 h-4 text-text-muted" />
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
