import { useDispatch, useSelector } from 'react-redux'
import {
  setSearch,
  setTypeFilter,
  setCategoryFilter,
  setSortBy,
  resetFilters,
} from '../store/slices/filtersSlice'
import { openModal } from '../store/slices/uiSlice'
import { deleteTransaction } from '../store/slices/transactionsSlice'
import { selectFilteredTransactions, selectAllCategories } from '../store/selectors'
import { transactionsToCsv, downloadTextFile } from '../utils/exportCsv'

function formatMoney(n) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(n)
}

export function TransactionsSection() {
  const dispatch = useDispatch()
  const role = useSelector((s) => s.ui.role)
  const isAdmin = role === 'admin'
  const filters = useSelector((s) => s.filters)
  const rows = useSelector(selectFilteredTransactions)
  const categories = useSelector(selectAllCategories)
  const allRows = useSelector((s) => s.transactions.items)

  const handleExport = () => {
    const csv = transactionsToCsv(rows.length ? rows : allRows)
    downloadTextFile('transactions.csv', csv)
  }

  return (
    <section className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[0_2px_8px_-2px_rgba(15,23,42,0.06),0_8px_24px_-6px_rgba(15,23,42,0.05)] ring-1 ring-slate-900/[0.03] sm:p-5 dark:border-slate-800 dark:bg-slate-900/50 dark:shadow-none dark:ring-white/[0.04]">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Transactions</h2>
          <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-400">
            Filter, sort, and search your activity
          </p>
        </div>
        <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row sm:flex-wrap">
          <button
            type="button"
            onClick={handleExport}
            className="w-full rounded-xl border border-slate-200/90 bg-white px-3 py-2.5 text-sm font-medium text-slate-700 shadow-sm ring-1 ring-slate-900/[0.03] transition hover:border-slate-300 hover:bg-slate-50 touch-manipulation sm:w-auto sm:py-2 dark:border-slate-700 dark:bg-slate-900 dark:ring-0 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            Export CSV
          </button>
          {isAdmin && (
            <button
              type="button"
              onClick={() => dispatch(openModal(null))}
              className="w-full rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 px-3 py-2.5 text-sm font-medium text-white shadow-md shadow-emerald-600/25 transition hover:from-emerald-500 hover:to-teal-500 touch-manipulation sm:w-auto sm:py-2 dark:shadow-emerald-900/30"
            >
              Add transaction
            </button>
          )}
        </div>
      </div>

      <div className="mt-4 flex flex-col gap-3 lg:flex-row lg:flex-wrap lg:items-end">
        <label className="flex min-w-[200px] flex-1 flex-col gap-1 text-xs font-medium text-slate-600 dark:text-slate-400">
          Search
          <input
            type="search"
            value={filters.search}
            onChange={(e) => dispatch(setSearch(e.target.value))}
            placeholder="Category, note, amount…"
            className="rounded-xl border border-slate-200/90 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm ring-1 ring-slate-900/[0.03] transition focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/25 dark:border-slate-700 dark:bg-slate-950 dark:ring-0 dark:text-slate-100"
          />
        </label>
        <label className="flex min-w-[120px] flex-col gap-1 text-xs font-medium text-slate-600 dark:text-slate-400">
          Type
          <select
            value={filters.typeFilter}
            onChange={(e) => dispatch(setTypeFilter(e.target.value))}
            className="rounded-xl border border-slate-200/90 bg-white px-3 py-2 text-sm shadow-sm ring-1 ring-slate-900/[0.03] dark:border-slate-700 dark:bg-slate-950 dark:ring-0 dark:text-slate-100"
          >
            <option value="all">All</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
        </label>
        <label className="flex min-w-[140px] flex-col gap-1 text-xs font-medium text-slate-600 dark:text-slate-400">
          Category
          <select
            value={filters.categoryFilter}
            onChange={(e) => dispatch(setCategoryFilter(e.target.value))}
            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
          >
            <option value="all">All categories</option>
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </label>
        <label className="flex min-w-[160px] flex-col gap-1 text-xs font-medium text-slate-600 dark:text-slate-400">
          Sort by
          <select
            value={filters.sortBy}
            onChange={(e) => dispatch(setSortBy(e.target.value))}
            className="rounded-xl border border-slate-200/90 bg-white px-3 py-2 text-sm shadow-sm ring-1 ring-slate-900/[0.03] dark:border-slate-700 dark:bg-slate-950 dark:ring-0 dark:text-slate-100"
          >
            <option value="date-desc">Date (newest)</option>
            <option value="date-asc">Date (oldest)</option>
            <option value="amount-desc">Amount (high)</option>
            <option value="amount-asc">Amount (low)</option>
          </select>
        </label>
        <button
          type="button"
          onClick={() => dispatch(resetFilters())}
          className="rounded-xl border border-slate-200/90 px-3 py-2 text-sm text-slate-600 shadow-sm ring-1 ring-slate-900/[0.03] transition hover:border-slate-300 hover:bg-white dark:border-slate-700 dark:ring-0 dark:text-slate-300 dark:hover:bg-slate-800"
        >
          Reset filters
        </button>
      </div>

      <p className="mt-2 text-xs text-slate-500 md:hidden dark:text-slate-500">
        Swipe sideways to see all columns.
      </p>
      <div className="mt-2 overflow-x-auto rounded-xl border border-slate-200/80 bg-slate-50/30 shadow-inner shadow-slate-200/40 [-webkit-overflow-scrolling:touch] dark:border-slate-800 dark:bg-transparent dark:shadow-none md:mt-4">
        {allRows.length === 0 ? (
          <p className="p-8 text-center text-sm text-slate-500">
            No transactions yet. {isAdmin ? 'Add your first one above.' : 'Switch to Admin to add data.'}
          </p>
        ) : rows.length === 0 ? (
          <p className="p-8 text-center text-sm text-slate-500">
            No transactions match your filters. Try adjusting search or filters.
          </p>
        ) : (
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="bg-gradient-to-b from-slate-100/90 to-slate-50/80 text-xs uppercase tracking-wide text-slate-600 dark:from-slate-900/80 dark:to-slate-900/80 dark:text-slate-400">
              <tr>
                <th className="px-4 py-3 font-medium">Date</th>
                <th className="px-4 py-3 font-medium">Amount</th>
                <th className="px-4 py-3 font-medium">Category</th>
                <th className="px-4 py-3 font-medium">Type</th>
                <th className="px-4 py-3 font-medium">Note</th>
                {isAdmin && <th className="px-4 py-3 font-medium text-right">Actions</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100/90 bg-white dark:divide-slate-800 dark:bg-transparent">
              {rows.map((t) => (
                <tr
                  key={t.id}
                  className="bg-white transition hover:bg-emerald-50/40 dark:bg-slate-950/40 dark:hover:bg-slate-900/50"
                >
                  <td className="whitespace-nowrap px-4 py-3 tabular-nums text-slate-700 dark:text-slate-300">
                    {t.date}
                  </td>
                  <td
                    className={`px-4 py-3 font-medium tabular-nums ${
                      t.type === 'income' ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'
                    }`}
                  >
                    {t.type === 'income' ? '+' : '−'}
                    {formatMoney(t.amount)}
                  </td>
                  <td className="px-4 py-3 text-slate-800 dark:text-slate-200">{t.category}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium ${
                        t.type === 'income'
                          ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                          : 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                      }`}
                    >
                      {t.type}
                    </span>
                  </td>
                  <td className="max-w-[200px] truncate px-4 py-3 text-slate-600 dark:text-slate-400" title={t.note}>
                    {t.note || '—'}
                  </td>
                  {isAdmin && (
                    <td className="whitespace-nowrap px-4 py-3 text-right">
                      <button
                        type="button"
                        onClick={() => dispatch(openModal(t.id))}
                        className="mr-2 text-emerald-600 hover:underline dark:text-emerald-400"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          if (window.confirm('Delete this transaction?')) dispatch(deleteTransaction(t.id))
                        }}
                        className="text-rose-600 hover:underline dark:text-rose-400"
                      >
                        Delete
                      </button>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </section>
  )
}
