// Screenshots of the real review.html (read-only); writes PNGs beside this script under shots/.
import { createRequire } from 'module';
import { fileURLToPath } from 'url';
import path from 'path';
const require = createRequire('/opt/node22/lib/node_modules/');
const { chromium } = require('playwright');
const here = path.dirname(fileURLToPath(import.meta.url));
const url = 'file:///tmp/entrust/agent-skills/run-f9457f71c265/iter1/review/review.html';
const scale = +(process.env.SCALE || 2);
const only = process.env.ONLY ? process.env.ONLY.split(',') : null;
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: scale });
const page = await ctx.newPage();
const errors = [];
page.on('console', m => { if (m.type() === 'error') errors.push('console: ' + m.text()); });
page.on('pageerror', e => errors.push('pageerror: ' + e.message));
await page.goto(url, { waitUntil: 'load' });
await page.waitForTimeout(1000);
const go = async (hash) => { await page.evaluate(h => { location.hash = h; }, hash); await page.waitForTimeout(700); };
const scrollTo = async (sel, offset = 0) => { await page.evaluate(([s, o]) => { const el = document.querySelector(s); if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - o); }, [sel, offset]); await page.waitForTimeout(300); };
const shot = async (name) => { if (only && !only.includes(name)) return; await page.screenshot({ path: path.join(here, 'shots', name + '.png') }); console.log('shot', name); };

const steps = [
  ['r01-summary', async () => { await go('#summary'); await page.evaluate(() => window.scrollTo(0, 0)); }],
  ['r02-summary-routes', async () => { await go('#summary'); await scrollTo('#summary-routes', 140); }],
  ['r03-route-change-step7', async () => { await go('#summary/route1/step7'); await page.waitForTimeout(400); }],
  ['r04-route-gate', async () => { await go('#summary/route2/step3'); await page.waitForTimeout(400); }],
  ['r05-decisions', async () => { await go('#decisions'); await page.evaluate(() => window.scrollTo(0, 0)); }],
  ['r06-finding-gate-ok-exit', async () => { await go('#decisions/' + (process.env.FKEY || 'fgate-ok-exit')); }],
  ['r07-question-q5', async () => { await go('#decisions/q5'); }],
  ['r08-diff-skill-steps', async () => { await go('#diff/b' + (process.env.DB || '35')); }],
  ['r09-diff-check-mjs', async () => { await go('#diff/b' + (process.env.DB2 || '123')); }],
  ['r10-details', async () => { await go('#details'); await page.evaluate(() => window.scrollTo(0, 0)); }],
];
for (const [name, act] of steps) {
  if (only && !only.includes(name)) continue;
  await act();
  await shot(name);
}
console.log('ERRORS', errors.length, JSON.stringify(errors));
await browser.close();
