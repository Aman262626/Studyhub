import { useReducer, useCallback } from 'react'
import { YOUTUBE_REELS } from '../data/reels'

import { AppContext } from './appContextValue'

const initialState = {
  user: null,
  isOnboarded: false,
  selectedExam: null,
  selectedSubjects: [],
  selectedTopics: [],
  reels: YOUTUBE_REELS,
  bookmarks: [],
  quizHistory: [],
  streakDays: 0,
  xp: 0,
  level: 1,
  searchQuery: '',
  activeFilter: 'all',
}

function appReducer(state, action) {
  switch (action.type) {
    case 'SET_USER':
      return { ...state, user: action.payload, isOnboarded: true }
    case 'SELECT_EXAM':
      return { ...state, selectedExam: action.payload }
    case 'SET_SUBJECTS':
      return { ...state, selectedSubjects: action.payload }
    case 'SET_TOPICS':
      return { ...state, selectedTopics: action.payload }
    case 'TOGGLE_BOOKMARK': {
      const reelId = action.payload
      const isBookmarked = state.bookmarks.includes(reelId)
      return {
        ...state,
        bookmarks: isBookmarked
          ? state.bookmarks.filter(id => id !== reelId)
          : [...state.bookmarks, reelId],
        reels: state.reels.map(r =>
          r.id === reelId ? { ...r, isBookmarked: !r.isBookmarked } : r
        ),
      }
    }
    case 'LIKE_REEL': {
      const reelId = action.payload
      return {
        ...state,
        reels: state.reels.map(r =>
          r.id === reelId ? { ...r, likes: r.likes + 1, isLiked: true } : r
        ),
      }
    }
    case 'UNLIKE_REEL': {
      const reelId = action.payload
      return {
        ...state,
        reels: state.reels.map(r =>
          r.id === reelId ? { ...r, likes: r.likes - 1, isLiked: false } : r
        ),
      }
    }
    case 'ADD_XP':
      return {
        ...state,
        xp: state.xp + action.payload,
        level: Math.floor((state.xp + action.payload) / 500) + 1,
      }
    case 'COMPLETE_QUIZ':
      return {
        ...state,
        quizHistory: [...state.quizHistory, action.payload],
        streakDays: state.streakDays + 1,
      }
    case 'SET_SEARCH':
      return { ...state, searchQuery: action.payload }
    case 'SET_FILTER':
      return { ...state, activeFilter: action.payload }
    case 'COMPLETE_ONBOARDING':
      return { ...state, isOnboarded: true }
    default:
      return state
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState)

  const setUser = useCallback((user) => dispatch({ type: 'SET_USER', payload: user }), [])
  const selectExam = useCallback((exam) => dispatch({ type: 'SELECT_EXAM', payload: exam }), [])
  const setSubjects = useCallback((subjects) => dispatch({ type: 'SET_SUBJECTS', payload: subjects }), [])
  const setTopics = useCallback((topics) => dispatch({ type: 'SET_TOPICS', payload: topics }), [])
  const toggleBookmark = useCallback((id) => dispatch({ type: 'TOGGLE_BOOKMARK', payload: id }), [])
  const likeReel = useCallback((id) => dispatch({ type: 'LIKE_REEL', payload: id }), [])
  const unlikeReel = useCallback((id) => dispatch({ type: 'UNLIKE_REEL', payload: id }), [])
  const addXp = useCallback((xp) => dispatch({ type: 'ADD_XP', payload: xp }), [])
  const completeQuiz = useCallback((result) => dispatch({ type: 'COMPLETE_QUIZ', payload: result }), [])
  const setSearch = useCallback((q) => dispatch({ type: 'SET_SEARCH', payload: q }), [])
  const setFilter = useCallback((f) => dispatch({ type: 'SET_FILTER', payload: f }), [])
  const completeOnboarding = useCallback(() => dispatch({ type: 'COMPLETE_ONBOARDING' }), [])

  const value = {
    ...state,
    setUser,
    selectExam,
    setSubjects,
    setTopics,
    toggleBookmark,
    likeReel,
    unlikeReel,
    addXp,
    completeQuiz,
    setSearch,
    setFilter,
    completeOnboarding,
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

