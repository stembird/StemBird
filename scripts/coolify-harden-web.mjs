#!/usr/bin/env node
/**
 * Applies the repo's runtime protections to the Coolify web application.
 *
 * The production web app is still built by Railpack (`next start`), not
 * `Dockerfile.web` (see MIGRATION_STATUS.md + coolify-report.txt), so the
 * memory limit, V8 heap cap and `/api/health` healthcheck declared in this repo
 * never reached it: `limits: 0 mem`, no NODE_OPTIONS, healthcheck on
 * /robots.txt. A container without a limit is what the kernel OOM-kills on a
 * 4 GB VPS when the worker scrapes, and a stopped container is what Traefik
 * reports as 503 "This site is not available at the moment" (cause F in
 * COOLIFY_TROUBLESHOOTING.md).
 *
 * Dry run by default: prints current vs wanted and changes nothing.
 *
 *   set COOLIFY_URL=https://coolify.stembird.com
 *   set COOLIFY_TOKEN=1|abcdef...
 *   node scripts/coolify-harden-web.mjs                      # show the plan
 *   node scripts/coolify-harden-web.mjs --apply              # PATCH limits + healthcheck + NODE_OPTIONS
 *   node scripts/coolify-harden-web.mjs --apply --worker     # ...and cap the worker too
 *   node scripts/coolify-harden-web.mjs --apply --dockerfile --deploy
 *
 * Options:
 *   --apply           actually PATCH the application (default: dry run)
 *   --dockerfile      switch the build pack to /Dockerfile.web and clear the
 *                     Railpack start_command (applies on the next build)
 *   --canonical-apex  set redirect: non-www (www.stembird.com -> stembird.com)
 *   --worker          also cap the worker (limits_memory only)
 *   --worker-healthcheck  also enable the /health probe on the worker (needs
 *                     WORKER_HTTP_PORT=3001 on the worker; otherwise the check
 *                     can never pass)
 *   --deploy          queue a redeploy of the web app after applying
 *   --verify          probe https://stembird.com/api/health at the end
 *
 * Override targets/values with WEB_APP / WORKER_APP / LIMITS_MEMORY / WORKER_MEMORY.
 */
import fs from 'node:fs';

const BASE = `${(process.env.COOLIFY_URL || '').replace(/\/+$/, '')}/api/v1`;
const TOKEN = process.env.COOLIFY_TOKEN;

const args = process.argv.slice(2);
const flag = (name) => args.includes(name);

const APPLY = flag('--apply');
const USE_DOCKERFILE = flag('--dockerfile');
const CANONICAL_APEX = flag('--canonical-apex');
const INCLUDE_WORKER = flag('--worker');
const WORKER_HEALTHCHECK = flag('--worker-healthcheck');
const DEPLOY_AFTER = flag('--deploy');
const VERIFY = flag('--verify');

const WEB_APP = process.env.WEB_APP || 'zccbb6nfb1dja3hm5qvcudma';
const WORKER_APP = process.env.WORKER_APP || '3armwyhransp00s93zoyp533';
// Docker size suffixes (compose mem_limit). Must stay above the heap cap:
// web heap 1024m < 1536m limit, worker heap 1536m < 2048m limit.
const LIMITS_MEMORY = process.env.LIMITS_MEMORY || '1536m';
const WORKER_MEMORY = process.env.WORKER_MEMORY || '2048m';
const HEAP_CAP = '1024';

const HEALTH_WEB = {
  health_check_enabled: true,
  health_check_path: '/api/health',
  health_check_method: 'GET',
  health_check_return_code: 200,
  health_check_scheme: 'http',
  health_check_interval: 30,
  health_check_timeout: 10,
  health_check_retries: 3,
  health_check_start_period: 90,
};

const HEALTH_WORKER = {
  health_check_enabled: true,
  health_check_path: '/health',
  health_check_port: '3001',
  health_check_method: 'GET',
  health_check_return_code: 200,
  health_check_scheme: 'http',
  health_check_interval: 60,
  health_check_timeout: 10,
  health_check_retries: 3,
  health_check_start_period: 45,
};

const out = [];
const log = (s = '') => out.push(String(s));

if (!process.env.COOLIFY_URL || !TOKEN) {
  log('Missing COOLIFY_URL and/or COOLIFY_TOKEN.');
  log('Create a token in Coolify: Keys & Tokens -> API tokens (write access to');
  log('the project), and keep Settings -> Advanced -> API access enabled.');
  finish(1);
}

async function api(path, init = {}) {
  const res = await fetch(`${BASE}${path}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${TOKEN}`,
      Accept: 'application/json',
      ...(init.body ? { 'Content-Type': 'application/json' } : {}),
    },
    signal: AbortSignal.timeout(30_000),
  });
  const text = await res.text();
  let body;
  try {
    body = text ? JSON.parse(text) : null;
  } catch {
    body = text;
  }
  return { ok: res.ok, status: res.status, body, text };
}

function write() {
  fs.writeFileSync('coolify-harden-web.txt', out.join('\n') + '\n', 'utf8');
}

function finish(code = 0) {
  write();
  console.log(out.join('\n'));
  process.exit(code);
}

/** Only send fields that differ, so a second run is a no-op. */
function diff(current, wanted) {
  const norm = (v) => (v === null || v === undefined ? '' : String(v));
  const patch = {};
  for (const [key, value] of Object.entries(wanted)) {
    const have = current?.[key];
    const same =
      typeof value === 'boolean'
        ? Boolean(have) === value
        : norm(have) === norm(value);
    if (same) log(`    = ${key}: ${JSON.stringify(have ?? null)}`);
    else {
      log(`    ~ ${key}: ${JSON.stringify(have ?? null)} -> ${JSON.stringify(value ?? null)}`);
      patch[key] = value;
    }
  }
  return patch;
}

async function patchApplication(uuid, label, wanted) {
  log('');
  log(`=== ${label} (${uuid})`);
  const app = await api(`/applications/${uuid}`);
  if (!app.ok) {
    log(`  GET /applications/${uuid} -> ${app.status} ${app.text.slice(0, 200)}`);
    return false;
  }
  const patch = diff(app.body, wanted);
  if (Object.keys(patch).length === 0) {
    log('  already hardened — no change');
    return true;
  }
  if (!APPLY) {
    log('  WOULD PATCH the fields marked ~ above');
    return true;
  }
  const res = await api(`/applications/${uuid}`, {
    method: 'PATCH',
    body: JSON.stringify(patch),
  });
  log(`  PATCH -> ${res.status} ${res.text.slice(0, 240)}`);
  return res.ok;
}

async function ensureEnv(uuid, label, key, value) {
  log('');
  log(`=== env ${key}=${value} on ${label} (${uuid})`);
  const envs = await api(`/applications/${uuid}/envs`);
  if (!envs.ok) {
    log(`  GET envs -> ${envs.status} ${envs.text.slice(0, 200)}`);
    return false;
  }
  const list = Array.isArray(envs.body) ? envs.body : [];
  const existing = list.filter((e) => e.key === key);
  log(`  existing entries: ${existing.length}`);
  if (existing.length > 0 && existing.every((e) => e.value === value)) {
    log('  already set — no change');
    return true;
  }
  if (!APPLY) {
    log(`  WOULD ${existing.length ? 'update' : 'create'} ${key}=${value}`);
    return true;
  }
  const res = await api(`/applications/${uuid}/envs`, {
    method: existing.length > 0 ? 'PATCH' : 'POST',
    body: JSON.stringify({ key, value, is_buildtime: false, is_preview: false }),
  });
  log(`  ${existing.length ? 'PATCH' : 'POST'} -> ${res.status} ${res.text.slice(0, 240)}`);
  return res.ok;
}

async function main() {
  log(`mode: ${APPLY ? 'APPLY' : 'DRY RUN'}`);
  log(`COOLIFY_URL=${process.env.COOLIFY_URL}`);
  log(`options: ${args.filter((a) => a.startsWith('--')).join(' ') || '(none)'}`);

  const webWanted = { ...HEALTH_WEB, limits_memory: LIMITS_MEMORY };
  if (USE_DOCKERFILE) {
    webWanted.build_pack = 'dockerfile';
    webWanted.dockerfile_location = '/Dockerfile.web';
    webWanted.ports_exposes = '3000';
    // Dockerfile.web's CMD (`node server.js`) must own the start command; a
    // Railpack start_command would override it. Same PATCH shape as
    // scripts/coolify-setup-crons.mjs clearWorkerStartCommand().
    webWanted.start_command = null;
  }
  if (CANONICAL_APEX) {
    webWanted.redirect = 'non-www';
  }

  const webOk = await patchApplication(WEB_APP, 'web application', webWanted);
  const envOk = await ensureEnv(
    WEB_APP,
    'web application',
    'NODE_OPTIONS',
    `--max-old-space-size=${HEAP_CAP}`
  );

  let workerOk = true;
  if (INCLUDE_WORKER) {
    // The worker has no HTTP listener unless WORKER_HTTP_PORT is set (its log
    // says "WORKER_HTTP_PORT not set — HTTP trigger disabled"), so /health on
    // :3001 is only a valid healthcheck when that env is present. Default to
    // the memory limit alone; --worker-healthcheck opts into the probe.
    const wanted = WORKER_HEALTHCHECK
      ? { ...HEALTH_WORKER, limits_memory: WORKER_MEMORY }
      : { limits_memory: WORKER_MEMORY };
    workerOk = await patchApplication(WORKER_APP, 'worker application', wanted);
  }

  log('');
  log(`RESULT web=${webOk} env=${envOk}${INCLUDE_WORKER ? ` worker=${workerOk}` : ''}`);

  if (!APPLY) {
    log('');
    log('Dry run. Re-run with --apply to change anything.');
  } else {
    log('');
    log('Applied. Limits and healthchecks take effect on the next container start:');
    log('  Coolify -> project -> stem-bird:main -> Restart (or add --deploy to queue one).');
  }

  if (DEPLOY_AFTER) {
    if (!APPLY) {
      log('');
      log('--deploy ignored in dry-run mode.');
    } else {
      const queued = await api(`/deploy?uuid=${encodeURIComponent(WEB_APP)}&force=false`, {
        method: 'POST',
      });
      log('');
      log(`Redeploy queued -> ${queued.status} ${queued.text.slice(0, 300)}`);
    }
  }

  if (VERIFY) {
    log('');
    log('Probing https://stembird.com ...');
    for (const path of ['/api/health', '/']) {
      const started = Date.now();
      try {
        const res = await fetch(`https://stembird.com${path}`, {
          signal: AbortSignal.timeout(45_000),
        });
        log(`  ${path} -> ${res.status} in ${Date.now() - started} ms`);
      } catch (error) {
        log(`  ${path} -> FAILED after ${Date.now() - started} ms (${error.message})`);
      }
    }
  }
}

main()
  .catch((error) => log(`FATAL: ${error.message}`))
  .finally(() => finish(0));
