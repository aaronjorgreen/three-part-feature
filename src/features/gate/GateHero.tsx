import { NEXUS_TEASER } from './nexusConfig'

export function GateHero({ unlocked }: { unlocked: boolean }) {
  return (
    <section
      aria-labelledby="nexus-hero-title"
      className={[
        'relative overflow-hidden rounded-2xl border p-6 shadow-sm transition sm:p-8',
        unlocked
          ? 'border-violet-200/90 bg-gradient-to-br from-violet-50 via-white to-indigo-50/80'
          : 'border-slate-200/90 bg-gradient-to-br from-slate-50 via-white to-violet-50/60',
      ].join(' ')}
    >
      <div
        className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-violet-400/15 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -bottom-24 -left-10 h-48 w-48 rounded-full bg-indigo-400/10 blur-3xl"
        aria-hidden
      />

      <div className="relative space-y-4">
        <div className="flex flex-wrap items-center gap-3">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-800">
            {NEXUS_TEASER.protocolLabel}
          </p>
          {unlocked ? (
            <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-800">
              Insider access active
            </span>
          ) : (
            <span className="rounded-full border border-violet-200 bg-white/80 px-2.5 py-1 text-xs font-semibold text-violet-900">
              Gated preview
            </span>
          )}
        </div>

        <div className="space-y-3">
          <h2
            id="nexus-hero-title"
            className="max-w-3xl text-xl font-semibold tracking-tight text-slate-950 sm:text-2xl"
          >
            {NEXUS_TEASER.headline}
          </h2>
          <p className="max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
            {NEXUS_TEASER.subhead}
          </p>
        </div>

        <ul className="max-w-2xl list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-600">
          {NEXUS_TEASER.bullets.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <p className="max-w-3xl rounded-lg border border-amber-200/80 bg-amber-50/90 px-4 py-3 text-xs leading-relaxed text-amber-950/90">
          {NEXUS_TEASER.disclaimer}
        </p>
      </div>
    </section>
  )
}
