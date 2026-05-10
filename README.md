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

## Deploy (Vercel)

- **Build command:** `npm run build`
- **Output directory:** `dist` (Vite default; no custom `base` for MVP)

## Sydney behaviour (Tab 3)

When Tab 3 is implemented, business rules use IANA zone **`Australia/Sydney`**. To verify from another timezone, temporarily change your machine timezone or add temporary logging of `formatInTimeZone` outputs against known Sydney dates.

## Issue tracking

Meaningful work is tracked in GitHub Issues per `GITHUB_ISSUES_GUIDE.md` (parent issues, labels, PR links).
