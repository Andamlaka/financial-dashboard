import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'
import { useSelector } from 'react-redux'
import { selectSpendingByCategory } from '../store/selectors'

const COLORS = ['#10b981', '#0ea5e9', '#f43f5e', '#a855f7', '#f59e0b', '#6366f1', '#14b8a6']

export function SpendingBreakdownChart() {
  const data = useSelector(selectSpendingByCategory)
  const empty = !data.length

  return (
    <section className="min-w-0 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[0_2px_8px_-2px_rgba(15,23,42,0.06),0_8px_24px_-6px_rgba(15,23,42,0.05)] ring-1 ring-slate-900/[0.03] sm:p-5 dark:border-slate-800 dark:bg-slate-900/50 dark:shadow-none dark:ring-white/[0.04]">
      <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Spending by category</h2>
      <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">Expense totals across all time</p>
      <div className="mt-4 h-64 w-full min-w-0">
        {empty ? (
          <p className="flex h-full items-center justify-center text-sm text-slate-500">
            No expenses recorded yet.
          </p>
        ) : (
          <ResponsiveContainer width="100%" height="100%" debounce={50}>
            <PieChart>
              <Pie
                data={data}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={52}
                outerRadius={84}
                paddingAngle={2}
              >
                {data.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                formatter={(value, name) => [
                  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(
                    value
                  ),
                  name,
                ]}
                contentStyle={{
                  borderRadius: '12px',
                  border: '1px solid rgb(226 232 240)',
                  fontSize: '13px',
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        )}
      </div>
      {!empty && (
        <ul className="mt-2 flex flex-wrap gap-3 text-xs text-slate-600 dark:text-slate-400">
          {data.map((d, i) => (
            <li key={d.name} className="flex items-center gap-1.5">
              <span
                className="inline-block h-2 w-2 rounded-full"
                style={{ background: COLORS[i % COLORS.length] }}
              />
              {d.name}
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
