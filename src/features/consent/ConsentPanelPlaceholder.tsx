import { SectionTitle } from '../../components/SectionTitle'

export function ConsentPanelPlaceholder() {
  return (
    <div className="space-y-3">
      <SectionTitle>PingLoop — smart consent (coming soon)</SectionTitle>
      <p className="text-sm leading-relaxed text-slate-600">
        This tab will host the PingLoop consent preferences demo: categories,
        bulk actions, and a live summary backed by localStorage.
      </p>
    </div>
  )
}
