import { useSelector } from 'react-redux'
import { selectSummary } from '../store/selectors'

function formatMoney(n) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(n)
}

export function SummaryCards() {
  const { balance, income, expenses } = useSelector(selectSummary)

  const cards = [
    {
      label: 'Total balance',
      value: formatMoney(balance),
      hint: 'Starting balance + income − expenses',
      accent: 'from-emerald-500/15 to-emerald-600/5',
      border: 'border-emerald-200/80 dark:border-emerald-800/60',
    },
    {
      label: 'Income',
      value: formatMoney(income),
      hint: 'All time',
      accent: 'from-sky-500/15 to-sky-600/5',
      border: 'border-sky-200/80 dark:border-sky-800/60',
    },
    {
      label: 'Expenses',
      value: formatMoney(expenses),
      hint: 'All time',
      accent: 'from-rose-500/15 to-rose-600/5',
      border: 'border-rose-200/80 dark:border-rose-800/60',
    },
  ]

  return (
    <section className="grid gap-4 sm:grid-cols-3">
      {cards.map((c) => (
        <div
          key={c.label}
          className={`rounded-2xl border bg-gradient-to-br ${c.accent} p-5 shadow-sm ${c.border} dark:bg-slate-900/40`}
        >
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
            {c.label}
          </p>
          <p className="mt-2 text-2xl font-semibold tabular-nums text-slate-900 dark:text-white">
            {c.value}
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-500">{c.hint}</p>
        </div>
      ))}
    </section>
  )
}
