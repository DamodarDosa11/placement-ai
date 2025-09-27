import { createSlice } from '@reduxjs/toolkit'
import { generateQuestions } from '../../utils/mockAI'

const initialState = {
  resumeData: null,
  questions: [],
  currentQuestionIndex: 0,
  answers: [],
  timeRemaining: 0,
  isActive: false,
  sessionComplete: false,
  hasIncompleteSession: false,
  sessionId: null
}

const interviewSlice = createSlice({
  name: 'interview',
  initialState,
  reducers: {
    startInterview: (state, action) => {
      state.resumeData = action.payload
      state.questions = generateQuestions()
      state.currentQuestionIndex = 0
      state.answers = []
      state.timeRemaining = state.questions[0]?.timeLimit || 20
      state.isActive = true
      state.sessionComplete = false
      state.hasIncompleteSession = true
      state.sessionId = Date.now().toString()
    },

    nextQuestion: (state) => {
      if (state.currentQuestionIndex < state.questions.length - 1) {
        state.currentQuestionIndex += 1
        state.timeRemaining = state.questions[state.currentQuestionIndex].timeLimit
      } else {
        state.sessionComplete = true
        state.isActive = false
        state.hasIncompleteSession = false
      }
    },

    submitAnswer: (state, action) => {
      state.answers.push({
        questionIndex: state.currentQuestionIndex,
        question: state.questions[state.currentQuestionIndex].question,
        answer: action.payload.answer,
        timeSpent: state.questions[state.currentQuestionIndex].timeLimit - state.timeRemaining,
        score: action.payload.score || Math.floor(Math.random() * 4) + 6 // Mock score 6-10
      })
    },

    decrementTimer: (state) => {
      if (state.timeRemaining > 0 && state.isActive) {
        state.timeRemaining -= 1
      }
    },

    pauseSession: (state) => {
      state.isActive = false
    },

    resumeSession: (state) => {
      state.isActive = true
    },

    completeInterview: (state, action) => {
      state.sessionComplete = true
      state.isActive = false
      state.hasIncompleteSession = false
      if (action.payload) {
        state.answers = action.payload.answers
      }
    },

    resetSession: () => initialState
  }
})

export const {
  startInterview,
  nextQuestion,
  submitAnswer,
  decrementTimer,
  pauseSession,
  resumeSession,
  completeInterview,
  resetSession
} = interviewSlice.actions

export default interviewSlice.reducer