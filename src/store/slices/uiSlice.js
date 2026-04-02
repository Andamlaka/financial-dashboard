import { createSlice } from '@reduxjs/toolkit'

const loadDark = () => {
  try {
    const v = localStorage.getItem('fd_dark')
    if (v === '1') return true
    if (v === '0') return false
  } catch {
    /* noop */
  }
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false
}

const initialDark = typeof window !== 'undefined' ? loadDark() : false

const uiSlice = createSlice({
  name: 'ui',
  initialState: {
    role: 'viewer',
    darkMode: initialDark,
    modalOpen: false,
    editingId: null,
  },
  reducers: {
    setRole(state, action) {
      state.role = action.payload
    },
    toggleDarkMode(state) {
      state.darkMode = !state.darkMode
    },
    setDarkMode(state, action) {
      state.darkMode = action.payload
    },
    openModal(state, action) {
      state.modalOpen = true
      state.editingId = action.payload ?? null
    },
    closeModal(state) {
      state.modalOpen = false
      state.editingId = null
    },
  },
})

export const { setRole, toggleDarkMode, setDarkMode, openModal, closeModal } = uiSlice.actions
export default uiSlice.reducer

export const persistDarkMode = (dark) => {
  try {
    localStorage.setItem('fd_dark', dark ? '1' : '0')
  } catch {
    /* noop */
  }
}
