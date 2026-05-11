import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/useApp'
import { SUBJECTS, TOPICS, EXAMS } from '../data/exams'
import { Search, TrendingUp, X, ChevronRight, Flame, BookOpen, Zap } from 'lucide-react'

const TRENDING_TOPICS = [
  { id: 1, tag: '#SSC_CGL_2025', posts: '12.5K posts' },
  { id: 2, tag: '#CurrentAffairs_May', posts: '8.9K posts' },
  { id: 3, tag: '#MathsTricks', posts: '6.2K posts' },
  { id: 4, tag: '#Railway_NTPC', posts: '5.8K posts' },
  { id: 5, tag: '#ReasoningShortcuts', posts: '4.3K posts' },
  { id: 6, tag: '#EnglishGrammar', posts: '3.7K posts' },
  { id: 7, tag: '#UPSC_Prelims', posts: '9.1K posts' },
  { id: 8, tag: '#Banking_2025', posts: '3.2K posts' },
]

export default function Explore() {
  const { searchQuery, setSearch, reels } = useApp()
  const navigate = useNavigate()
  const [selectedSubject, setSelectedSubject] = useState(null)
  const [activeTab, setActiveTab] = useState('subjects')

  const filteredReels = searchQuery
    ? reels.filter(r =>
      r.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.channel.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.description.toLowerCase().includes(searchQuery.toLowerCase())
    )
    : []

  const subjectTopics = selectedSubject ? (TOPICS[selectedSubject] || []) : []

  return (
    <div className="min-h-dvh bg-bg-dark pb-20">
      <div className="sticky top-0 z-30 bg-bg-dark/95 backdrop-blur-lg">
        <div className="px-4 pt-4 pb-3">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted" />
            <input
              type="text"
              placeholder="Search topics, subjects, videos..."
              value={searchQuery}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-12 pr-10 py-3.5 bg-bg-elevated border border-border rounded-2xl text-white placeholder-text-muted focus:outline-none focus:border-primary transition-all"
            />
            {searchQuery && (
              <button onClick={() => setSearch('')} className="absolute right-4 top-1/2 -translate-y-1/2">
                <X className="w-5 h-5 text-text-muted" />
              </button>
            )}
          </div>
        </div>

        <div className="flex gap-1 px-4 pb-2">
          {['subjects', 'exams', 'trending'].map(tab => (
            <button
              key={tab}
              onClick={() => { setActiveTab(tab); setSelectedSubject(null) }}
              className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition-all ${
                activeTab === tab
                  ? 'gradient-primary text-white'
                  : 'bg-bg-elevated text-text-secondary border border-border'
              }`}
            >
              {tab === 'subjects' && <BookOpen className="w-3.5 h-3.5 inline mr-1" />}
              {tab === 'exams' && <Zap className="w-3.5 h-3.5 inline mr-1" />}
              {tab === 'trending' && <Flame className="w-3.5 h-3.5 inline mr-1" />}
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {searchQuery ? (
        <div className="px-4 mt-2">
          <h3 className="text-sm font-bold text-text-secondary mb-3">
            Results for &quot;{searchQuery}&quot;
          </h3>
          {filteredReels.length === 0 ? (
            <div className="text-center py-12">
              <Search className="w-12 h-12 text-text-muted mx-auto mb-3" />
              <p className="text-text-muted">No results found</p>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredReels.map(reel => {
                const sub = SUBJECTS.find(s => s.id === reel.subject)
                return (
                  <button
                    key={reel.id}
                    onClick={() => navigate('/reels')}
                    className="w-full flex items-center gap-3 p-3 bg-bg-card rounded-xl border border-border text-left"
                  >
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                      style={{ backgroundColor: sub?.color + '20' }}
                    >
                      {sub?.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-semibold text-white truncate">{reel.title}</h4>
                      <p className="text-xs text-text-muted">{reel.channel} • {reel.views} views</p>
                    </div>
                  </button>
                )
              })}
            </div>
          )}
        </div>
      ) : (
        <div className="px-4 mt-2">
          {activeTab === 'subjects' && !selectedSubject && (
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-primary" /> All Subjects
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {SUBJECTS.map(subject => (
                  <button
                    key={subject.id}
                    onClick={() => setSelectedSubject(subject.id)}
                    className="p-4 bg-bg-card rounded-2xl border border-border hover:border-primary/50 transition-all text-left group"
                  >
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-3"
                      style={{ backgroundColor: subject.color + '20' }}
                    >
                      {subject.icon}
                    </div>
                    <h4 className="text-sm font-bold text-white group-hover:text-primary transition-colors">{subject.name}</h4>
                    <p className="text-xs text-text-muted mt-1">
                      {(TOPICS[subject.id] || []).length} topics
                    </p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'subjects' && selectedSubject && (
            <div className="space-y-4 animate-slide-up">
              <button onClick={() => setSelectedSubject(null)} className="flex items-center gap-2 text-primary text-sm font-medium">
                ← Back to Subjects
              </button>
              <div className="flex items-center gap-3 mb-2">
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl"
                  style={{ backgroundColor: (SUBJECTS.find(s => s.id === selectedSubject)?.color || '#6C3CE1') + '20' }}
                >
                  {SUBJECTS.find(s => s.id === selectedSubject)?.icon}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">{SUBJECTS.find(s => s.id === selectedSubject)?.name}</h3>
                  <p className="text-xs text-text-muted">{subjectTopics.length} topics available</p>
                </div>
              </div>

              <div className="space-y-2">
                {subjectTopics.map(topic => (
                  <button
                    key={topic.id}
                    onClick={() => navigate('/reels')}
                    className="w-full flex items-center gap-3 p-4 bg-bg-card rounded-xl border border-border hover:border-primary/30 transition-all text-left"
                  >
                    <span className="text-xl">{topic.icon}</span>
                    <span className="flex-1 text-sm font-medium text-white">{topic.name}</span>
                    <ChevronRight className="w-4 h-4 text-text-muted" />
                  </button>
                ))}
                {subjectTopics.length === 0 && (
                  <div className="text-center py-8">
                    <p className="text-text-muted">Topics coming soon!</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === 'exams' && (
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Zap className="w-5 h-5 text-secondary" /> Exam Categories
              </h3>
              <div className="space-y-3">
                {EXAMS.map(exam => (
                  <button
                    key={exam.id}
                    onClick={() => navigate('/reels')}
                    className="w-full flex items-center gap-4 p-4 bg-bg-card rounded-2xl border border-border hover:border-primary/30 transition-all text-left"
                  >
                    <div
                      className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0"
                      style={{ backgroundColor: exam.color + '20' }}
                    >
                      {exam.icon}
                    </div>
                    <div className="flex-1">
                      <h4 className="text-base font-bold text-white">{exam.name}</h4>
                      <p className="text-xs text-text-secondary">{exam.fullName}</p>
                      <p className="text-xs text-text-muted mt-1">{exam.description}</p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-text-muted flex-shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'trending' && (
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-danger" /> Trending Now
              </h3>
              <div className="space-y-2">
                {TRENDING_TOPICS.map((topic, index) => (
                  <button
                    key={topic.id}
                    className="w-full flex items-center gap-4 p-4 bg-bg-card rounded-xl border border-border hover:border-primary/30 transition-all text-left"
                  >
                    <span className="text-lg font-black text-text-muted w-8 text-center">#{index + 1}</span>
                    <div className="flex-1">
                      <h4 className="text-sm font-bold text-primary">{topic.tag}</h4>
                      <p className="text-xs text-text-muted">{topic.posts}</p>
                    </div>
                    <TrendingUp className="w-4 h-4 text-accent" />
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
