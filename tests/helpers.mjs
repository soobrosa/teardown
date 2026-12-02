// Shared helpers: base URL, routes and category data parsed from data.js.
import { readFileSync } from 'node:fs';

export const BASE = process.env.TEARDOWN_BASE || 'http://127.0.0.1:4173/';

const src = readFileSync(new URL('../data.js', import.meta.url), 'utf8');
export const catIds = [];
export const catNames = {};
export const catSubs = {};
const re = /"id":"([a-z]+)","name":"((?:[^"\\]|\\.)*)","blurb":"(?:[^"\\]|\\.)*","subs":\[([^\]]*)\]/g;
let m;
while ((m = re.exec(src))) {
  catIds.push(m[1]);
  catNames[m[1]] = JSON.parse('"' + m[2] + '"');
  catSubs[m[1]] = JSON.parse('[' + m[3] + ']');
}
if (catIds.length !== 16) throw new Error('parsed ' + catIds.length + ' categories from data.js, expected 16');

// The same slug rule the page uses: lowercase, & -> and, non-alphanumerics -> -.
export const slug = s => s.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

export const STATIC_ROUTES = ['new', 'ai', 'fight', 'repos', 'health', 'column', 'archive', 'about', 'how', 'top'];
export const ROUTES = [...STATIC_ROUTES, ...catIds];
export const CRUMB = {
  'new': "What's New", 'ai': 'AI Picks', 'fight': "Today's Pushback", 'repos': 'Code Repositories',
  'health': 'Repo Health', 'column': 'This Week in Teardowns', 'archive': 'Archive',
  'about': 'About this Index', 'how': 'About this Index',
};

export function routeOk(h) {
  if (h === '' || h === 'top' || h.startsWith('q=')) return true;
  if (Object.prototype.hasOwnProperty.call(CRUMB, h)) return true;
  const i = h.indexOf('/');
  if (i > 0) {
    const cid = h.slice(0, i), sub = h.slice(i + 1);
    return catIds.includes(cid) && (catSubs[cid] || []).some(s => slug(s) === sub);
  }
  return catIds.includes(h);
}
