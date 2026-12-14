/**
 * Polls a Coolify deployment and writes `coolify-deploy.txt`.
 *   node scripts/coolify-deploy-status.mjs <deployment-uuid>
 */
import fs from 'node:fs';

const BASE = `${(process.env.COOLIFY_URL || '').replace(/\/+$/, '')}/api/v1`;
const TOKEN = process.env.COOLIFY_TOKEN;
const uuid = process.argv[2];

if (!uuid) {
  fs.writeFileSync('coolify-deploy.txt', 'usage: node scripts/coolify-deploy-status.mjs <deployment-uuid>\n', 'utf8');
  process.exit(1);
}

async function main() {
  const res = await fetch(`${BASE}/deployments/${uuid}`, {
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

  const out = [`GET /deployments/${uuid}`, `status ${res.status}`];

  if (body && typeof body === 'object') {
    out.push('');
    out.push(`deployment status : ${body.status || '-'}`);
    out.push(`created_at        : ${body.created_at || '-'}`);
    out.push(`finished_at       : ${body.finished_at || '-'}`);
    out.push(`commit            : ${(body.commit || '').slice(0, 10)}`);

    const logs = body.logs;
    if (typeof logs === 'string' && logs.trim()) {
      const tail = logs.trimEnd().split('\n');
      out.push('');
      out.push(`--- last ${Math.min(30, tail.length)} log lines ---`);
      out.push(...tail.slice(-30));
    }
  } else {
    out.push(String(text).slice(0, 2000));
  }

  fs.writeFileSync('coolify-deploy.txt', out.join('\n') + '\n', 'utf8');
}

main().catch((error) => {
  fs.writeFileSync('coolify-deploy.txt', `FATAL: ${error.message}\n`, 'utf8');
});
