# Finance Dashboard

A single-page **finance dashboard** built with **React (JavaScript)**, **Vite**, **Tailwind CSS**, and **Redux Toolkit** for state management. It uses mock data and optional browser persistence—no backend required.

## Features

- **Overview**: Total balance, total income, and total expenses (starting balance + transactions).
- **Charts**: End-of-month **balance trend** (area chart) and **spending by category** (donut chart) using Recharts.
- **Transactions**: Sortable, searchable table with filters for type and category; **CSV export**.
- **Roles (simulated)**: **Viewer** sees data only; **Admin** can add, edit, and delete transactions. Switch roles from the header.
- **Insights**: Highest spending category, month-over-month spending, cashflow summary, and a simple savings-rate hint.
- **UX**: Responsive layout, empty states, dark mode toggle, and **localStorage** persistence for transactions and theme preference.

## Setup

Requirements: **Node.js 18+** and npm.

```bash
cd finance-dashboard
npm install
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`).

```bash
npm run build   # production build
npm run preview # preview production build locally
```

## Project structure

- `src/store/` — Redux store, slices (`transactions`, `ui`, `filters`), and memoized selectors.
- `src/components/` — UI sections (header, summary, charts, transactions, modal, insights).
- `src/data/seedTransactions.js` — Initial mock transactions and starting balance constant.
- `src/utils/exportCsv.js` — CSV generation and download helper.

## State management

- **Transactions**: List CRUD; seeded from mock data; persisted under `fd_transactions` in `localStorage` when the list changes.
- **UI**: Current role (`viewer` | `admin`), modal visibility, dark mode (persisted as `fd_dark`).
- **Filters**: Search string, type filter, category filter, and sort order—local to the session (not persisted).

## Scripts

| Command       | Description              |
| ------------- | ------------------------ |
| `npm run dev` | Start dev server with HMR |
| `npm run build` | Create production bundle |
| `npm run preview` | Serve production build |
| `npm run lint` | Run ESLint |

## Notes

- Currency is displayed as **USD** for demonstration.
- Clearing site data removes persisted transactions and theme; the app will reload seed data when no stored transactions exist.
