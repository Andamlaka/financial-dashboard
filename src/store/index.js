import { configureStore } from '@reduxjs/toolkit'
import transactionsReducer, { persistTransactions } from './slices/transactionsSlice'
import uiReducer, { persistDarkMode } from './slices/uiSlice'
import filtersReducer from './slices/filtersSlice'

export const store = configureStore({
  reducer: {
    transactions: transactionsReducer,
    ui: uiReducer,
    filters: filtersReducer,
  },
})

let lastTx = store.getState().transactions.items
let lastDark = store.getState().ui.darkMode

store.subscribe(() => {
  const state = store.getState()
  const { items } = state.transactions
  const { darkMode } = state.ui
  if (items !== lastTx) {
    lastTx = items
    persistTransactions(items)
  }
  if (darkMode !== lastDark) {
    lastDark = darkMode
    persistDarkMode(darkMode)
    document.documentElement.classList.toggle('dark', darkMode)
  }
})

if (typeof document !== 'undefined') {
  document.documentElement.classList.toggle('dark', store.getState().ui.darkMode)
}
