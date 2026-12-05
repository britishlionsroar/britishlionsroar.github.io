// Copies the latest Reform UK membership figures into data/reform-membership.json.
// Run by .github/workflows/update-reform-membership.yml every 15 minutes.
import { readFile, writeFile, mkdir } from 'node:fs/promises';

const BASE = 'https://lowetracker.co.uk/api/reform/membership';
const RANGES = { all: '', d30: '/30d', d7: '/7d', d24: '/24h' };
const OUT = 'data/reform-membership.json';

async function get(path) {
  const res = await fetch(BASE + path, {
    headers: { 'User-Agent': 'Mozilla/5.0 (compatible; BritishLionsRoar-tracker)', 'Accept': 'application/json' }
  });
  if (!res.ok) throw new Error(`${path || '/'} returned ${res.status}`);
  const json = await res.json();
  const rows = Array.isArray(json) ? json : json.reform;
  if (!Array.isArray(rows) || rows.length === 0) throw new Error(`${path || '/'} had no rows`);
  return rows.map(r => [r.recorded_at.slice(0, 19) + 'Z', r.member_count]);
}

let previous = null;
try { previous = JSON.parse(await readFile(OUT, 'utf8')); } catch {}

const out = { source: 'lowetracker.co.uk', fetched_at: new Date().toISOString() };
let failures = 0;
for (const [key, path] of Object.entries(RANGES)) {
  try {
    out[key] = await get(path);
  } catch (err) {
    failures++;
    console.error('Fetch failed:', err.message);
    out[key] = previous?.[key] ?? [];
  }
}

if (failures === Object.keys(RANGES).length) {
  console.error('All fetches failed; keeping the existing data file unchanged.');
  process.exit(0);
}

// Nothing new since last run: leave the file alone so no commit is made.
const lastOf = d => JSON.stringify(d?.d24?.at(-1) ?? d?.all?.at(-1));
if (previous && lastOf(previous) === lastOf(out)) {
  console.log('No new figures since last run.');
  process.exit(0);
}

await mkdir('data', { recursive: true });
await writeFile(OUT, JSON.stringify(out));
console.log('Updated:', out.all.at(-1));
