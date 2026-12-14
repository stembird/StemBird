/**
 * Buffer posting window — posts must publish between 06:00 and 21:00 East Africa
 * Time (Africa/Nairobi, UTC+3 all year, no daylight saving).
 *
 * Custom-scheduled posts (`mode: 'schedule'`) are clamped into this window before
 * they reach Buffer. Queue posts (`mode: 'queue'`) publish at the Buffer channel
 * posting schedule, which is configured to 08:00, 12:30 and 17:00 EAT — all inside
 * the window.
 */

export const EAT_UTC_OFFSET_MINUTES = 3 * 60
export const POSTING_WINDOW_START_HOUR_EAT = 6
export const POSTING_WINDOW_END_HOUR_EAT = 21
export const POSTING_WINDOW_START_MINUTE_EAT = POSTING_WINDOW_START_HOUR_EAT * 60
export const POSTING_WINDOW_END_MINUTE_EAT = POSTING_WINDOW_END_HOUR_EAT * 60
export const POSTING_WINDOW_LABEL = '06:00–21:00 East Africa Time (EAT)'

/**
 * Buffer channel queue slots in minutes after midnight EAT (08:00, 12:30, 17:00).
 * Kept here so the UI/docs and tests share one definition and stay inside the window.
 */
export const BUFFER_QUEUE_SLOTS_EAT_MINUTES = [8 * 60, 12 * 60 + 30, 17 * 60] as const

const MS_PER_MINUTE = 60 * 1000
const MS_PER_DAY = 24 * 60 * MS_PER_MINUTE
const EAT_OFFSET_MS = EAT_UTC_OFFSET_MINUTES * MS_PER_MINUTE

function toDate(value: string | Date): Date {
  return value instanceof Date ? value : new Date(value)
}

function eatClockParts(date: Date) {
  const eat = new Date(date.getTime() + EAT_OFFSET_MS)
  return {
    year: eat.getUTCFullYear(),
    month: eat.getUTCMonth(),
    day: eat.getUTCDate(),
    hours: eat.getUTCHours(),
    minutes: eat.getUTCMinutes(),
    seconds: eat.getUTCSeconds(),
    milliseconds: eat.getUTCMilliseconds(),
  }
}

/** UTC timestamp of 00:00 EAT on the EAT calendar day that contains `date`. */
function eatDayStartUtc(date: Date): number {
  const { year, month, day } = eatClockParts(date)
  return Date.UTC(year, month, day, 0, 0, 0, 0) - EAT_OFFSET_MS
}

export function eatMinutesOfDay(date: Date): number {
  const parts = eatClockParts(date)
  return parts.hours * 60 + parts.minutes
}

export function isValidScheduleDate(value: string | Date): boolean {
  return Number.isFinite(toDate(value).getTime())
}

/** True when the instant falls between 06:00 and 21:00 EAT (bounds inclusive). */
export function isWithinPostingWindowEat(value: string | Date): boolean {
  const date = toDate(value)
  if (!Number.isFinite(date.getTime())) return false
  const parts = eatClockParts(date)
  const msOfDay =
    ((parts.hours * 60 + parts.minutes) * 60 + parts.seconds) * 1000 + parts.milliseconds
  return msOfDay >= POSTING_WINDOW_START_MINUTE_EAT * MS_PER_MINUTE && msOfDay <= POSTING_WINDOW_END_MINUTE_EAT * MS_PER_MINUTE
}

export interface NormalizedSchedule {
  dueAt: Date
  /** True when the requested instant was outside the window and had to be moved. */
  adjusted: boolean
}

/**
 * Move a requested schedule time into the 06:00–21:00 EAT window.
 *
 * - Before 06:00 EAT  → 06:00 EAT the same day
 * - After 21:00 EAT   → 21:00 EAT the same day (or 06:00 the next EAT day if that
 *   slot has already passed)
 * - If the clamped time is already in the past relative to `now`, roll forward to
 *   the next EAT morning (06:00).
 */
export function normalizeScheduledDueAtEat(
  value: string | Date,
  now: Date = new Date()
): NormalizedSchedule {
  const date = toDate(value)
  if (!Number.isFinite(date.getTime())) {
    throw new RangeError('Scheduled time is not a valid date/time')
  }

  const dayStart = eatDayStartUtc(date)
  const windowStart = dayStart + POSTING_WINDOW_START_MINUTE_EAT * MS_PER_MINUTE
  const windowEnd = dayStart + POSTING_WINDOW_END_MINUTE_EAT * MS_PER_MINUTE
  const requested = date.getTime()

  if (requested >= windowStart && requested <= windowEnd) {
    return { dueAt: date, adjusted: false }
  }

  let candidate: number
  if (requested < windowStart) {
    candidate = windowStart
  } else {
    candidate = windowEnd
    if (candidate <= now.getTime()) {
      // Next EAT morning: 06:00 of the following EAT day.
      candidate += MS_PER_DAY - (windowEnd - dayStart) + POSTING_WINDOW_START_MINUTE_EAT * MS_PER_MINUTE
    }
  }
  if (candidate <= now.getTime()) {
    candidate += MS_PER_DAY
  }

  return { dueAt: new Date(candidate), adjusted: true }
}

export function formatBufferQueueSlotsEat(): string {
  return BUFFER_QUEUE_SLOTS_EAT_MINUTES.map((minutes) => {
    const hours = String(Math.floor(minutes / 60)).padStart(2, '0')
    const mins = String(minutes % 60).padStart(2, '0')
    return `${hours}:${mins}`
  }).join(', ')
}
