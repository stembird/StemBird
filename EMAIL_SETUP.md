# Email setup (Resend)

All transactional and notification email in StemBird goes through **Resend**
(`resend` npm package, `src/lib/email.ts`). There is no SMTP/nodemailer path in
the app — the only other mailer is Supabase Auth's built-in one (signup
confirmation / password recovery), which should be pointed at Resend SMTP too
(step 6).

## Where email is sent from (code map)

| Code | What it sends |
| --- | --- |
| `src/lib/email.ts` | `sendEmail()` — the single Resend send + `email_logs` writer; templates for welcome, application confirmation/status, employer new application, new message, job alert digest, weekly digest, newsletter confirm, re-engagement, reminders, profile nudge, job expiry, admin test email |
| `src/lib/notifications.ts` | In-app action triggers (application submitted, status changed, new message) |
| `app/api/emails/test/route.ts` | Admin → Emails → Send Test Email |
| `app/api/emails/config/route.ts` | Admin-only config status shown on the Emails page (never returns secrets) |
| `app/api/emails/webhooks/resend/route.ts` | Resend webhook: bounced / complained / delivered / opened → updates `email_logs`, `email_subscribers`, `email_campaigns` |
| `app/api/cron/email-automations`, `.../job-alerts`, `.../weekly-digest` | Scheduled digests/automations (Bearer `CRON_SECRET`) — see step 7 |

The worker container does **not** send email; only the web app needs the
Resend env vars.

## Current status (configured 2026-12-17 — email is live)

- Resend: API key **"StemBird transactional email"** (Full access) stored as
  `RESEND_API_KEY` on the Coolify **web** app; sender
  `StemBird <noreply@stembird.com>` (`RESEND_FROM_EMAIL`).
- Domain `stembird.com` **verified** in Resend (region `eu-west-1`). DNS lives
  in **Vercel DNS** (`stem-bird` team): TXT `resend._domainkey` (DKIM),
  MX `send` → `feedback-smtp.eu-west-1.amazonses.com` (prio 10),
  TXT `send` → `v=spf1 include:amazonses.com ~all`,
  CNAME `rsend` → `send.forge.rmta.net`.
- Webhook `https://stembird.com/api/emails/webhooks/resend`
  (bounced/complained/delivered/opened) → `RESEND_WEBHOOK_SECRET` set (Svix
  signature verification enforced). Verified end-to-end: a digest send was
  logged `delivered` via the webhook.
- Supabase Auth: Custom SMTP enabled (`smtp.resend.com:465`, user `resend`,
  password = Resend API key, sender `noreply@stembird.com`, name StemBird).
  **Confirm email is ON** → signup confirmations go out through Resend.
- Email template branding: mails use the StemBird palette — teal `#0D968B`
  (header/links/accents), amber `#F4B943` with navy `#102A42` text
  (secondary CTA), and the navy-and-teal `/logo.png`. The popup newsletter
  welcome template in `page_content` (`email_templates` /
  `popup_newsletter_welcome`) was re-seeded on 2026-12-17 — it still had the
  old Careersasa subject and `?` where 🎁 / ✓ / → had been mangled on save.
- Coolify Scheduled Tasks on the **web** app (all enabled; each runs
  `node -e fetch(...)` against localhost with `Bearer CRON_SECRET` and exits
  non-zero on HTTP ≥ 400):
  - `Email automations` — `0 8 * * *` → `/api/cron/email-automations`
  - `Job alerts digest` — `0 7 * * *` → `/api/cron/job-alerts`
  - `Weekly digest` — `0 7 * * 1` → `/api/cron/weekly-digest`
- DMARC: **not added yet** — optional `_dmarc` TXT
  `v=DMARC1; p=none; rua=mailto:<admin email>`.

## Step 1 — Resend account + API key

1. Create/log in at <https://resend.com> (use the team's own account, not a
   personal one).
2. **API Keys → Create API Key**: permission *Full access* (or *Sending
   access*, which is enough to send + read domain status), copy the key
   (`re_…`).

## Step 2 — Verify the sending domain

1. Resend → **Domains → Add Domain** → `stembird.com` → region
   (e.g. `eu-west-1` if offered).
2. Resend shows 3 DNS records. Add them in **Vercel** — Dashboard →
   **Domains → stembird.com → DNS Records** (the domain's nameservers are
   Vercel's, NOT Cloudflare):

   | Type | Name (Vercel) | Value (from Resend) |
   | --- | --- | --- |
   | TXT | `resend._domainkey` | `p=MIGfMA0…` (DKIM) |
   | MX | `send` | `feedback-smtp.<region>.amazonses.com` priority 10 |
   | TXT | `send` | `v=spf1 include:amazonses.com ~all` |

   Use exactly the names/values Resend displays — do not invent them. Do NOT
   change the root `MX` unless you actually want a mailbox.

   Recommended extra: DMARC record `_dmarc` TXT
   `v=DMARC1; p=none; rua=mailto:info@stembird.com` (start with `p=none`).
3. Wait for Resend to show the domain as **Verified** (minutes, sometimes
   longer while DNS propagates).

> Note: `stembird.com` has no MX record today, so the code default `From`
> (`info@stembird.com`) cannot receive replies. Set `RESEND_FROM_EMAIL` to
> `StemBird <noreply@stembird.com>` (or add inbound/forwarding) if that
> matters.

## Step 3 — Coolify env (web app only)

Web app `stem-bird:main-zccbb6nfb1dja3hm5qvcudma` → **Environment Variables**:

| Variable | Required | Value |
| --- | --- | --- |
| `RESEND_API_KEY` | yes | `re_…` from step 1 |
| `RESEND_FROM_EMAIL` | optional | `StemBird <noreply@stembird.com>` (must be `@stembird.com`; accepts `Name <addr>` or bare address). Default: `info@stembird.com` |
| `RESEND_WEBHOOK_SECRET` | step 5 | `whsec_…` |

Then **redeploy/restart** the web app so the env is picked up.

## Step 4 — Verify a send

1. Admin → **Emails → Send Test Email** → your address.
2. Check it arrived (and the Resend dashboard **Emails** log).
3. `email_logs` should show `status = sent` (and `delivered` after the webhook
   in step 5 is wired).
4. The Emails page **Configuration** card should show `RESEND_API_KEY
   Configured` and the real `From Email` (it used to print the site URL).

## Step 5 — Resend webhook (bounces / complaints / delivery / opens)

1. Resend → **Webhooks → Add Endpoint**:
   - URL: `https://stembird.com/api/emails/webhooks/resend`
   - Events: `email.bounced`, `email.complained`, `email.delivered`,
     `email.opened`
2. Copy the endpoint's **signing secret** (`whsec_…`) into
   `RESEND_WEBHOOK_SECRET` on the web app and redeploy.

Behaviour of the route:
- `RESEND_WEBHOOK_SECRET` set → Svix signature (`svix-id`, `svix-timestamp`,
  `svix-signature`) is verified; stale (>5 min) or invalid signatures get 401.
- unset → payloads are accepted unsigned (a warning is logged) so the old
  setup keeps working.

## Step 6 — Supabase Auth emails (signup confirmation, password recovery)

`signUp()` in `app/auth/page.tsx` uses Supabase Auth email; the hosted project
otherwise sends from Supabase's shared mailer with a 2–4/hour limit.

Supabase Dashboard → **Authentication → Emails → SMTP Settings** → enable
custom SMTP:

| Field | Value |
| --- | --- |
| Host | `smtp.resend.com` |
| Port | `465` (SSL) or `587` (STARTTLS) |
| Username | `resend` |
| Password | the `RESEND_API_KEY` |
| Sender email | `noreply@stembird.com` (must be on the verified domain) |
| Sender name | `StemBird` |

Local `supabase/config.toml` has `enable_confirmations = false`; the hosted
project's **Authentication → Providers → Email → Confirm email** toggle is the
one that decides whether confirmation emails are sent in production.

## Step 7 — Email cron routes (web app tasks)

`vercel.json` crons are dead after the Coolify migration. The three routes are
scheduled as Coolify Scheduled Tasks on the **web** app (see Current status);
task command:

```bash
node -e "fetch('http://127.0.0.1:3000/api/cron/email-automations',{headers:{authorization:'Bearer '+process.env.CRON_SECRET}}).then(async r=>{const t=await r.text();console.log('HTTP',r.status,t.slice(0,400));if(!r.ok)process.exit(2)})"
```

- `email-automations` — daily 08:00 UTC (`0 8 * * *`, as in `vercel.json`)
- `job-alerts` — daily `0 7 * * *`
- `weekly-digest` — weekly `0 7 * * 1`

Note: `/api/cron/job-alerts` and `/api/cron/weekly-digest` were fixed on
2026-12-17 to match the live schema (`saved_searches` uses
`search_name/keywords/location/alert_enabled/alert_frequency/last_alert_sent_at`;
`user_profiles` has no `email` column — addresses come from `auth.users` via
`src/lib/authUserEmails.ts`).

Transactional emails (welcome, application confirmation/status, employer new
application, new message) are sent inline by the app actions and need no cron.

## Troubleshooting

| Symptom (in `email_logs.error_message` or logs) | Cause | Fix |
| --- | --- | --- |
| `RESEND_API_KEY environment variable is not set` | env missing on web app | step 3 |
| `RESEND_FROM_EMAIL must use a stembird.com address` | non-@stembird.com sender | fix `RESEND_FROM_EMAIL` |
| Resend API error `The stembird.com domain is not verified` | DNS records missing / not propagated | step 2 |
| Resend API error `You can only send testing emails to your own email address` | domain unverified (sandbox) | step 2 |
| Admin Emails page shows `RESEND_API_KEY Not set` | env not visible to the running container | redeploy after changing env |
| Webhook returns 401 | `RESEND_WEBHOOK_SECRET` mismatch | copy the endpoint's signing secret exactly |
| `email_logs` status stuck at `sent` | webhook not configured | step 5 |
