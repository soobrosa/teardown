// No-JavaScript tests (Phase 3): the prerendered page, all.html, and the size budget.
import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import { execFileSync } from 'node:child_process';
import { BASE } from './helpers.mjs';

const indexSrc = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const dataSrc = readFileSync(new URL('../data.js', import.meta.url), 'utf8');
const healthSrc = readFileSync(new URL('../health.js', import.meta.url), 'utf8');
const { E, CHECKED } = new Function(dataSrc + '\n;return {E,CHECKED};')();
const gz = b => gzipSync(b).length;

test.describe('JavaScript disabled', () => {
  test.use({ javaScriptEnabled: false });

  test('N1 home shows categories, checked date and headlines', async ({ page }) => {
    await page.goto(BASE);
    await page.waitForSelector('.cats li');
    expect(await page.locator('.cats li').count()).toBeGreaterThan(10);
    expect((await page.locator('#chk').textContent()).trim()).toBe(CHECKED);
    expect(await page.locator('#tickStrip a').count()).toBeGreaterThan(10);
    expect((await page.locator('#toplinks').textContent()).trim()).not.toBe('');
    expect((await page.locator('#foot').textContent()).trim()).not.toBe('');
    // the noscript note points to all.html
    await expect(page.locator('#view noscript a[href="all.html"]')).toHaveCount(1);
  });
});

test('N2 all.html lists every non-archived entry once', async ({ page }) => {
  await page.goto(BASE + 'all.html');
  await page.waitForSelector('ul.sites li');
  const want = E.filter(e => !e.arch).length;
  expect(await page.locator('ul.sites li').count()).toBe(want);
  const ids = await page.evaluate(() => [...document.querySelectorAll('[id]')].map(el => el.id));
  const dups = ids.filter((v, i) => ids.indexOf(v) !== i);
  expect(dups).toEqual([]);
});

test.describe('N3 with JavaScript the page renders exactly as before prerendering', () => {
  test.use({ reducedMotion: 'reduce' }); // freeze the JS-driven ticker for a deterministic shot

  test('screenshots match pixel for pixel', async ({ page }, testInfo) => {
    // "before": the same index.html with the prerendered regions stripped
    const before = indexSrc.replace(/(<!--pr:[a-z]+-->)[\s\S]*?(<!--\/pr:[a-z]+-->)/g, '$1$2');
    await page.route(/^http:\/\/127\.0\.0\.1:4173\/$/, route =>
      route.fulfill({ body: before, contentType: 'text/html; charset=utf-8' }));
    await page.goto(BASE);
    await page.waitForSelector('.cats li');
    await page.waitForTimeout(300);
    const shotBefore = await page.screenshot({ animations: 'disabled', fullPage: true });

    await page.unrouteAll();
    await page.goto(BASE);
    await page.waitForSelector('.cats li');
    await page.waitForTimeout(300);
    const shotAfter = await page.screenshot({ animations: 'disabled', fullPage: true });

    const diff = Buffer.compare(shotBefore, shotAfter);
    expect(diff, 'home screenshot changed after prerendering').toBe(0);
  });
});

test('N4 prerender --check passes right after a run', async () => {
  execFileSync('node', ['scripts/prerender.mjs'], { cwd: new URL('..', import.meta.url).pathname });
  execFileSync('node', ['scripts/prerender.mjs', '--check'], { cwd: new URL('..', import.meta.url).pathname });
});

test('N5 size budget: +15 KB gzipped HTML, < 100 KB total transfer', async () => {
  const before = indexSrc.replace(/(<!--pr:[a-z]+-->)[\s\S]*?(<!--\/pr:[a-z]+-->)/g, '$1$2');
  const delta = gz(indexSrc) - gz(before);
  expect(delta, 'prerender added ' + delta + ' gzipped bytes').toBeLessThanOrEqual(15 * 1024);
  const total = gz(indexSrc) + gz(dataSrc) + gz(healthSrc);
  expect(total, 'total transfer ' + total + ' bytes').toBeLessThan(100 * 1024);
});
