const { chromium } = require('playwright');
const fs = require('node:fs/promises');
const path = require('node:path');
(async () => {
  await fs.mkdir('docs/screenshots', { recursive: true });
  const browser = await chromium.launch({ headless: true });
  const pages = [
    ['dashboard', 1440, 1255, '?tab=dashboard'],
    ['pos', 1440, 845, '?tab=pos'],
    ['orders', 1440, 1110, '?tab=orders'],
    ['catalog', 1440, 1020, '?tab=catalog'],
    ['waiter-mobile', 450, 920, '?mode=waiter&tab=pos'],
  ];
  try {
    for (const [name, width, height, query] of pages) {
      const context = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 1, serviceWorkers: 'block', locale: 'hr-HR', timezoneId: 'Europe/Zagreb' });
      const page = await context.newPage();
      const errors = [];
      page.on('pageerror', error => errors.push(error.message));
      await page.route('**/*', route => route.request().url().startsWith('http://127.0.0.1:8123/') ? route.continue() : route.abort());
      await page.goto('http://127.0.0.1:8123/' + query);
      await page.addScriptTag({ path: 'docs/preview/fixture.js' });
      await page.locator('#adminPanel').waitFor({ state: 'visible' });
      if (name === 'waiter-mobile') {
        await page.locator('[data-category="Kava"]').click();
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
        if (overflow) throw new Error('Mobile viewport overflows horizontally');
      }
      if (errors.length) throw new Error(errors.join('\n'));
      await page.screenshot({ path: 'docs/screenshots/' + name + '.jpg', type: 'jpeg', quality: 87, animations: 'disabled' });
      await context.close();
    }
  } finally { await browser.close(); }
  const gallery = [
    '### Sales analytics',
    '![Siply sales dashboard](docs/screenshots/dashboard.jpg)',
    '### Point of sale',
    '![Siply point of sale](docs/screenshots/pos.jpg)',
    '### Order preparation and inventory',
    '<table><tr><td><img src="docs/screenshots/orders.jpg" alt="Live order preparation board"></td><td><img src="docs/screenshots/catalog.jpg" alt="Product catalogue and stock"></td></tr></table>',
    '### Mobile waiter web app',
    '<img src="docs/screenshots/waiter-mobile.jpg" alt="Mobile waiter POS" width="340">',
  ].join('\n\n');
  const readme = await fs.readFile('README.md', 'utf8');
  const start = '<!-- SCREENSHOT_GALLERY -->';
  const end = '<!-- END_SCREENSHOT_GALLERY -->';
  if (!readme.includes(start)) throw new Error('Missing gallery marker');
  const updated = readme.includes(end)
    ? readme.slice(0,readme.indexOf(start)) + start + '\n\n' + gallery + '\n\n' + end + readme.slice(readme.indexOf(end)+end.length)
    : readme.replace(start, start + '\n\n' + gallery + '\n\n' + end);
  await fs.writeFile('README.md', updated);
})().catch(error => { console.error(error); process.exitCode = 1; });
