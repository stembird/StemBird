/**
 * Read-only Coolify inventory dump. Writes `coolify-report.txt` in the repo so
 * the result survives flaky terminal capture.
 *
 *   set COOLIFY_URL=https://coolify.example.com
 *   set COOLIFY_TOKEN=1|...
 *   node scripts/coolify-report.mjs
 */
import fs from 'node:fs';

const BASE = `${(process.env.COOLIFY_URL || '').replace(/\/+$/, '')}/api/v1`;
const TOKEN = process.env.COOLIFY_TOKEN;
const OUT = 'coolify-report.txt';

const out = [];
const log = (s = '') => out.push(s);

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
  if (!res.ok) throw new Error(`${path} -> ${res.status}: ${text.slice(0, 300)}`);
  return body;
}

function write() {
  fs.writeFileSync(OUT, out.join('\n') + '\n', 'utf8');
}

try {
  log(`COOLIFY_URL=${process.env.COOLIFY_URL}`);
  log(`token id=${(TOKEN || '').split('|')[0]} (secret redacted)`);
  log('');

  const apps = await api('/applications');
  const list = Array.isArray(apps) ? apps : [];
  log(`APPLICATIONS (${list.length})`);

  for (const a of list) {
    log('');
    log(`== ${a.name} [${a.uuid}]`);
    log(`   fqdn      : ${a.fqdn || '-'}`);
    log(`   status    : ${a.status || '-'}`);
    log(`   build_pack: ${a.build_pack || '-'}`);
    log(`   git       : ${a.git_repository || '-'} @ ${a.git_branch || '-'}`);

    try {
      const detail = await api(`/applications/${a.uuid}`);
      log(`   ports     : exposes=${detail.ports_exposes || '-'} mappings=${detail.ports_mappings || '-'}`);
      log(`   health    : ${detail.health_check_enabled ? 'on' : 'off'} ${detail.health_check_path || ''}`);
      log(`   limits    : ${detail.limits_memory || '-'} mem / ${detail.limits_cpus || '-'} cpu`);
      log(`   compose   : ${detail.docker_compose_location || '-'} (custom=${detail.dockerfile_location || '-'})`);
    } catch (e) {
      log(`   (detail failed: ${e.message})`);
    }

    try {
      const tasks = await api(`/applications/${a.uuid}/scheduled-tasks`);
      const t = Array.isArray(tasks) ? tasks : [];
      log(`   SCHEDULED TASKS (${t.length})`);
      if (t.length === 0) log('     (none)');
      for (const k of t) {
        const cmd = (k.command || '').replace(/\s+/g, ' ').slice(0, 120);
        log(`     [${k.enabled === false ? 'off' : ' ON'}] ${k.uuid}`);
        log(`        name     : ${k.name}`);
        log(`        frequency: ${k.frequency}  timeout=${k.timeout}s`);
        log(`        command  : ${cmd}`);
      }
    } catch (e) {
      log(`   (scheduled tasks failed: ${e.message})`);
    }
  }

  write();
  console.log(`wrote ${OUT}`);
} catch (error) {
  log(`FATAL: ${error.message}`);
  write();
  console.log(`wrote ${OUT} (with error)`);
}
