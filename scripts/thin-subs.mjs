// Thin-subcategory census (RESEARCH-THIN-SUBS.md Step 0 + Step 1).
// Reads data.js, writes research/thin-subs.json: per subcategory the row/repo counts,
// a classification type (Step 1) and — when present — the verdict from research.
// Usage: node scripts/thin-subs.mjs
import { readFileSync, writeFileSync, existsSync } from 'node:fs';

const root = new URL('..', import.meta.url);
const { CATS, E } = new Function(readFileSync(new URL('data.js', root), 'utf8') + '\n;return {CATS,E};')();
const live = E.filter(e => !e.arch);

// Step 1 classification (3 Dec 2026). Types: brand, device-type, theme, lifecycle, structural.
const TYPE = {
  'cars|Owner hacks': 'structural',
  'cars|Telematics & security': 'theme',
  'consoles|PlayStation 5': 'brand',
  'consoles|Xbox': 'brand',
  'consoles|Valve': 'brand',
  'consoles|PlayStation classics': 'lifecycle',
  'music|Roland': 'brand',
  'music|The wave': 'lifecycle',
  'music|Korg': 'brand',
  'music|Teenage Engineering': 'brand',
  'music|Ableton Move': 'brand',
  'music|Pedals & amps': 'device-type',
  'tvs|Samsung': 'brand',
  'tvs|Roku': 'brand',
  'tvs|Vizio, Sony & others': 'brand',
  'tvs|Fire TV & boxes': 'brand',
  'home|Beds & fitness': 'device-type',
  'home|Garden & outdoor': 'device-type',
  'home|Toys & kids': 'device-type',
  'appliances|Kitchen & fridges': 'device-type',
  'appliances|Air & climate': 'device-type',
  'orphans|Shutdowns': 'theme',
  'orphans|Laws & policy': 'theme',
  'bikes|Research': 'theme',
  'bikes|Owner hacks': 'structural',
  'bikes|Motor & battery buses': 'device-type',
  'pcs|Classics': 'lifecycle',
  'pcs|NAS & storage': 'device-type',
  'pcs|Laptops & firmware': 'device-type',
  'pcs|Open firmware': 'device-type',
  'pcs|GPUs & drivers': 'device-type',
  'pcs|Peripherals': 'structural',
  'phones|Phones': 'structural',
  'phones|iPhone & iOS': 'brand',
  'phones|Smart glasses & XR': 'device-type',
  'medical|Sleep & breathing': 'device-type',
  'medical|Hearing': 'device-type',
  'medical|Regulators & law': 'theme',
  'ereaders|Kobo': 'brand',
  'ereaders|reMarkable': 'brand',
  'ereaders|Fire & other tablets': 'brand',
  'printers|Brother': 'brand',
  'printers|HP': 'brand',
  'printers|Canon & Epson': 'brand',
  'farmcomm|Tractors & farm': 'device-type',
  'farmcomm|Shops & payments': 'theme',
  'farmcomm|Leisure & arcade': 'device-type',
  'farmcomm|Public infrastructure': 'device-type',
  'tools|Radio & BLE': 'theme',
  'tools|USB & cloud APIs': 'theme',
  'tools|Glitching & side channels': 'theme',
  'tools|Chips & silicon': 'theme',
  'tools|Calculators & test gear': 'device-type',
  'tools|Right-to-repair policy': 'theme',
};

const bySub = {};
for (const e of live) (bySub[e.c + '|' + e.s] ??= []).push(e);

const subs = [];
for (const c of CATS) for (const s of c.subs) {
  const key = c.id + '|' + s;
  const rows = bySub[key] || [];
  const repos = new Set(rows.flatMap(e => e.gh));
  const newest = rows.map(e => e.d).sort().at(-1) || null;
  const elsewhere = CATS.some(o => o.id !== c.id && o.subs.includes(s));
  const rec = {
    cat: c.id, catName: c.name, sub: s, rows: rows.length,
    repos: repos.size, newest, duplicateName: elsewhere,
    thin: rows.length < 3,
    type: TYPE[key] ?? (rows.length < 3 ? 'unclassified' : null),
  };
  subs.push(rec);
}

// Merge verdicts from research, if the file exists.
const verdictsPath = new URL('research/thin-subs-verdicts.json', root);
if (existsSync(verdictsPath)) {
  const v = JSON.parse(readFileSync(verdictsPath, 'utf8'));
  for (const rec of subs) if (v[rec.cat + '|' + rec.sub]) Object.assign(rec, v[rec.cat + '|' + rec.sub]);
}

const out = { generated: new Date().toISOString().slice(0, 10), total: subs.length, subs };
writeFileSync(new URL('research/thin-subs.json', root), JSON.stringify(out, null, 1) + '\n');
const thin = subs.filter(s => s.thin);
const census = {};
for (const s of subs) census[s.rows === 0 ? '0' : s.rows === 1 ? '1' : s.rows === 2 ? '2' : '3+'] = (census[s.rows === 0 ? '0' : s.rows === 1 ? '1' : s.rows === 2 ? '2' : '3+'] || 0) + 1;
console.log('thin-subs.json written:', subs.length, 'subs |', JSON.stringify(census), '| unclassified:', thin.filter(s => s.type === 'unclassified').length);
