/**
 * Read-only extras: server resources + recent deployments.
 * Writes `coolify-extra.txt`. Needs COOLIFY_URL and COOLIFY_TOKEN.
 */
import fs from 'node:fs';

const BASE = `${(process.env.COOLIFY_URL || '').replace(/\/+$/, '')}/api/v1`;
const TOKEN = process.env.COOLIFY_TOKEN;
const APP_UUID = process.argv[2] || '';
const OUT = 'coolify-extra.txt';

const out = [];
const log = (s = '') => out.push(String(s));

async function get(path) {
  const res = await fetch(`${BASE}${path}`, {
    headers: { Authorization: `Bearer ${TOKEN}`, Accept: 'application/json' },
    signal: AbortSignal.timeout(30_000),
  });
  const text = await res.text();
  try {
    return { ok: res.ok, status: res.status, body: text ? JSON.parse(text) : null };
  } catch {
    return { ok: res.ok, status: res.status, body: text };
  }
}

async function main() {
  log('=== SERVERS');
  const servers = await get('/servers');
  if (!servers.ok) {
    log(`  GET /servers -> ${servers.status} ${JSON.stringify(servers.body).slice(0, 200)}`);
  } else {
    for (const s of servers.body || []) {
      log(`  ${s.name} [${s.uuid}] ip=${s.ip}`);
      const d = await get(`/servers/${s.uuid}`);
      if (d.ok && d.body) {
        const b = d.body;
        log(`    settings: ${JSON.stringify(b.settings || {}).slice(0, 400)}`);
      }
      const dom = await get(`/servers/${s.uuid}/domains`);
      if (dom.ok) log(`    domains: ${JSON.stringify(dom.body).slice(0, 300)}`);
      const res = await get(`/servers/${s.uuid}/resources`);
      if (res.ok) log(`    resources: ${JSON.stringify(res.body).slice(0, 600)}`);
      const val = await get(`/servers/${s.uuid}/validate`);
      if (val.ok) log(`    validate: ${JSON.stringify(val.body).slice(0, 300)}`);
    }
  }

  log('');
  log('=== DEPLOYMENTS (most recent first)');
  const dep = await get(`/deployments${APP_UUID ? `?uuid=${encodeURIComponent(APP_UUID)}` : ''}`);
  if (!dep.ok) {
    log(`  GET /deployments -> ${dep.status} ${JSON.stringify(dep.body).slice(0, 200)}`);
  } else {
    const list = dep.body?.deployments || dep.body || [];
    const arr = Array.isArray(list) ? list : [];
    log(`  count=${arr.length}`);
    for (const d of arr.slice(0, 12)) {
      log(
        `  ${d.created_at || ''} status=${d.status || '-'} finished=${d.finished_at || '-'} ` +
          `commit=${(d.commit || '').slice(0, 8)} uuid=${d.deployment_uuid || d.uuid || ''}`
      );
      if (d.message) log(`     msg: ${String(d.message).slice(0, 200)}`);
    }
  }

  fs.writeFileSync(OUT, out.join('\n') + '\n', 'utf8');
}

main().catch((e) => {
  out.push(`FATAL: ${e.message}`);
  fs.writeFileSync(OUT, out.join('\n') + '\n', 'utf8');
});
