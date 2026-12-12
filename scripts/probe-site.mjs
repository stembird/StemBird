/**
 * Times a set of URLs and writes `probe-report.txt`.
 *   node scripts/probe-site.mjs [baseUrl]
 * Default base: https://stembird.com
 */
import fs from 'node:fs';

const base = (process.argv[2] || 'https://stembird.com').replace(/\/+$/, '');
const paths = ['/favicon.ico', '/robots.txt', '/sitemap.xml', '/api/cron/expire-jobs', '/jobs', '/'];
const lines = [];

for (const path of paths) {
  const started = Date.now();
  try {
    const res = await fetch(`${base}${path}`, {
      redirect: 'manual',
      signal: AbortSignal.timeout(12_000),
    });
    const body = await res.text();
    lines.push(
      `${path} -> ${res.status} in ${Date.now() - started}ms, ${body.length} bytes ` +
        `(cache="${res.headers.get('cache-control') || '-'}", x-nextjs-cache="${res.headers.get('x-nextjs-cache') || '-'}")`
    );
  } catch (error) {
    lines.push(`${path} -> FAILED after ${Date.now() - started}ms (${error.name}: ${error.message})`);
  }
}

fs.writeFileSync('probe-report.txt', lines.join('\n') + '\n', 'utf8');
