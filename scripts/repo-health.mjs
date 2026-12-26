// Repo health labels for every repo linked in data.js.
//
// Usage:
//   node scripts/repo-health.mjs            check all live repos, print a summary
//   node scripts/repo-health.mjs --write    also write health.json and health.js (read by index.html)
//   node scripts/repo-health.mjs owner/repo ...   check only these repos
//
// Two halves:
//   git  (always): last commit, cadence, human authors in the last 12 months, tags, burst pattern.
//   API  (when GH_TOKEN is set and api.github.com is reachable, e.g. in GitHub Actions):
//        archived, licence, latest release, README "moved/deprecated" notice, forks with their own pushes,
//        maintainer reply time on recent issues, merged pull requests from outside contributors.
// Labels: status (active | maintained | finished | quiet | stalled | moved | archived), reach, flags.
// AI co-author share is deliberately not part of the score; repo-evidence.mjs reports it separately.
import { readFileSync, writeFileSync, mkdtempSync, rmSync } from 'node:fs';
import { execFile } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import vm from 'node:vm';

const ROOT = new URL('..', import.meta.url);
const DAY = 86400000;
const NOW = Date.now();
const env = { ...process.env, GIT_TERMINAL_PROMPT: '0' };
const run = (args, timeout = 180000) => new Promise((res) => {
  execFile('git', args, { env, timeout, maxBuffer: 512 << 20, encoding: 'utf8' }, (err, out) => res(err ? null : out));
});
const BOT = /(\[bot\]|dependabot|renovate|github-actions|actions-user|noreply@anthropic|claude|copilot|codex|weblate|transifex|crowdin)/i;
const urlOf = (r) => (r.startsWith('gitlab:') ? `https://gitlab.com/${r.slice(7)}` : `https://github.com/${r}`);

async function gitHalf(repo) {
  const dir = mkdtempSync(join(tmpdir(), 'rh-'));
  try {
    const ok = await run(['clone', '-q', '--bare', '--filter=tree:0', '--single-branch', urlOf(repo), dir]);
    if (ok === null) return { reachable: false };
    const log = (await run(['-C', dir, 'log', '--format=%ct%x09%an%x09%ae'])) || '';
    const rows = log.trim().split('\n').filter(Boolean).map((l) => { const [t, n, e] = l.split('\t'); return { t: +t * 1000, n, e }; });
    const tagsOut = (await run(['ls-remote', '--tags', urlOf(repo)], 60000)) || '';
    const tags = new Set(tagsOut.split('\n').filter(Boolean).map((l) => l.split('refs/tags/')[1]?.replace(/\^\{\}$/, ''))).size;
    if (!rows.length) return { reachable: true, commits: 0, tags };
    const last = rows[0].t, first = rows.at(-1).t;
    const y = rows.filter((r) => NOW - r.t <= 365 * DAY);
    const humans = new Set(y.filter((r) => !BOT.test(r.n + ' ' + r.e)).map((r) => r.n.trim().toLowerCase()));
    // burst: share of last-12-month commits that fall in the busiest 30-day window
    let peak = 0;
    for (let i = 0, j = 0; i < y.length; i++) { while (y[j].t - y[i].t > 30 * DAY) j++; peak = Math.max(peak, i - j + 1); }
    return {
      reachable: true,
      commits: rows.length,
      first: new Date(first).toISOString().slice(0, 10),
      last: new Date(last).toISOString().slice(0, 10),
      daysSinceLast: Math.round((NOW - last) / DAY),
      commits90: rows.filter((r) => NOW - r.t <= 90 * DAY).length,
      commits365: y.length,
      authors365: humans.size,
      burstShare: y.length ? +(peak / y.length).toFixed(2) : 0,
      tags,
    };
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

const Q = `query($o:String!,$n:String!){repository(owner:$o,name:$n){
  isArchived stargazerCount forkCount licenseInfo{spdxId}
  latestRelease{tagName publishedAt}
  readme:object(expression:"HEAD:README.md"){... on Blob{text}}
  forks(first:50,orderBy:{field:PUSHED_AT,direction:DESC}){nodes{pushedAt createdAt}}
  issues(last:20){nodes{createdAt authorAssociation comments(first:10){nodes{createdAt authorAssociation}}}}
  pullRequests(last:50,states:MERGED){nodes{authorAssociation mergedAt}}
}}`;
const TEAM = new Set(['OWNER', 'MEMBER', 'COLLABORATOR']);
let apiOk = !!process.env.GH_TOKEN;

async function apiHalf(repo) {
  if (!apiOk || repo.startsWith('gitlab:')) return null;
  const [o, n] = repo.split('/');
  try {
    const r = await fetch('https://api.github.com/graphql', {
      method: 'POST',
      headers: { Authorization: `bearer ${process.env.GH_TOKEN}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ query: Q, variables: { o, n } }),
    });
    if (r.status === 401 || r.status === 403) { apiOk = false; return null; }
    const j = await r.json();
    const g = j?.data?.repository;
    if (!g) return null;
    const readme = (g.readme?.text || '').slice(0, 4000);
    // "moved" needs a successor pointer: the keyword and a URL on the same line.
    // Bare words like "deprecated" or "instead" appear in healthy READMEs.
    const moved = (g.readme?.text || '').slice(0, 4000).split('\n').some((l) =>
      /(deprecated|no longer (actively )?maintained|not actively maintained|unmaintained|has moved|moved to|superseded by|use .{0,40} instead)/i.test(l) &&
      /https?:\/\//.test(l));
    const activeForks = g.forks.nodes.filter((f) => Date.parse(f.pushedAt) - Date.parse(f.createdAt) > 3600000).length;
    const waits = [];
    let replied = 0, asked = 0, lastTeamReply = 0;
    for (const is of g.issues.nodes) {
      if (TEAM.has(is.authorAssociation)) continue;
      asked++;
      const c = is.comments.nodes.find((x) => TEAM.has(x.authorAssociation));
      if (c) { replied++; waits.push((Date.parse(c.createdAt) - Date.parse(is.createdAt)) / 3600000); lastTeamReply = Math.max(lastTeamReply, Date.parse(c.createdAt)); }
    }
    waits.sort((a, b) => a - b);
    const outsidePRs = g.pullRequests.nodes.filter((p) => !TEAM.has(p.authorAssociation) && NOW - Date.parse(p.mergedAt) <= 365 * DAY).length;
    return {
      archived: g.isArchived,
      stars: g.stargazerCount,
      forks: g.forkCount,
      activeForks,
      licence: g.licenseInfo?.spdxId || null,
      latestRelease: g.latestRelease?.publishedAt?.slice(0, 10) || null,
      readmeMoved: moved,
      issueReplyRate: asked ? +(replied / asked).toFixed(2) : null,
      medianReplyHours: waits.length ? Math.round(waits[Math.floor(waits.length / 2)]) : null,
      lastTeamReplyDays: lastTeamReply ? Math.round((NOW - lastTeamReply) / DAY) : null,
      outsidePRs365: outsidePRs,
    };
  } catch {
    apiOk = false;
    return null;
  }
}

function label(g, a) {
  if (!g.reachable) return { status: 'unreachable', flags: [] };
  const flags = [];
  const releaseDays = a?.latestRelease ? (NOW - Date.parse(a.latestRelease)) / DAY : null;
  let status;
  if (a?.archived) status = 'archived';
  // A repo with commits in the last 90 days is not "moved", whatever its README says.
  else if (a?.readmeMoved && g.daysSinceLast > 90) status = 'moved';
  else if (g.daysSinceLast <= 90) status = 'active';
  else if (g.daysSinceLast <= 365 || (releaseDays !== null && releaseDays <= 365)) status = 'maintained';
  else if (a && a.lastTeamReplyDays !== null && a.lastTeamReplyDays <= 365) status = 'finished';
  else if (!a && g.commits >= 50 && g.tags > 0) status = 'quiet';
  else status = 'stalled';
  if (g.commits365 >= 30 && g.burstShare >= 0.8 && g.daysSinceLast > 60) flags.push('burst-then-stop');
  if (g.authors365 === 1 && g.commits365 >= 20) flags.push('single-author');
  if (g.tags === 0 && !a?.latestRelease) flags.push('no-release');
  if (a && !a.licence) flags.push('no-licence');
  return { status, flags };
}

// ---- main
const args = process.argv.slice(2).filter((x) => !x.startsWith('--'));
let repos = args;
if (!repos.length) {
  const code = readFileSync(new URL('data.js', ROOT), 'utf8') + ';globalThis.__D={E};';
  const ctx = {}; vm.createContext(ctx); vm.runInContext(code, ctx);
  repos = [...new Set(ctx.__D.E.filter((e) => !e.arch).flatMap((e) => e.gh))];
}
const out = {};
let i = 0, done = 0;
const worker = async () => {
  while (i < repos.length) {
    const r = repos[i++];
    const g = await gitHalf(r);
    const a = g.reachable ? await apiHalf(r) : null;
    out[r] = { checked: new Date(NOW).toISOString().slice(0, 10), ...label(g, a), git: g, api: a };
    if (++done % 25 === 0) console.error(`${done}/${repos.length}`);
  }
};
await Promise.all(Array.from({ length: 8 }, worker));

const sorted = Object.fromEntries(Object.entries(out).sort(([x], [y]) => x.localeCompare(y)));
const tally = {};
for (const v of Object.values(sorted)) tally[v.status] = (tally[v.status] || 0) + 1;
const flagTally = {};
for (const v of Object.values(sorted)) for (const f of v.flags) flagTally[f] = (flagTally[f] || 0) + 1;
console.log(JSON.stringify({ repos: repos.length, api: apiOk, status: tally, flags: flagTally }));
if (process.argv.includes('--write')) {
  writeFileSync(new URL('health.json', ROOT), JSON.stringify(sorted, null, 1) + '\n');
  const compact = Object.fromEntries(Object.entries(sorted).map(([k, v]) => [k, {
    s: v.status, f: v.flags, d: v.git?.last || null, a: v.git?.authors365 ?? null,
    k: v.api?.activeForks ?? null, p: v.api?.outsidePRs365 ?? null, c: v.checked,
  }]));
  writeFileSync(new URL('health.js', ROOT), '// Generated by scripts/repo-health.mjs; do not edit.\nconst HEALTH=' + JSON.stringify(compact) + ';\n');
}
