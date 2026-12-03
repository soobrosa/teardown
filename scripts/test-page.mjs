// Renders index.html + data.js in jsdom and checks the main routes.
// Usage: node scripts/test-page.mjs   (needs: npm i --no-save jsdom@24)
import { readFileSync } from 'node:fs';
import { JSDOM } from 'jsdom';

const root = new URL('..', import.meta.url);
const data = readFileSync(new URL('data.js', root), 'utf8');
import { existsSync } from 'node:fs';
const hp = new URL('health.js', root);
const health = existsSync(hp) ? readFileSync(hp, 'utf8') : '';
const html = readFileSync(new URL('index.html', root), 'utf8')
  .replace('<script src="data.js"></script>', () => `<script>${data}</script>`)
  .replace('<script src="health.js"></script>', () => `<script>${health}</script>`)
  // link crawler (test only): every internal link, under every Show filter, must lead somewhere non-empty
  .replace("window.addEventListener('hashchange'", () => `window.__crawl=()=>{
  const out=[];const tags=['all',...Object.keys(TAGX)];
  const routes=['top',...CATS.map(c=>c.id),'new','ai','fight','repos','health','column','archive','about'];
  const count=()=>view.querySelectorAll('.sites li, table.ht tr + tr').length;
  let curT='all';const go=(h,s,qq)=>{tag=curT;history.replaceState(null,'','#'+(qq?'q='+encodeURIComponent(qq):(s&&catOf(h.split('/')[0])&&!h.includes('/')?h+'/'+slug(s):h)));render();return count()};
  for(const t of tags){curT=t;tag=t;const seen=new Set();
    for(const r of routes){go(r);
      const links=[...document.querySelectorAll('a')].filter(a=>(a.getAttribute('href')||'').startsWith('#')||a.dataset.q).map(a=>({h:(a.getAttribute('href')||'#').slice(1),s:a.dataset.s,qq:a.dataset.q,skip:!!(a.dataset.t||a.dataset.jump||a.dataset.hs||a.dataset.hf),text:a.textContent.trim().slice(0,40),where:a.closest('#view')?'view':(a.closest('[id]')||{}).id}));
      for(const a of links){if(a.skip)continue;const key=a.h+'|'+(a.s||'')+'|'+(a.qq||'');if(seen.has(key))continue;seen.add(key);
        const n=go(a.h,a.s,a.qq);let hidden=false;
        if(a.s&&!a.qq&&catOf(a.h.split('/')[0])){const cc=catOf(a.h.split('/')[0]);hidden=!view.querySelector('#sub-'+cc.id+'-'+slug(a.s))}
        if(!['top','about','how','column','home',''].includes(a.h)&&(n===0||hidden))out.push({tag:t,from:r,where:a.where,text:a.text,target:key,n,hidden});
      }}}
  tag='all';return out};
window.addEventListener('hashchange'`);

const errors = [];
const dom = new JSDOM(html, { runScripts: 'dangerously', url: 'https://example.test/', beforeParse(w) {
  w.scrollTo = () => {}; w.HTMLElement.prototype.scrollIntoView = () => {};
  w.addEventListener('error', (ev) => errors.push(ev.message));
} });
const w = dom.window, D = w.document;
const wait = () => new Promise((r) => setTimeout(r, 30));
const fail = (m) => { console.log('FAIL', m); process.exitCode = 1; };

await wait();
if (errors.length) fail('script error: ' + errors.join(' | '));
const cats = D.querySelectorAll('.cats li').length;
!D.querySelector('.col') ? console.log('ok   no news column on home page (repo-only rule)') : fail('news column shown on home page');
[...D.querySelectorAll('#view .sites li > a:first-child')].every(a => a.href.startsWith('https://github.com/')) ? console.log('ok   every listing title links to a GitHub repo') : fail('a listing title does not link to GitHub');
cats >= 2 ? console.log('ok   home shows', cats, 'categories') : fail('home has no categories');

w.location.hash = 'home'; await wait();
if (health) D.querySelector('.hs') ? console.log('ok   repo health labels shown') : fail('health.js present but no labels rendered');

for (const h of ['consoles', 'music', 'cars', 'new', 'ai', 'fight', 'repos', 'column', 'archive', 'about']) {
  w.location.hash = h; await wait();
  const c = D.querySelector('.crumb');
  c ? console.log('ok   #' + h, '->', c.textContent.trim().slice(0, 60)) : fail('#' + h + ' rendered no breadcrumb');
}
D.getElementById('q').value = 'roland';
D.getElementById('f').dispatchEvent(new w.Event('submit', { cancelable: true }));
await wait();
const hits = D.querySelectorAll('ul.sites li').length;
hits ? console.log('ok   search "roland" ->', hits, 'items') : fail('search returned nothing');
if (errors.length) fail('script error: ' + errors.join(' | '));

// Dead-end links: any internal link that lands on an empty view under any filter.
{
  w.Element.prototype.scrollIntoView = () => {};
  const bad = w.__crawl();
  bad.length ? fail(bad.length + ' links lead to empty views, e.g. ' + JSON.stringify(bad.slice(0, 3))) : console.log('ok   no internal link leads to an empty view, under any filter');
}
if (!process.exitCode) console.log('ALL PASS');
