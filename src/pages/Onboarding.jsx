import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/useApp'
import { EXAMS, SUBJECTS, TOPICS } from '../data/exams'
import { BookOpen, ChevronRight, ChevronLeft, Sparkles, Target, Zap } from 'lucide-react'

export default function Onboarding() {
  const [step, setStep] = useState(0)
  const [name, setName] = useState('')
  const [selectedExam, setSelectedExam] = useState(null)
  const [selectedSubjects, setSelectedSubjects] = useState([])
  const [selectedTopics, setSelectedTopics] = useState([])
  const { setUser, selectExam, setSubjects, setTopics, completeOnboarding } = useApp()
  const navigate = useNavigate()

  const examData = EXAMS.find(e => e.id === selectedExam)
  const availableSubjects = selectedExam
    ? SUBJECTS.filter(s => examData?.subjects.includes(s.id))
    : SUBJECTS


  const handleComplete = () => {
    setUser({ name: name || 'Student', avatar: name ? name[0].toUpperCase() : 'S' })
    selectExam(selectedExam)
    setSubjects(selectedSubjects)
    setTopics(selectedTopics)
    completeOnboarding()
    navigate('/')
  }

  const toggleSubject = (id) => {
    setSelectedSubjects(prev =>
      prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id]
    )
  }

  const toggleTopic = (id) => {
    setSelectedTopics(prev =>
      prev.includes(id) ? prev.filter(t => t !== id) : [...prev, id]
    )
  }

  const selectAllSubjects = () => {
    if (selectedSubjects.length === availableSubjects.length) {
      setSelectedSubjects([])
    } else {
      setSelectedSubjects(availableSubjects.map(s => s.id))
    }
  }

  const steps = [
    {
      title: 'Welcome to StudyHub! 🎓',
      subtitle: 'Aapka study partner, ab social way mein!',
      content: (
        <div className="space-y-6 animate-slide-up">
          <div className="flex justify-center">
            <div className="w-28 h-28 rounded-full gradient-primary flex items-center justify-center shadow-lg shadow-primary/30">
              <BookOpen className="w-14 h-14 text-white" />
            </div>
          </div>
          <div className="space-y-3 text-center">
            <div className="flex items-center justify-center gap-2">
              <Sparkles className="w-5 h-5 text-secondary" />
              <span className="text-text-secondary">Study Reels from YouTube</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <Target className="w-5 h-5 text-accent" />
              <span className="text-text-secondary">Practice Sets & PYQ</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <Zap className="w-5 h-5 text-secondary" />
              <span className="text-text-secondary">Topic-wise Smart Feed</span>
            </div>
          </div>
          <div>
            <label className="text-sm text-text-secondary mb-2 block">Apna naam batao</label>
            <input
              type="text"
              placeholder="Your Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-3.5 bg-bg-elevated border border-border rounded-2xl text-white placeholder-text-muted focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all text-lg"
              autoFocus
            />
          </div>
        </div>
      ),
    },
    {
      title: 'Kya padh rahe ho? 📝',
      subtitle: 'Apna exam choose karo',
      content: (
        <div className="grid grid-cols-2 gap-3 animate-slide-up">
          {EXAMS.map(exam => (
            <button
              key={exam.id}
              onClick={() => setSelectedExam(exam.id)}
              className={`p-4 rounded-2xl border-2 text-left transition-all duration-200 ${
                selectedExam === exam.id
                  ? 'border-primary bg-primary/10 scale-[1.02] shadow-lg shadow-primary/20'
                  : 'border-border bg-bg-elevated hover:border-primary/50'
              }`}
            >
              <span className="text-2xl block mb-2">{exam.icon}</span>
              <h3 className="font-bold text-white text-sm">{exam.name}</h3>
              <p className="text-xs text-text-muted mt-1 leading-tight">{exam.description}</p>
            </button>
          ))}
        </div>
      ),
    },
    {
      title: 'Subjects Choose Karo 📚',
      subtitle: selectedExam ? `${examData?.name} ke subjects` : 'Jo padhna hai wo select karo',
      content: (
        <div className="space-y-4 animate-slide-up">
          <button
            onClick={selectAllSubjects}
            className={`w-full p-3 rounded-xl border-2 text-center font-semibold transition-all ${
              selectedSubjects.length === availableSubjects.length
                ? 'border-primary bg-primary/20 text-primary-light'
                : 'border-border bg-bg-elevated text-text-secondary hover:border-primary/50'
            }`}
          >
            {selectedSubjects.length === availableSubjects.length ? '✅ All Selected' : '📋 Select All Subjects'}
          </button>
          <div className="grid grid-cols-2 gap-3 max-h-[45vh] overflow-y-auto hide-scrollbar">
            {availableSubjects.map(subject => (
              <button
                key={subject.id}
                onClick={() => toggleSubject(subject.id)}
                className={`p-3.5 rounded-2xl border-2 text-left transition-all duration-200 ${
                  selectedSubjects.includes(subject.id)
                    ? 'border-primary bg-primary/10 shadow-md shadow-primary/10'
                    : 'border-border bg-bg-elevated hover:border-primary/50'
                }`}
              >
                <span className="text-xl block mb-1">{subject.icon}</span>
                <h3 className="font-semibold text-white text-xs leading-tight">{subject.name}</h3>
              </button>
            ))}
          </div>
        </div>
      ),
    },
    {
      title: 'Topics Select Karo 🎯',
      subtitle: 'Kamzor topics pe extra focus milega',
      content: (
        <div className="space-y-3 animate-slide-up max-h-[55vh] overflow-y-auto hide-scrollbar">
          {selectedSubjects.map(subId => {
            const subject = SUBJECTS.find(s => s.id === subId)
            const subTopics = TOPICS[subId] || []
            if (subTopics.length === 0) return null
            return (
              <div key={subId} className="mb-4">
                <h3 className="text-sm font-bold text-text-secondary mb-2 flex items-center gap-2">
                  <span>{subject?.icon}</span> {subject?.name}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {subTopics.map(topic => (
                    <button
                      key={`${subId}-${topic.id}`}
                      onClick={() => toggleTopic(topic.id)}
                      className={`px-3 py-2 rounded-full text-xs font-medium transition-all ${
                        selectedTopics.includes(topic.id)
                          ? 'bg-primary text-white shadow-md shadow-primary/20'
                          : 'bg-bg-elevated text-text-secondary border border-border hover:border-primary/50'
                      }`}
                    >
                      {topic.icon} {topic.name}
                    </button>
                  ))}
                </div>
              </div>
            )
          })}
          {selectedSubjects.length === 0 && (
            <div className="text-center py-8">
              <p className="text-text-muted">Pehle subjects select karo</p>
            </div>
          )}
        </div>
      ),
    },
  ]

  const canProceed = () => {
    if (step === 0) return true
    if (step === 1) return selectedExam !== null
    if (step === 2) return selectedSubjects.length > 0
    if (step === 3) return true
    return true
  }

  return (
    <div className="min-h-dvh bg-bg-dark flex flex-col">
      <div className="flex gap-1.5 px-5 pt-4">
        {steps.map((_, i) => (
          <div
            key={i}
            className={`h-1 rounded-full flex-1 transition-all duration-500 ${
              i <= step ? 'gradient-primary' : 'bg-border'
            }`}
          />
        ))}
      </div>

      <div className="flex-1 px-5 pt-6 pb-4 flex flex-col">
        <div className="mb-5">
          <h1 className="text-2xl font-bold text-white">{steps[step].title}</h1>
          <p className="text-text-secondary mt-1">{steps[step].subtitle}</p>
        </div>

        <div className="flex-1 overflow-hidden">
          {steps[step].content}
        </div>
      </div>

      <div className="px-5 pb-6 flex gap-3">
        {step > 0 && (
          <button
            onClick={() => setStep(s => s - 1)}
            className="w-14 h-14 rounded-2xl bg-bg-elevated border border-border flex items-center justify-center"
          >
            <ChevronLeft className="w-6 h-6 text-text-secondary" />
          </button>
        )}
        <button
          onClick={() => {
            if (step < steps.length - 1) setStep(s => s + 1)
            else handleComplete()
          }}
          disabled={!canProceed()}
          className={`flex-1 h-14 rounded-2xl font-bold text-lg flex items-center justify-center gap-2 transition-all ${
            canProceed()
              ? 'gradient-primary text-white shadow-lg shadow-primary/30 active:scale-[0.98]'
              : 'bg-bg-elevated text-text-muted cursor-not-allowed'
          }`}
        >
          {step === steps.length - 1 ? (
            <>
              <Sparkles className="w-5 h-5" />
              Start Learning!
            </>
          ) : (
            <>
              Next
              <ChevronRight className="w-5 h-5" />
            </>
          )}
        </button>
      </div>
    </div>
  )
}
