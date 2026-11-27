// Validates data.js and checks that every code repository exists.
// Usage:
//   node scripts/check-repos.mjs                 check all repos in data.js and validate rows
//   node scripts/check-repos.mjs owner/repo ...  check candidate repos only (gitlab:owner/repo also works)
// Exit code 1 if any repo is unreachable or any row is malformed.
import { readFileSync } from 'node:fs';
import { execFile } from 'node:child_process';
import vm from 'node:vm';

// 90 s: huge repos (kernel trees) take far longer than small ones to advertise their refs.
const run = (url) => new Promise((res) => {
  execFile('git', ['ls-remote', url, 'HEAD'], { timeout: 90000, env: { ...process.env, GIT_TERMINAL_PROMPT: '0' } },
    (err) => res(!err));
});
const urlOf = (r) => r.startsWith('gitlab:') ? `https://gitlab.com/${r.slice(7)}` : `https://github.com/${r}`;

async function checkAll(list) {
  const out = []; let i = 0;
  const worker = async () => { while (i < list.length) { const r = list[i++]; out.push([r, await run(urlOf(r))]); } };
  await Promise.all(Array.from({ length: 8 }, worker));
  return out.sort((a, b) => a[0].localeCompare(b[0]));
}

const args = process.argv.slice(2);
let problems = 0;
let repos = args;

if (!args.length) {
  const code = readFileSync(new URL('../data.js', import.meta.url), 'utf8') + '\n;globalThis.__D={CATS,E,NEWRX,CHECKED,COLUMNS};';
  const ctx = {}; vm.createContext(ctx); vm.runInContext(code, ctx);
  const { CATS, E, COLUMNS } = ctx.__D;
  if (!Array.isArray(COLUMNS) || !COLUMNS.length) { problems++; console.log('COLUMNS must be a non-empty array, newest first'); }
  else COLUMNS.forEach((k, j) => {
    if (!k.date || !k.title || !Array.isArray(k.body) || !k.body.length) { problems++; console.log(`COLUMN ${j}: needs date, title and body[]`); }
    for (const [t, u] of (k.links || [])) if (!t || !/^https:\/\//.test(u)) { problems++; console.log(`COLUMN ${j}: bad link ${t}`); }
  });
  const tags = new Set(['ai', 'sec', 'mod', 'repair', 'fight']);
  const seen = new Set();
  for (const e of E) {
    const c = CATS.find((x) => x.id === e.c);
    const bad = [];
    if (!c) bad.push(`unknown category ${e.c}`);
    else if (!c.subs.includes(e.s)) bad.push(`subcategory "${e.s}" not in ${e.c}`);
    if (!/^https:\/\//.test(e.u)) bad.push('source URL must be https');
    if (!e.t || !e.x) bad.push('missing title or description');
    for (const t of e.tags) if (!tags.has(t)) bad.push(`unknown tag ${t}`);
    // Cross-listings share a source URL on purpose (one story, several angles), so a repeat
    // is a warning for the editor, not a broken row: it must not fail the weekly run.
    if (seen.has(e.u)) console.log(`WARN  duplicate source URL (allowed): "${e.t}"`);
    seen.add(e.u);
    if (bad.length) { problems++; console.log(`ROW  "${e.t}": ${bad.join('; ')}`); }
  }
  repos = [...new Set(E.filter((e) => !e.arch).flatMap((e) => e.gh))];
  console.log(`${E.length} rows (${E.filter((e) => e.arch).length} archived), ${repos.length} live repos to check`);
}

for (const [r, ok] of await checkAll(repos)) {
  console.log(`${ok ? 'OK ' : 'NO '} ${r}`);
  if (!ok) problems++;
}
process.exit(problems ? 1 : 0);
