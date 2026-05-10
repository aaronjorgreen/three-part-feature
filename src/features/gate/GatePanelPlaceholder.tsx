import { SectionTitle } from '../../components/SectionTitle'

export function GatePanelPlaceholder() {
  return (
    <div className="space-y-3">
      <SectionTitle>
        NexusSeed Protocol — gated teaser (coming soon)
      </SectionTitle>
      <p className="text-sm leading-relaxed text-slate-600">
        This tab will host the fictional protocol teaser with access code entry
        and insider content unlocked via localStorage.
      </p>
    </div>
  )
}
