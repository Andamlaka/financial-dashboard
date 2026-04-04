import { useCallback, useEffect, useId, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setRole, toggleDarkMode, closeModal } from '../store/slices/uiSlice'

function MenuIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden>
      <path strokeLinecap="round" strokeWidth={2} d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  )
}

function CloseIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
    </svg>
  )
}

export function Header() {
  const dispatch = useDispatch()
  const role = useSelector((s) => s.ui.role)
  const darkMode = useSelector((s) => s.ui.darkMode)
  const [menuOpen, setMenuOpen] = useState(false)
  const panelId = useId()

  const closeMenu = useCallback(() => setMenuOpen(false), [])

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e) => {
      if (e.key === 'Escape') closeMenu()
    }
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [menuOpen, closeMenu])

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)')
    const onChange = () => {
      if (mq.matches) setMenuOpen(false)
    }
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  const onRoleChange = (next) => {
    dispatch(setRole(next))
    if (next === 'viewer') dispatch(closeModal())
    closeMenu()
  }

  const controlFields = (layout) => {
    const isStack = layout === 'stack'
    return (
      <>
        <label
          className={
            isStack
              ? 'flex w-full flex-col gap-2 text-sm text-slate-600 dark:text-slate-300'
              : 'flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300'
          }
        >
          <span className={isStack ? 'font-medium' : 'hidden sm:inline'}>Role</span>
          <select
            value={role}
            onChange={(e) => onRoleChange(e.target.value)}
            className="w-full rounded-xl border border-slate-200/90 bg-white px-3 py-2.5 text-sm text-slate-800 shadow-sm ring-1 ring-slate-900/5 transition hover:border-slate-300 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/25 dark:border-slate-700 dark:bg-slate-900 dark:ring-0 dark:focus:ring-emerald-500/30 md:w-auto md:py-2"
          >
            <option value="viewer">Viewer (read-only)</option>
            <option value="admin">Admin (edit data)</option>
          </select>
        </label>

        <button
          type="button"
          onClick={() => dispatch(toggleDarkMode())}
          className="w-full rounded-xl border border-slate-200/90 bg-white px-3 py-2.5 text-sm font-medium text-slate-700 shadow-sm ring-1 ring-slate-900/5 transition hover:border-emerald-200 hover:bg-emerald-50/80 hover:text-emerald-900 touch-manipulation dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:ring-0 dark:hover:border-slate-600 dark:hover:bg-slate-800 md:w-auto md:py-2"
          aria-pressed={darkMode}
        >
          {darkMode ? 'Light mode' : 'Dark mode'}
        </button>
      </>
    )
  }

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/80 shadow-[0_1px_0_rgba(15,23,42,0.04)] backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/90 dark:shadow-none">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-3 py-3.5 sm:px-6 lg:px-8">
          <div className="flex min-w-0 flex-1 items-center gap-2 sm:gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 text-sm font-bold text-white shadow-md shadow-emerald-600/25 ring-2 ring-emerald-500/15 dark:shadow-emerald-900/40 dark:ring-emerald-400/10">
              FD
            </div>
            <span className="truncate font-semibold tracking-tight text-slate-900 dark:text-white">
              Finance Dashboard
            </span>
          </div>

          <div className="hidden shrink-0 items-center gap-3 md:flex">{controlFields('inline')}</div>

          <button
            type="button"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-200/90 bg-white text-slate-700 shadow-sm ring-1 ring-slate-900/5 transition hover:border-emerald-200 hover:bg-emerald-50/80 touch-manipulation md:hidden dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:ring-0 dark:hover:bg-slate-800"
            onClick={() => setMenuOpen(true)}
            aria-expanded={menuOpen}
            aria-controls={panelId}
            aria-label="Open menu"
          >
            <MenuIcon className="h-6 w-6" />
          </button>
        </div>
      </header>

      {menuOpen && (
        <div className="fixed inset-0 z-50 md:hidden" role="dialog" aria-modal="true" aria-labelledby={`${panelId}-title`}>
          <button
            type="button"
            className="absolute inset-0 bg-slate-900/40 backdrop-blur-[2px] dark:bg-slate-950/60"
            aria-label="Close menu"
            onClick={closeMenu}
          />
          <div
            id={panelId}
            className="absolute right-0 top-0 flex h-full w-[min(100%,20rem)] flex-col border-l border-slate-200/80 bg-white shadow-2xl dark:border-slate-700 dark:bg-slate-900"
          >
            <div className="flex items-center justify-between border-b border-slate-200/80 px-4 py-3 dark:border-slate-700">
              <h2 id={`${panelId}-title`} className="text-base font-semibold text-slate-900 dark:text-white">
                Menu
              </h2>
              <button
                type="button"
                onClick={closeMenu}
                className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-600 transition hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                aria-label="Close menu"
              >
                <CloseIcon className="h-6 w-6" />
              </button>
            </div>
            <div className="flex flex-col gap-4 overflow-y-auto p-4">{controlFields('stack')}</div>
          </div>
        </div>
      )}
    </>
  )
}
