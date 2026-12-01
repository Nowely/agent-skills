// Screenshots of every frame of mockups.html beside this script, light and dark, into shots/.
import { createRequire } from 'module';
import { fileURLToPath } from 'url';
import path from 'path';
const require = createRequire('/opt/node22/lib/node_modules/');
const { chromium } = require('playwright');
const here = path.dirname(fileURLToPath(import.meta.url));
const scale = +(process.env.SCALE || 2);
const only = process.env.ONLY ? process.env.ONLY.split(',') : null;
const themes = (process.env.THEMES || 'light,dark').split(',');
const browser = await chromium.launch();
const errors = [];
for (const theme of themes) {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: scale, colorScheme: theme });
  const page = await ctx.newPage();
  page.on('console', m => { if (m.type() === 'error') errors.push(theme + ' console: ' + m.text()); });
  page.on('pageerror', e => errors.push(theme + ' pageerror: ' + e.message));
  await page.goto('file://' + path.join(here, 'mockups.html'), { waitUntil: 'load' });
  await page.evaluate(t => document.documentElement.setAttribute('data-theme', t), theme);
  await page.evaluate(() => window.dispatchEvent(new Event('resize')));
  await page.waitForTimeout(400);
  // horizontal overflow check per frame
  const over = await page.evaluate(() => [...document.querySelectorAll('section.mk')].map(s => [s.id, s.scrollWidth, s.clientWidth, Math.round(s.getBoundingClientRect().height)]));
  console.log(theme, 'frames [id, scrollWidth, clientWidth, height]', JSON.stringify(over), 'docWidth', await page.evaluate(() => document.documentElement.scrollWidth));
  for (const id of ['a', 'b', 'c', 'd', 'e', 'f']) {
    if (only && !only.includes(id)) continue;
    const el = await page.$('#mk-' + id);
    await el.screenshot({ path: path.join(here, 'shots', `m-${id}-${theme}.png`) });
    console.log('shot', id, theme);
  }
  await ctx.close();
}
console.log('ERRORS', errors.length, JSON.stringify(errors));
await browser.close();
