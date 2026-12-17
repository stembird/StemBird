# Migration status — read this instead of scrolling the chat

## RESOLVED (site is back)

`2026-12-12` — the app was wedged. A restart via the Coolify API restored it:

```
/favicon.ico -> 200 in 773ms     /jobs -> 200 in 376ms   (ISR HIT)
/robots.txt  -> 200 in 162ms     /      -> 200 in 1118ms  (ISR STALE)
/sitemap.xml -> 200 in 1577ms    /api/cron/expire-jobs -> 401 (CRON_SECRET is set)
```

The hidden clue: **static files timed out too**. `/favicon.ico` doesn't touch
Supabase or the scraper, so the whole Node process was blocked — not a slow page.

## What was actually wrong

| Finding | Evidence |
| --- | --- |
| App runs `next start` via **Railpack**, not `Dockerfile.web` | logs: `> next start`, `✓ Ready in 883ms` |
| Process wedged; restart fixes it | all paths timed out before, all 200 after |
| Scraper was running **inside the web container** | logs: `[process] Error: <job url> SCRAPER_USER_ID not set` |
| `SCRAPER_USER_ID` is missing on the web app | same lines; every scrape item fails after fetching the page |
| Hundreds of stale Server Action POSTs | `Error: Failed to find Server Action "y"` |
| No Coolify scheduled tasks | API: `scheduled-tasks` = 0 on both apps |
| Worker container is dead | `status exited:unhealthy`, logs: `Application is not running` |
| No healthcheck, no memory limit | API: `health_check: off`, `limits: 0 mem / 0 cpu` |

Most likely trigger of the wedge: a scrape batch (admin "Process queue" button or
an external cron with `CRON_SECRET`) plus a flood of stale Server Action requests,
all in the one Node process that also serves pages. It never recovers on its own.

## Current state — 2026-12-14

All three follow-up tasks are done and verified:

| Task | State |
| --- | --- |
| Deploy + healthcheck | Web runs the current image and `https://stembird.com/api/health` returns 200. Coolify healthcheck is enabled (`/robots.txt`, 30 s). |
| Web no longer wastes scrape work | `SCRAPER_USER_ID=e14cd623-bdad-49a8-a0c7-497bfbbb096e` is back on the web app (the migration had only copied it to the worker). Both scrape routes return `503 SCRAPER_USER_ID is not configured` when it is missing, instead of fetching every queued job and discarding it. |
| Worker fixed + scheduled | Worker has all Supabase keys, `SCRAPER_USER_ID`, and runs `npm run worker:start` cleanly. Heavy work now runs as three Coolify Scheduled Tasks on the worker (05:00 discover, 05:30 process, 06:30 social/Buffer, UTC); `WORKER_SCHEDULER_ENABLED=false` stops node-cron from double-running them, and `WORKER_PROCESS_BATCH=50` applies per run. |

Deployments no longer hang. The earlier git-step stall was host resource pressure;
the 2026-12-14 redeploys (`pkfumfuriwp1xbvls4ohlwgw`, `uxkpw2ajnq6kekffc8npdek6`,
`gelvpo3ijs5ucvic0jzfqrab`) completed normally and the temp-task probes confirmed
the runtime env inside both containers. The scripts below remain the right tools
if the host degrades again.

## Access notes

- SSH to `77.216.246.249` is still not working: the `careersasa` key is valid and
  unencrypted but is not in `authorized_keys` for `root` or any user tried.
- The Coolify API works with a root token at `https://coolify.stembird.com/api/v1`
  (API access must stay enabled under Settings → Advanced → "API and MCP").
  **Revoke the token in Keys & Tokens when we're done.**

## Helper scripts added

| Script | Purpose |
| --- | --- |
| `scripts/coolify-report.mjs` | app inventory → `coolify-report.txt` |
| `scripts/coolify-logs.mjs` | app container logs → `coolify-logs.txt` |
| `scripts/coolify-action.mjs` | restart / start / stop / deploy → `coolify-action.txt` |
| `scripts/probe-site.mjs` | timed URL probe → `probe-report.txt` |
| `scripts/coolify-heavy-crons.mjs` | disable heavy scheduled tasks (dry-run by default) |
| `scripts/diagnose-coolify.sh` | full VPS collector (needs SSH) |
| `scripts/fix-coolify-host.sh` | swap / MTU / disk / OOM fixes (needs SSH) |

## Code changes (deployed)

- `app/api/health/route.ts` — DB-free liveness probe (new)
- `Dockerfile.web` — HEALTHCHECK, heap cap, pre-created `.next/cache`
- `Dockerfile` — worker heap cap
- `docker-compose.coolify.yml` — no host port publish, healthchecks, memory limits,
  ISR cache volume, log rotation
- `worker/src/server.ts` — `/health` answers before the WORKER_SECRET check
- `next-sitemap.config.js` — accepts `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`


## Original diagnosis (2026-12-12, before the fixes)

| Probe | Result |
| --- | --- |
| `https://stembird.com/api/health` | 504 after 31.4s, later no response at all (15s timeout) |
| DNS / TCP / TLS to the domain | 12 ms / 230 ms / 1.28 s — fine |
| `stembird.com` A record | `77.216.246.249` (your VPS, **not** Cloudflare) |
| `https://coolify.stembird.com/api/v1/health` | 200 in 1.24 s — Coolify itself is healthy |
| `:3000` / `:3001` on the host | refused — no published port |

**Conclusion:** the app container is up but its Node process is not answering HTTP.
Proof: `/api/health` does not exist in your deployed build, so a healthy Next.js
server would 404 it in ~1 ms. Yours hangs until Traefik returns 504.

Ruled out: DNS, TLS, CDN/Cloudflare, Coolify control plane, Supabase, cold ISR.

Still possible: **the event loop is blocked** (a 300-second `scrape-process` job
running inside the web container) or **the container is OOM restart-looping**.

Corroborating check: your Vercel crons run at 05:00 / 05:30 / 06:00 / 07:00 UTC.
If the site dies every morning in that window and returns after a restart, the
heavy cron is the cause.

## 2026-12-16 (second outage) — 503 11:10 → 15:09 UTC, admin auto-loop (RESOLVED)

Same symptom, different trigger. After the 11:09 UTC deploy the container was
healthy; then it turned `running:unhealthy` and stayed there until 15:09 UTC.
Logs showed only two lines after boot:
`[process] Error: … Career tips generation failed: no AI API keys configured`.

Cause: the admin page **Scraper Sources → "Process queue (all)"** runs
`runProcess()` (`app/dashboard/admin/scraper-sources/page.tsx`) — an auto-loop of
up to **500 rounds**, each POSTing `/api/admin/scraper-sources/process`
(270 s soft budget) **inside the web container**. One click blocks page rendering
for hours → healthcheck fails → proxy 503. The route needed a real admin token,
so this was an admin-initiated action, not a bot.

Fix: shared `src/lib/scrapeInWebGuard.ts`
(`heavyScrapeBlocked()` → JSON 503 unless `SCRAPE_IN_WEB_ENABLED=true`) applied
to all heavy HTTP routes — cron scrape/scholarship/enrich/process-jobs, admin
scraper-sources process/discover/reenrich and scholarships discover/process, and
scrape-jobs discover/process. Admin page shows a note pointing at the worker's
Coolify scheduled task. Restart restored the site; verified healthy after.

Also confirmed again that the GitHub Actions **watchdog schedule has never
fired** — only the 07:43 UTC `workflow_dispatch` run exists. Needs a different
trigger (external uptime cron) until GitHub schedules start running.

### Root cause of the spin (found 16:10 UTC, fixed in `6165f77`)

The web/worker containers were not "busy" — they were in an **infinite loop**:
`extractApplicationDeadline()` in `src/lib/scraperDeadline.ts` loops
`while ((match = pattern.exec(text)) !== null)` over six regexes that had **no
`g` flag**. A description containing a deadline phrase that does not parse to a
date (MyJobMag "Deadline: …" prose) makes `exec()` return the same match
forever at 100% CPU. That one bug explains both the 11:10 web wedge (the admin
Process clicked 2 MyJobMag items in the web container) and the worker hanging
when draining.

Fix: all six patterns are now `/gi`, with a zero-length-match guard and a
regression test (`npm run test:scraper-deadline`). Both apps auto-deployed
`6165f77` (worker rebuilt ~16:14 UTC, web rolling update in progress). A
temporary Coolify task `__drain_scrape_queue` on the worker then drained the
queue with `bash -c 'for i in $(seq 1 60); do WORKER_PROCESS_BUDGET_MS=900000
npm run worker:process >/tmp/d.log 2>&1; grep -Eq "processed.: 0" /tmp/d.log &&
break; echo ROUND$i; done'` (batch capped at 25 per run by
`runScrapeProcessBatch`). Delete that task once the queue is empty.

## 2026-12-16 — 503 on stembird.com / www.stembird.com (RESOLVED 07:26 UTC)

Symptom: both `stembird.com` and `www.stembird.com` served the Coolify error page
**"This site is not available at the moment … Served by Coolify … 503"** (every
route, including the sslip.io host — so it was not a www-only domain problem).

What it was: the web container was **`running:unhealthy`**, not stopped. Its
Docker healthcheck (`/robots.txt`, 30 s interval / 10 s timeout / 3 retries) was
failing because the single Node process was busy — the container logs showed
full scrape runs inside the web process (`[discover] Partial success: 17 ok,
5 failed, 865 queued`, then dozens of `[process] … Career tips generation
failed`) plus repeated failing image fetches during homepage ISR renders
(`Industry model image fetch error: Error: fetch failed`), plus
`Failed to find Server Action` / `Could not find the module … in the React
Server Manifest` errors. Traefik (Coolify 4.7.11, `--providers.docker`) then had
no usable backend for the router and its error-pages middleware served the 503
page. Restarting the container restored service — it had been down since the
morning scrape window (worker tasks ran 05:00 / 05:30 / 06:30 UTC).

Note: the worker's own scheduled tasks run in the worker container via
`docker exec` (confirmed via the executions API: 05:00 discover `177 queued`,
0 failed). The `[discover]` run in the web logs had different numbers
(17 ok / 5 failed / 865 queued), so **something is still calling the heavy
`/api/cron/scrape-discover` and `/api/cron/scrape-process` routes (or the admin
scrape routes) over HTTP inside the web container** — most likely an external
cron from the Vercel era (see `CRON_SETUP.md`: cron-job.org / EasyCron) with the
`CRON_SECRET` header, or a manual admin "Process queue" run. That is cause A from
`COOLIFY_TROUBLESHOOTING.md` and it is not yet identified.

Done through the Coolify API (no SSH):

| Change | Value |
| --- | --- |
| Web healthcheck path | `/robots.txt` → **`/api/health`** (DB-free, fast), start period 60 → 90 s |
| Web `limits_memory` | `0` → **`1536m`** (cgroup `memory.max` = 1610612736 verified inside the container) |
| Web env `NODE_OPTIONS` | added **`--max-old-space-size=1024`** (verified present in the container) |
| Worker `limits_memory` | `0` → **`2048m`** |
| Restart | web restarted 07:24 UTC, worker restarted 07:25 UTC; web `running:healthy`, `/api/health` 200 on both hosts |

Finished later the same morning (2026-12-16):

| Item | Result |
| --- | --- |
| Heavy scrape routes guarded | `/api/cron/scrape-discover` and `/api/cron/scrape-process` answer `503` with JSON and do no work unless `SCRAPE_IN_WEB_ENABLED=true` (commit `c3c297e`; verified live — light routes still `401` on `CRON_SECRET`) |
| Deploy of the guard | rolling update `pebcdyccba5rq6lgbgk5nrjc` (GitHub App triggered on push), finished 07:51 UTC, new container healthy on `/api/health` before the old one was removed — zero downtime |
| Watchdog wired | GitHub secrets `COOLIFY_URL` + `COOLIFY_TOKEN` set (sealed box); `.github/workflows/site-watchdog.yml` force-added and pushed; `workflow_dispatch` run **49746310503 = success** |
| Coolify notification events | `status_change_email_notifications` and `server_reachable_email_notifications` switched on (deployment failure / scheduled task failure / restart limit / disk usage were already on) |
| Duplicate schedules | not actually a duplicate: `discover.yml`/`process.yml` were never pushed to GitHub (only `site-watchdog.yml` exists there); the only live scraper schedule is the 3 Coolify worker tasks. Docs corrected |
| Stray external cron caller | cannot be named (no proxy access log, old container logs gone), but now harmless: the guarded routes refuse the work even with a valid `CRON_SECRET` |

Only remaining follow-up:

- **Coolify email delivery is not configured** — `smtp_enabled=false`,
  `resend_enabled=false` on the team's email settings. The event toggles are on,
  but nothing is sent until SMTP or Resend is configured in
  Coolify → Settings → Notifications (the app has no `RESEND_API_KEY` either —
  its logs say `[Email] Send failed: RESEND_API_KEY environment variable is not set`).
- Optional: the app still runs `next start` from Railpack (Next warns
  `"next start" does not work with "output: standalone"`). `node
  scripts/coolify-harden-web.mjs --apply --dockerfile --deploy` switches it to
  `Dockerfile.web` (`node server.js`) on the next build.


## If the site wedges again

1. **Read the status code first**: 504 = container up but Node blocked (the Dec 12
   case); 503 Coolify page = no live container (cause F). Both are fixed fastest by
   **Coolify → project → `stem-bird:main` → Restart** (or
   `node scripts/coolify-action.mjs restart zccbb6nfb1dja3hm5qvcudma`).
   `/api/health` returning 200 afterwards means the Node process is answering.
2. Confirm the heavy tasks are still only on one scheduler (see
   `COOLIFY_DEPLOYMENT.md`). Nothing heavy belongs on the web container.
3. If the container is *not* running: `node scripts/coolify-extra.mjs` for a failed
   deployment and `node scripts/coolify-logs.mjs <uuid> 200` for the boot error;
   `node scripts/coolify-harden-web.mjs` shows whether the memory limit and heap
   cap are actually set.

## Two ways to let me finish

**A. SSH (best — gives me logs, stats, restart counts).**

```powershell
$pub = ((Get-Content "$env:USERPROFILE\.ssh\careersasa.pub" -Raw) -replace "`r","").Trim()
ssh root@77.216.246.249 "mkdir -p ~/.ssh && chmod 700 ~/.ssh && echo '$pub' >> ~/.ssh/authorized_keys && chmod 600 ~/.ssh/authorized_keys && echo INSTALLED && tail -1 ~/.ssh/authorized_keys"
```

You should see `INSTALLED` plus the key. If not, paste the output of:

```powershell
ssh root@77.216.246.249 "whoami; ls -l ~/.ssh/authorized_keys 2>&1; grep -c ssh-ed25519 ~/.ssh/authorized_keys 2>&1"
```

My key is valid and unencrypted (`cipher=none`), so a `Permission denied` means the
key is not in `authorized_keys`, or the login user is not `root`.

**B. Coolify API token** (write access to the project). Paste it and I drive
`https://coolify.stembird.com/api/v1` — list the app, disable the heavy scheduled
tasks, trigger a clean redeploy. No container logs, but it applies the fix.

## What I run the moment I have SSH

```bash
docker ps -a --format 'table {{.Names}}\t{{.Status}}'
docker inspect <web> --format '{{.RestartCount}} {{.State.OOMKilled}}'
docker logs --tail 200 <web>
free -h; dmesg -T | grep -i 'killed process'
docker exec <web> node -e "fetch('http://127.0.0.1:3000/').then(r=>console.log(r.status)).catch(e=>console.log('FAILED',e.message))"
```

## Repo changes already made (deployed)

- `app/api/health/route.ts` — DB-free liveness probe (new)
- `Dockerfile.web` — HEALTHCHECK, heap cap, pre-created `.next/cache`
- `Dockerfile` — worker heap cap
- `docker-compose.coolify.yml` — no host port publish, healthchecks, memory limits,
  persistent ISR cache volume, log rotation
- `worker/src/server.ts` — `/health` answers before the WORKER_SECRET check
- `next-sitemap.config.js` — accepts `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
- `scripts/` — `diagnose-coolify.sh`, `fix-coolify-host.sh`, `coolify-heavy-crons.mjs`
- `COOLIFY_TROUBLESHOOTING.md`, `COOLIFY_DEPLOYMENT.md` — runbook + corrected cron ownership
