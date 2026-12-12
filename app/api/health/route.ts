import { NextResponse } from 'next/server';

/**
 * Liveness probe for the Coolify proxy, the Docker healthcheck and for
 * debugging "gateway timeout" reports.
 *
 * It deliberately touches nothing — no Supabase, no filesystem, no ISR cache —
 * so the result cleanly separates the two failure modes:
 *
 *   /api/health answers, / does not  → the container is fine, a page render
 *                                      (cold ISR + slow query) is the problem.
 *   /api/health also times out       → container / proxy / network problem.
 */
export const dynamic = 'force-dynamic';

export async function GET() {
  const memory = process.memoryUsage();

  return NextResponse.json({
    ok: true,
    uptimeSeconds: Math.round(process.uptime()),
    rssMb: Math.round(memory.rss / 1024 / 1024),
    heapUsedMb: Math.round(memory.heapUsed / 1024 / 1024),
    nodeVersion: process.version,
    timestamp: new Date().toISOString(),
  });
}
