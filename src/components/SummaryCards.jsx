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
      accent: 'from-white via-emerald-50/90 to-emerald-100/40',
      bar: 'from-emerald-400 to-teal-500',
      border: 'border-emerald-200/70 dark:border-emerald-800/60',
    },
    {
      label: 'Income',
      value: formatMoney(income),
      hint: 'All time',
      accent: 'from-white via-sky-50/80 to-sky-100/35',
      bar: 'from-sky-400 to-blue-500',
      border: 'border-sky-200/70 dark:border-sky-800/60',
    },
    {
      label: 'Expenses',
      value: formatMoney(expenses),
      hint: 'All time',
      accent: 'from-white via-rose-50/80 to-orange-50/40',
      bar: 'from-rose-400 to-orange-400',
      border: 'border-rose-200/70 dark:border-rose-800/60',
    },
  ]

  return (
    <section className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
      {cards.map((c) => (
        <div
          key={c.label}
          className={`group relative overflow-hidden rounded-2xl border bg-gradient-to-br p-5 shadow-[0_2px_8px_-2px_rgba(15,23,42,0.06),0_8px_24px_-6px_rgba(15,23,42,0.06)] ring-1 ring-slate-900/[0.03] ${c.accent} ${c.border} dark:from-slate-900/50 dark:via-slate-900/40 dark:to-slate-900/30 dark:shadow-none dark:ring-white/[0.04]`}
        >
          <div
            className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r opacity-90 ${c.bar} dark:opacity-80`}
            aria-hidden
          />
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            {c.label}
          </p>
          <p className="mt-3 text-2xl font-semibold tabular-nums tracking-tight text-slate-900 dark:text-white">
            {c.value}
          </p>
          <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-500">{c.hint}</p>
        </div>
      ))}
    </section>
  )
}
