/**
 * Dumps a Coolify application's container logs to `coolify-logs.txt`.
 *
 *   node scripts/coolify-logs.mjs <application-uuid> [lines]
 *
 * Needs COOLIFY_URL and COOLIFY_TOKEN in the environment.
 */
import fs from 'node:fs';

const BASE = `${(process.env.COOLIFY_URL || '').replace(/\/+$/, '')}/api/v1`;
const TOKEN = process.env.COOLIFY_TOKEN;
const uuid = process.argv[2];
const lines = process.argv[3] || '300';

if (!uuid) {
  fs.writeFileSync('coolify-logs.txt', 'usage: node scripts/coolify-logs.mjs <uuid> [lines]\n', 'utf8');
  process.exit(1);
}

async function main() {
  const url = `${BASE}/applications/${uuid}/logs?lines=${lines}`;
  const res = await fetch(url, {
    headers: { Authorization: `Bearer ${TOKEN}`, Accept: 'application/json' },
    signal: AbortSignal.timeout(45_000),
  });
  const text = await res.text();

  let body;
  try {
    body = text ? JSON.parse(text) : null;
  } catch {
    body = text;
  }

  const header = `GET ${url}\nstatus ${res.status}\n\n`;
  let out = header;

  if (typeof body === 'string') {
    out += body;
  } else if (body && typeof body === 'object') {
    if (typeof body.logs === 'string') {
      // Coolify returns the whole log as one escaped string; split it so each
      // entry is its own line and the file can be read in chunks.
      out += body.logs.replace(/\\r\\n/g, '\n').replace(/\\n/g, '\n');
    } else if (Array.isArray(body.logs)) {
      out += body.logs
        .map((l) => (typeof l === 'string' ? l : JSON.stringify(l)))
        .join('\n');
    } else {
      out += JSON.stringify(body, null, 2);
    }
  }

  fs.writeFileSync('coolify-logs.txt', out, 'utf8');
}

main().catch((error) => {
  fs.writeFileSync('coolify-logs.txt', `FATAL: ${error.message}\n`, 'utf8');
});
