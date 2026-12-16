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
- `SCRAPER_USER_ID` (required on **both** web and worker — the admin/scrape
  process routes run in the web container and reject everything without it)

Add provider keys for AI and Buffer as needed.

## Domains and TLS

Configure the Coolify web service for `stembird.com` and `www.stembird.com`.
Do not change DNS until both domains resolve through Coolify successfully.
Keep only one canonical domain in application links, redirects, and SEO.

## Runtime limits, healthcheck and monitoring

`docker-compose.coolify.yml` and `Dockerfile.web` only apply when the app is built
from them. The same runtime settings can be applied to the live app through the
Coolify API:

```powershell
node scripts/coolify-harden-web.mjs --apply            # NODE_OPTIONS heap cap, limits_memory, /api/health healthcheck
node scripts/coolify-harden-web.mjs --apply --worker   # same for the worker (/health on 3001)
node scripts/coolify-harden-web.mjs --apply --dockerfile --deploy   # build from Dockerfile.web on the next deploy
```

Next.js inlines `NEXT_PUBLIC_*` at build time. When Coolify builds the app (Railpack
or Dockerfile), mark `NEXT_PUBLIC_SUPABASE_URL`,
`NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` and `NEXT_PUBLIC_SITE_URL` as *Available at
buildtime* in the app's environment settings: Coolify injects the matching `ARG`
lines into the Dockerfile, and a variable marked runtime-only leaves the browser
bundle on the hard-coded fallbacks in `src/lib/supabaseEnv.ts`.

`scripts/site-watchdog.sh` (scheduled by `.github/workflows/site-watchdog.yml` every
10 minutes) probes `https://stembird.com/api/health` from GitHub, restarts the web
app through the Coolify API after two consecutive failures, and records a
`[site-watchdog]` issue. It needs the `COOLIFY_URL` and `COOLIFY_TOKEN` repository
secrets. `.gitignore` excludes `.github/workflows/` until the PAT has the `workflow`
scope, so force-add the workflow (`git add -f .github/workflows/site-watchdog.yml`)
or run the script from cron elsewhere. The rest of the alerting stack is in
`COOLIFY_TROUBLESHOOTING.md` ("Make sure it cannot stay down").

## Scheduled jobs

**Own every schedule exactly once — never in both services.** Two scrapers
running the same job double the load and are the most common cause of a site that
"mostly doesn't load" on a single VPS.

Two more schedulers live in this repository and count towards the same rule:

- `.github/workflows/discover.yml` — `npm run worker:discover`, daily 04:30 UTC
- `.github/workflows/process.yml` — `npm run worker:process`, daily 05:30 and 18:30 UTC

They run on GitHub's runners (free CPU and RAM, nothing added to the VPS), while
the three Coolify tasks below run inside the worker container on the VPS at 05:00 /
05:30 / 06:30 UTC. Pick one owner per job. If the GitHub workflows stay, disable
the matching Coolify discover/process tasks — otherwise the queue is worked twice
and the VPS does scraping work it does not need to do.

The worker service owns all scraping and processing. Create these three
**Coolify Scheduled Tasks on the worker application** (Scheduled Tasks tab):

| Task | Frequency (UTC) | Command |
| --- | --- | --- |
| Discover jobs | `0 5 * * *` | `npm run worker:discover` |
| Process jobs | `30 5 * * *` | `npm run worker:process` |
| Social auto-queue (Buffer) | `30 6 * * *` | `npm run worker:social` |

Then set `WORKER_SCHEDULER_ENABLED=false` on the worker so its in-process
node-cron (`WORKER_CRON_*`) does not run the same jobs a second time. (If you
prefer the in-process scheduler instead of Coolify tasks, leave the toggle unset
and do not create the scheduled tasks.)

Set `WORKER_PROCESS_BATCH=50` on the worker to let each daily process run handle
up to 50 queue items (code default is 10). The run still stops at
`WORKER_PROCESS_BUDGET_MS`, so a bigger batch cannot overrun the task timeout.

`SCRAPER_USER_ID` must be present on both services: the worker needs it to
publish scraped jobs, and the web app needs it for Admin → Scraper Sources →
Process queue and `/api/cron/scrape-process`.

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

Use the schedules from `vercel.json` as the starting point. If the lightweight
routes are scheduled on the web app, do not also create the matching worker task
— own each schedule exactly once.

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

