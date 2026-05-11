# Implementation plan: three-part feature display

Step-by-step plan for a **pure frontend** showcase: a **clean, modern, tech-focused** shell with **three independent feature tabs** aimed at an app development business audience. No backend, no database. **localStorage** is used only where this document explicitly requires it.

---

## 1. Goals and constraints

| Area         | Requirement                                                                                                                        |
| ------------ | ---------------------------------------------------------------------------------------------------------------------------------- |
| Scope        | Frontend only; no API, no server-side persistence                                                                                  |
| Shell        | **3-tab** layout; each tab showcases **one** self-contained feature                                                                |
| Visual       | **Clean and modern**: restrained palette, clear hierarchy, generous spacing, subtle motion, strong typography                      |
| Independence | Features do not share business logic; shared layer is shell, design tokens, and small utilities (e.g. safe `localStorage` helpers) |

---

## 2. Locked technical decisions

| Topic               | Decision                                       | Rationale                                                                                                                                                          |
| ------------------- | ---------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Framework**       | **React 18+** with **Vite** and **TypeScript** | Industry default for component UIs, excellent Vite integration, typed props/state for three distinct features, easy hiring/portfolio signal                        |
| **Styling**         | **Tailwind CSS**                               | Fast iteration, consistent spacing scale, easy responsive and dark/neutral themes, keeps JSX uncluttered with utility-first patterns                               |
| **Tab 3 selection** | **No persistence**                             | Chosen booking slot lives in **React state only**; full reset on page refresh (schedule and booked seeds may regenerate identically, but **selection is cleared**) |
| **Hosting**         | **Vercel**                                     | Deploy as standard **Vite static build** (`vite build` → `dist/`). Default **root** URL; no custom `base` path unless the repo later requires it                   |
| **Branding**        | **Fictional names only**                       | No real agency logo slots required; invented product copy for all three tabs                                                                                       |

**Supporting libraries**

- **Dates (Tab 3)**: `date-fns` + `date-fns-tz` **or** Luxon—pick one; all “today”, day boundaries, labels, and the **60-day** window MUST use IANA zone **`Australia/Sydney`**.
- **Quality**: ESLint (TypeScript + React hooks), Prettier, sensible `strict` TS.

**Scaffold deliverable**: `npm run dev` works; empty three-tab shell with placeholder panels, Tailwind configured, global font and CSS variables if desired.

---

## 3. Design direction (clean and modern)

1. **Layout**: Max-width content column, ample padding, sticky or compact top header + tab row.
2. **Color**: One neutral background, one accent (e.g. cool blue or teal), clear success/warning/error for forms—not neon or cluttered “crypto game” UI except where Tab 2 theme calls for a **tasteful** accent.
3. **Type**: System UI stack or one modern grotesk (e.g. via `@fontsource`/Google)—consistent sizes for titles, body, captions.
4. **Components**: Rounded cards, soft borders or shadow-sm, focus rings for keyboard users.
5. **Motion**: Optional 150–200ms transitions on tab switch and accordions; avoid distracting loops.

---

## 4. Global application shell

### 4.1 Structure

- **Header**: Fictional umbrella product name (e.g. “Triad Labs — UI feature demos”) + one-line subtitle.
- **Tab bar**: Three tabs with short labels (e.g. **Consent**, **Access**, **Book**).
- **Panel**: Render only the active feature (unmount inactive tabs **or** keep mounted but hidden—prefer **unmount** if state hydration is per-mount and you want Tab 3 selection to always start empty on revisiting the tab after navigation within app; if tabs stay mounted, **reset Tab 3 selection when leaving the tab** OR accept that selection persists until refresh—**spec: refresh clears selection**; in-session behavior can keep selection until refresh; simplest is **state only in Tab 3 component**, reset when tab unmounts).

**Clarification for implementation**: Tab 3 selected slot **must not** use `localStorage`. On full page refresh, selection is gone. If the user switches away from Tab 3 and back, **either** clear selection on tab blur **or** keep until refresh—plan recommends **clear selection when leaving Tab 3** so behavior matches “inputs reset” spirit without contradicting refresh-only persistence rule.

### 4.2 Accessibility

- Tabs: `role="tablist"`, `role="tab"`, `aria-selected`, `role="tabpanel"`, `aria-controls` / `aria-labelledby` wired correctly.
- Keyboard: **Home/End** or **Arrow keys** between tabs where practical; visible focus styles.

### 4.3 Implementation steps

1. `AppShell` layout: header + `TabList` + main.
2. `activeTab` state (`'consent' | 'gate' | 'book'`).
3. Lazy-load feature panels with `React.lazy` + `Suspense` (optional polish) or direct imports.
4. Shared `Container` / `SectionTitle` primitives for consistency.

---

## 5. Tab 1 — Smart consent preferences (consumer communications)

### 5.1 Use case

Dummy product: **PingLoop** (fictional consumer comms / messaging-style app). Cookie/consent style panel: categories, bulk actions, customize, and a live summary of what is allowed.

### 5.2 Data model

- **≥4 categories**, e.g.:

  | Id                | Label           | Notes                        |
  | ----------------- | --------------- | ---------------------------- |
  | `essential`       | Essential       | Always allowed; UI read-only |
  | `analytics`       | Analytics       | Toggle                       |
  | `marketing`       | Marketing       | Toggle                       |
  | `personalization` | Personalization | Toggle                       |

- Non-essential: `accepted` | `rejected` per category, updated **independently** in customize mode.
- **Customize**: Expands or navigates to granular controls (same state).

### 5.3 Behaviour

- Actions: **Accept all** (non-essential → accepted), **Reject non-essential**, **Customize** (reveal per-category controls).
- **Status**: Prominent “Currently allowed: …” (chips or sentence).
- **Persistence**: Read/write full preferences object to **localStorage** (key e.g. `triad-pingloop-consent-v1`); validate on load; corrupt/missing → defaults.

### 5.4 Build steps

1. Types: `ConsentCategoryId`, `CategoryPreference`, `ConsentState`.
2. Reducer or small hooks: `setCategory`, `acceptAll`, `rejectNonEssential`, `toggleCustomize`.
3. Components: `ConsentCategoryRow`, `ConsentActions`, `ConsentStatusSummary`, `ConsentPanel`.
4. `lib/consentStorage.ts`: `load`, `save`, schema guard (Zod optional).
5. Footer line: demo-only / not legal advice.

---

## 6. Tab 2 — Access code / gated content (early-stage crypto teaser)

### 6.1 Use case

Dummy: **NexusSeed Protocol**—fictional early-stage project teaser. Public teaser copy; **gated** “insider” block with dummy roadmap/metrics. **Disclaimer**: not real investment advice; fabricated numbers.

### 6.2 Behaviour

- **One** valid code in a **local constant array** (e.g. `VALID_ACCESS_CODES = ['ALPHA2026']`) and document comparison (e.g. trim + case-insensitive for UX).
- Optionally mirror the “list” into **localStorage** on first run for demo parity with “store valid codes locally”—implementation choice: **array in code** is source of truth; localStorage holds **unlock flag only** unless you echo codes for a debug panel (not required).
- Submit → compare → on success set **unlocked** + persist **`localStorage`** (e.g. `triad-nexusseed-gate-v1`).
- Wrong code: error message, no unlock.
- **Refresh**: hydrate unlock from localStorage so gated content stays visible.

### 6.3 Components

- `GateHero` (locked view), `AccessCodeForm`, `InsiderContent` (unlocked).
- Visual: restrained “launch / protocol” aesthetic—typography and gradient accents without clutter.

### 6.4 Build steps

1. Config: single code + copy deck (JSON or TS const).
2. `useGateAccess` hook: `unlocked`, `submitCode`, `error`, hydrate on mount.
3. Wire form + states + CTA to reveal insider section.

---

## 7. Tab 3 — Availability & booking (Pilates studio, Sydney)

### 7.1 Rules

- **Timezone**: **`Australia/Sydney`** for “now”, calendar days, slot labels, and max booking horizon. Do not use the visitor’s local timezone for business rules.
- **Horizon**: User may browse/book slots for **today through 60 days ahead** (inclusive policy: define explicitly in code comments, e.g. “today + 59” vs “today + 60”—pick one and stick to it).
- **Data**: Slots as data with `status: 'available' | 'booked'`; generate from templates + **dummy booked** overrides spanning **≥3 distinct dates**.
- **Selection**: User picks **one** available slot; booked slots **disabled** + click guard.
- **CTA**: Updates with selected slot label (Sydney-localized); disabled until a slot is selected.
- **Persistence**: **None** for selection—no `localStorage` for booking choice. Regenerate schedule in memory on each load.

**Tab switch behaviour (recommended)**: Clear `selectedSlot` when leaving Tab 3 so the demo always feels “fresh” when returning without a refresh.

### 7.2 Dummy content

- Fictional studio name (e.g. **Harbourline Pilates**), suburb, class types (Reformer, Mat), a few instructor initials.
- Slot grid: e.g. 30-minute blocks within business hours; **booked** slots from a static list keyed by Sydney date/time.

### 7.3 Implementation steps

1. `lib/sydneyTime.ts`: helpers wrapping chosen date library (`formatInTimeZone`, start of day, add days).
2. `generateSlots(sydneyStartDate, dayCount, slotStepMinutes, bookedKeys)`.
3. UI: **Day selector** (horizontal scroll or compact calendar) for 60-day window + **slot list** for selected day.
4. State: `selectedDay`, `selectedSlotId | null`; filter slots for day; map to buttons.
5. `BookingCta` bound to selection.
6. **QA**: Temporarily set machine timezone to non-Australia and confirm displayed “today” and slot times still follow Sydney.

---

## 8. Cross-cutting implementation

| Topic                      | Plan                                                                                                                     |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| **Storage keys**           | Prefix `triad-` + feature + `v1`                                                                                         |
| **Errors**                 | `try/catch` on `JSON.parse`; never crash on bad storage                                                                  |
| **Vercel**                 | `build` = `vite build`, `output` = `dist`, SPA fallback if using client-side routing later (default Vite template works) |
| **Env**                    | No secrets; no `.env` required for MVP                                                                                   |
| **README** (when building) | Scripts, stack, how to verify Sydney behaviour                                                                           |

---

## 9. Suggested build order

1. Vite + React + TS + Tailwind + ESLint/Prettier.
2. App shell + tabs + empty panels + design polish pass.
3. Tab 1 (consent) end-to-end + storage.
4. Tab 2 (gate) end-to-end + storage.
5. Tab 3 (booking) + Sydney + 60-day cap + CTA + no storage.
6. Responsive pass, a11y pass, README, Vercel smoke deploy.

---

## 10. Definition of done

| Tab        | Criteria                                                                                                                                                                                    |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **1**      | ≥4 categories; accept / reject / customize; independent category state; clear allowed status; `localStorage` persist + hydrate                                                              |
| **2**      | Code entry; one valid code; unlock dummy content; wrong code shows error; unlock persists across refresh                                                                                    |
| **3**      | ≥3 days with slots; booked vs available; cannot select booked; CTA reflects selection; Sydney-only; 60-day max; **no** selection persistence (refresh clears; recommend clear on tab leave) |
| **Global** | Clean modern UI; fictional branding only; runs on Vercel as static site                                                                                                                     |

---

## 11. Build progress checklist

Use this section to tick items as you implement. Copy state: `- [ ]` → `- [x]` when done.

### Phase A — Project foundation

- [x] Create Vite **React + TypeScript** project
- [x] Add and configure **Tailwind CSS** (content paths, `@tailwind` directives)
- [x] Configure **ESLint** + **Prettier** (and editor integration if desired)
- [x] Add **date-fns** + **date-fns-tz** (or **Luxon**) for Tab 3
- [x] Set `index.html` title and meta description (fictional product)
- [x] Add global styles: base font, body background, antialiased text
- [x] **Vercel**: confirm `npm run build` output directory is **`dist`** (document in README when added)

### Phase B — Application shell

- [x] Implement `AppShell` (header, subtitle, main area)
- [x] Implement accessible **tab list** (three tabs) with keyboard support
- [x] Wire `activeTab` state and render correct panel
- [x] **Unmount** inactive feature tabs (or explicitly reset Tab 3 when hidden—document choice in code)
- [x] Responsive: tabs and content usable on narrow viewports
- [x] Visual polish: focus rings, hover states, active tab styling

### Phase C — Tab 1: Consent (PingLoop)

- [x] Define consent types and default state
- [x] Implement **Accept all** / **Reject non-essential** / **Customize**
- [x] Per-category toggles when customizing (independent updates)
- [x] **Status summary** (“currently allowed …”)
- [x] `localStorage` save on relevant changes (debounce optional)
- [x] Hydration on mount with validation + fallback
- [x] Demo-only disclaimer copy

### Phase D — Tab 2: Gated access (NexusSeed)

- [x] Public **teaser** layout (headline, dummy copy, disclaimer)
- [x] **Access code** input + submit + trim/normalize policy
- [x] Compare against **one** code from in-code list; show error on failure
- [x] On success: reveal **insider** dummy content; persist unlock in **`localStorage`**
- [x] On app load: restore unlocked UI from **`localStorage`**
- [x] Locked vs unlocked visual states

### Phase E — Tab 3: Booking (Harbourline Pilates)

- [x] Sydney helpers (`Australia/Sydney`) for now / day keys / formatting
- [x] Build **60-day** navigable day list (Sydney calendar dates)
- [x] Generate slot array with **available** / **booked** status
- [x] Seed **booked** slots across **≥3 different days**
- [x] Day UI + slot list; **disable** booked slots; guard in handler
- [x] Single **selectable** slot selection; update **CTA** label
- [x] Confirm **no `localStorage`** for booking selection
- [x] Clear selection when leaving tab (recommended) or document alternative
- [x] QA: verify Sydney behaviour when dev machine timezone ≠ Sydney

### Phase F — Final pass

- [x] Full manual pass against **§10 Definition of done**
- [x] Lighthouse quick check (accessibility / performance sanity)
- [x] **README**: install, run, build, stack, Sydney QA tip, deploy note for Vercel

_Lighthouse 11.6 (headless, production preview): Performance 100, Accessibility 100 — 2026-05-11._

---

_Implementation tracked via **§11** checklist. Phases A–F are complete on `main` (Consent, NexusSeed gate, Harbourline booking). Phase D was tracked in [#6](https://github.com/aaronjorgreen/three-part-feature/issues/6) (closed as completed)._
