# Coolify + Contabo: fixing "gateway timeout" / site not loading

This is the runbook for the Vercel → Coolify (Contabo VPS) migration. Work top to
bottom; every step either fixes the problem or tells you which cause you have.

## Read the status code first — it is a precise clue

| What you see | What it means |
| --- | --- |
| **503 / "This site is not available at the moment" — "Served by Coolify"** | Traefik matched the route but has **no live container** behind it: the web container is stopped, crash-looping, OOM-killed, or Coolify is mid-deploy (old container removed, new one not up). Nothing is "slow" — there is nothing to answer at all. See cause F. |
| **504 / "Gateway Timeout"** | The proxy *found* your container but got no response in time. **This is not DNS and not TLS.** The app is up but too slow, blocked, or restarting. |
| 502 Bad Gateway | Container is down, crashed, or listening on a port Coolify does not expect. |
| 404 | The proxy has no route for that `Host` header (domain/port not assigned to the service). |
| 524 (Cloudflare orange cloud) | Cloudflare gave up on your origin (100 s). Same underlying cause as 504. |

So: a 504 means the request reaches Node. The question is only *which* of these
is true — and the diagnostic script answers it in one run.

A **503 with the Coolify error page** is the other failure class: the router exists
(so it is not a domain/DNS problem) but has no healthy container to forward to.
That is what `www.stembird.com` returned on 2026-12-16. Use `docker ps` / the
Coolify app status to see *why* the container is not there — cause F below.

## Step 0 — collect everything at once

On the server, as root:

```bash
bash scripts/diagnose-coolify.sh > /tmp/stembird-diag.txt 2>&1; less /tmp/stembird-diag.txt
```

## Do the fixes with two commands

**On your machine** (Node is available here) — takes the heavy crons off the web
container via the Coolify API. Dry run first, then apply:

```powershell
$env:COOLIFY_URL = "https://coolify.yourdomain.com"   # your Coolify address
$env:COOLIFY_TOKEN = "1|your-api-token"               # Keys & Tokens → API tokens
node scripts/coolify-heavy-crons.mjs            # shows what it would change
node scripts/coolify-heavy-crons.mjs --apply    # disables the heavy tasks
```

It only **disables** tasks (reversible in the UI), never deletes them, and it
tells you which ones are heavy and why.

**On the VPS** (as root) — swap, OOM history, MTU, disk, container health and a
proof-of-life probe in one shot:

```bash
bash scripts/fix-coolify-host.sh
# only if it reports them:
bash scripts/fix-coolify-host.sh --prune          # reclaim docker disk
bash scripts/fix-coolify-host.sh --set-mtu 1400   # fix silent packet drops
```

Neither script touches your database or container volumes.

## Step 1 — the 10-second split test

```bash
# inside the container: no proxy, no DNS, no Cloudflare
docker exec -it <web-container> node -e "fetch('http://127.0.0.1:3000/api/health').then(r=>r.text()).then(console.log)"

# through the proxy
curl -o /dev/null -s -w '%{http_code} ttfb=%{time_starttransfer}s\n' https://stembird.com/api/health
```

- **Both fast** → the app is healthy; your 504 is on specific slow pages (cause B)
  or intermittent heavy work (cause A).
- **In-container fast, through-domain slow** → proxy/network layer (causes D/E).
- **Both hang** → the Node process is blocked or the container is restarting
  (causes A/C).

`/api/health` was added for exactly this (`app/api/health/route.ts`). It touches
no database, so it cannot be blamed on Supabase.

---

## Cause A — heavy cron jobs are running inside the web container

**This is the most likely reason your site "mostly" doesn't load.**

On Vercel, `/api/cron/*` ran in isolated, disposable serverless functions.
On Coolify everything runs in **one** Node process per container. `app/api/cron/scrape-process/route.ts`
declares:

```ts
export const maxDuration = 300          // 5 minutes
... runScrapeProcessBatch(supabase, { maxJobs, budgetMs: 270_000 })
```

That is a 4.5-minute job that downloads pages, parses PSC PDFs with
`pdf-parse` + `@napi-rs/canvas`, and calls AI providers. Next.js is
single-threaded: while that runs, **every page render queues behind it**. Add the
memory those PDFs and canvas bitmaps hold and the container gets OOM-killed →
Coolify restarts it → visitors get 504s until it comes back.

If you followed the old `COOLIFY_DEPLOYMENT.md` and recreated the Vercel crons as
**Coolify scheduled tasks pointing at the web service**, you are running this
inside your web container.

### Fix

Own each schedule exactly once:

| Route | Runs on the **web** container? | Where it belongs |
| --- | --- | --- |
| `/api/cron/scrape-discover` | ❌ | worker (`WORKER_CRON_DISCOVER`) |
| `/api/cron/scrape-process` | ❌ | worker (`WORKER_CRON_PROCESS`) |
| `/api/cron/scholarship-discover` | ❌ | worker |
| `/api/cron/scholarship-process` | ❌ | worker |
| `/api/cron/enrich-jobs` | ❌ | worker |
| `/api/cron/expire-jobs` | ✅ | web (cheap UPDATE) |
| `/api/cron/expire-scholarships` | ✅ | web |
| `/api/cron/auto-renew-jobs` | ✅ | web |
| `/api/cron/expire-promotions` | ✅ | web |
| `/api/cron/enrich-company-logos` | ✅ (small batches) | web |
| `/api/cron/email-automations` | ✅ | web |
| `/api/cron/social-auto-queue` | ✅ | web |

In Coolify: delete the heavy scheduled tasks from the web application, and let
the `worker` service run them (`npm run worker:start` already schedules discover,
process and social). Never run both for the same job — double scraping is what
pushes a small VPS over the edge.

If you *must* keep a heavy route on the web app, trigger it via the worker's HTTP
endpoint instead (`POST http://<worker>:3001/process` with `x-worker-secret`) so
the work leaves the request path.

The code now enforces this everywhere heavy work can be reached over HTTP.
`src/lib/scrapeInWebGuard.ts` refuses (JSON `503`, **no work**) unless
`SCRAPE_IN_WEB_ENABLED=true` is set on the app, and it is called by:

- `/api/cron/scrape-discover`, `/api/cron/scrape-process`
- `/api/cron/scholarship-discover`, `/api/cron/scholarship-process`
- `/api/cron/enrich-jobs`, `/api/cron/reenrich-scraped-jobs`, `/api/cron/process-jobs`
- `/api/admin/scraper-sources/{process,discover,reenrich}` and
  `/api/admin/scraper-sources/scholarships/{discover,process}`
- `/api/scrape-jobs/{discover,process}`

That second group matters: on 2026-12-16 the site went down a second time
(11:10–15:09 UTC, `running:unhealthy` → 503) because the admin page's
**"Process queue (all)" auto-loop** (`app/dashboard/admin/scraper-sources/page.tsx`,
`runProcess`) keeps calling `/api/admin/scraper-sources/process` — up to 500
rounds of 270 s each — inside the web container. One click kept the single Node
process busy for hours; the container logged `[process] … Career tips generation
failed: no AI API keys configured` and the healthcheck kept failing. The admin
buttons still exist but now return a clear 503 message; drain the queue by
running the worker's **Process jobs** scheduled task (Coolify → worker →
Scheduled Tasks → Execute) instead. Only set `SCRAPE_IN_WEB_ENABLED=true` on the
web app for a deliberate, short one-off.

The web process was not just "busy" — it was **stuck in an infinite loop**.
`extractApplicationDeadline()` (`src/lib/scraperDeadline.ts`) ran
`while ((match = pattern.exec(text)) !== null)` over patterns **without the `g`
flag**, so a description with a deadline phrase that does not parse to a date
(e.g. MyJobMag "Deadline: …" prose) returned the same first match forever at
100% CPU. The same loop hung the worker on every affected item. Fixed in
`6165f77` (all six patterns are `/gi`, plus a zero-length-match guard and a
regression test in `scraperDeadline.test.ts`). If any scrape job ever pins a
container at 100% CPU again, look for an `exec()` loop on a non-global regex
first: `grep -rn "while ((.*= .*\\.exec(" src/lib`.

---

## Cause B — a cold ISR cache plus a crawler stampede after the DNS cutover

Vercel kept a warm edge cache for you. Your container does not: `app/page.tsx`
uses `export const revalidate = 300`, and the ISR cache is written to
`/app/.next/cache` **inside the container**. Kill or redeploy the container and
that cache is gone, so the site starts completely cold.

Why this hurts more than it sounds:

- `src/lib/companyDirectory.ts` → `getCompanyDirectoryData()` calls
  `fetchAllRows()` which pages through **every company** and, on the fallback
  path, **every active job**, 1000 rows at a time.
- `app/page.tsx` then awaits **eight** such aggregations in parallel.
- `sitemap.xml` lists every active job and company (`next-sitemap.config.js`
  paginates them all), so the moment you switch DNS, Googlebot/Bingbot start
  requesting thousands of cold job pages. Each one is an on-demand ISR render
  with its own Supabase queries. One Node process cannot serve that burst.

The result looks exactly like "the website mostly isn't loading, then it shows
gateway timeout": a few requests get through, the queue grows, the proxy gives up.

### Fix

1. **Persist the ISR cache.** `docker-compose.coolify.yml` now mounts
   `stembird-next-cache` at `/app/.next/cache`, so a restart keeps rendered HTML.
2. **Warm the cache after each deploy** instead of waiting for visitors:

   ```bash
   for p in / /jobs /scholarships /companies /jobs/counties /jobs/functions /jobs/industries; do
     curl -s -o /dev/null -w "%{http_code} %{time_total}s $p\n" "https://stembird.com$p"
   done
   ```
3. **Put Cloudflare in front** (free plan is enough): proxy the `A` record and
   add a cache rule for the public pages with *Cache eligible*, honouring the
   `s-maxage` Next.js already emits for ISR pages. This is the single biggest
   improvement for a self-hosted, SEO-heavy site — it absorbs the crawler traffic
   that a single Contabo vCPU cannot serve.
4. If cold renders are still slow, check from the container whether Supabase is
   the bottleneck (the script prints timings). A cold render should be a few
   hundred ms; multiple seconds means the queries, not the server, are the
   problem.

---

## Cause C — memory pressure, swap and Contabo disk

A budget Contabo VPS has limited RAM and notably slow storage. Coolify itself,
Traefik, the web container and the worker container all share it. When RAM runs
out the kernel OOM-kills a container (usually the biggest: the scraper), and the
site 504s until `restart: unless-stopped` brings it back.

Check:

```bash
free -h                                  # is swap 0B? then any spike = immediate OOM
dmesg -T | grep -i 'killed process'      # which container died, and how much RSS it had
docker inspect <container> --format '{{.RestartCount}} {{.State.OOMKilled}}'
```

### Fix

1. **Add swap** (2–4 GB) so a spike slows the box instead of killing containers:

   ```bash
   fallocate -l 4G /swapfile && chmod 600 /swapfile && mkswap /swapfile && swapon /swapfile
   echo '/swapfile none swap sw 0 0' >> /etc/fstab
   ```

2. **Keep the heap cap below the container limit.** `Dockerfile.web` sets
   `NODE_OPTIONS=--max-old-space-size=1024` and the compose file limits the
   container to `1536M`; the worker is `1536` / `2048M`. If the heap cap is higher
   than the container limit, V8 never collects in time and the kernel kills the
   process.
3. Size for what you actually run: **4 GB is the floor, 8 GB is comfortable**
   once the worker is scraping. If the VPS has less, lower the limits *and* the
   `NODE_OPTIONS` values together, and expect slow cold renders.
4. Trim Docker logs: the compose file now rotates them (`max-size: 10m`,
   `max-file: 3`). A full disk produces every symptom in this document and is
   easy to miss — `df -h /`.

---

## Cause D — Docker MTU mismatch (classic Contabo symptom)

If **small** responses are fine but **large HTML pages hang or render
half-loaded**, suspect MTU. The container network defaults to MTU 1500 while the
VPS uplink may be lower, so large packets get dropped silently and the browser
waits until it times out. `/api/health` (a few hundred bytes) will succeed while
`/` and `/jobs` time out — a very distinctive signature.

Confirm: `ip link | grep mtu` on the host, then compare with
`docker exec <container> ip link | grep mtu` (or `cat /sys/class/net/eth0/mtu`).

Fix:

```bash
# /etc/docker/daemon.json
{ "mtu": 1400 }
```

```bash
systemctl restart docker     # recreates networks; then redeploy the stack in Coolify
```

---

## Cause E — Cloudflare in front of the VPS

If `stembird.com` resolves to Cloudflare IPs (orange cloud), Cloudflare returns
**524** after 100 s when the origin is slow, and 504 for other upstream failures.
That looks identical to a Coolify timeout from the browser's point of view.

```bash
dig +short stembird.com
```

If you see `104.x`/`172.67.x` addresses, set the record to **DNS only** (grey
cloud) while you stabilise the VPS. Re-enable the proxy afterwards for the
caching benefit described in Cause B.

While proxied, also confirm Coolify issued a valid certificate for both
`stembird.com` and `www.stembird.com`, and that only one of them is canonical.

---

## Cause F — 503 "This site is not available at the moment" (no live container)

Coolify's proxy serves that branded page (footer: *Served by Coolify*) for **5xx**
responses from behind the router. A **503** specifically means Traefik has the route
for `Host: www.stembird.com` (otherwise you would get 404) but the load balancer has
zero servers: the web container is **not running**.

The four things that leave it not running, in the order they happen on a small VPS:

| Trigger | How to confirm it |
| --- | --- |
| **OOM kill / crash loop.** The web app has no memory limit and no `NODE_OPTIONS` heap cap when it is built by Railpack (see `coolify-report.txt`: `limits: 0 mem`), while the worker scrapes with `NODE_OPTIONS=--max-old-space-size=1536` and `WORKER_PROCESS_BATCH=50` on the same host. With no swap, the kernel picks the biggest process. | `docker inspect <web> --format '{{.RestartCount}} {{.State.OOMKilled}}'` and `dmesg -T \| grep -i 'killed process'` (scripts/diagnose-coolify.sh sections 2–3). |
| **A deploy that removed the old container and never produced a healthy new one.** Coolify stops the previous container as part of the replace step; if the new container crashes at boot (missing env, bad build, `next build` OOM on the VPS) the site stays 503 until someone intervenes. | `node scripts/coolify-extra.mjs <app-uuid>` for the deployment list, `node scripts/coolify-deploy-status.mjs <deployment-uuid>` for the failing step, `node scripts/coolify-logs.mjs <app-uuid> 200` for boot errors. |
| **Disk full / Docker daemon trouble** — the container cannot be created or cannot write. | `df -h /`, `systemctl status docker` (scripts/fix-coolify-host.sh). |
| **Coolify itself mid-restart** (proxy or its scheduler restarted). Usually self-heals in under a minute. | 503 clears on its own; `https://coolify.stembird.com/api/v1/health` answers. |

A 503 on **only** `www.stembird.com` while `https://stembird.com` is 200 is a domain
problem, not a container problem: the `www` host is no longer bound to the running
service (or the app's domain list changed on the last deploy). Check the Domains tab,
and prefer `redirect: non-www` so both hostnames resolve to one canonical proxy route
(`node scripts/coolify-harden-web.mjs --canonical-apex` sets it through the API).

### Fix

1. **Restart the web application** — either in Coolify (project → `stem-bird:main` →
   Restart) or from your machine:

   ```powershell
   $env:COOLIFY_URL = "https://coolify.stembird.com"; $env:COOLIFY_TOKEN = "1|..."
   node scripts/coolify-action.mjs restart zccbb6nfb1dja3hm5qvcudma
   node scripts/probe-site.mjs            # writes probe-report.txt
   ```

   `/api/health` returning 200 afterwards means the process is back.
2. **Remove the cause** — apply the protections the repo already declares but the
   Railpack-built app never received (heap cap, memory limit, `/api/health`
   healthcheck):

   ```powershell
   node scripts/coolify-harden-web.mjs             # dry run, prints current vs wanted
   node scripts/coolify-harden-web.mjs --apply     # PATCH limits + healthcheck + NODE_OPTIONS
   node scripts/coolify-harden-web.mjs --apply --worker   # also cap the worker
   node scripts/coolify-harden-web.mjs --apply --dockerfile --deploy   # ...and build from Dockerfile.web
   ```

   `--dockerfile` switches the app from Railpack to `Dockerfile.web` and clears the
   Railpack `start_command`, so the ISR cache path, `HEALTHCHECK` and heap cap in the
   image are the ones that run. Queue a redeploy after it — the change applies on
   the next build, not immediately.
3. **Check for stray schedulers** before blaming memory again: the only live scraper
   schedule is the three Coolify worker tasks (05:00 discover, 05:30 process, 06:30
   social UTC — verify through the executions API). The heavy cron routes now refuse
   to run in the web container anyway (`SCRAPE_IN_WEB_ENABLED`), so a leftover
   external cron (cron-job.org / EasyCron as in `CRON_SETUP.md`) gets a JSON 503
   instead of blocking the site. If one still exists, delete it at the provider.

---

## Make sure it cannot stay down

The failure modes above are all "the container died and stayed dead". Three layers
catch that, in order of how quickly they fire:

1. **Coolify notifications** (Settings → Notifications): enable *Status Changed*
   (fires when a container stops outside a deploy — crashes, `docker kill`),
   *Deployment Failure* and *Server Disk Usage*. This is the earliest signal that
   something died, and it arrives even when the site is unreachable.
2. **The in-repo watchdog** (`scripts/site-watchdog.sh`, scheduled every 10 min by
   `.github/workflows/site-watchdog.yml`): probes `https://stembird.com/api/health`
   and `https://www.stembird.com/api/health` from GitHub's runners — a completely
   different network from the VPS. If the apex fails twice in a row it calls the
   Coolify restart API (skipped while a deployment is in flight), waits, re-probes,
   and opens (or comments on) a `[site-watchdog]` GitHub issue. It needs the
   repository secrets `COOLIFY_URL` and `COOLIFY_TOKEN`; without them it only
   reports and never restarts. GitHub Actions schedules can be delayed a few minutes
   and are paused after 60 days of repository inactivity.

   It is live: `.github/workflows/site-watchdog.yml` was force-added (`git add -f`;
   `.gitignore` still excludes `.github/workflows/` because most tokens lack the
   `workflow` scope), the `COOLIFY_URL` / `COOLIFY_TOKEN` repository secrets are set,
   and a manual run completed green (run 49746310503). Any future edit to the file
   still needs `git add -f` and a token with the `workflow` scope. The script also
   runs by hand: `bash scripts/site-watchdog.sh` (`RECHECK_SECONDS` / `BOOT_SECONDS`
   / `POLL_SECONDS` shorten the waits).
3. **An external uptime monitor** (UptimeRobot / Better Stack free tier) on
   `https://stembird.com/api/health` — the only independent alert if GitHub's
   scheduler is the thing that is late. Point it at `/api/health`, not `/`: that route
   does no database work, so it fails only when the site is really down.

---

## What this repo now does differently

| File | Change | Why |
| --- | --- | --- |
| `app/api/health/route.ts` | **new** liveness route, no DB work | lets you tell "container down" from "page slow" in one curl |
| `app/api/cron/scrape-discover/route.ts`, `app/api/cron/scrape-process/route.ts` + `src/lib/scrapeInWebGuard.ts` | refuse to run unless `SCRAPE_IN_WEB_ENABLED=true` (cron, admin and scrape-jobs heavy routes) | neither a stray external cron nor the admin "Process queue (all)" auto-loop can block the web Node process and trip the healthcheck |
| `Dockerfile.web` | `HEALTHCHECK`, `NODE_OPTIONS` heap cap, pre-created `.next/cache`, telemetry off | no more silent OOM loops; ISR writes actually land |
| `Dockerfile` (worker) | `NODE_OPTIONS` heap cap | a runaway scrape dies with a clear error instead of taking the web container with it |
| `docker-compose.coolify.yml` | `expose` instead of publishing 3000, healthchecks, memory limits, ISR cache volume, log rotation | no host-port collisions, restarts detected, cache survives deploys, disk cannot fill up |
| `worker/src/server.ts` | `/health` answers before the `WORKER_SECRET` check | the worker healthcheck no longer 401s and restart-loops |
| `next-sitemap.config.js` | accepts `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | the sitemap used a hard-coded anon key instead of the configured one |
| `scripts/diagnose-coolify.sh` | **new** one-shot collector | the commands in this document, runnable in one go |
| `scripts/coolify-heavy-crons.mjs` | **new** Coolify API tool | disables the 300-second cron routes on the web app without clicking through the UI |
| `scripts/fix-coolify-host.sh` | **new** host fixer | swap, OOM history, MTU, disk and container health in one idempotent command |
| `scripts/coolify-harden-web.mjs` | **new** Coolify API tool | applies the heap cap, memory limit and `/api/health` healthcheck to the app — the protections above that a Railpack build never receives (`--dockerfile` switches the build pack to `Dockerfile.web`, `--canonical-apex` sets `redirect: non-www`, `--worker` also caps the worker) |
| `scripts/site-watchdog.sh` + `.github/workflows/site-watchdog.yml` | **new** off-VPS probe | every 10 min: probes `/api/health` on both domains, restarts the web app through the Coolify API after two failures (never during a deploy), records `[site-watchdog]` issues. On GitHub with secrets set (verified run); edits need `git add -f` + a `workflow`-scoped token |

## Verify after redeploying

```bash
curl -s https://stembird.com/api/health              # {"ok":true,...} and fast
curl -o /dev/null -s -w '%{http_code} %{time_total}s\n' https://stembird.com/
docker inspect <web-container> --format '{{.RestartCount}} {{.State.Health.Status}}'
```

Expect `healthy`, `restarts=0`, and TTFB under ~1 s for cached pages.

## Cutover checklist (do not skip)

1. Web container healthy through its Coolify hostname **before** touching DNS.
2. Heavy crons only on the worker; light crons only on web — never both.
3. Swap enabled, memory limits set, `df -h /` comfortable.
4. HTTPS valid for both `stembird.com` and `www.stembird.com`.
5. Supabase → Authentication → URL configuration: add
   `https://stembird.com/**` to redirect URLs (otherwise login loops).
6. Warm the cache, then watch `/api/health` and `docker stats` for 30 minutes with
   real traffic.
7. Only then remove the Vercel project (keep the DNS records until you are sure).


