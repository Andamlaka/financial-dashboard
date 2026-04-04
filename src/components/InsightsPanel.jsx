import { useSelector } from 'react-redux'
import { selectInsights, selectSummary } from '../store/selectors'

function formatMoney(n) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(n)
}

export function InsightsPanel() {
  const insight = useSelector(selectInsights)
  const { income, expenses } = useSelector(selectSummary)

  const items = [
    insight.topCategory
      ? {
          title: 'Highest spending category',
          body: `${insight.topCategory} at ${formatMoney(insight.topAmount)} total expenses.`,
        }
      : {
          title: 'Highest spending category',
          body: 'Add expense transactions to see a category leader.',
        },
    {
      title: 'Month-over-month spending',
      body:
        insight.prevMonthExpense === 0 && insight.thisMonthExpense === 0
          ? 'No expenses in the current or previous calendar month yet.'
          : `This month: ${formatMoney(insight.thisMonthExpense)} vs last month: ${formatMoney(insight.prevMonthExpense)} (${insight.monthOverMonthPct >= 0 ? '+' : ''}${insight.monthOverMonthPct}% change).`,
    },
    {
      title: 'Cashflow snapshot',
      body: `Lifetime income ${formatMoney(income)} and expenses ${formatMoney(expenses)}.`,
    },
    insight.savingsRate !== null
      ? {
          title: 'Estimated savings rate',
          body: `About ${insight.savingsRate}% of this month’s income remains after expenses (approximation).`,
        }
      : {
          title: 'Estimated savings rate',
          body: 'No income recorded for the current month yet.',
        },
  ]

  return (
    <section className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[0_2px_8px_-2px_rgba(15,23,42,0.06),0_8px_24px_-6px_rgba(15,23,42,0.05)] ring-1 ring-slate-900/[0.03] sm:p-5 dark:border-slate-800 dark:bg-slate-900/50 dark:shadow-none dark:ring-white/[0.04]">
      <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Insights</h2>
      <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-400">
        Quick observations from your data
      </p>
      <ul className="mt-4 grid gap-4 sm:grid-cols-2">
        {items.map((item) => (
          <li
            key={item.title}
            className="rounded-xl border border-slate-100/90 bg-gradient-to-br from-white to-slate-50/90 p-4 shadow-sm shadow-slate-200/40 ring-1 ring-slate-900/5 dark:border-slate-800 dark:from-slate-900/90 dark:to-slate-900/70 dark:shadow-none dark:ring-white/5"
          >
            <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700 dark:text-emerald-400">
              {item.title}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">{item.body}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
