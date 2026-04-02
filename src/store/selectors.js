import { createSelector } from '@reduxjs/toolkit'
import { STARTING_BALANCE } from '../data/seedTransactions'

const monthKey = (isoDate) => {
  const d = new Date(isoDate + 'T12:00:00')
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
}

const monthLabel = (key) => {
  const [y, m] = key.split('-').map(Number)
  return new Date(y, m - 1, 1).toLocaleString('en', { month: 'short', year: 'numeric' })
}

export const selectAllCategories = createSelector(
  (state) => state.transactions.items,
  (items) => {
    const set = new Set()
    items.forEach((t) => set.add(t.category))
    return Array.from(set).sort()
  }
)

export const selectSummary = createSelector(
  (state) => state.transactions.items,
  (items) => {
    let income = 0
    let expenses = 0
    items.forEach((t) => {
      if (t.type === 'income') income += t.amount
      else expenses += t.amount
    })
    const balance = STARTING_BALANCE + income - expenses
    return { balance, income, expenses, startingBalance: STARTING_BALANCE }
  }
)

export const selectBalanceTrend = createSelector(
  (state) => state.transactions.items,
  (items) => {
    const sorted = [...items].sort((a, b) => a.date.localeCompare(b.date))
    if (sorted.length === 0) {
      const now = new Date()
      const k = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`
      return [{ month: monthLabel(k), balance: STARTING_BALANCE, key: k }]
    }
    const byMonth = new Map()
    sorted.forEach((t) => {
      const k = monthKey(t.date)
      if (!byMonth.has(k)) byMonth.set(k, [])
      byMonth.get(k).push(t)
    })
    const allKeys = Array.from(byMonth.keys()).sort()
    let running = STARTING_BALANCE
    const endBalance = new Map()
    allKeys.forEach((k) => {
      byMonth.get(k).forEach((t) => {
        running += t.type === 'income' ? t.amount : -t.amount
      })
      endBalance.set(k, Math.round(running * 100) / 100)
    })
    const lastKeys = allKeys.slice(-8)
    return lastKeys.map((k) => ({
      month: monthLabel(k),
      balance: endBalance.get(k),
      key: k,
    }))
  }
)

export const selectSpendingByCategory = createSelector(
  (state) => state.transactions.items,
  (items) => {
    const map = new Map()
    items
      .filter((t) => t.type === 'expense')
      .forEach((t) => {
        map.set(t.category, (map.get(t.category) || 0) + t.amount)
      })
    const rows = Array.from(map.entries())
      .map(([name, value]) => ({ name, value: Math.round(value * 100) / 100 }))
      .sort((a, b) => b.value - a.value)
    return rows
  }
)

const cmp = {
  'date-desc': (a, b) => b.date.localeCompare(a.date),
  'date-asc': (a, b) => a.date.localeCompare(b.date),
  'amount-desc': (a, b) => b.amount - a.amount,
  'amount-asc': (a, b) => a.amount - b.amount,
}

export const selectFilteredTransactions = createSelector(
  [
    (state) => state.transactions.items,
    (state) => state.filters.search,
    (state) => state.filters.typeFilter,
    (state) => state.filters.categoryFilter,
    (state) => state.filters.sortBy,
  ],
  (items, search, typeFilter, categoryFilter, sortBy) => {
    const q = search.trim().toLowerCase()
    let list = items.filter((t) => {
      if (typeFilter !== 'all' && t.type !== typeFilter) return false
      if (categoryFilter !== 'all' && t.category !== categoryFilter) return false
      if (!q) return true
      return (
        t.category.toLowerCase().includes(q) ||
        t.note.toLowerCase().includes(q) ||
        t.amount.toString().includes(q)
      )
    })
    const sortFn = cmp[sortBy] || cmp['date-desc']
    list = [...list].sort(sortFn)
    return list
  }
)

export const selectInsights = createSelector(
  [(state) => state.transactions.items],
  (items) => {
    const expenses = items.filter((t) => t.type === 'expense')
    const byCat = new Map()
    expenses.forEach((t) => {
      byCat.set(t.category, (byCat.get(t.category) || 0) + t.amount)
    })
    let topCategory = null
    let topAmount = 0
    byCat.forEach((amt, cat) => {
      if (amt > topAmount) {
        topAmount = amt
        topCategory = cat
      }
    })

    const now = new Date()
    const thisMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`
    const prev = new Date(now.getFullYear(), now.getMonth() - 1, 1)
    const prevMonth = `${prev.getFullYear()}-${String(prev.getMonth() + 1).padStart(2, '0')}`

    const sumExpenseMonth = (m) =>
      expenses
        .filter((t) => t.date.startsWith(m))
        .reduce((s, t) => s + t.amount, 0)

    const thisSpend = sumExpenseMonth(thisMonth)
    const lastSpend = sumExpenseMonth(prevMonth)
    const pct =
      lastSpend === 0 ? (thisSpend > 0 ? 100 : 0) : Math.round(((thisSpend - lastSpend) / lastSpend) * 100)

    const incomeThis = items
      .filter((t) => t.type === 'income' && t.date.startsWith(thisMonth))
      .reduce((s, t) => s + t.amount, 0)

    const savingsRate =
      incomeThis === 0 ? null : Math.round(((incomeThis - thisSpend) / incomeThis) * 100)

    return {
      topCategory,
      topAmount: Math.round(topAmount * 100) / 100,
      thisMonthExpense: Math.round(thisSpend * 100) / 100,
      prevMonthExpense: Math.round(lastSpend * 100) / 100,
      monthOverMonthPct: pct,
      savingsRate,
    }
  }
)
