import { NextRequest, NextResponse } from 'next/server'
import { runScrapeDiscover } from '@/lib/scrapeDiscover'
import { createServiceRoleClient } from '@/lib/supabaseServiceClient'

/** Pro plan: discover across all active Kenyan sources. */
export const maxDuration = 300

export async function GET(request: NextRequest) {
  // Heavy scraping belongs to the worker container (Coolify scheduled tasks —
  // see COOLIFY_DEPLOYMENT.md). Inside the web container it shares the single
  // Node process with page rendering: the Docker healthcheck times out, the
  // container turns unhealthy and the proxy answers 503 for the whole site
  // (COOLIFY_TROUBLESHOOTING.md causes A and F). Opt in explicitly if a
  // one-off really has to run here.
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

    const result = await runScrapeDiscover(createServiceRoleClient(), {
      budgetMs: 240_000,
    })

    // Do not force success:true — surface external API outages to Vercel/cron monitors.
    const status = result.success ? 200 : 502

    return NextResponse.json(
      {
        ...result,
        timestamp: new Date().toISOString(),
      },
      { status }
    )
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : String(error)
    console.error('[cron/scrape-discover] Error:', message)
    return NextResponse.json({ error: message, success: false }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  return GET(request)
}
