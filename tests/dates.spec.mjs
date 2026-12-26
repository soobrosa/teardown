// Date rollover tests (Phase 2): the NEW! window, ticker sort and blurb must all
// derive from CHECKED, including the December -> January turn.
// data.js is served through request interception with a rewritten CHECKED, so the
// file itself is never edited by the tests.
import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { BASE } from './helpers.mjs';

const dataSrc = readFileSync(new URL('../data.js', import.meta.url), 'utf8');
// "Today's" CHECKED is read from data.js so the test survives the weekly bump;
// load() rewrites it to simulate other dates.
const TODAY_CHECKED = dataSrc.match(/const CHECKED='[^']+';/)[0];
const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const FULL = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const [CHK_D, CHK_M, CHK_Y] = TODAY_CHECKED.match(/'([^']+)'/)[1].split(' ');
const CHK_MI = MONTHS.indexOf(CHK_M.slice(0, 3));
const PREV_M = MONTHS[(CHK_MI + 11) % 12];
const PREV_Y = CHK_MI > 0 ? +CHK_Y : +CHK_Y - 1;

const INJECTED_ROW = '["music","Akai","Injected December row","https://github.com/example/injected","Dec 2026",["example/injected"],[],"Injected for the date rollover test"],';

async function load(page, checked, withRow = false) {
  let body = dataSrc;
  if (checked) body = body.replace(TODAY_CHECKED, "const CHECKED='" + checked + "';");
  if (withRow) body = body.replace('const E=[', 'const E=[' + INJECTED_ROW);
  await page.route('**/data.js', route => route.fulfill({ body, contentType: 'text/javascript' }));
}
const tickerDates = page => page.$$eval('#tickStrip i', els => els.map(e => e.textContent.trim()));
const tickerOrderSane = labels => {
  const rank = l => {
    const m = l.match(/([A-Z]{3}) (\d{4})$/); // labels are ranges ending in "MON YYYY"
    return +m[2] * 12 + MONTHS.findIndex(x => x.toUpperCase() === m[1]);
  };
  for (let i = 1; i < labels.length; i++) if (rank(labels[i]) > rank(labels[i - 1])) return false;
  return true;
};

test('D1 with today\'s CHECKED the ticker and blurb are unchanged', async ({ page }) => {
  await load(page, null);
  await page.goto(BASE + '#new');
  await page.waitForSelector('#view .sites li');
  await expect(page.locator('#view p').nth(1)).toHaveText(PREV_Y === +CHK_Y
    ? `Everything reported in ${FULL[MONTHS.indexOf(PREV_M)]} and ${FULL[CHK_MI]} ${CHK_Y}.`
    : `Everything reported in ${FULL[MONTHS.indexOf(PREV_M)]} ${PREV_Y} and ${FULL[CHK_MI]} ${CHK_Y}.`);
  const labels = await tickerDates(page);
  const live = labels.slice(0, labels.length / 2); // strip holds the list twice for the loop
  expect(live.length).toBeGreaterThan(10);
  expect(tickerOrderSane(live)).toBe(true);
  expect(live[0].endsWith(MONTHS[CHK_MI].toUpperCase() + ' ' + CHK_Y) ||
         live[0].endsWith(PREV_M.toUpperCase() + ' ' + PREV_Y)).toBe(true);
  await expect(page.locator('#tickStrip')).toBeVisible();
});

test('D2 a December CHECKED puts December first and drops October', async ({ page }) => {
  await load(page, '3 December 2026', true);
  await page.goto(BASE);
  await page.waitForSelector('#tickStrip a');
  const labels = await tickerDates(page);
  expect(labels[0]).toBe('DEC 2026');
  expect(labels.some(l => l === 'OCT 2026')).toBe(false);
  // the injected Dec 2026 row is flagged NEW! and listed on What's New
  await page.goto(BASE + '#new');
  await page.waitForSelector('#view .sites li');
  const li = page.locator('#view .sites li', { hasText: 'Injected December row' });
  await expect(li).toHaveCount(1);
  await expect(li.locator('.new')).toHaveCount(1);
  await expect(page.locator('#view p').nth(1)).toHaveText('Everything reported in November and December 2026.');
});

test('D3 the January rollover keeps December rows NEW', async ({ page }) => {
  await load(page, '5 January 2027', true);
  await page.goto(BASE + '#new');
  await page.waitForSelector('#view .sites li');
  await expect(page.locator('#view p').nth(1)).toHaveText('Everything reported in December 2026 and January 2027.');
  const li = page.locator('#view .sites li', { hasText: 'Injected December row' });
  await expect(li).toHaveCount(1);
  await expect(li.locator('.new')).toHaveCount(1);
});
