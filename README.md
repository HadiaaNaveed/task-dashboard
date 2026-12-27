# Task Management Dashboard

React single-page app for Web Engineering / Frontend Development, Assignment 01 (Section B).

**Author:** Hadia Naveed (241457, BSAI-F24-B)

**Live site:** https://hadiaanaveed.github.io/task-dashboard/

## Features
- Add, complete, reopen and delete tasks with Low / Medium / High priority
- Filter by status and priority
- Summary counts and completion progress
- Activity log with toast notifications
- Light and dark mode
- Tasks, logs and theme saved in localStorage

## Run locally
Needs Node.js 18 or newer.

    npm install
    npm run dev

Production build: `npm run build` (output in `dist/`).

## Structure

    src/
      components/
        class/ActivityLogger.jsx
        functional/  Header, ThemeToggle, MetricsSummary, TaskForm,
                     FilterBar, TaskList, TaskCard, CardWrapper
      context/ThemeContext.jsx
      hooks/   useLocalStorage.js, useDocumentTitle.js
      App.jsx
      main.jsx
      index.css

## Where each requirement is met

| Requirement | Location |
|---|---|
| Modular components | `components/` |
| Props and callback props | `App.jsx` to `TaskForm`, `TaskList`, `TaskCard`, `FilterBar` |
| `props.children` | `CardWrapper.jsx` |
| Class component, `this.state`, `this.setState` | `ActivityLogger.jsx` |
| `componentDidMount` | Loads saved logs, adds Escape key listener |
| `componentDidUpdate` | Records events, saves logs, shows toast |
| `componentWillUnmount` | Clears timer, removes listener (use "Pause logging" to see it) |
| Ternary and `&&` rendering | `TaskList`, `TaskForm`, `TaskCard`, `ActivityLogger` |
| `map()` with unique keys | `TaskList`, `ActivityLogger`, `FilterBar`, `MetricsSummary` |
| Synthetic events | `onSubmit`, `onChange`, `onClick` |
| `useState` | `App.jsx`, `TaskForm.jsx` |
| `useEffect` | `useLocalStorage.js`, `useDocumentTitle.js` |
| `useContext` | `ThemeContext.jsx`, `ThemeToggle.jsx` |
| `useRef` | `TaskForm.jsx` (focus on mount and after submit) |
| `useMemo` / `useCallback` | `App.jsx`, `ThemeContext.jsx` (with `memo` on `TaskCard`) |

## Deploy on Vercel
Import the GitHub repository at vercel.com, keep the detected Vite settings, and click Deploy.
