/**
 * Run: npx tsx src/lib/social/postingWindow.test.ts
 */

import assert from 'node:assert/strict'
import {
  BUFFER_QUEUE_SLOTS_EAT_MINUTES,
  EAT_UTC_OFFSET_MINUTES,
  POSTING_WINDOW_END_HOUR_EAT,
  POSTING_WINDOW_LABEL,
  POSTING_WINDOW_START_HOUR_EAT,
  eatMinutesOfDay,
  formatBufferQueueSlotsEat,
  isWithinPostingWindowEat,
  normalizeScheduledDueAtEat,
} from './postingWindow'

assert.equal(EAT_UTC_OFFSET_MINUTES, 180, 'EAT is UTC+3')
assert.equal(POSTING_WINDOW_START_HOUR_EAT, 6, 'window starts at 06:00 EAT')
assert.equal(POSTING_WINDOW_END_HOUR_EAT, 21, 'window ends at 21:00 EAT')
assert.equal(POSTING_WINDOW_LABEL, '06:00–21:00 East Africa Time (EAT)')

// Window boundaries: 06:00 EAT = 03:00 UTC, 21:00 EAT = 18:00 UTC (no DST).
assert.equal(isWithinPostingWindowEat('2026-08-20T03:00:00.000Z'), true, '06:00 EAT is inside')
assert.equal(isWithinPostingWindowEat('2026-08-20T18:00:00.000Z'), true, '21:00 EAT is inside')
assert.equal(isWithinPostingWindowEat('2026-08-20T02:59:59.000Z'), false, '05:59:59 EAT is outside')
assert.equal(isWithinPostingWindowEat('2026-08-20T18:00:01.000Z'), false, '21:00:01 EAT is outside')
assert.equal(isWithinPostingWindowEat('2026-08-20T10:00:00.000Z'), true, '13:00 EAT is inside')
assert.equal(isWithinPostingWindowEat('not-a-date'), false, 'invalid date is outside')
assert.equal(eatMinutesOfDay(new Date('2026-08-20T18:00:00.000Z')), 21 * 60, '18:00 UTC = 21:00 EAT')

// Inside the window → unchanged.
{
  const res = normalizeScheduledDueAtEat('2026-08-20T10:00:00.000Z', new Date('2026-08-20T05:00:00.000Z'))
  assert.equal(res.adjusted, false)
  assert.equal(res.dueAt.toISOString(), '2026-08-20T10:00:00.000Z')
}

// Before 06:00 EAT → 06:00 EAT the same day.
{
  const res = normalizeScheduledDueAtEat('2026-08-20T02:15:00.000Z', new Date('2026-08-20T01:00:00.000Z'))
  assert.equal(res.adjusted, true)
  assert.equal(res.dueAt.toISOString(), '2026-08-20T03:00:00.000Z')
}

// After 21:00 EAT → 21:00 EAT the same day while that slot is still ahead.
{
  const res = normalizeScheduledDueAtEat('2026-08-20T19:30:00.000Z', new Date('2026-08-20T10:00:00.000Z'))
  assert.equal(res.adjusted, true)
  assert.equal(res.dueAt.toISOString(), '2026-08-20T18:00:00.000Z')
}

// After 21:00 EAT when today's 21:00 has already passed → next EAT day 06:00.
{
  const res = normalizeScheduledDueAtEat('2026-08-20T19:30:00.000Z', new Date('2026-08-20T18:30:00.000Z'))
  assert.equal(res.adjusted, true)
  assert.equal(res.dueAt.toISOString(), '2026-08-21T03:00:00.000Z')
}

// Early-morning request clamped to 06:00 that is already in the past → next EAT day 06:00.
{
  const res = normalizeScheduledDueAtEat('2026-08-20T01:00:00.000Z', new Date('2026-08-20T04:00:00.000Z'))
  assert.equal(res.adjusted, true)
  assert.equal(res.dueAt.toISOString(), '2026-08-21T03:00:00.000Z')
}

// Explicit +03:00 offset is understood as EAT.
{
  const res = normalizeScheduledDueAtEat('2026-08-20T06:00:00+03:00', new Date('2026-08-20T01:00:00.000Z'))
  assert.equal(res.adjusted, false)
  assert.equal(res.dueAt.toISOString(), '2026-08-20T03:00:00.000Z')
}

// Invalid input throws a clear error.
assert.throws(() => normalizeScheduledDueAtEat('tomorrow'), /not a valid date/, 'invalid date throws')

// Buffer's queue slots (08:00, 12:30, 17:00 EAT) all sit inside the window.
assert.equal(formatBufferQueueSlotsEat(), '08:00, 12:30, 17:00')
for (const minutes of BUFFER_QUEUE_SLOTS_EAT_MINUTES) {
  const hh = String(Math.floor(minutes / 60)).padStart(2, '0')
  const mm = String(minutes % 60).padStart(2, '0')
  const instant = new Date(`2026-08-20T${hh}:${mm}:00+03:00`)
  assert.equal(
    isWithinPostingWindowEat(instant),
    true,
    `Buffer queue slot ${hh}:${mm} EAT is inside the window`
  )
}

console.log('postingWindow.test.ts: all assertions passed')
