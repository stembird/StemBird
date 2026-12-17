import { NextRequest, NextResponse } from 'next/server';
import { sendEmail } from '@/lib/email';

/**
 * POST /api/contact
 * Contact Us form → emails the hello@stembird.com mailbox (hosted at Zoho)
 * through Resend, with the visitor's address as Reply-To.
 */

const CONTACT_INBOX = 'hello@stembird.com';
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Small in-memory throttle: 3 submissions per IP per 10 minutes.
const recent = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 3;

function isThrottled(ip: string): boolean {
  const now = Date.now();
  const hits = (recent.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  hits.push(now);
  recent.set(ip, hits);
  return hits.length > MAX_PER_WINDOW;
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

export async function POST(request: NextRequest) {
  try {
    const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
    if (isThrottled(ip)) {
      return NextResponse.json({ error: 'Too many messages. Please try again later.' }, { status: 429 });
    }

    const body = await request.json().catch(() => null);
    const name = String(body?.name || '').trim().slice(0, 120);
    const email = String(body?.email || '').trim().slice(0, 200);
    const subject = String(body?.subject || '').trim().slice(0, 200);
    const message = String(body?.message || '').trim().slice(0, 5000);

    if (!name || !email || !subject || !message) {
      return NextResponse.json({ error: 'Please fill in all fields.' }, { status: 400 });
    }
    if (!EMAIL_RE.test(email)) {
      return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 });
    }

    const html = `
      <!DOCTYPE html>
      <html>
      <head><meta charset="UTF-8"></head>
      <body style="font-family:Arial,sans-serif;line-height:1.6;color:#333;">
        <h2 style="color:#0D968B;margin:0 0 12px;">New Contact Us message</h2>
        <table cellspacing="0" cellpadding="6" style="border-collapse:collapse;">
          <tr><td style="color:#666;">Name</td><td><strong>${escapeHtml(name)}</strong></td></tr>
          <tr><td style="color:#666;">Email</td><td><strong>${escapeHtml(email)}</strong></td></tr>
          <tr><td style="color:#666;">Subject</td><td><strong>${escapeHtml(subject)}</strong></td></tr>
        </table>
        <div style="background:#f8f9fa;border-left:4px solid #0D968B;padding:14px;margin:16px 0;white-space:pre-wrap;">${escapeHtml(message)}</div>
        <p style="color:#666;font-size:12px;">Sent from the stembird.com Contact Us form. Reply to this email to answer ${escapeHtml(email)}.</p>
      </body>
      </html>
    `;

    const result = await sendEmail({
      to: CONTACT_INBOX,
      subject: `[Contact] ${subject}`,
      html,
      text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\n${message}`,
      emailType: 'transactional',
      replyTo: email,
      metadata: { source: 'contact_form', from_email: email },
    });

    if (!result.success) {
      console.error('[Contact] send failed:', result.error);
      return NextResponse.json({ error: 'Could not send your message. Please try again.' }, { status: 502 });
    }

    return NextResponse.json({ success: true });
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : 'Unknown error';
    console.error('[Contact] error:', msg);
    return NextResponse.json({ error: 'Could not send your message. Please try again.' }, { status: 500 });
  }
}
