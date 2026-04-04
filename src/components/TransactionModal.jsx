import { useEffect, useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { closeModal } from '../store/slices/uiSlice'
import { addTransaction, updateTransaction } from '../store/slices/transactionsSlice'

const emptyForm = {
  date: '',
  amount: '',
  category: '',
  type: 'expense',
  note: '',
}

export function TransactionModal() {
  const dispatch = useDispatch()
  const open = useSelector((s) => s.ui.modalOpen)
  const editingId = useSelector((s) => s.ui.editingId)
  const role = useSelector((s) => s.ui.role)
  const items = useSelector((s) => s.transactions.items)

  const editing = useMemo(() => items.find((t) => t.id === editingId), [items, editingId])

  const [form, setForm] = useState(emptyForm)

  useEffect(() => {
    if (!open) return
    if (editing) {
      setForm({
        date: editing.date,
        amount: String(editing.amount),
        category: editing.category,
        type: editing.type,
        note: editing.note || '',
      })
    } else {
      const d = new Date()
      const iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
      setForm({ ...emptyForm, date: iso, type: 'expense' })
    }
  }, [open, editing])

  if (!open || role !== 'admin') return null

  const onSubmit = (e) => {
    e.preventDefault()
    const amount = parseFloat(form.amount, 10)
    if (!form.date || !form.category || Number.isNaN(amount)) return

    if (editing) {
      dispatch(
        updateTransaction({
          id: editing.id,
          date: form.date,
          amount,
          category: form.category,
          type: form.type,
          note: form.note,
        })
      )
    } else {
      dispatch(
        addTransaction({
          date: form.date,
          amount,
          category: form.category,
          type: form.type,
          note: form.note,
        })
      )
    }
    dispatch(closeModal())
  }

  return (
    <div
      className="fixed inset-0 z-[100] flex cursor-pointer items-end justify-center bg-slate-900/40 p-4 pb-[max(1rem,env(safe-area-inset-bottom))] backdrop-blur-[2px] sm:items-center sm:pb-4 dark:bg-slate-950/60"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={() => dispatch(closeModal())}
    >
      <div
        className="w-full max-w-md cursor-default rounded-2xl border border-slate-200/90 bg-white p-6 shadow-[0_24px_48px_-12px_rgba(15,23,42,0.18)] ring-1 ring-slate-900/[0.04] dark:border-slate-700 dark:bg-slate-900 dark:shadow-none dark:ring-white/[0.06]"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 id="modal-title" className="text-lg font-semibold text-slate-900 dark:text-white">
          {editing ? 'Edit transaction' : 'New transaction'}
        </h2>
        <form onSubmit={onSubmit} className="mt-4 flex flex-col gap-3">
          <label className="flex flex-col gap-1 text-xs font-medium text-slate-600 dark:text-slate-400">
            Date
            <input
              type="date"
              required
              value={form.date}
              onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))}
              className="rounded-lg border border-slate-200 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
          </label>
          <label className="flex flex-col gap-1 text-xs font-medium text-slate-600 dark:text-slate-400">
            Amount (USD)
            <input
              type="number"
              required
              min="0"
              step="0.01"
              value={form.amount}
              onChange={(e) => setForm((f) => ({ ...f, amount: e.target.value }))}
              className="rounded-lg border border-slate-200 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
          </label>
          <label className="flex flex-col gap-1 text-xs font-medium text-slate-600 dark:text-slate-400">
            Category
            <input
              type="text"
              required
              placeholder="e.g. Food, Salary"
              value={form.category}
              onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
              className="rounded-lg border border-slate-200 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
          </label>
          <fieldset className="flex gap-4 text-sm">
            <legend className="sr-only">Type</legend>
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="type"
                value="income"
                checked={form.type === 'income'}
                onChange={() => setForm((f) => ({ ...f, type: 'income' }))}
              />
              Income
            </label>
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="type"
                value="expense"
                checked={form.type === 'expense'}
                onChange={() => setForm((f) => ({ ...f, type: 'expense' }))}
              />
              Expense
            </label>
          </fieldset>
          <label className="flex flex-col gap-1 text-xs font-medium text-slate-600 dark:text-slate-400">
            Note (optional)
            <input
              type="text"
              value={form.note}
              onChange={(e) => setForm((f) => ({ ...f, note: e.target.value }))}
              className="rounded-lg border border-slate-200 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
          </label>
          <div className="mt-2 flex justify-end gap-2">
            <button
              type="button"
              onClick={() => dispatch(closeModal())}
              className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700"
            >
              {editing ? 'Save changes' : 'Add'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
