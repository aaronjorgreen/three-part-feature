import { addDays } from 'date-fns'
import { formatInTimeZone, fromZonedTime } from 'date-fns-tz'

/** All Tab 3 business rules use this IANA zone, not the visitor's local zone. */
export const SYDNEY_TZ = 'Australia/Sydney'

/**
 * Booking horizon: **60 distinct Sydney calendar days**, inclusive of today.
 * Equivalent to **today + 59** following days (day indices 0 … 59).
 */
export const SYDNEY_BOOKING_DAY_COUNT = 60

/**
 * Calendar date string (`yyyy-MM-dd`) for the given instant in Sydney.
 */
export function sydneyDateKeyFromInstant(instant: Date = new Date()): string {
  return formatInTimeZone(instant, SYDNEY_TZ, 'yyyy-MM-dd')
}

/**
 * Midnight at the start of a Sydney calendar day, as a UTC `Date` suitable
 * for arithmetic with `date-fns` (wall-clock day in Sydney).
 */
export function startOfSydneyDay(dateKey: string): Date {
  return fromZonedTime(`${dateKey}T00:00:00`, SYDNEY_TZ)
}

/**
 * Add whole calendar days in Sydney by shifting through UTC noon to reduce
 * DST edge cases, then re-format the result in Sydney.
 */
export function addSydneyCalendarDays(dateKey: string, days: number): string {
  const anchor = fromZonedTime(`${dateKey}T12:00:00`, SYDNEY_TZ)
  return formatInTimeZone(addDays(anchor, days), SYDNEY_TZ, 'yyyy-MM-dd')
}

/**
 * Label a Sydney calendar day for UI (weekday + short month + day, Sydney wall date).
 */
export function formatSydneyDayHeading(dateKey: string): string {
  const d = startOfSydneyDay(dateKey)
  return formatInTimeZone(d, SYDNEY_TZ, 'EEE d MMM')
}

/**
 * Format a wall-clock time on a given Sydney date for display (12h, Sydney).
 */
export function formatSydneySlotLabel(dateKey: string, hhmm: string): string {
  const d = fromZonedTime(`${dateKey}T${hhmm}:00`, SYDNEY_TZ)
  return formatInTimeZone(d, SYDNEY_TZ, 'h:mm a')
}
