#!/usr/bin/env bash
# ============================================================
# StemBird — site watchdog: probe /api/health and revive the web app
#
# Must run from somewhere OTHER than the VPS — if the VPS is the thing that
# died, a watchdog on it dies too. `.github/workflows/site-watchdog.yml` calls
# this on a schedule; it can also run from cron on another host:
#
#   COOLIFY_URL=https://coolify.stembird.com COOLIFY_TOKEN=1|... \
#     bash scripts/site-watchdog.sh
#
# What it does:
#   1. probes https://stembird.com/api/health and https://www.stembird.com/api/health
#   2. apex answers 200 but www does not -> record it, do NOT restart (a restart
#      cannot fix a domain binding)
#   3. apex fails twice -> POST /applications/<uuid>/restart through the Coolify
#      API (skipped while a deployment is in flight), then poll for recovery
#   4. records the outcome as a GitHub issue when `gh` and GITHUB_REPOSITORY are
#      available (the Actions workflow), otherwise prints it
#
# Exit codes: 0 = healthy / recovered / reported-only, 1 = still down.
# A Coolify 503 "This site is not available at the moment" means the proxy has no
# live container — see cause F in COOLIFY_TROUBLESHOOTING.md.
# ============================================================
set -uo pipefail

WEB_APP="${WEB_APP:-zccbb6nfb1dja3hm5qvcudma}"
APEX="${APEX:-stembird.com}"
WWW="${WWW:-www.stembird.com}"
ISSUE_TITLE='[site-watchdog] stembird.com is down'

probe() {  # $1 = host -> prints the HTTP status code (000 on failure)
  curl -s -m 15 -o /dev/null -w '%{http_code}' "https://$1/api/health" 2>/dev/null || true
}

record_issue() {  # $1 = markdown body
  if ! command -v gh >/dev/null 2>&1 || [ -z "${GITHUB_REPOSITORY:-}" ]; then
    echo "NOTE (no gh / not in Actions, issue not recorded): $1"
    return 0
  fi
  local body="$1" number
  number=$(gh issue list --state open --search "$ISSUE_TITLE in:title" \
    --json number --jq '.[0].number // empty' 2>/dev/null || true)
  if [ -n "$number" ]; then
    gh issue comment "$number" --body "$body" || true
  else
    gh issue create --title "$ISSUE_TITLE" --body "$body" || true
  fi
}

apex=$(probe "$APEX")
www=$(probe "$WWW")
echo "apex $APEX -> $apex | www $WWW -> $www"

if [ "$apex" = "200" ] && [ "$www" = "200" ]; then
  echo "Site healthy."
  exit 0
fi

# Apex up but www down is a domain/proxy binding problem, not a dead
# container — restarting will not fix it, so only report it.
if [ "$apex" = "200" ]; then
  echo "::warning::$WWW returned $www while $APEX is 200 — check the www domain binding in Coolify."
  record_issue "$(date -u +%FT%TZ): \`https://$WWW/api/health\` returned \`$www\` while \`https://$APEX/api/health\` returned 200. The container is up; check the Domains tab and \`node scripts/coolify-harden-web.mjs --canonical-apex\`."
  exit 0
fi

echo "Apex down ($apex). Re-probing once before touching anything..."
sleep "${RECHECK_SECONDS:-20}"
apex=$(probe "$APEX")
if [ "$apex" = "200" ]; then
  echo "Recovered on its own (a short deploy window looks like this)."
  exit 0
fi

if [ -z "${COOLIFY_URL:-}" ] || [ -z "${COOLIFY_TOKEN:-}" ]; then
  echo "::error::Site is down and COOLIFY_URL/COOLIFY_TOKEN secrets are not set, so it cannot be restarted."
  record_issue "$(date -u +%FT%TZ): \`https://$APEX/api/health\` returned \`$apex\` twice. The watchdog has no COOLIFY_URL/COOLIFY_TOKEN secret, so it could not restart the app. Restart \`stem-bird:main\` in Coolify."
  exit 1
fi

# Never fight an in-flight deployment: Coolify removes the old container before
# the new one is healthy, and a restart now would cancel the deploy that is
# trying to come up.
api="$COOLIFY_URL/api/v1"
auth="Authorization: Bearer $COOLIFY_TOKEN"
deploying=$(curl -s -m 20 -H "$auth" -H 'Accept: application/json' \
  "$api/deployments/applications/$WEB_APP?take=5" \
  | jq -r '[.deployments[]? | select(.status == "in_progress" or .status == "queued")] | length' 2>/dev/null || echo 0)
if [ "${deploying:-0}" != "0" ]; then
  echo "::warning::A deployment is in progress — skipping the restart so it is not cancelled."
  record_issue "$(date -u +%FT%TZ): \`https://$APEX/api/health\` returned \`$apex\`, but a Coolify deployment is in progress (503 during the container swap). The watchdog left it alone; if it is still down after the deploy finishes, the next run will restart it."
  exit 1
fi

echo "Restarting application $WEB_APP through the Coolify API..."
restart=$(curl -s -m 60 -o /dev/null -w '%{http_code}' -X POST -H "$auth" \
  -H 'Accept: application/json' "$api/applications/$WEB_APP/restart" || true)
echo "POST /applications/$WEB_APP/restart -> $restart"

# Give the container time to boot, then poll for up to two minutes.
sleep "${BOOT_SECONDS:-45}"
for attempt in 1 2 3 4 5 6 7 8; do
  apex=$(probe "$APEX")
  echo "probe $attempt: $APEX -> $apex"
  if [ "$apex" = "200" ]; then
    echo "Site recovered after restart."
    record_issue "$(date -u +%FT%TZ): \`https://$APEX/api/health\` was down (Coolify error page) and the watchdog restarted application \`$WEB_APP\` (HTTP $restart). It answered 200 again after ~$((45 + (attempt - 1) * 15)) s. That is the 503/no-live-container path (cause F in COOLIFY_TROUBLESHOOTING.md): check \`node scripts/coolify-extra.mjs\` for a failed deploy and \`node scripts/coolify-harden-web.mjs\` for missing memory limits."
    exit 0
  fi
  sleep "${POLL_SECONDS:-15}"
done

echo "::error::Site is still down after a restart — the container is not coming up."
record_issue "$(date -u +%FT%TZ): \`https://$APEX/api/health\` is still returning \`$apex\` after the watchdog restarted application \`$WEB_APP\` (HTTP $restart). This is not a transient crash loop — read the container logs: \`node scripts/coolify-logs.mjs $WEB_APP 300\` and \`node scripts/coolify-extra.mjs $WEB_APP\`, then see cause F in COOLIFY_TROUBLESHOOTING.md."
exit 1
