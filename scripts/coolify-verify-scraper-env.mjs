/**
 * Verifies SCRAPER_USER_ID is present in the running web container by queueing
 * a one-off scheduled task (`printenv SCRAPER_USER_ID`), reading its execution
 * output, then deleting the temporary task. Needs COOLIFY_URL + COOLIFY_TOKEN.
 *
 *   node scripts/coolify-verify-scraper-env.mjs [appUuid]
 */
import fs from 'node:fs';

const BASE = `${(process.env.COOLIFY_URL || '').replace(/\/+$/, '')}/api/v1`;
const TOKEN = process.env.COOLIFY_TOKEN;
const APP = process.argv[2] || 'zccbb6nfb1dja3hm5qvcudma';
const OUT = 'coolify-verify-env.txt';
const out = [];
const log = (s = '') => out.push(String(s));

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

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function main() {
  const created = await api(`/applications/${APP}/scheduled-tasks`, {
    method: 'POST',
    body: JSON.stringify({
      name: '__verify_scraper_env',
      // Emit only PRESENT/MISSING so Coolify's secret redaction cannot mask it.
      command: 'if [ -n "$SCRAPER_USER_ID" ]; then echo SCRAPER_USER_ID_PRESENT; else echo SCRAPER_USER_ID_MISSING; fi',
      frequency: '0 0 1 1 *',
      timeout: 30,
      enabled: false,
      use_shell: true,
    }),
  });
  log(`create temp task -> ${created.status} ${created.text.slice(0, 200)}`);
  const taskUuid = created.body?.uuid;
  if (!taskUuid) return;

  try {
    const exec = await api(`/applications/${APP}/scheduled-tasks/${taskUuid}/execute`, { method: 'POST' });
    log(`execute -> ${exec.status} ${exec.text.slice(0, 200)}`);
    for (let i = 0; i < 15; i++) {
      await sleep(2000);
      const runs = await api(`/applications/${APP}/scheduled-tasks/${taskUuid}/executions`);
      const list = Array.isArray(runs.body) ? runs.body : [];
      const latest = list[0];
      if (latest && latest.status && latest.status !== 'running') {
        log(`executions: ${list.length}`);
        log(JSON.stringify(list.slice(0, 3), null, 2).slice(0, 2500));
        return;
      }
    }
    log('no executions recorded after 30s');
  } finally {
    const del = await api(`/applications/${APP}/scheduled-tasks/${taskUuid}`, { method: 'DELETE' });
    log(`delete temp task -> ${del.status}`);
  }
}

main()
  .catch((e) => log(`FATAL: ${e.message}`))
  .finally(() => {
    fs.writeFileSync(OUT, out.join('\n') + '\n', 'utf8');
    console.log(out.join('\n'));
  });
