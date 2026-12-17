import { env } from './env'
import {
  runDiscover,
  runEnrich,
  runProcess,
  runScholarshipDiscover,
  runScholarshipProcess,
  runSocial,
} from './jobs'
import { startScheduler } from './scheduler'
import { startServer } from './server'

const mode = process.argv[2] || 'schedule'
const extra = process.argv[3]
const dryRun = process.argv.includes('--dry-run')

async function main() {
  switch (mode) {
    case 'discover': {
      const result = await runDiscover(extra || undefined)
      console.log(JSON.stringify(result, null, 2))
      // Exit non-zero so GitHub Actions marks a fully-failed run red instead
      // of green — success:false means every source errored or nothing queued.
      if (result.success === false) process.exit(1)
      break
    }

    case 'process': {
      const batch = extra ? parseInt(extra, 10) || 1 : env.processBatch
      console.log(`[worker] processing batch of ${batch}`)
      const result = await runProcess(batch)
      console.log(JSON.stringify(result, null, 2))
      // Fail loudly only when EVERY attempted item errored — a real outage
      // shows as a red X instead of a green no-op. Healthy outcomes that
      // publish nothing (duplicate / stale / expired / outside-STEM skips) are
      // progress too: runScrapeProcessOne returns them without a `success`
      // flag, so the old `some(success || published || duplicates)` check made
      // a batch of skipped postings exit 1 and Coolify reported the task as
      // failed even though the queue rows were handled correctly.
      const results = result.results || []
      const allErrored = results.length > 0 && results.every(r => !!r.error)
      if (allErrored) process.exit(1)
      break
    }

    case 'scholarship-discover': {
      const result = await runScholarshipDiscover(extra || undefined)
      console.log(JSON.stringify(result, null, 2))
      if (result.success === false) process.exit(1)
      break
    }

    case 'scholarship-process': {
      const batch = extra ? parseInt(extra, 10) || env.processBatch : env.processBatch
      console.log(`[worker] processing scholarship batch of ${batch}`)
      const result = await runScholarshipProcess(batch)
      console.log(JSON.stringify(result, null, 2))
      // Mirror the jobs process mode: a batch that errored on every item with
      // no publish and no screened-out skip is an outage and should show red.
      const published = (result.results || []).filter(r => r.success).length
      const screened = (result.results || []).filter(
        r => r.skipped || r.off_topic || r.message
      ).length
      if (published === 0 && screened === 0 && (result.results || []).length > 0) {
        process.exit(1)
      }
      break
    }

    case 'enrich': {
      // tsx worker/src/index.ts enrich [scraped|sparse] [limit] [source_id]
      const enrichMode =
        extra === 'sparse' ? 'sparse' : extra === 'tips' ? 'tips' : 'scraped'
      const limit =
        parseInt(process.argv[4], 10) || (enrichMode === 'tips' ? 80 : 10)
      const sourceId = enrichMode === 'tips' ? undefined : process.argv[5]
      const days =
        enrichMode === 'tips' ? parseInt(process.argv[5], 10) || 7 : undefined
      const result = await runEnrich({ mode: enrichMode, limit, sourceId, days })
      console.log(JSON.stringify(result, null, 2))
      // Fail when every examined job errored with nothing updated/skipped.
      // Sparse mode returns results[] with per-job status; scraped mode
      // returns top-level counters — handle both shapes.
      const asCounters = result as {
        examined?: number
        updated?: number
        failed?: number
        skipped?: number
      }
      const asResults = result as { results?: Array<{ status?: string }> }
      const statuses = asResults.results ?? []
      const examined = asCounters.examined ?? statuses.length
      const updated = asCounters.updated ?? statuses.filter(s => s.status === 'updated').length
      const failed = asCounters.failed ?? statuses.filter(s => s.status === 'failed').length
      const skipped = asCounters.skipped ?? statuses.filter(s => s.status === 'skipped').length
      if (examined > 0 && updated === 0 && skipped === 0 && failed === examined) {
        process.exit(1)
      }
      break
    }

    case 'social': {
      const result = await runSocial({ dryRun })
      console.log(JSON.stringify(result, null, 2))
      const queued =
        result.queued.linkedin.length + result.queued.facebook.length + result.queued.instagram.length
      const selected =
        result.selected.linkedin.length + result.selected.facebook.length + result.selected.instagram.length
      // Skip (Buffer disconnected) and empty leftover slots are healthy no-ops.
      if (result.skipped) break
      if (!result.dry_run && selected > 0 && queued === 0 && result.failed.length === selected) {
        process.exit(1)
      }
      break
    }

    case 'schedule':
      startScheduler()
      startServer()
      // Keep the process alive for cron to fire
      setInterval(() => {}, 1 << 30)
      break

    case 'server':
      startServer()
      setInterval(() => {}, 1 << 30)
      break

    default:
      console.error(
        'Usage: tsx src/index.ts <discover|process [batch]|scholarship-discover [source_id]|scholarship-process [batch]|enrich [scraped|sparse] [limit] [source_id]|social [--dry-run]|schedule|server>'
      )
      process.exit(1)
  }
}

main().catch((err) => {
  console.error('[worker] fatal:', err instanceof Error ? err.message : err)
  process.exit(1)
})
