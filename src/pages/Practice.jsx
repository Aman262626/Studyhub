import { useState } from 'react'
import { useApp } from '../context/useApp'
import { PRACTICE_SETS, PYQ_SETS, QUIZ_QUESTIONS } from '../data/practice'
import { SUBJECTS, EXAMS } from '../data/exams'
import {
  BookOpen, Clock, Users, Star, ChevronRight, Trophy,
  CheckCircle, XCircle, ArrowRight, RotateCcw, Zap, FileText,
  Target, Award, Flame
} from 'lucide-react'

function QuizModal({ questions, onClose }) {
  const { addXp, completeQuiz } = useApp()
  const [currentQ, setCurrentQ] = useState(0)
  const [selected, setSelected] = useState(null)
  const [showResult, setShowResult] = useState(false)
  const [score, setScore] = useState(0)
  const [, setAnswers] = useState([])
  const [quizComplete, setQuizComplete] = useState(false)

  const q = questions[currentQ]

  const handleSelect = (optIndex) => {
    if (selected !== null) return
    setSelected(optIndex)
    setShowResult(true)
    const isCorrect = optIndex === q.correct
    if (isCorrect) setScore(s => s + 1)
    setAnswers(prev => [...prev, { questionId: q.id, selected: optIndex, correct: q.correct, isCorrect }])
  }

  const handleNext = () => {
    if (currentQ < questions.length - 1) {
      setCurrentQ(c => c + 1)
      setSelected(null)
      setShowResult(false)
    } else {
      setQuizComplete(true)
      addXp(score * 50)
      completeQuiz({ score, total: questions.length, date: new Date().toISOString() })
    }
  }

  if (quizComplete) {
    const percentage = Math.round((score / questions.length) * 100)
    return (
      <div className="fixed inset-0 z-50 bg-bg-dark/95 backdrop-blur-lg flex items-center justify-center p-4">
        <div className="w-full max-w-sm bg-bg-card rounded-3xl border border-border p-6 animate-slide-up">
          <div className="text-center mb-6">
            <div className={`w-24 h-24 rounded-full mx-auto flex items-center justify-center mb-4 ${percentage >= 70 ? 'gradient-success' : percentage >= 40 ? 'gradient-warm' : 'bg-danger/20'}`}>
              <Trophy className={`w-12 h-12 ${percentage >= 40 ? 'text-white' : 'text-danger'}`} />
            </div>
            <h2 className="text-2xl font-bold text-white mb-1">
              {percentage >= 70 ? 'Excellent! 🎉' : percentage >= 40 ? 'Good Try! 💪' : 'Keep Practicing! 📚'}
            </h2>
            <p className="text-text-secondary">Quiz Complete</p>
          </div>

          <div className="grid grid-cols-3 gap-3 mb-6">
            <div className="bg-bg-elevated rounded-xl p-3 text-center">
              <p className="text-2xl font-bold text-accent">{score}</p>
              <p className="text-xs text-text-muted">Correct</p>
            </div>
            <div className="bg-bg-elevated rounded-xl p-3 text-center">
              <p className="text-2xl font-bold text-danger">{questions.length - score}</p>
              <p className="text-xs text-text-muted">Wrong</p>
            </div>
            <div className="bg-bg-elevated rounded-xl p-3 text-center">
              <p className="text-2xl font-bold text-secondary">{percentage}%</p>
              <p className="text-xs text-text-muted">Score</p>
            </div>
          </div>

          <div className="bg-primary/10 border border-primary/30 rounded-xl p-3 mb-6 flex items-center gap-3">
            <Zap className="w-6 h-6 text-secondary flex-shrink-0" />
            <div>
              <p className="text-sm font-bold text-white">+{score * 50} XP Earned!</p>
              <p className="text-xs text-text-secondary">Keep going to level up</p>
            </div>
          </div>

          <div className="flex gap-3">
            <button onClick={onClose} className="flex-1 py-3 bg-bg-elevated rounded-xl text-text-secondary font-semibold border border-border">
              Close
            </button>
            <button
              onClick={() => {
                setCurrentQ(0)
                setSelected(null)
                setShowResult(false)
                setScore(0)
                setAnswers([])
                setQuizComplete(false)
              }}
              className="flex-1 py-3 gradient-primary rounded-xl text-white font-semibold flex items-center justify-center gap-2"
            >
              <RotateCcw className="w-4 h-4" /> Retry
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="fixed inset-0 z-50 bg-bg-dark/95 backdrop-blur-lg flex flex-col">
      <div className="px-4 pt-4 pb-3 flex items-center justify-between">
        <button onClick={onClose} className="text-text-secondary text-sm font-medium">✕ Close</button>
        <div className="flex items-center gap-2">
          <span className="text-sm font-bold text-white">{currentQ + 1}/{questions.length}</span>
        </div>
        <div className="flex items-center gap-1 bg-accent/20 px-3 py-1 rounded-full">
          <Target className="w-4 h-4 text-accent" />
          <span className="text-sm font-bold text-accent">{score}</span>
        </div>
      </div>

      <div className="px-4 mb-4">
        <div className="h-1.5 bg-bg-elevated rounded-full overflow-hidden">
          <div
            className="h-full gradient-primary rounded-full transition-all duration-300"
            style={{ width: `${((currentQ + 1) / questions.length) * 100}%` }}
          />
        </div>
      </div>

      <div className="flex-1 px-4 flex flex-col justify-center">
        <div className="animate-slide-up">
          <div className="bg-bg-card rounded-2xl border border-border p-5 mb-6">
            <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-primary/20 text-primary mb-3">
              {SUBJECTS.find(s => s.id === q.subject)?.icon} {SUBJECTS.find(s => s.id === q.subject)?.name}
            </span>
            <h3 className="text-lg font-bold text-white leading-relaxed">{q.question}</h3>
          </div>

          <div className="space-y-3">
            {q.options.map((opt, i) => (
              <button
                key={i}
                onClick={() => handleSelect(i)}
                disabled={selected !== null}
                className={`w-full p-4 rounded-2xl text-left font-medium transition-all flex items-center gap-3 ${
                  selected === null
                    ? 'bg-bg-card border border-border hover:border-primary/50 text-white'
                    : i === q.correct
                      ? 'bg-accent/20 border-2 border-accent text-accent'
                      : selected === i
                        ? 'bg-danger/20 border-2 border-danger text-danger'
                        : 'bg-bg-card border border-border text-text-muted opacity-50'
                }`}
              >
                <span className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 ${
                  selected === null
                    ? 'bg-bg-elevated text-text-secondary'
                    : i === q.correct
                      ? 'bg-accent text-white'
                      : selected === i
                        ? 'bg-danger text-white'
                        : 'bg-bg-elevated text-text-muted'
                }`}>
                  {selected !== null && i === q.correct ? <CheckCircle className="w-5 h-5" /> :
                    selected === i && i !== q.correct ? <XCircle className="w-5 h-5" /> :
                      String.fromCharCode(65 + i)}
                </span>
                <span className="flex-1">{opt}</span>
              </button>
            ))}
          </div>

          {showResult && (
            <div className={`mt-4 p-4 rounded-xl animate-slide-up ${selected === q.correct ? 'bg-accent/10 border border-accent/30' : 'bg-danger/10 border border-danger/30'}`}>
              <p className="text-sm text-text-secondary leading-relaxed">{q.explanation}</p>
            </div>
          )}
        </div>
      </div>

      {showResult && (
        <div className="px-4 pb-6">
          <button
            onClick={handleNext}
            className="w-full py-4 gradient-primary rounded-2xl text-white font-bold text-lg flex items-center justify-center gap-2"
          >
            {currentQ < questions.length - 1 ? (
              <>Next Question <ArrowRight className="w-5 h-5" /></>
            ) : (
              <>See Results <Trophy className="w-5 h-5" /></>
            )}
          </button>
        </div>
      )}
    </div>
  )
}

export default function Practice() {
  const [activeTab, setActiveTab] = useState('practice')
  const [showQuiz, setShowQuiz] = useState(false)
  const { streakDays, xp, level } = useApp()

  return (
    <div className="min-h-dvh bg-bg-dark pb-20">
      {showQuiz && (
        <QuizModal questions={QUIZ_QUESTIONS} onClose={() => setShowQuiz(false)} />
      )}

      <div className="sticky top-0 z-30 bg-bg-dark/95 backdrop-blur-lg border-b border-border">
        <div className="px-4 pt-4 pb-3">
          <h1 className="text-2xl font-extrabold text-white mb-3">Practice</h1>
          <div className="flex gap-2">
            {[
              { id: 'practice', label: 'Practice Sets', icon: <BookOpen className="w-4 h-4" /> },
              { id: 'pyq', label: 'PYQ', icon: <FileText className="w-4 h-4" /> },
              { id: 'quiz', label: 'Quick Quiz', icon: <Zap className="w-4 h-4" /> },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
                  activeTab === tab.id
                    ? 'gradient-primary text-white shadow-md shadow-primary/20'
                    : 'bg-bg-elevated text-text-secondary border border-border'
                }`}
              >
                {tab.icon} {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="px-4 mt-3">
        <div className="grid grid-cols-3 gap-3 mb-4">
          <div className="bg-bg-card rounded-xl border border-border p-3 text-center">
            <div className="flex items-center justify-center gap-1 mb-1">
              <Flame className="w-4 h-4 text-secondary" />
              <span className="text-xl font-bold text-white">{streakDays}</span>
            </div>
            <p className="text-[10px] text-text-muted">Day Streak</p>
          </div>
          <div className="bg-bg-card rounded-xl border border-border p-3 text-center">
            <div className="flex items-center justify-center gap-1 mb-1">
              <Zap className="w-4 h-4 text-primary" />
              <span className="text-xl font-bold text-white">{xp}</span>
            </div>
            <p className="text-[10px] text-text-muted">Total XP</p>
          </div>
          <div className="bg-bg-card rounded-xl border border-border p-3 text-center">
            <div className="flex items-center justify-center gap-1 mb-1">
              <Award className="w-4 h-4 text-accent" />
              <span className="text-xl font-bold text-white">Lv.{level}</span>
            </div>
            <p className="text-[10px] text-text-muted">Level</p>
          </div>
        </div>
      </div>

      <div className="px-4">
        {activeTab === 'practice' && (
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-text-secondary flex items-center gap-2">
              <BookOpen className="w-4 h-4" /> Available Practice Sets
            </h3>
            {PRACTICE_SETS.map(set => {
              const exam = EXAMS.find(e => e.id === set.exam)
              return (
                <button
                  key={set.id}
                  onClick={() => setShowQuiz(true)}
                  className="w-full bg-bg-card rounded-2xl border border-border p-4 text-left hover:border-primary/30 transition-all"
                >
                  <div className="flex items-start gap-3">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                      style={{ backgroundColor: (exam?.color || '#6C3CE1') + '20' }}
                    >
                      {exam?.icon || '📝'}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-bold text-white mb-1">{set.title}</h4>
                      <div className="flex items-center gap-3 text-xs text-text-muted mb-2">
                        <span className="flex items-center gap-1">
                          <BookOpen className="w-3 h-3" /> {set.questions} Q
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" /> {set.duration}
                        </span>
                        <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                          set.difficulty === 'Easy' ? 'bg-accent/20 text-accent' :
                            set.difficulty === 'Medium' ? 'bg-secondary/20 text-secondary' :
                              'bg-danger/20 text-danger'
                        }`}>
                          {set.difficulty}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-xs text-text-muted">
                          <span className="flex items-center gap-1">
                            <Users className="w-3 h-3" /> {(set.attempts / 1000).toFixed(1)}K attempts
                          </span>
                          <span className="flex items-center gap-1">
                            <Star className="w-3 h-3 text-secondary fill-secondary" /> {set.rating}
                          </span>
                        </div>
                        <span className={`text-xs font-bold ${set.isFree ? 'text-accent' : 'text-secondary'}`}>
                          {set.isFree ? 'FREE' : 'PRO'}
                        </span>
                      </div>
                    </div>
                  </div>
                </button>
              )
            })}
          </div>
        )}

        {activeTab === 'pyq' && (
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-text-secondary flex items-center gap-2">
              <FileText className="w-4 h-4" /> Previous Year Questions
            </h3>
            {PYQ_SETS.map(pyq => {
              const exam = EXAMS.find(e => e.id === pyq.exam)
              return (
                <button
                  key={pyq.id}
                  onClick={() => setShowQuiz(true)}
                  className="w-full bg-bg-card rounded-2xl border border-border p-4 text-left hover:border-primary/30 transition-all"
                >
                  <div className="flex items-start gap-3">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                      style={{ backgroundColor: (exam?.color || '#6C3CE1') + '20' }}
                    >
                      {exam?.icon || '📝'}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="text-sm font-bold text-white">{pyq.title}</h4>
                        {pyq.hasVideo && (
                          <span className="px-1.5 py-0.5 rounded bg-danger/20 text-danger text-[10px] font-bold">VIDEO</span>
                        )}
                      </div>
                      <div className="flex items-center gap-3 text-xs text-text-muted mb-2">
                        <span>{pyq.shifts} Shifts</span>
                        <span>{pyq.questions} Questions</span>
                        <span>{pyq.year}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Users className="w-3 h-3 text-text-muted" />
                        <span className="text-xs text-text-muted">{(pyq.solvedBy / 1000).toFixed(0)}K students solved</span>
                        <ChevronRight className="w-4 h-4 text-text-muted ml-auto" />
                      </div>
                    </div>
                  </div>
                </button>
              )
            })}
          </div>
        )}

        {activeTab === 'quiz' && (
          <div className="space-y-4">
            <div className="bg-gradient-to-r from-primary/20 to-primary-light/10 border border-primary/30 rounded-2xl p-5 text-center">
              <Zap className="w-12 h-12 text-secondary mx-auto mb-3" />
              <h3 className="text-xl font-bold text-white mb-1">Quick Quiz Challenge</h3>
              <p className="text-sm text-text-secondary mb-4">
                10 random questions from all subjects. Earn XP and level up!
              </p>
              <button
                onClick={() => setShowQuiz(true)}
                className="gradient-primary px-8 py-3.5 rounded-2xl text-white font-bold text-lg shadow-lg shadow-primary/30 active:scale-95 transition-transform"
              >
                Start Quiz
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {[
                { name: 'Maths Quick', icon: '🔢', questions: 10, color: '#6C3CE1' },
                { name: 'Current GK', icon: '📰', questions: 15, color: '#EF4444' },
                { name: 'Reasoning', icon: '🧠', questions: 10, color: '#06B6D4' },
                { name: 'English', icon: '📝', questions: 10, color: '#F59E0B' },
                { name: 'Science', icon: '🔬', questions: 10, color: '#EC4899' },
                { name: 'Polity', icon: '⚖️', questions: 10, color: '#8B5CF6' },
              ].map((quiz, i) => (
                <button
                  key={i}
                  onClick={() => setShowQuiz(true)}
                  className="bg-bg-card rounded-2xl border border-border p-4 text-left hover:border-primary/30 transition-all"
                >
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl mb-2" style={{ backgroundColor: quiz.color + '20' }}>
                    {quiz.icon}
                  </div>
                  <h4 className="text-sm font-bold text-white">{quiz.name}</h4>
                  <p className="text-xs text-text-muted">{quiz.questions} Questions</p>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
