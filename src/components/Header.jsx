import { useDispatch, useSelector } from 'react-redux'
import { setRole, toggleDarkMode, closeModal } from '../store/slices/uiSlice'

export function Header() {
  const dispatch = useDispatch()
  const role = useSelector((s) => s.ui.role)
  const darkMode = useSelector((s) => s.ui.darkMode)

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur dark:border-slate-800 dark:bg-slate-950/90">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-600 text-sm font-bold text-white shadow-sm">
            FD
          </div>
          <span className="font-semibold text-slate-900 dark:text-white">Finance Dashboard</span>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <label className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
            <span className="hidden sm:inline">Role</span>
            <select
              value={role}
              onChange={(e) => {
                const next = e.target.value
                dispatch(setRole(next))
                if (next === 'viewer') dispatch(closeModal())
              }}
              className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm text-slate-800 shadow-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            >
              <option value="viewer">Viewer (read-only)</option>
              <option value="admin">Admin (edit data)</option>
            </select>
          </label>

          <button
            type="button"
            onClick={() => dispatch(toggleDarkMode())}
            className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            aria-pressed={darkMode}
          >
            {darkMode ? 'Light mode' : 'Dark mode'}
          </button>
        </div>
      </div>
    </header>
  )
}
