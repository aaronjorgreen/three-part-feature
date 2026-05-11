const METRICS = [
  {
    label: 'Simulated TVL band',
    value: '$128M–$142M',
    note: 'Fabricated range',
  },
  {
    label: 'Testnet epochs completed',
    value: '37',
    note: 'Not a real network',
  },
  {
    label: 'Partner pilots (signed)',
    value: '6',
    note: 'Placeholder logos only',
  },
] as const

const ROADMAP = [
  {
    phase: 'Phase 0 — Seed vault design',
    window: 'Q1 (fictional)',
    detail:
      'Risk tranches and withdrawal cadence drafted for narrative UI only.',
  },
  {
    phase: 'Phase 1 — Intent relay sandbox',
    window: 'Q2 (fictional)',
    detail: 'Message batching mocked in this static demo; no chain calls.',
  },
  {
    phase: 'Phase 2 — Community programs',
    window: 'Q3 (fictional)',
    detail: 'Allocation math shown here is illustrative, not tokenomics.',
  },
] as const

export function InsiderContent() {
  return (
    <section
      aria-labelledby="nexus-insider-title"
      className="space-y-6 rounded-2xl border border-violet-200/90 bg-white p-6 shadow-sm sm:p-8"
    >
      <div className="space-y-2">
        <h3
          id="nexus-insider-title"
          className="text-base font-semibold text-slate-950"
        >
          Insider roadmap & metrics
        </h3>
        <p className="text-sm leading-relaxed text-slate-600">
          Fabricated figures for a fictional protocol. Treat this block as UI
          copy for a gated teaser, not disclosures about any real asset or
          project.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {METRICS.map((metric) => (
          <article
            key={metric.label}
            className="rounded-xl border border-slate-200 bg-slate-50/80 p-4"
          >
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              {metric.label}
            </p>
            <p className="mt-2 text-2xl font-semibold tracking-tight text-slate-950">
              {metric.value}
            </p>
            <p className="mt-2 text-xs text-slate-500">{metric.note}</p>
          </article>
        ))}
      </div>

      <div className="space-y-3">
        <h4 className="text-sm font-semibold text-slate-900">
          Milestone sketch
        </h4>
        <ol className="space-y-3">
          {ROADMAP.map((item, index) => (
            <li
              key={item.phase}
              className="flex gap-4 rounded-xl border border-violet-100 bg-violet-50/40 p-4"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-violet-700 text-xs font-bold text-white">
                {index + 1}
              </span>
              <div>
                <p className="text-sm font-semibold text-slate-950">
                  {item.phase}
                </p>
                <p className="text-xs font-medium uppercase tracking-wide text-violet-800">
                  {item.window}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.detail}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <p className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-xs leading-relaxed text-slate-500">
        Demo-only insider panel. Nothing here constitutes an offer,
        solicitation, or guidance about securities, tokens, or investments.
      </p>
    </section>
  )
}
