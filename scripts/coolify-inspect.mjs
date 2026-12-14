/**
 * Read-only Coolify inspection for the StemBird apps: env keys (values
 * redacted except SCRAPER_USER_ID) and scheduled tasks.
 *
 *   set COOLIFY_URL=https://coolify.stembird.com
 *   set COOLIFY_TOKEN=...
 *   node scripts/coolify-inspect.mjs [appUuid ...]
 */
import fs from 'node:fs';

const BASE = `${(process.env.COOLIFY_URL || '').replace(/\/+$/, '')}/api/v1`;
const TOKEN = process.env.COOLIFY_TOKEN;
const ids = process.argv.slice(2);
const out = [];

async function api(path) {
  const res = await fetch(`${BASE}${path}`, {
    headers: { Authorization: `Bearer ${TOKEN}`, Accept: 'application/json' },
    signal: AbortSignal.timeout(30_000),
  });
  const text = await res.text();
  let body;
  try {
    body = text ? JSON.parse(text) : null;
  } catch {
    body = text;
  }
  return { ok: res.ok, status: res.status, body };
}

async function main() {
  let targets = ids;
  if (targets.length === 0) {
    const apps = await api('/applications');
    targets = (Array.isArray(apps.body) ? apps.body : []).map((a) => a.uuid);
  }
  for (const id of targets) {
    out.push(`=== APP ${id}`);
    const app = await api(`/applications/${id}`);
    if (app.ok && app.body) {
      out.push(`  name=${app.body.name} status=${app.body.status} build=${app.body.build_pack}`);
    }
    const envs = await api(`/applications/${id}/envs`);
    out.push(`  ENVS (${envs.status})`);
    for (const e of Array.isArray(envs.body) ? envs.body : []) {
      const v = e.value == null ? '' : String(e.value);
      const shown =
        e.key === 'SCRAPER_USER_ID' || e.key === 'WORKER_CRON_DISCOVER' || e.key === 'WORKER_CRON_PROCESS' || e.key === 'WORKER_CRON_SOCIAL'
          ? v
          : v
            ? `[${v.length} chars]`
            : '(empty)';
      out.push(`    ${e.uuid} ${e.key}=${shown}`);
    }
    const tasks = await api(`/applications/${id}/scheduled-tasks`);
    out.push(`  TASKS (${tasks.status})`);
    const list = Array.isArray(tasks.body) ? tasks.body : [];
    if (list.length === 0) out.push('    (none)');
    for (const t of list) {
      out.push(
        `    ${t.uuid} enabled=${t.enabled} name=${t.name} frequency="${t.frequency}" timeout=${t.timeout} container=${t.container || ''} command=${t.command}`
      );
    }
  }
  fs.writeFileSync('coolify-inspect.txt', out.join('\n') + '\n', 'utf8');
  console.log(out.join('\n'));
}

main().catch((e) => {
  fs.writeFileSync('coolify-inspect.txt', `FATAL: ${e.message}\n`, 'utf8');
  console.error(e.message);
  process.exit(1);
});
