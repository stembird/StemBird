import { NextRequest, NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/adminAuth';
import { getEmailConfigStatus } from '@/lib/email';

/**
 * GET /api/emails/config
 * Admin-only view of the Resend configuration (never returns the secrets).
 */
export async function GET(request: NextRequest) {
  const auth = await requireAdmin(request);
  if (auth.ok === false) {
    return NextResponse.json({ error: auth.message }, { status: auth.status });
  }

  return NextResponse.json(getEmailConfigStatus());
}
