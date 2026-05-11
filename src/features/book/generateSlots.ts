import {
  addSydneyCalendarDays,
  sydneyDateKeyFromInstant,
  SYDNEY_BOOKING_DAY_COUNT,
} from '../../lib/sydneyTime'
import type { BookableSlot, ClassKind, SlotStatus } from './bookTypes'

/** First slot start (inclusive), Sydney wall clock */
const BUSINESS_START_HOUR = 7
/** After this hour no new slot starts (exclusive), Sydney wall clock */
const BUSINESS_END_HOUR = 20
const SLOT_STEP_MINUTES = 30

const CLASS_ROTATION: ClassKind[] = ['Reformer', 'Mat']
const INSTRUCTORS = ['A.K.', 'M.R.', 'S.L.', 'J.T.']

function pad2(n: number): string {
  return n.toString().padStart(2, '0')
}

function minutesToHHmm(totalMinutes: number): string {
  const h = Math.floor(totalMinutes / 60)
  const m = totalMinutes % 60
  return `${pad2(h)}:${pad2(m)}`
}

function slotMetaForIndex(
  dayIndex: number,
  slotIndex: number,
): {
  classKind: ClassKind
  instructorInitials: string
} {
  const classKind =
    CLASS_ROTATION[(dayIndex + slotIndex) % CLASS_ROTATION.length]
  const instructorInitials =
    INSTRUCTORS[(dayIndex * 3 + slotIndex) % INSTRUCTORS.length]
  return { classKind, instructorInitials }
}

/**
 * Build booked slot keys relative to “today” in Sydney so demos always show
 * booked cells inside the 60-day window (≥3 distinct Sydney dates).
 */
export function buildRelativeBookedKeys(todayKey: string): Set<string> {
  const keys: string[] = []
  const add = (offsetDays: number, hhmm: string) => {
    keys.push(`${addSydneyCalendarDays(todayKey, offsetDays)}T${hhmm}`)
  }
  // Day +0 — two slots
  add(0, '09:00')
  add(0, '15:30')
  // Day +4
  add(4, '10:00')
  add(4, '18:00')
  // Day +11
  add(11, '07:30')
  add(11, '12:00')
  // Day +19 — fourth Sydney date with a booked slot
  add(19, '19:30')
  return new Set(keys)
}

function iterSlotStartMinutes(): number[] {
  const starts: number[] = []
  const startM = BUSINESS_START_HOUR * 60
  const endM = BUSINESS_END_HOUR * 60
  for (let m = startM; m < endM; m += SLOT_STEP_MINUTES) {
    starts.push(m)
  }
  return starts
}

/**
 * Generate in-memory slots for `dayCount` Sydney days starting at `firstDayKey`,
 * marking ids present in `bookedKeys` as booked.
 */
export function generateSlots(
  firstDayKey: string,
  dayCount: number,
  bookedKeys: Set<string>,
): BookableSlot[] {
  const slots: BookableSlot[] = []
  const startMinutesList = iterSlotStartMinutes()

  for (let d = 0; d < dayCount; d++) {
    const dateKey = addSydneyCalendarDays(firstDayKey, d)
    startMinutesList.forEach((minutesFromMidnight, slotIndex) => {
      const timeHHmm = minutesToHHmm(minutesFromMidnight)
      const id = `${dateKey}T${timeHHmm}`
      const status: SlotStatus = bookedKeys.has(id) ? 'booked' : 'available'
      const { classKind, instructorInitials } = slotMetaForIndex(d, slotIndex)
      slots.push({
        id,
        dateKey,
        timeHHmm,
        classKind,
        instructorInitials,
        status,
      })
    })
  }
  return slots
}

/** Fresh schedule for the current Sydney “today” and 60-day horizon. */
export function buildScheduleForNow(): {
  todayKey: string
  slots: BookableSlot[]
  bookedKeys: Set<string>
} {
  const todayKey = sydneyDateKeyFromInstant()
  const bookedKeys = buildRelativeBookedKeys(todayKey)
  const slots = generateSlots(todayKey, SYDNEY_BOOKING_DAY_COUNT, bookedKeys)
  return { todayKey, slots, bookedKeys }
}
