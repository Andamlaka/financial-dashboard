import { Header } from './components/Header'
import { SummaryCards } from './components/SummaryCards'
import { BalanceTrendChart } from './components/BalanceTrendChart'
import { SpendingBreakdownChart } from './components/SpendingBreakdownChart'
import { InsightsPanel } from './components/InsightsPanel'
import { TransactionsSection } from './components/TransactionsSection'
import { TransactionModal } from './components/TransactionModal'

function App() {
  return (
    <div className="min-h-dvh text-slate-800 dark:bg-slate-950 dark:text-slate-100">
      <Header />
      <main className="mx-auto max-w-6xl px-3 pb-20 pt-5 sm:px-6 sm:pb-16 sm:pt-6 lg:px-8">
        <div className="mb-8 sm:mb-10">
          <div className="mb-3 h-1 w-14 rounded-full bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 shadow-sm shadow-emerald-500/25 dark:shadow-emerald-500/10" />
          <h1 className="text-balance text-2xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
            Finance overview
          </h1>
          <p className="mt-2 max-w-lg text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            Track balances, spending, and transactions in one place.
          </p>
        </div>

        <SummaryCards />

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <BalanceTrendChart />
          <SpendingBreakdownChart />
        </div>

        <div className="mt-8">
          <InsightsPanel />
        </div>

        <div className="mt-10">
          <TransactionsSection />
        </div>
      </main>

      <TransactionModal />
    </div>
  )
}

export default App
