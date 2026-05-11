# Triad Labs — three-part feature demos

Pure **React + Vite + TypeScript** frontend showcasing three independent tabs: consent preferences (PingLoop), gated access (NexusSeed Protocol), and Sydney-time booking (Harbourline Pilates). See `IMPLEMENTATION_PLAN.md` for scope and progress.

## Stack

- React 18+
- Vite 8
- TypeScript (strict)
- Tailwind CSS v4 (`@tailwindcss/vite`)
- ESLint + Prettier
- `date-fns` + `date-fns-tz` (Tab 3 — Sydney rules)

## Scripts

| Command                | Description                            |
| ---------------------- | -------------------------------------- |
| `npm run dev`          | Local dev server                       |
| `npm run build`        | Typecheck + production build → `dist/` |
| `npm run preview`      | Serve the production build locally     |
| `npm run lint`         | ESLint                                 |
| `npm run format`       | Prettier write                         |
| `npm run format:check` | Prettier check (CI)                    |

## Quality checks

- **Definition of done:** See `IMPLEMENTATION_PLAN.md` §10 and §11 (Phases A–F).
- **Lighthouse (optional):** `npm run build && npm run preview`, then in another terminal run  
  `npx lighthouse http://localhost:4173 --only-categories=accessibility,performance --chrome-flags="--headless"`  
  and review scores for regressions (targets are project-specific; use as a sanity pass).

## Deploy (Vercel)

- **Build command:** `npm run build`
- **Output directory:** `dist` (Vite default; no custom `base` for MVP)

## Sydney behaviour (Tab 3 — Harbourline Pilates)

All “today”, calendar days, slot labels, and the **60-day** horizon use IANA zone **`Australia/Sydney`** via `date-fns-tz` (`src/lib/sydneyTime.ts`). They do **not** follow the visitor’s local timezone.

**QA from a non-Sydney machine**

1. Note your local date/time and compare to a Sydney clock (e.g. [timeanddate.com](https://www.timeanddate.com/worldclock/australia/sydney)).
2. Run `npm run dev`, open **Book**, and confirm the strip starts on Sydney’s calendar “today” (the first chip is labelled **Today · …** and shows a `yyyy-MM-dd` that matches Sydney, not necessarily your laptop date near midnight).
3. Optionally set your OS timezone to something far from Australia, restart the dev server, and repeat—the **Today** chip should still track Sydney.

Selected slots are **not** stored in `localStorage`; leaving the tab or refreshing clears the choice (inactive tabs are unmounted in `AppShell`).

## Issue tracking

Meaningful work is tracked in GitHub Issues per `GITHUB_ISSUES_GUIDE.md` (parent issues, labels, PR links).
