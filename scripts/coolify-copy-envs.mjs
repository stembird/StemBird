/**
 * Copies selected environment variables between two Coolify applications.
 * Values are never printed — only the key names and the outcome.
 *
 *   node scripts/coolify-copy-envs.mjs <sourceAppUuid> <targetAppUuid>
 */
import fs from 'node:fs';

const BASE = `${(process.env.COOLIFY_URL || '').replace(/\/+$/, '')}/api/v1`;
const TOKEN = process.env.COOLIFY_TOKEN;
const [sourceUuid, targetUuid] = process.argv.slice(2);

const KEYS = [
  'NEXT_PUBLIC_SUPABASE_URL',
  'NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY',
  'SUPABASE_SERVICE_ROLE_KEY',
  'NEXT_PUBLIC_SITE_URL',
  // Owner of scraped jobs + Buffer social posts. Missing this on the web app
  // makes admin discover/process fail with "SCRAPER_USER_ID is not configured".
  'SCRAPER_USER_ID',
];

const out = [];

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
  return { ok: res.ok, status: res.status, body };
}

async function main() {
  const src = await api(`/applications/${sourceUuid}/envs`);
  if (!src.ok) {
    out.push(`GET source envs -> ${src.status} ${JSON.stringify(src.body).slice(0, 200)}`);
    return;
  }
  const srcList = Array.isArray(src.body) ? src.body : [];
  const tgt = await api(`/applications/${targetUuid}/envs`);
  const tgtList = Array.isArray(tgt.body) ? tgt.body : [];
  const already = new Set(tgtList.map((e) => e.key));

  for (const key of KEYS) {
    const found = srcList.find((e) => e.key === key);
    if (!found || !found.value) {
      out.push(`${key}: not set on source — skipped`);
      continue;
    }
    if (already.has(key)) {
      out.push(`${key}: already on target — skipped`);
      continue;
    }
    const created = await api(`/applications/${targetUuid}/envs`, {
      method: 'POST',
      body: JSON.stringify({ key, value: found.value, is_preview: false }),
    });
    out.push(`${key}: ${created.ok ? 'COPIED' : `failed ${created.status} ${JSON.stringify(created.body).slice(0, 150)}`}`);
  }

  fs.writeFileSync('coolify-envs.txt', out.join('\n') + '\n', 'utf8');
}

main().catch((e) => {
  out.push(`FATAL: ${e.message}`);
  fs.writeFileSync('coolify-envs.txt', out.join('\n') + '\n', 'utf8');
});
