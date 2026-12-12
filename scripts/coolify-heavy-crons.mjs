#!/usr/bin/env node
/**
 * Takes the heavy scrape/scholarship crons OFF the public web container.
 *
 * On Vercel each `/api/cron/*` call ran in its own throwaway lambda. On Coolify
 * it runs inside the same Node process that serves your pages. See
 * COOLIFY_TROUBLESHOOTING.md (cause A):
 *
 *   /api/cron/scrape-process   → maxDuration 300, budgetMs 270_000, parses PDFs
 *
 * Leaving those scheduled on the web application turns every visitor request
 * into a queue behind a multi-minute job, which is what produces the
 * "gateway timeout" 504.
 *
 * Dry run by default. It only *disables* tasks (reversible in the Coolify UI),
 * it never deletes them.
 *
 * Usage, from the repo on your machine (Node 18+):
 *
 *   set COOLIFY_URL=https://coolify.yourdomain.com
 *   set COOLIFY_TOKEN=1|abcdef...
 *   node scripts/coolify-heavy-crons.mjs                  # show what it would do
 *   node scripts/coolify-heavy-crons.mjs --apply          # disable the heavy ones
 *   node scripts/coolify-heavy-crons.mjs --apply --deploy # ...and redeploy the app
 *
 * Options:
 *   --apply           actually PATCH the tasks (default: dry run)
 *   --app <uuid>      target this application (otherwise auto-detected)
 *   --service <uuid>  target a Docker-Compose service instead of an application
 *   --deploy          trigger a redeploy after changing tasks
 *   --verify          probe https://stembird.com/api/health at the end
 */

const HEAVY_ROUTES = [
  '/api/cron/scrape-process',
  '/api/cron/scrape-discover',
  '/api/cron/scholarship-process',
  '/api/cron/scholarship-discover',
  '/api/cron/enrich-jobs',
  '/api/cron/enrich-career-tips',
];

const args = process.argv.slice(2);
const flag = (name) => args.includes(name);
const value = (name) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : undefined;
};

const apply = flag('--apply');
const deployAfter = flag('--deploy');
const verify = flag('--verify');
const targetService = value('--service');
const explicitApp = value('--app');

const rawUrl = process.env.COOLIFY_URL;
const token = process.env.COOLIFY_TOKEN;

if (!rawUrl || !token) {
  console.error(
    'Missing COOLIFY_URL and/or COOLIFY_TOKEN.\n' +
      'Create a token in Coolify: Keys & Tokens → API tokens → create (root or\n' +
      'write access to the project). On self-hosted Coolify also enable\n' +
      'Settings → Advanced → API access, and allowlist your IP if set.'
  );
  process.exit(1);
}

const BASE = `${rawUrl.replace(/\/+$/, '')}/api/v1`;

async function api(path, init = {}) {
  const res = await fetch(`${BASE}${path}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: 'application/json',
      ...(init.body ? { 'Content-Type': 'application/json' } : {}),
      ...(init.headers || {}),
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

  if (!res.ok) {
    const err = new Error(`${init.method || 'GET'} ${path} → ${res.status}: ${text.slice(0, 400)}`);
    err.status = res.status;
    throw err;
  }
  return body;
}

function heavyRouteFor(task) {
  const haystack = `${task.command || ''} ${task.name || ''}`;
  return HEAVY_ROUTES.find((route) => haystack.includes(route));
}

async function resolveTarget() {
  if (targetService) {
    return { kind: 'services', uuid: targetService, label: `service ${targetService}` };
  }
  if (explicitApp) {
    return { kind: 'applications', uuid: explicitApp, label: `application ${explicitApp}` };
  }

  const apps = await api('/applications');
  const list = Array.isArray(apps) ? apps : [];

  if (list.length === 0) {
    throw new Error('No applications visible to this token. Check the token project/access scope.');
  }

  console.log('Applications visible to this token:');
  for (const app of list) {
    console.log(`  ${app.uuid}  ${app.name || '(unnamed)'}  ${app.fqdn || ''}`);
  }

  const match =
    list.find((app) => /stembird/i.test(`${app.name || ''} ${app.fqdn || ''}`)) || list[0];

  console.log(`\nTargeting: ${match.name || match.uuid} (${match.fqdn || 'no domain'})`);
  return { kind: 'applications', uuid: match.uuid, label: match.name || match.uuid };
}

async function main() {
  const target = await resolveTarget();
  const tasks = await api(`/${target.kind}/${target.uuid}/scheduled-tasks`);
  const list = Array.isArray(tasks) ? tasks : [];

  if (list.length === 0) {
    console.log('\nNo scheduled tasks on this target — nothing to move. Nothing to do.');
    return;
  }

  console.log(`\nScheduled tasks on ${target.label}:`);
  const heavy = [];
  for (const task of list) {
    const route = heavyRouteFor(task);
    const verdict = route ? 'HEAVY -> belongs on the worker' : 'light -> fine on web';
    if (route && task.enabled !== false) heavy.push({ task, route });
    console.log(
      `  ${task.enabled === false ? '[disabled]' : '[enabled ]'} ${(task.frequency || '').padEnd(14)} ` +
        `${(task.name || task.uuid).slice(0, 44).padEnd(46)} ${route || ''} ${verdict}`
    );
  }

  if (heavy.length === 0) {
    console.log('\nNo enabled heavy route on the web app. Cause A is already ruled out.');
  } else {
    console.log(`\n${heavy.length} heavy task(s) are running inside the web container:`);
    for (const { task, route } of heavy) console.log(`  • ${route}  (${task.frequency})`);

    if (!apply) {
      console.log('\nDry run. Re-run with --apply to disable these.');
    } else {
      for (const { task, route } of heavy) {
        await api(`/${target.kind}/${target.uuid}/scheduled-tasks/${task.uuid}`, {
          method: 'PATCH',
          body: JSON.stringify({ enabled: false }),
        });
        console.log(`  disabled ${route}`);
      }
      console.log(
        "\nDone. Those jobs are now the worker service's responsibility\n" +
          '(WORKER_CRON_DISCOVER / WORKER_CRON_PROCESS). Re-enable them in the\n' +
          'Coolify UI only if the worker is not running.'
      );
    }
  }

  if (deployAfter) {
    if (target.kind !== 'applications') {
      console.log('\n--deploy only applies to applications, skipping.');
    } else {
      const queued = await api(`/deploy?uuid=${encodeURIComponent(target.uuid)}&force=false`, {
        method: 'POST',
      });
      console.log(`\nRedeploy queued: ${JSON.stringify(queued).slice(0, 300)}`);
    }
  }

  if (verify) {
    console.log('\nProbing https://stembird.com ...');
    for (const path of ['/api/health', '/']) {
      const started = Date.now();
      try {
        const res = await fetch(`https://stembird.com${path}`, {
          signal: AbortSignal.timeout(45_000),
          redirect: 'manual',
        });
        console.log(`  ${path} -> ${res.status} in ${Date.now() - started} ms`);
      } catch (error) {
        console.log(`  ${path} -> FAILED after ${Date.now() - started} ms (${error.message})`);
      }
    }
  }
}

main().catch((error) => {
  console.error(`\nFAILED: ${error.message}`);
  if (error.status === 401) {
    console.error('401 = bad/expired token, or API access is disabled on the instance.');
  }
  if (error.status === 403) {
    console.error('403 = token lacks write access to this project, or your IP is not allowlisted.');
  }
  if (error.status === 404) {
    console.error('404 = that uuid/path does not exist. Re-run without --app to auto-detect.');
  }
  process.exit(1);
});

