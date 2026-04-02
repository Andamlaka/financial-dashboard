import { Header } from './components/Header'
import { SummaryCards } from './components/SummaryCards'
import { BalanceTrendChart } from './components/BalanceTrendChart'
import { SpendingBreakdownChart } from './components/SpendingBreakdownChart'
import { InsightsPanel } from './components/InsightsPanel'
import { TransactionsSection } from './components/TransactionsSection'
import { TransactionModal } from './components/TransactionModal'

function App() {
  return (
    <div className="min-h-dvh bg-slate-50 text-slate-800 dark:bg-slate-950 dark:text-slate-100">
      <Header />
      <main className="mx-auto max-w-6xl px-4 pb-16 pt-6 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
            Finance overview
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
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
