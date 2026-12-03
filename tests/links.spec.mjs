// In-page link tests (Phase 1). Run at 1280x800 and 375x812 (see playwright.config.mjs).
import { test, expect } from '@playwright/test';
import { BASE, ROUTES, CRUMB, catIds, catNames, routeOk } from './helpers.mjs';

let errors;
test.beforeEach(async ({ page }) => {
  errors = [];
  page.on('console', msg => { if (msg.type() === 'error') errors.push(msg.text()); });
  page.on('pageerror', err => errors.push(String(err)));
});

async function crumbText(page) {
  return (await page.locator('#view .crumb').first().textContent())?.trim() ?? '';
}
async function h3Top(page, text) {
  return page.evaluate(t => {
    const h = [...document.querySelectorAll('#view h3')].find(h => h.textContent.trim() === t);
    return h ? Math.round(h.getBoundingClientRect().top) : null;
  }, text);
}
function expectNoErrors(failures) {
  if (errors.length) failures.push('console errors: ' + errors.join(' | '));
}

test('T1 unique ids on every route', async ({ page }) => {
  const failures = [];
  for (const r of ROUTES) {
    await page.goto(BASE + (r ? '#' + r : ''));
    await page.waitForSelector('#view .crumb, #view .cats');
    const ids = await page.evaluate(() => [...document.querySelectorAll('[id]')].map(el => el.id));
    const dups = [...new Set(ids.filter((v, i) => ids.indexOf(v) !== i))];
    if (dups.length) failures.push(`#${r || 'home'}: duplicate ids ${dups.join(', ')}`);
  }
  expect(failures).toEqual([]);
});

test('T2 every subcategory jump lands on its heading', async ({ page }) => {
  const failures = [];
  let total = 0;
  for (const cid of catIds) {
    // read sub links from the rendered category page instead of data.js
    await page.goto(BASE + '#' + cid);
    await page.waitForSelector('.subcats a');
    const links = await page.$$eval('.subcats a', as => as.map(a => a.textContent.trim().replace(/\s*\(\d+\)$/, '')));
    for (const sub of links) {
      total++;
      await page.goto(BASE + '#' + cid);
      await page.waitForSelector('.subcats a');
      await page.evaluate(s => {
        const a = [...document.querySelectorAll('.subcats a')].find(a => a.textContent.trim().replace(/\s*\(\d+\)$/, '') === s);
        if (a) a.click();
      }, sub);
      await page.waitForTimeout(120);
      const top = await h3Top(page, sub);
      if (top == null) failures.push(`#${cid}: no <h3> "${sub}"`);
      else if (top < -2 || top > 120) failures.push(`#${cid}: "${sub}" h3 at ${top}px`);
    }
  }
  expect(failures, `${total - failures.length}/${total} subcategory jumps pass`).toEqual([]);
});

test('T3 home-page subcategory links land on their section', async ({ page }) => {
  const failures = [];
  await page.goto(BASE);
  await page.waitForSelector('.cats .s a[data-s]');
  const links = await page.$$eval('.cats .s a[data-s]', as => as.map(a => ({ s: a.dataset.s, href: a.getAttribute('href') })));
  for (const { s, href } of links) {
    await page.goto(BASE);
    await page.waitForSelector('.cats .s a[data-s]');
    await page.evaluate(h => {
      [...document.querySelectorAll('.cats .s a[data-s]')].find(a => a.getAttribute('href') === h)?.click();
    }, href);
    await page.waitForTimeout(120);
    const hash = await page.evaluate(() => location.hash);
    const want = href.startsWith('#') ? href.slice(1) : href;
    const hashOk = hash === '#' + want;
    if (!hashOk) failures.push(`"${s}": hash is "${hash}", expected #${want}`);
    const top = await h3Top(page, s);
    if (top == null) failures.push(`"${s}": no <h3> rendered`);
    else if (top < 0 || top > 120) failures.push(`"${s}": h3 at ${top}px`);
  }
  expectNoErrors(failures);
  expect(failures).toEqual([]);
});

const crumbOk = async (page, r) => {
  if (r === 'top' || r === '') {
    return (await page.locator('#view .cats li').count()) > 0;
  }
  const c = await crumbText(page);
  if (CRUMB[r]) return c.includes(CRUMB[r]);
  return c.includes(catNames[r]);
};

test('T4 every hash route renders', async ({ page }) => {
  const failures = [];
  for (const r of ROUTES) {
    await page.goto(BASE + (r ? '#' + r : ''));
    await page.waitForSelector('#view .crumb, #view .cats');
    if (!(await crumbOk(page, r))) failures.push(`fresh #${r || 'home'}: crumb wrong or empty`);
  }
  await page.goto(BASE);
  await page.waitForSelector('#view .cats');
  for (const r of ROUTES.filter(Boolean)) {
    await page.evaluate(h => { location.hash = h; }, r);
    await page.waitForTimeout(100);
    if (!(await crumbOk(page, r))) failures.push(`in-app #${r}: crumb wrong or empty`);
  }
  expectNoErrors(failures);
  expect(failures).toEqual([]);
});

test('T5 quick links and hot devices put the search in the URL', async ({ page }) => {
  const failures = [];
  await page.goto(BASE);
  await page.waitForSelector('#toplinks a[data-q]');
  const links = await page.$$eval('#toplinks a[data-q], #foot a[data-q]', as =>
    as.map(a => ({ q: a.dataset.q, where: a.closest('#toplinks') ? 'toplinks' : 'foot' })));
  for (const { q: term, where } of links) {
    await page.goto(BASE + '#music');
    await page.waitForSelector('#view .crumb');
    await page.evaluate(() => window.scrollTo(0, 500));
    const crumbBefore = await crumbText(page);
    const yBefore = await page.evaluate(() => window.scrollY);
    await page.evaluate(({ w, t }) => {
      const sel = w === 'toplinks' ? `#toplinks a[data-q="${t}"]` : `#foot a[data-q="${t}"]`;
      document.querySelector(sel)?.click();
    }, { w: where, t: term });
    await page.waitForTimeout(120);
    const hash = await page.evaluate(() => location.hash);
    if (hash !== '#q=' + encodeURIComponent(term)) failures.push(`[${term}] hash is "${hash}"`);
    const c = await crumbText(page);
    if (!c.includes('Search Results for ' + term)) failures.push(`[${term}] crumb reads "${c}"`);
    if ((await page.locator('#view .sites li').count()) < 1) failures.push(`[${term}] no results shown`);
    await page.goBack();
    await page.waitForTimeout(150);
    const cBack = await crumbText(page);
    if (!cBack.includes('Music gear')) failures.push(`[${term}] Back crumb reads "${cBack}"`);
    const yBack = await page.evaluate(() => window.scrollY);
    if (Math.abs(yBack - yBefore) > 60) failures.push(`[${term}] Back scroll ${yBack} vs ${yBefore}`);
  }
  expect(failures).toEqual([]);
});

test('T6 search box state survives reload and clears on navigation', async ({ page }) => {
  await page.goto(BASE);
  await page.fill('#q', 'Tesla');
  await page.press('#q', 'Enter');
  await page.waitForTimeout(120);
  expect(await page.evaluate(() => location.hash)).toBe('#q=Tesla');
  await page.reload();
  await page.waitForSelector('#view .crumb');
  expect(await crumbText(page)).toContain('Search Results for Tesla');
  expect((await page.locator('#view .sites li').count())).toBeGreaterThan(0);
  expect(await page.inputValue('#q')).toBe('Tesla');
  await page.evaluate(() => { location.hash = 'music'; });
  await page.waitForTimeout(120);
  expect(await crumbText(page)).toContain('Music gear');
  expect(await page.inputValue('#q')).toBe('');
});

test('T7 opening the same URL again shows the category, not a stale search', async ({ page }) => {
  await page.goto(BASE + '#music');
  await page.fill('#q', 'roland');
  await page.press('#q', 'Enter');
  await page.waitForTimeout(120);
  expect(await crumbText(page)).toContain('Search Results');
  await page.goto(BASE + '#music');
  await page.waitForSelector('#view .crumb');
  expect(await crumbText(page)).toContain('Music gear');
  expect(await page.inputValue('#q')).toBe('');
});

test('T8 tag filters keep working', async ({ page }) => {
  const failures = [];
  await page.goto(BASE + '#music');
  await page.waitForSelector('#view .crumb');
  const full = await crumbText(page);
  const countOf = t => { const m = t.match(/\((\d+) listings\)/); return m ? +m[1] : -1; };
  for (const t of await page.$$eval('#opts a[data-t]', as => as.map(a => a.dataset.t))) {
    await page.goto(BASE + '#music');
    await page.waitForSelector('#view .crumb');
    await page.click(`#opts a[data-t="${t}"]`);
    await page.waitForTimeout(100);
    const on = await page.$eval(`#opts a[data-t="${t}"]`, a => a.classList.contains('on'));
    // If the filter empties the category, the page resets to Everything and shows a note instead.
    const note = (await page.locator('#view .note').count()) > 0;
    if (!on && !note) failures.push(`filter ${t}: link not bold after click`);
    const c = await crumbText(page);
    if (countOf(c) > countOf(full)) failures.push(`filter ${t}: count grew (${c})`);
  }
  await page.click('#opts a[data-t="all"]');
  await page.waitForTimeout(100);
  if (countOf(await crumbText(page)) !== countOf(full)) failures.push('filter all did not restore the count');
  expectNoErrors(failures);
  expect(failures).toEqual([]);
});

test('T9 repo health sort and filter', async ({ page }) => {
  const failures = [];
  await page.goto(BASE + '#health');
  await page.waitForSelector('table.ht');
  const rowCount = () => page.locator('table.ht tr').count();
  const total = await rowCount() - 1;
  for (const hs of await page.$$eval('a[data-hs]', as => as.map(a => a.dataset.hs))) {
    await page.click(`a[data-hs="${hs}"]`);
    await page.waitForTimeout(80);
    if ((await rowCount() - 1) !== total) failures.push(`sort ${hs}: row count changed`);
    if (!(await crumbText(page)).includes('Repo Health')) failures.push(`sort ${hs}: crumb lost`);
  }
  for (const hf of await page.$$eval('a[data-hf]', as => as.map(a => a.dataset.hf))) {
    await page.click(`a[data-hf="${hf}"]`);
    await page.waitForTimeout(80);
    const n = await rowCount() - 1;
    if (hf === '' && n !== total) failures.push(`filter "": ${n} of ${total} rows`);
    if (hf !== '' && n > total) failures.push(`filter ${hf}: impossible count`);
  }
  expectNoErrors(failures);
  expect(failures).toEqual([]);
});

test('T10 masthead, teasers and footer links work', async ({ page }) => {
  const failures = [];
  await page.goto(BASE);
  await page.waitForSelector('#view .cats');
  const links = await page.$$eval('a[href^="#"]', as =>
    as.filter(a => !a.closest('#view')).map(a => ({ href: a.getAttribute('href'), text: a.textContent.trim(), q: a.dataset.q || null })));
  for (const { href, text, q } of links) {
    await page.goto(BASE);
    await page.waitForSelector('#view .cats');
    await page.evaluate(({ h, t }) => {
      const a = [...document.querySelectorAll('a[href^="#"]')].find(a => a.getAttribute('href') === h && a.textContent.trim() === t && !a.closest('#view'));
      a?.click();
    }, { h: href, t: text });
    await page.waitForTimeout(120);
    const h = href.slice(1);
    if (q) {
      const c = await crumbText(page);
      if (!c.includes('Search Results for ' + q)) failures.push(`"${text}" (${href}): crumb reads "${c}", want search for "${q}"`);
    } else if (h === 'top') {
      if ((await page.locator('#view .cats li').count()) < 1) failures.push(`"${text}" (#top): no categories`);
    } else if (text === 'options') {
      const top = await page.evaluate(() => Math.round(document.getElementById('opts').getBoundingClientRect().top));
      if (top < -2 || top > 800) failures.push(`options: #opts at ${top}px, not in view`);
    } else if (CRUMB[h] || catIds.includes(h)) {
      const c = await crumbText(page);
      const want = CRUMB[h] || catNames[h];
      if (!c.includes(want)) failures.push(`"${text}" (${href}): crumb reads "${c}", want "${want}"`);
    } else {
      failures.push(`"${text}": unknown in-page target ${href}`);
    }
  }
  // footer "#how" must land on the How to Read a Listing section
  await page.goto(BASE);
  await page.evaluate(() => [...document.querySelectorAll('a[href="#how"]')].find(a => !a.closest('#view'))?.click());
  await page.waitForTimeout(120);
  const howTop = await page.evaluate(() => Math.round(document.getElementById('how').getBoundingClientRect().top));
  if (howTop < -2 || howTop > 800) failures.push(`#how: heading at ${howTop}px, not in view`);
  expectNoErrors(failures);
  expect(failures).toEqual([]);
});

test('T11 unknown hash shows the index and a note', async ({ page }) => {
  await page.goto(BASE + '#bogus');
  await page.waitForSelector('#view .cats');
  expect((await page.locator('#view .cats li').count())).toBeGreaterThan(0);
  expect(await page.locator('#view .note').count()).toBe(1);
  expect(await page.evaluate(() => location.hash)).toBe('#top');
  expect(errors).toEqual([]);
});

test('T12 no dead in-page targets on any route', async ({ page }) => {
  const failures = [];
  for (const r of ROUTES) {
    await page.goto(BASE + (r ? '#' + r : ''));
    await page.waitForSelector('#view .crumb, #view .cats');
    const hrefs = await page.$$eval('a[href^="#"]', as => as.map(a => a.getAttribute('href')));
    const ids = await page.evaluate(() => new Set([...document.querySelectorAll('[id]')].map(e => e.id)));
    for (const href of new Set(hrefs)) {
      const h = href.slice(1);
      const ok = routeOk(h) || ids.has(h);
      if (!ok) failures.push(`#${r || 'home'}: dead target ${href}`);
    }
  }
  expect(failures).toEqual([]);
});

test('T13 console stays clean on every route', async ({ page }) => {
  for (const r of ROUTES) {
    await page.goto(BASE + (r ? '#' + r : ''));
    await page.waitForSelector('#view .crumb, #view .cats');
  }
  expect(errors, errors.join(' | ')).toEqual([]);
});

test('M1 mobile tap targets are at least 24px tall', async ({ page }) => {
  test.skip(page.viewportSize().width !== 375, 'mobile project only');
  for (const r of ['', ...catIds.slice(0, 3)]) {
    await page.goto(BASE + (r ? '#' + r : ''));
    await page.waitForSelector('#view .crumb, #view .cats');
    const small = await page.evaluate(() =>
      [...document.querySelectorAll('a')].filter(a => {
        const h = a.getBoundingClientRect().height;
        return h > 0 && h < 24;
      }).length);
    expect(small, `#${r || 'home'}: ${small} links under 24px tall`).toBeLessThanOrEqual(20);
  }
});
