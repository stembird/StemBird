/**
 * Enables a container healthcheck on a Coolify application.
 *   node scripts/coolify-set-healthcheck.mjs <app-uuid> [path]
 * Default path: /robots.txt — a static file, so it proves the Node process is
 * answering without touching Supabase or any scraper.
 */
import fs from 'node:fs';

const BASE = `${(process.env.COOLIFY_URL || '').replace(/\/+$/, '')}/api/v1`;
const TOKEN = process.env.COOLIFY_TOKEN;
const uuid = process.argv[2];
const path = process.argv[3] || '/robots.txt';

const body = {
  health_check_enabled: true,
  health_check_path: path,
  health_check_method: 'GET',
  health_check_return_code: 200,
  health_check_scheme: 'http',
  health_check_interval: 30,
  health_check_timeout: 10,
  health_check_retries: 3,
  health_check_start_period: 60,
};

async function main() {
  const res = await fetch(`${BASE}/applications/${uuid}`, {
    method: 'PATCH',
    headers: {
      Authorization: `Bearer ${TOKEN}`,
      Accept: 'application/json',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(30_000),
  });

  const text = await res.text();
  const out = [`PATCH /applications/${uuid}`, `status ${res.status}`, '', `body: ${JSON.stringify(body)}`, '', text.slice(0, 800)];
  fs.writeFileSync('coolify-action.txt', out.join('\n') + '\n', 'utf8');
}

main().catch((error) => {
  fs.writeFileSync('coolify-action.txt', `FATAL: ${error.message}\n`, 'utf8');
});
