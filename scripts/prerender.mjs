// Prerender (Phase 3): makes the directory visible without JavaScript.
// 1. Inlines data.js and health.js into index.html, in memory only.
// 2. Runs the page in jsdom (no hash -> home view).
// 3. Writes the rendered containers back into index.html between the
//    <!--pr:...--> markers, plus head metadata with the checked-on date.
// 4. Generates all.html, the JS-free full listing.
// Running it twice gives the same result; `--check` exits non-zero if it wouldn't.
// Never hand-edit the prerendered regions or health.js; the weekly refresh only edits data.js.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { JSDOM } from 'jsdom';

const root = new URL('..', import.meta.url);
const read = f => readFileSync(new URL(f, root), 'utf8');
const check = process.argv.includes('--check');
const SITE = 'https://soobrosa.info/teardown/';

const indexSrc = read('index.html');
const data = read('data.js');
const health = read('health.js');
const CHECKED = data.match(/const CHECKED='([^']+)'/)?.[1];
if (!CHECKED) { console.error('prerender: no CHECKED found in data.js'); process.exit(1); }

// --- 1. run the page in jsdom ---------------------------------------------
const html = indexSrc
  .replace('<script src="data.js"></script>', () => `<script>${data}</script>`)
  .replace('<script src="health.js"></script>', () => `<script>${health}</script>`);
const errors = [];
const dom = new JSDOM(html, {
  runScripts: 'dangerously',
  url: SITE,
  beforeParse(w) {
    w.scrollTo = () => {};
    w.HTMLElement.prototype.scrollIntoView = () => {};
    w.addEventListener('error', ev => errors.push(ev.message));
  },
});
await new Promise(r => setTimeout(r, 80));
if (errors.length) { console.error('prerender: page errors: ' + errors.join(' | ')); process.exit(1); }
const D = dom.window.document;

const grab = id => {
  const el = D.getElementById(id);
  if (!el || !el.innerHTML.trim()) throw new Error('prerender: #'+id+' rendered empty');
  return el.innerHTML.trim();
};
// the ticker strip holds a duplicated copy for the scroll loop; prerender one copy only
const strip = D.getElementById('tickStrip').cloneNode(true);
strip.querySelector('span[aria-hidden="true"]')?.remove();

// --- 2. put the rendered containers between the markers --------------------
const put = (src, name, content) => {
  const re = new RegExp(`(<!--pr:${name}-->)[\\s\\S]*?(<!--/pr:${name}-->)`);
  if (!re.test(src)) throw new Error('prerender: missing <!--pr:'+name+'> markers in index.html');
  return src.replace(re, (_, a, b) => a + '\n' + content + '\n' + b);
};
const DESCRIPTION = 'A weekly directory of open-source firmware, jailbreaks and repair tools for the hardware you own: cars, consoles, synths, TVs, vacuums and more. Repo health re-checked on ' + CHECKED + '.';
let out = indexSrc;
out = put(out, 'head', [
  `<meta name="description" content="${DESCRIPTION}">`,
  `<link rel="canonical" href="${SITE}">`,
  '<meta property="og:title" content="Teardown Index">',
  `<meta property="og:description" content="${DESCRIPTION}">`,
  `<meta property="og:url" content="${SITE}">`,
  '<meta property="og:type" content="website">',
  '<meta name="twitter:card" content="summary">',
].join('\n'));
out = put(out, 'opts', grab('opts'));
out = put(out, 'toplinks', grab('toplinks'));
out = put(out, 'view', grab('view'));
out = put(out, 'foot', grab('foot'));
out = put(out, 'chk', CHECKED);
out = put(out, 'tickStrip', strip.innerHTML.trim());

// --- 3. all.html: the JS-free full listing ---------------------------------
const { CATS, E, NEWRX } = new Function(data + '\n;return {CATS,E,NEWRX};')();
const H = new Function(health + '\n;return HEALTH;')();
const esc = s => String(s).replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
const slug = s => s.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
const TAGX = { ai: 'AI-assisted', sec: 'Security', mod: 'Firmware & Homebrew', repair: 'Repair', fight: 'Pushback' };
const HS = { active: 'commits in the last 90 days', maintained: 'commits or a release in the last year', finished: 'no recent code, but maintainers still answer issues', quiet: 'no commits for a year; long history with releases', stalled: 'no commits for a year', moved: 'README points to a successor', archived: 'archived by its owner', unreachable: 'could not be fetched at the last check' };
const healthBit = (r, e) => {
  const h = H[r]; if (!h) return '';
  const bits = []; if (h.a > 1) bits.push(h.a + ' devs'); if (h.k) bits.push(h.k + ' active forks'); if (h.p) bits.push(h.p + ' outside PRs');
  const fl = h.f.filter(f => f !== 'no-release' || (e.tags || []).includes('mod'));
  return ' <small class="hs hs-' + h.s + '" title="' + esc((HS[h.s] || '') + (h.d ? '; last commit ' + h.d : '') + '; checked ' + h.c) + '">' + h.s + '</small>'
    + (bits.length ? '<small class="hr"> ' + bits.join(', ') + '</small>' : '')
    + (fl.length ? '<small class="hf"> ' + fl.join(', ') + '</small>' : '');
};
const repoLinks = e => e.gh.length ? ' <span class="gh">[' + e.gh.map(r => {
  const gl = r.startsWith('gitlab:'); const p = gl ? r.slice(7) : r;
  return '<a href="https://' + (gl ? 'gitlab.com/' : 'github.com/') + esc(p) + '">' + (gl ? 'GitLab: ' : 'GitHub: ') + esc(p) + '</a>' + healthBit(r, e);
}).join(' | ') + ']</span>' : '';
const entry = e => '<li><a class="t" href="' + esc(e.u) + '">' + esc(e.t) + '</a>'
  + (NEWRX.test(e.d) ? ' <span class="new">NEW!</span>' : '')
  + (e.tags.includes('ai') ? ' <span class="ai" title="AI-assisted">AI</span>' : '')
  + ' - ' + esc(e.x)
  + ' <span class="tag">(' + esc(e.d) + (e.tags.filter(t => t !== 'ai').length ? '; ' + e.tags.filter(t => t !== 'ai').map(t => TAGX[t]).join(', ') : '') + ')</span>'
  + repoLinks(e) + '</li>';

const style = indexSrc.match(/<style>[\s\S]*?<\/style>/)[0];
const live = E.filter(e => !e.arch);
const allHtml = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Teardown Index: every listing</title>
<meta name="description" content="${DESCRIPTION}">
<link rel="canonical" href="${SITE}all.html">
${style}
</head>
<body>
<div class="page">
 <a class="word" href="./"><b>Teardown&nbsp;Index</b><small>open code for the hardware you own</small></a>
 <p class="crumb"><b>Every listing</b> <span class="count">(${live.length} listings, re-checked on ${esc(CHECKED)})</span></p>
 <p>The full directory as a plain page, readable without JavaScript. <a href="${SITE}">Back to the index</a>.</p>
${CATS.map(c => {
  const rows = live.filter(e => e.c === c.id);
  if (!rows.length) return '';
  return '<h3>' + esc(c.name) + '</h3>' + c.subs.map(s => {
    const g = rows.filter(e => e.s === s);
    return g.length ? '<h3 id="sub-' + c.id + '-' + slug(s) + '">' + esc(s) + '</h3><ul class="sites">' + g.map(entry).join('') + '</ul>' : '';
  }).join('');
}).join('\n')}
 <hr>
 <p class="small">Generated by scripts/prerender.mjs from data.js; do not edit. <a href="${SITE}">Teardown Index</a>.</p>
</div>
<a href="#top" id="topBtn" aria-label="Back to top">&#8593;</a>
</body>
</html>
`;

// --- 4. write, or --check ---------------------------------------------------
const changed = [];
if (out !== indexSrc) changed.push('index.html');
if (!existsSync(new URL('all.html', root)) || allHtml !== read('all.html')) changed.push('all.html');
if (check) {
  if (changed.length) { console.error('prerender --check: would change ' + changed.join(' and ') + '; run node scripts/prerender.mjs'); process.exit(1); }
  console.log('prerender --check: up to date');
} else {
  if (out !== indexSrc) writeFileSync(new URL('index.html', root), out);
  writeFileSync(new URL('all.html', root), allHtml);
  console.log('prerender: wrote index.html containers and all.html (' + live.length + ' listings)');
}
