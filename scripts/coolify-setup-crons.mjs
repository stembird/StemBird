/**
 * Restores SCRAPER_USER_ID on the web app, creates the Coolify scheduled tasks
 * that drive the worker one-shot jobs (discover, process, social/Buffer), and
 * disables the worker's in-process node-cron so nothing runs twice.
 *
 * Also raises WORKER_PROCESS_BATCH on the worker (default 50 per run) so the
 * process task drains the scrape_queue backlog faster than the code default 10.
 *
 * Idempotent: existing matching env/task is updated in place instead of being
 * duplicated. Needs COOLIFY_URL and COOLIFY_TOKEN.
 *
 *   node scripts/coolify-setup-crons.mjs            # dry run (prints plan)
 *   node scripts/coolify-setup-crons.mjs --apply    # apply changes
 *
 * Override targets with WEB_APP / WORKER_APP / SCRAPER_USER / PROCESS_BATCH.
 */
import fs from 'node:fs';

const BASE = `${(process.env.COOLIFY_URL || '').replace(/\/+$/, '')}/api/v1`;
const TOKEN = process.env.COOLIFY_TOKEN;
const APPLY = process.argv.includes('--apply');

const WEB_APP = process.env.WEB_APP || 'zccbb6nfb1dja3hm5qvcudma';
const WORKER_APP = process.env.WORKER_APP || '3armwyhransp00s93zoyp533';
const SCRAPER_USER_ID = process.env.SCRAPER_USER || 'e14cd623-bdad-49a8-a0c7-497bfbbb096e';
// 50 items per daily process run (code default is 10). The run still stops at
// WORKER_PROCESS_BUDGET_MS, so a bigger batch cannot overrun the task timeout.
const PROCESS_BATCH = process.env.PROCESS_BATCH || '50';

// Matches the schedules the worker originally ran inside node-cron
// (05:00 discover, 05:30 process, 06:30 social UTC = 08:00 / 08:30 / 09:30 EAT).
export const TASKS = [
  {
    name: 'Discover jobs',
    command: 'npm run worker:discover',
    frequency: '0 5 * * *',
    timeout: 900,
  },
  {
    name: 'Process jobs',
    command: 'npm run worker:process',
    frequency: '30 5 * * *',
    timeout: 900,
  },
  {
    name: 'Social auto-queue (Buffer)',
    command: 'npm run worker:social',
    frequency: '30 6 * * *',
    timeout: 600,
  },
];

const out = [];
const log = (s = '') => out.push(s);

async function api(path, init = {}) {
  const res = await fetch(`${BASE}${path}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${TOKEN}`,
      Accept: 'application/json',
      ...(init.body ? { 'Content-Type': 'application/json' } : {}),
    },
    signal: AbortSignal.timeout(60_000),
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
  fs.writeFileSync('coolify-setup-crons.txt', out.join('\n') + '\n', 'utf8');
}

async function ensureScraperUserId() {
  log(`=== Env SCRAPER_USER_ID on web app ${WEB_APP}`);
  const envs = await api(`/applications/${WEB_APP}/envs`);
  if (!envs.ok) {
    log(`  GET envs failed: ${envs.status} ${envs.text.slice(0, 200)}`);
    return false;
  }
  const list = Array.isArray(envs.body) ? envs.body : [];
  const existing = list.filter((e) => e.key === 'SCRAPER_USER_ID');
  log(`  existing SCRAPER_USER_ID entries: ${existing.length}`);

  if (existing.length > 0 && existing.every((e) => e.value === SCRAPER_USER_ID)) {
    log('  already set to the expected value — no change');
    return true;
  }
  if (!APPLY) {
    log(`  WOULD ${existing.length ? 'update' : 'create'} SCRAPER_USER_ID=${SCRAPER_USER_ID}`);
    return true;
  }

  const res = existing.length > 0
    ? await api(`/applications/${WEB_APP}/envs`, {
        method: 'PATCH',
        body: JSON.stringify({ key: 'SCRAPER_USER_ID', value: SCRAPER_USER_ID, is_preview: false }),
      })
    : await api(`/applications/${WEB_APP}/envs`, {
        method: 'POST',
        body: JSON.stringify({ key: 'SCRAPER_USER_ID', value: SCRAPER_USER_ID, is_preview: false }),
      });
  log(`  ${existing.length ? 'PATCH' : 'POST'} -> ${res.status} ${res.text.slice(0, 240)}`);
  return res.ok;
}

async function ensureWorkerTasks() {
  log('');
  log(`=== Scheduled tasks on worker app ${WORKER_APP}`);
  const current = await api(`/applications/${WORKER_APP}/scheduled-tasks`);
  if (!current.ok) {
    log(`  GET scheduled-tasks failed: ${current.status} ${current.text.slice(0, 200)}`);
    return false;
  }
  const existing = Array.isArray(current.body) ? current.body : [];
  log(`  existing tasks: ${existing.length}`);

  let ok = true;
  for (const task of TASKS) {
    const match = existing.find((t) => t.name === task.name);
    const body = {
      name: task.name,
      command: task.command,
      frequency: task.frequency,
      timeout: task.timeout,
      enabled: true,
      use_shell: true,
    };
    if (match) {
      log(`  [update] ${task.name} (${match.uuid}) -> "${task.frequency}" ${task.command}`);
      if (APPLY) {
        const res = await api(`/applications/${WORKER_APP}/scheduled-tasks/${match.uuid}`, {
          method: 'PATCH',
          body: JSON.stringify(body),
        });
        log(`    PATCH -> ${res.status} ${res.text.slice(0, 200)}`);
        if (!res.ok) ok = false;
      }
    } else {
      log(`  [create] ${task.name} -> "${task.frequency}" ${task.command}`);
      if (APPLY) {
        const res = await api(`/applications/${WORKER_APP}/scheduled-tasks`, {
          method: 'POST',
          body: JSON.stringify(body),
        });
        log(`    POST -> ${res.status} ${res.text.slice(0, 200)}`);
        if (!res.ok) ok = false;
      }
    }
  }
  return ok;
}

async function ensureWorkerSchedulerDisabled() {
  log('');
  log(`=== Env WORKER_SCHEDULER_ENABLED=false on worker app ${WORKER_APP}`);
  const envs = await api(`/applications/${WORKER_APP}/envs`);
  if (!envs.ok) {
    log(`  GET envs failed: ${envs.status} ${envs.text.slice(0, 200)}`);
    return false;
  }
  const list = Array.isArray(envs.body) ? envs.body : [];
  const existing = list.filter((e) => e.key === 'WORKER_SCHEDULER_ENABLED');
  log(`  existing WORKER_SCHEDULER_ENABLED entries: ${existing.length}`);

  if (existing.length > 0 && existing.every((e) => e.value === 'false')) {
    log('  already false — no change');
    return true;
  }
  if (!APPLY) {
    log(`  WOULD ${existing.length ? 'update' : 'create'} WORKER_SCHEDULER_ENABLED=false`);
    return true;
  }
  const res = existing.length > 0
    ? await api(`/applications/${WORKER_APP}/envs`, {
        method: 'PATCH',
        body: JSON.stringify({ key: 'WORKER_SCHEDULER_ENABLED', value: 'false', is_preview: false }),
      })
    : await api(`/applications/${WORKER_APP}/envs`, {
        method: 'POST',
        body: JSON.stringify({ key: 'WORKER_SCHEDULER_ENABLED', value: 'false', is_preview: false }),
      });
  log(`  ${existing.length ? 'PATCH' : 'POST'} -> ${res.status} ${res.text.slice(0, 240)}`);
  return res.ok;
}

async function ensureWorkerProcessBatch() {
  log('');
  log(`=== Env WORKER_PROCESS_BATCH=${PROCESS_BATCH} on worker app ${WORKER_APP}`);
  const envs = await api(`/applications/${WORKER_APP}/envs`);
  if (!envs.ok) {
    log(`  GET envs failed: ${envs.status} ${envs.text.slice(0, 200)}`);
    return false;
  }
  const list = Array.isArray(envs.body) ? envs.body : [];
  const existing = list.filter((e) => e.key === 'WORKER_PROCESS_BATCH');
  log(`  existing WORKER_PROCESS_BATCH entries: ${existing.length}`);

  if (existing.length > 0 && existing.every((e) => e.value === PROCESS_BATCH)) {
    log(`  already ${PROCESS_BATCH} — no change`);
    return true;
  }
  if (!APPLY) {
    log(`  WOULD ${existing.length ? 'update' : 'create'} WORKER_PROCESS_BATCH=${PROCESS_BATCH}`);
    return true;
  }
  const res = existing.length > 0
    ? await api(`/applications/${WORKER_APP}/envs`, {
        method: 'PATCH',
        body: JSON.stringify({ key: 'WORKER_PROCESS_BATCH', value: PROCESS_BATCH, is_preview: false }),
      })
    : await api(`/applications/${WORKER_APP}/envs`, {
        method: 'POST',
        body: JSON.stringify({ key: 'WORKER_PROCESS_BATCH', value: PROCESS_BATCH, is_preview: false }),
      });
  log(`  ${existing.length ? 'PATCH' : 'POST'} -> ${res.status} ${res.text.slice(0, 240)}`);
  return res.ok;
}

async function clearWorkerStartCommand() {
  log('');
  log(`=== Worker start_command cleanup (Dockerfile CMD owns it) app ${WORKER_APP}`);
  const app = await api(`/applications/${WORKER_APP}`);
  if (!app.ok) {
    log(`  GET application failed: ${app.status} ${app.text.slice(0, 200)}`);
    return false;
  }
  const current = app.body?.start_command;
  log(`  current: ${current || '(unset)'}`);
  if (!current) {
    log('  already unset — no change');
    return true;
  }
  if (!APPLY) {
    log('  WOULD clear start_command');
    return true;
  }
  const res = await api(`/applications/${WORKER_APP}`, {
    method: 'PATCH',
    body: JSON.stringify({ start_command: null }),
  });
  log(`  PATCH -> ${res.status} ${res.text.slice(0, 240)}`);
  return res.ok;
}

async function main() {
  log(`mode: ${APPLY ? 'APPLY' : 'DRY RUN'}`);
  log(`COOLIFY_URL=${process.env.COOLIFY_URL}`);
  log('');
  const a = await ensureScraperUserId();
  const b = await ensureWorkerTasks();
  const c = await ensureWorkerSchedulerDisabled();
  const e = await ensureWorkerProcessBatch();
  const d = await clearWorkerStartCommand();
  log('');
  log(`RESULT web_env=${a} tasks=${b} scheduler_env=${c} process_batch=${e} start_command=${d}`);
}

main()
  .catch((e) => {
    log(`FATAL: ${e.message}`);
  })
  .finally(() => {
    write();
    console.log(out.join('\n'));
  });
