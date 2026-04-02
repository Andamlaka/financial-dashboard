import { createSlice, nanoid } from '@reduxjs/toolkit'
import { seedTransactions } from '../../data/seedTransactions'

const loadStored = () => {
  try {
    const raw = localStorage.getItem('fd_transactions')
    if (!raw) return null
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : null
  } catch {
    return null
  }
}

const initialItems = loadStored() ?? seedTransactions

const transactionsSlice = createSlice({
  name: 'transactions',
  initialState: {
    items: initialItems,
  },
  reducers: {
    addTransaction: {
      reducer(state, action) {
        state.items.push(action.payload)
      },
      prepare({ date, amount, category, type, note }) {
        return {
          payload: {
            id: nanoid(),
            date,
            amount: Number(amount),
            category: category.trim(),
            type,
            note: note?.trim() || '',
          },
        }
      },
    },
    updateTransaction(state, action) {
      const i = state.items.findIndex((t) => t.id === action.payload.id)
      if (i === -1) return
      const { date, amount, category, type, note } = action.payload
      state.items[i] = {
        ...state.items[i],
        date,
        amount: Number(amount),
        category: category.trim(),
        type,
        note: note?.trim() || '',
      }
    },
    deleteTransaction(state, action) {
      state.items = state.items.filter((t) => t.id !== action.payload)
    },
    resetToSeed(state) {
      state.items = [...seedTransactions]
    },
  },
})

export const { addTransaction, updateTransaction, deleteTransaction, resetToSeed } =
  transactionsSlice.actions
export default transactionsSlice.reducer

export const persistTransactions = (items) => {
  try {
    localStorage.setItem('fd_transactions', JSON.stringify(items))
  } catch {
    /* ignore quota */
  }
}
