import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { useSelector } from 'react-redux'
import { selectBalanceTrend } from '../store/selectors'

export function BalanceTrendChart() {
  const data = useSelector(selectBalanceTrend)
  const empty = !data.length

  return (
    <section className="min-w-0 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[0_2px_8px_-2px_rgba(15,23,42,0.06),0_8px_24px_-6px_rgba(15,23,42,0.05)] ring-1 ring-slate-900/[0.03] sm:p-5 dark:border-slate-800 dark:bg-slate-900/50 dark:shadow-none dark:ring-white/[0.04]">
      <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Balance trend</h2>
      <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
        End-of-month balance (last months with activity)
      </p>
      <div className="mt-4 h-64 w-full min-w-0">
        {empty ? (
          <p className="flex h-full items-center justify-center text-sm text-slate-500">
            No data to chart yet.
          </p>
        ) : (
          <ResponsiveContainer width="100%" height="100%" debounce={50}>
            <AreaChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="fillBal" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#10b981" stopOpacity={0.35} />
                  <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" className="stroke-slate-200 dark:stroke-slate-700" />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} className="text-slate-500" />
              <YAxis
                tick={{ fontSize: 11 }}
                tickFormatter={(v) =>
                  new Intl.NumberFormat('en-US', {
                    notation: 'compact',
                    compactDisplay: 'short',
                  }).format(v)
                }
                className="text-slate-500"
              />
              <Tooltip
                contentStyle={{
                  borderRadius: '12px',
                  border: '1px solid rgb(226 232 240)',
                  fontSize: '13px',
                }}
                formatter={(value) => [
                  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(
                    value
                  ),
                  'Balance',
                ]}
              />
              <Area
                type="monotone"
                dataKey="balance"
                stroke="#059669"
                strokeWidth={2}
                fill="url(#fillBal)"
              />
            </AreaChart>
          </ResponsiveContainer>
        )}
      </div>
    </section>
  )
}
