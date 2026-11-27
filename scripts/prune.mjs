// Keep only listings with at least one maintained GitHub repo an owner can apply to their own device.
// Inputs: data.js, health.json (repo-health.mjs), research/applicability.jsonl (one {"repo","apply","kind","why"} per line).
// Usage: node scripts/prune.mjs [--write]
// Writes data.js (pruned; title links point to the first kept repo) and research/pruned-rows.json (everything removed, with reasons).
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import vm from 'node:vm';

const ROOT = new URL('..', import.meta.url);
const src = readFileSync(new URL('data.js', ROOT), 'utf8');
const ctx = {}; vm.createContext(ctx);
vm.runInContext(src + ';globalThis.__D={E,CATS};', ctx);
const { E } = ctx.__D;
const H = JSON.parse(readFileSync(new URL('health.json', ROOT), 'utf8'));
const A = {};
for (const l of readFileSync(new URL('research/applicability.jsonl', ROOT), 'utf8').split('\n')) {
  if (!l.trim()) continue;
  const o = JSON.parse(l); A[o.repo.toLowerCase()] = o;
}
const MAINTAINED = new Set(['active', 'maintained']);
const why = (r) => {
  if (r.startsWith('gitlab:')) return 'not on GitHub';
  const h = H[r];
  if (!h || !MAINTAINED.has(h.status)) return 'not maintained (' + (h ? h.status : 'unchecked') + ')';
  const a = A[r.toLowerCase()];
  if (!a) return 'not reviewed';
  if (a.apply !== 'yes') return a.kind + ': ' + a.why;
  return null;
};

const kept = [], removed = [];
// Row literal is [cat, sub, title, url, date, repos, tags, desc, 'archive'?]; keep the 9th field
// or every rewrite of data.js would un-archive rows.
const raw = (e, gh, u) => e.arch ? [e.c, e.s, e.t, u, e.d, gh, e.tags, e.x, 'archive'] : [e.c, e.s, e.t, u, e.d, gh, e.tags, e.x];
for (const e of E) {
  // Archived rows are the record of what no longer qualifies; keep them verbatim, never prune them.
  if (e.arch) { kept.push(raw(e, e.gh, e.u)); continue; }
  const reasons = Object.fromEntries(e.gh.map((r) => [r, why(r)]));
  const ok = e.gh.filter((r) => reasons[r] === null);
  if (ok.length) kept.push(raw(e, ok, 'https://github.com/' + ok[0]));
  else removed.push({ row: raw(e, e.gh, e.u), reasons: e.gh.length ? reasons : { '(none)': 'no repo' } });
}

console.log(JSON.stringify({ before: E.length, kept: kept.length, removed: removed.length,
  repos_kept: new Set(kept.flatMap((r) => r[5])).size }));
if (process.argv.includes('--write')) {
  // data.js keeps its row array literal between "const E=[" and "].map("
  const i = src.indexOf('const E=['), j = src.indexOf('].map(', i);
  if (i < 0 || j < 0) throw new Error('data.js layout changed');
  const body = kept.map((r) => JSON.stringify(r)).join(',\n');
  writeFileSync(new URL('data.js', ROOT), src.slice(0, i) + 'const E=[\n' + body + '\n' + src.slice(j));
  const prev = existsSync(new URL('research/pruned-rows.json', ROOT)) ? JSON.parse(readFileSync(new URL('research/pruned-rows.json', ROOT), 'utf8')) : [];
  writeFileSync(new URL('research/pruned-rows.json', ROOT), JSON.stringify(prev.concat(removed), null, 1) + '\n');
}
