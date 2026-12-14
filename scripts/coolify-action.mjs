/**
 * Runs a Coolify action and writes the result to `coolify-action.txt`.
 *
 *   node scripts/coolify-action.mjs restart <uuid>
 *   node scripts/coolify-action.mjs start   <uuid>
 *   node scripts/coolify-action.mjs stop    <uuid>
 *   node scripts/coolify-action.mjs deploy  <uuid>
 *
 * Needs COOLIFY_URL and COOLIFY_TOKEN in the environment.
 */
import fs from 'node:fs';

const BASE = `${(process.env.COOLIFY_URL || '').replace(/\/+$/, '')}/api/v1`;
const TOKEN = process.env.COOLIFY_TOKEN;
const action = process.argv[2];
const uuid = process.argv[3];
const OUT = 'coolify-action.txt';

const ALLOWED = new Set(['restart', 'start', 'stop', 'deploy', 'cancel']);

function write(text) {
  fs.writeFileSync(OUT, text + '\n', 'utf8');
}

async function main() {
  if (!ALLOWED.has(action) || !uuid) {
    write(`usage: node scripts/coolify-action.mjs <${[...ALLOWED].join('|')}> <uuid>`);
    process.exit(1);
  }

  const path =
    action === 'deploy'
      ? `/deploy?uuid=${encodeURIComponent(uuid)}&force=false`
      : action === 'cancel'
        ? `/deployments/${uuid}/cancel`
        : `/applications/${uuid}/${action}`;

  const res = await fetch(`${BASE}${path}`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${TOKEN}`, Accept: 'application/json' },
    signal: AbortSignal.timeout(60_000),
  });

  const text = await res.text();
  write(`POST ${path}\nstatus ${res.status}\n\n${text}`);
}

main().catch((error) => {
  write(`FATAL: ${error.message}`);
});
