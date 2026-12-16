import { NextResponse } from 'next/server';

/**
 * Heavy scraping, PDF parsing and AI enrichment share the single Node process
 * with page rendering when they run in the web container. That blocks the
 * Docker healthcheck and the proxy answers 503 for the whole site
 * (COOLIFY_TROUBLESHOOTING.md, causes A and F — two outages on 2026-12-16,
 * the second one from the admin "Process queue (all)" auto-loop).
 *
 * The worker container (Coolify scheduled tasks) owns this work. Every heavy
 * route calls `heavyScrapeBlocked()` first and refuses to run unless the app
 * explicitly opts in with SCRAPE_IN_WEB_ENABLED=true.
 */
export const HEAVY_SCRAPE_DISABLED_ERROR =
  'Heavy scraping runs on the worker container; set SCRAPE_IN_WEB_ENABLED=true on this app to allow it here';

export function heavyScrapeBlocked(): NextResponse | null {
  if (process.env.SCRAPE_IN_WEB_ENABLED === 'true') return null;
  return NextResponse.json(
    { success: false, error: HEAVY_SCRAPE_DISABLED_ERROR },
    { status: 503 }
  );
}
