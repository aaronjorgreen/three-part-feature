import { useMemo, useState } from 'react'
import { SectionTitle } from '../../components/SectionTitle'
import {
  addSydneyCalendarDays,
  formatSydneyDayHeading,
  formatSydneySlotLabel,
  SYDNEY_BOOKING_DAY_COUNT,
  SYDNEY_TZ,
} from '../../lib/sydneyTime'
import type { BookableSlot } from './bookTypes'
import { BookingCta } from './BookingCta'
import { buildScheduleForNow } from './generateSlots'

function slotsForDay(slots: BookableSlot[], dateKey: string): BookableSlot[] {
  return slots.filter((s) => s.dateKey === dateKey)
}

export function BookPanel() {
  const { todayKey, slots } = useMemo(() => buildScheduleForNow(), [])
  const [selectedDayKey, setSelectedDayKey] = useState(todayKey)
  const [selectedSlotId, setSelectedSlotId] = useState<string | null>(null)

  const dayKeys = useMemo(() => {
    return Array.from({ length: SYDNEY_BOOKING_DAY_COUNT }, (_, i) =>
      addSydneyCalendarDays(todayKey, i),
    )
  }, [todayKey])

  const daySlots = useMemo(
    () => slotsForDay(slots, selectedDayKey),
    [slots, selectedDayKey],
  )

  const selectedSlot =
    selectedSlotId === null
      ? null
      : (slots.find((s) => s.id === selectedSlotId) ?? null)

  const handleSlotClick = (slot: BookableSlot) => {
    if (slot.status === 'booked') return
    setSelectedSlotId(slot.id)
  }

  const handleConfirm = () => {
    if (!selectedSlot || selectedSlot.status !== 'available') return
    // Demo only — no backend; reinforce with a non-blocking acknowledgment.
    window.alert(
      `Demo booking confirmed for ${formatSydneySlotLabel(selectedSlot.dateKey, selectedSlot.timeHHmm)} (${SYDNEY_TZ}). No data is sent or stored.`,
    )
  }

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <SectionTitle id="book-heading">Harbourline Pilates</SectionTitle>
        <p className="text-sm leading-relaxed text-slate-600">
          Neutral Bay, Sydney — Reformer and Mat sessions. Times follow{' '}
          <span className="font-medium text-slate-800">{SYDNEY_TZ}</span>, not
          your device timezone. Browse up to {SYDNEY_BOOKING_DAY_COUNT} days
          from today (Sydney calendar).
        </p>
      </div>

      <section className="space-y-3" aria-labelledby="book-days-label">
        <p id="book-days-label" className="text-sm font-medium text-slate-800">
          Select a day
        </p>
        <div className="-mx-1 flex gap-2 overflow-x-auto pb-1 pt-0.5 [scrollbar-width:thin]">
          {dayKeys.map((dk) => {
            const selected = dk === selectedDayKey
            const isToday = dk === todayKey
            return (
              <button
                key={dk}
                type="button"
                onClick={() => {
                  setSelectedDayKey(dk)
                  setSelectedSlotId(null)
                }}
                className={[
                  'shrink-0 rounded-lg border px-3 py-2 text-left text-sm transition-colors duration-150',
                  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600',
                  selected
                    ? 'border-teal-600 bg-teal-50 font-semibold text-teal-900'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50',
                ].join(' ')}
              >
                <span className="block whitespace-nowrap">
                  {isToday ? 'Today · ' : ''}
                  {formatSydneyDayHeading(dk)}
                </span>
                <span className="mt-0.5 block text-xs font-normal text-slate-500">
                  {dk}
                </span>
              </button>
            )
          })}
        </div>
      </section>

      <section className="space-y-3" aria-labelledby="book-slots-label">
        <p id="book-slots-label" className="text-sm font-medium text-slate-800">
          Times for {formatSydneyDayHeading(selectedDayKey)}
        </p>
        <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {daySlots.map((slot) => {
            const booked = slot.status === 'booked'
            const isSelected = slot.id === selectedSlotId
            const timeLabel = formatSydneySlotLabel(slot.dateKey, slot.timeHHmm)
            return (
              <li key={slot.id}>
                <button
                  type="button"
                  disabled={booked}
                  aria-disabled={booked}
                  aria-pressed={!booked && isSelected}
                  onClick={() => handleSlotClick(slot)}
                  className={[
                    'flex w-full flex-col gap-1 rounded-lg border px-4 py-3 text-left text-sm transition-colors duration-150',
                    'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600',
                    booked
                      ? 'cursor-not-allowed border-slate-100 bg-slate-50 text-slate-400'
                      : isSelected
                        ? 'border-teal-600 bg-teal-50 text-teal-950 shadow-sm'
                        : 'border-slate-200 bg-white text-slate-800 hover:border-slate-300 hover:bg-slate-50',
                  ].join(' ')}
                >
                  <span className="font-semibold">{timeLabel}</span>
                  <span className="text-xs text-slate-600">
                    {slot.classKind} · {slot.instructorInitials}
                  </span>
                  {booked ? (
                    <span className="text-xs font-medium uppercase tracking-wide text-slate-400">
                      Booked
                    </span>
                  ) : null}
                </button>
              </li>
            )
          })}
        </ul>
      </section>

      <BookingCta selectedSlot={selectedSlot} onConfirm={handleConfirm} />

      <p className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-xs leading-relaxed text-slate-500">
        Demo only — not a real booking. Selected times are held in memory for
        this visit only; refreshing the page or leaving this tab clears your
        choice. We do not use{' '}
        <code className="rounded bg-slate-200/80 px-1 py-0.5 text-[0.7rem] text-slate-800">
          localStorage
        </code>{' '}
        for slot selection.
      </p>
    </div>
  )
}
