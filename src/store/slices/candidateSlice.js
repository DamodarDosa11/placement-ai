import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  candidates: [],
  selectedCandidate: null
}

const candidateSlice = createSlice({
  name: 'candidates',
  initialState,
  reducers: {
    addCandidate: (state, action) => {
      const candidate = {
        id: Date.now().toString(),
        ...action.payload,
        timestamp: new Date().toISOString()
      }
      state.candidates.push(candidate)
    },

    selectCandidate: (state, action) => {
      state.selectedCandidate = action.payload
    },

    clearSelectedCandidate: (state) => {
      state.selectedCandidate = null
    }
  }
})

export const {
  addCandidate,
  selectCandidate,
  clearSelectedCandidate
} = candidateSlice.actions

export default candidateSlice.reducer