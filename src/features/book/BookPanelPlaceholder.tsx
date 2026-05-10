import { SectionTitle } from '../../components/SectionTitle'

export function BookPanelPlaceholder() {
  return (
    <div className="space-y-3">
      <SectionTitle>Harbourline Pilates — booking (coming soon)</SectionTitle>
      <p className="text-sm leading-relaxed text-slate-600">
        This tab will host the Sydney-timezone schedule, 60-day horizon, and
        slot selection with no persistence for the chosen slot.
      </p>
    </div>
  )
}
