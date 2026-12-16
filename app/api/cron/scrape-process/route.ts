import { NextRequest, NextResponse } from 'next/server'
import { runScrapeProcessBatch } from '@/lib/scrapeProcess'
import { createServiceRoleClient } from '@/lib/supabaseServiceClient'
import { PROCESS_QUEUE_BATCH, resolveProcessQueueBatch } from '@/lib/scrapeProcessBatch'

/** Pro plan: up to 300s for heavy PDF/AI scrape processing. */
export const maxDuration = 300

export async function GET(request: NextRequest) {
  // Same guard as /api/cron/scrape-discover: a multi-minute batch inside the
  // web container blocks every page render and trips the healthcheck, which is
  // what turns the site into a 503 (COOLIFY_TROUBLESHOOTING.md causes A/F).
  // The worker container owns this work now.
  if (process.env.SCRAPE_IN_WEB_ENABLED !== 'true') {
    return NextResponse.json(
      {
        success: false,
        error:
          'Heavy scraping runs on the worker container; set SCRAPE_IN_WEB_ENABLED=true on this app to allow it here',
      },
      { status: 503 }
    )
  }

  try {
    const authHeader = request.headers.get('authorization')
    const cronSecret = process.env.CRON_SECRET

    if (cronSecret && authHeader !== `Bearer ${cronSecret}`) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Guard: without SCRAPER_USER_ID every queued item is fetched and *then*
    // rejected ("SCRAPER_USER_ID not set in environment variables"), so this
    // route burns the batch budget and publishes nothing. It shares its single
    // Node process with the public site, so a run like that blocks page
    // rendering. Fail fast instead of doing guaranteed-useless work.
    if (!process.env.SCRAPER_USER_ID) {
      return NextResponse.json(
        {
          success: false,
          error: 'SCRAPER_USER_ID is not configured; refusing to run scrape processing',
        },
        { status: 503 }
      )
    }

    const supabase = createServiceRoleClient()

    // Cheap early-exit: if nothing is pending, skip the full worker boot.
    // The count query is ~ms of compute vs spinning up the whole batch path
    // (which still costs an invocation). Same quality — when the queue has
    // work, we process it exactly as before.
    const { count } = await supabase
      .from('scrape_queue')
      .select('id', { count: 'exact', head: true })
      .eq('status', 'pending')

    if (typeof count === 'number' && count === 0) {
      return NextResponse.json({
        success: true,
        processed: 0,
        stopped_early: null,
        queue_empty: true,
        timestamp: new Date().toISOString(),
      })
    }

    const maxJobs = resolveProcessQueueBatch(
      parseInt(request.nextUrl.searchParams.get('max') || String(PROCESS_QUEUE_BATCH), 10)
    )
    const { processed, results, stopped_early } = await runScrapeProcessBatch(supabase, {
      maxJobs,
      budgetMs: 270_000,
    })

    return NextResponse.json({
      success: true,
      processed,
      stopped_early: stopped_early || null,
      results,
      timestamp: new Date().toISOString(),
    })
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : String(error)
    console.error('[cron/scrape-process] Error:', message)
    return NextResponse.json({ error: message }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  return GET(request)
}
