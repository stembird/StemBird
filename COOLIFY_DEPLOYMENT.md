# Coolify Deployment

## Services

Deploy the public application and background worker as separate services.

- Web: `Dockerfile.web`
- Worker: `Dockerfile`
- Compose alternative: `docker-compose.coolify.yml`

Set `NEXT_PUBLIC_SITE_URL=https://stembird.com`.

## Required environment

Copy `.env.example` into the Coolify environment settings. The web and
worker services need at least:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `NEXT_PUBLIC_SITE_URL`
- `CRON_SECRET`
- `SCRAPER_USER_ID`

Add provider keys for AI and Buffer as needed.

## Domains and TLS

Configure the Coolify web service for `stembird.com` and `www.stembird.com`.
Do not change DNS until both domains resolve through Coolify successfully.
Keep only one canonical domain in application links, redirects, and SEO.

## Scheduled jobs

**Own every schedule exactly once — never in both services.** Two scrapers
running the same job double the load and are the most common cause of a site that
"mostly doesn't load" on a single VPS.

The worker service owns all scraping and processing:

- `WORKER_CRON_DISCOVER` → scrape discover
- `WORKER_CRON_PROCESS` → scrape process
- `WORKER_CRON_SOCIAL` → social queue

Do **not** recreate the heavy routes from `vercel.json` as Coolify scheduled tasks
on the web service. `/api/cron/scrape-process` allows itself 300 s of work
(`budgetMs: 270_000`) and parses PDFs with `pdf-parse` + `@napi-rs/canvas`; in a
self-hosted container that runs in the *same* Node process as your pages and
blocks every request until it finishes.

Only these lightweight routes belong on the web service, recreated as Coolify
scheduled tasks with:

```text
Authorization: Bearer <CRON_SECRET>
```

- `/api/cron/expire-jobs`
- `/api/cron/expire-scholarships`
- `/api/cron/auto-renew-jobs`
- `/api/cron/expire-promotions`
- `/api/cron/enrich-company-logos`
- `/api/cron/email-automations`
- `/api/cron/social-auto-queue`

Use the schedules from `vercel.json` as the starting point.

If the site times out at all, work through `COOLIFY_TROUBLESHOOTING.md` before
changing anything else — it starts with a one-command diagnostic
(`bash scripts/diagnose-coolify.sh`) and separates "container is down" from
"page is slow".

## Cutover

1. Deploy and test the web container through its Coolify hostname.
2. Deploy the worker and verify `/health` from the worker network
   (`/health` is intentionally unauthenticated so container healthchecks work).
3. Configure Coolify TLS for both domains.
4. Update Supabase auth redirect URLs and allowed domains.
5. Lower DNS TTL and point both domains to the Contabo server.
6. Warm the ISR cache (`/`, `/jobs`, `/companies`, `/scholarships`) so crawlers
   do not hit thousands of cold renders at once.
7. Remove Vercel after confirming HTTPS, login, jobs, cron runs, and sitemap
   generation on the final domain.

