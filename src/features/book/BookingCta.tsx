import type { BookableSlot } from './bookTypes'
import {
  formatSydneyDayHeading,
  formatSydneySlotLabel,
} from '../../lib/sydneyTime'

type BookingCtaProps = {
  selectedSlot: BookableSlot | null
  onConfirm: () => void
}

export function BookingCta({ selectedSlot, onConfirm }: BookingCtaProps) {
  const disabled = !selectedSlot || selectedSlot.status !== 'available'

  const buttonLabel = (() => {
    if (!selectedSlot) {
      return 'Choose a class time'
    }
    const day = formatSydneyDayHeading(selectedSlot.dateKey)
    const time = formatSydneySlotLabel(
      selectedSlot.dateKey,
      selectedSlot.timeHHmm,
    )
    return `Book ${day} · ${time} · ${selectedSlot.classKind} (${selectedSlot.instructorInitials})`
  })()

  const summaryLine =
    selectedSlot && selectedSlot.status === 'available'
      ? `${formatSydneyDayHeading(selectedSlot.dateKey)}, ${formatSydneySlotLabel(selectedSlot.dateKey, selectedSlot.timeHHmm)} — ${selectedSlot.classKind}`
      : null

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-sm text-slate-600" aria-live="polite">
        {summaryLine ? (
          <>
            Selected:{' '}
            <span className="font-medium text-slate-900">{summaryLine}</span>
          </>
        ) : (
          'Pick an available slot below to enable booking.'
        )}
      </p>
      <button
        type="button"
        disabled={disabled}
        onClick={() => {
          if (!disabled) onConfirm()
        }}
        className={[
          'inline-flex min-h-11 max-w-full shrink-0 items-center justify-center rounded-lg px-5 py-2.5 text-center text-sm font-semibold transition-colors duration-150',
          'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600',
          disabled
            ? 'cursor-not-allowed bg-slate-100 text-slate-400'
            : 'bg-teal-600 text-white hover:bg-teal-700',
        ].join(' ')}
      >
        {buttonLabel}
      </button>
    </div>
  )
}
