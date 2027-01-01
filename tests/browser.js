/* Opens every demo in a real browser, in both languages and two widths, and uses its main feature. */
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { readdirSync } from 'node:fs';
import { extname, join, normalize } from 'node:path';
import { chromium } from 'playwright-core';
const root = new URL('..', import.meta.url).pathname, TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.jpg': 'image/jpeg', '.pdf': 'application/pdf', '.json': 'application/json', '.webp': 'image/webp' };
const server = createServer(async (q, r) => { let f = normalize(decodeURIComponent(new URL(q.url, 'http://x').pathname)); if (f.endsWith('/')) f += 'index.html'; try { const body = await readFile(join(root, f)); r.writeHead(200, { 'content-type': TYPES[extname(f)] || 'text/plain' }).end(body); } catch { r.writeHead(404).end(); } });
await new Promise(ok => server.listen(0, '127.0.0.1', ok));
const base = process.env.SITE || `http://127.0.0.1:${server.address().port}/`, shots = process.env.SHOTS;
const browser = await chromium.launch({ channel: 'chrome' }), failed = [];
const has = async (p, text) => p.getByText(text).first().waitFor({ timeout: 9000 });
const click = (p, name, o = {}) => p.getByRole('button', { name, exact: true, ...o }).first().click();
const USE = {
  'saas-platform': async p => { await p.selectOption('#flaw', 'test'); await click(p, 'Release it'); await has(p, /a test failed/); },
  'hr-crm': async p => { await p.fill('#job', 'Tester'); await click(p, 'Create quote'); await p.locator('td', { hasText: 'Tester' }).waitFor(); await click(p, 'Mark as signed'); await click(p, 'Issue deposit'); await click(p, 'Invoices'); await has(p, /-002/); },
  vibestream: async p => { await click(p, 'Play'); await p.waitForFunction(() => parseFloat(document.getElementById('pos').style.width) > 1); await click(p, 'Pause'); await p.fill('#post', '<img src=x onerror=alert(1)>'); await click(p, 'Post'); await has(p, '<img src=x'); },
  'security-console': async p => { await has(p, /always wins/); await p.fill('#target', 'api.shop.example'); await has(p, /Allowed by/); await click(p, 'Replay'); await has(p, /Event [1-9]/); },
  'video-streaming': async p => { await click(p, 'Stop Statistics'); await click(p, 'Play Salt road'); await has(p, '1 event waiting'); await click(p, 'Start Statistics'); await has(p, 'Drama, 1 views'); },
  'surf-club': async p => { await p.locator('#ad').fill('7'); await has(p, '1050 MAD'); },
  'manager-game': async p => { for (let i = 0; i < 4; i++) await click(p, 'Live the day'); await click(p, 'Go on stage'); await p.locator('canvas').waitFor(); await p.keyboard.press('d'); },
  'trading-lab': async p => { const b = await p.locator('#slow').boundingBox(), y = b.y + b.height / 2; await p.mouse.move(b.x + b.width * 0.22, y); await p.mouse.down(); for (const k of [0.4, 0.6, 0.85]) await p.mouse.move(b.x + b.width * k, y); await p.mouse.up(); if (+(await p.inputValue('#slow')) < 90) throw new Error('slider lost while dragging'); },
  'order-microservices': async p => { await p.selectOption('#health', 'down'); for (let i = 0; i < 4; i++) await click(p, 'Place an order'); await has(p, 'Refused at once'); },
  'it-marketplace': async p => { await click(p, 'العربية'); await p.locator('[dir=rtl]').waitFor(); await click(p, 'English'); await p.fill('#q', 'ecran'); await has(p, 'Sold out'); },
  'video-pipeline': async p => { await click(p, 'Research: Run'); await click(p, 'Script: Run'); await click(p, 'Approval: Approve'); await has(p, /no source/); await p.fill('#s2', 'Notes'); await click(p, 'Research: Run'); await click(p, 'Script: Run'); await click(p, 'Approval: Approve'); await click(p, 'Render: Run'); await has(p, /Spent \$4/); },
  'online-shop': async p => { await click(p, 'Add to basket: Clay bowl'); await click(p, 'Basket (1)'); await p.getByRole('button', { name: /^Pay/ }).click(); await has(p, 'Invoice 1001'); },
  'realtime-tasks': async p => { await click(p, 'Go offline: Phone'); await p.fill('#n0', 'Buy chalk'); await p.press('#n0', 'Enter'); await has(p, '1 change(s) waiting'); await click(p, 'Go online: Phone'); await has(p, 'New task: Buy chalk'); },
  'student-videos': async p => { await p.locator('#cr').fill('12'); if (await p.getByRole('button', { name: 'Approve this lesson' }).isEnabled()) throw new Error('over budget but can approve'); await click(p, 'Play'); await p.waitForFunction(() => +document.getElementById('seek').value > 0.5); },
  'pet-shop': async p => { await p.fill('#webp', 'Rex'); await click(p, '09:00'); await has(p, 'Rex'); },
  'commerce-crm': async p => { await click(p, 'Add order'); await click(p, 'Mark as paid #103'); await p.locator('time', { hasText: '#103' }).first().waitFor(); }
};
const slugs = readdirSync(join(root, 'demos'), { withFileTypes: true }).filter(d => d.isDirectory()).map(d => d.name);
const check = async slug => {
  for (const [locale, width] of [['en-GB', 1180], ['fr-FR', 360]]) {
    const ctx = await browser.newContext({ locale, viewport: { width, height: 900 } }), p = await ctx.newPage(), errors = [];
    p.on('pageerror', e => errors.push(e.message)); p.on('console', m => m.type() === 'error' && !/Failed to load resource|open-meteo/.test(m.text()) && errors.push(m.text()));
    try {
      await p.goto(base + `demos/${slug}/`); await p.locator('#app > *').first().waitFor({ timeout: 9000 }); await p.waitForTimeout(300);
      if (shots) await p.screenshot({ path: `${shots}/${slug}-${width}.png`, fullPage: true });
      const wide = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth); if (wide > 0) errors.push(`page is ${wide}px too wide`);
      if (/undefined|NaN|\[object/.test(await p.innerText('body'))) errors.push('broken text');
      if (width > 1000) { if (!USE[slug]) throw new Error('no browser test'); await USE[slug](p); }
    } catch (e) { errors.push(e.message.split('\n').slice(0, 3).join(' ')); }
    if (errors.length) failed.push(`${slug} ${width}: ${errors.join(' | ')}`);
    await ctx.close();
  }
};
const queue = [...slugs]; await Promise.all(Array.from({ length: 4 }, async () => { while (queue.length) await check(queue.shift()); }));
const p = await browser.newPage({ locale: 'en-GB', viewport: { width: 1280, height: 850 } });
for (const slug of slugs) { await p.goto(base + '#' + slug); await p.locator(`iframe[src="demos/${slug}/"]`).waitFor({ timeout: 5000 }).catch(() => failed.push(slug + ': demo missing from its project page')); }
await p.goto(base + '#hr-crm'); await p.click('[data-try]'); await p.frameLocator('.try iframe').locator('#job').waitFor({ timeout: 9000 }).catch(() => failed.push('embedded demo did not load')); await p.waitForTimeout(900);
if (shots) await p.screenshot({ path: shots + '/embedded.png' });
/* The portfolio itself: search, shared links, live data, and no network. */
const site = async (name, use, opts = {}) => {
  const ctx = await browser.newContext({ locale: 'en-GB', viewport: { width: opts.width || 1280, height: 850 } }), q = await ctx.newPage(), errors = [];
  q.on('pageerror', e => errors.push(e.message));
  await q.route('https://api.github.com/**', r => opts.offline ? r.abort() : r.fulfill({ json: [{ full_name: 'bamboutcho-bit/rabat-surf-club', pushed_at: '2026-12-20T10:00:00Z' }, { full_name: 'bamboutcho-bit/trading-lab', pushed_at: '2026-12-21T10:00:00Z' }] }));
  await q.route('**/data/builds.json', r => opts.offline ? r.abort() : r.fulfill({ json: [{ slug: 'trading-lab', tests: { unit: 70, integration: 30, e2e: 10 }, shots: [{ src: 'img/surf-photo.jpg', w: 800, h: 500 }] }] }));
  try { await use(q); const wide = await q.evaluate(() => document.documentElement.scrollWidth - innerWidth); if (wide > 0) errors.push(`page is ${wide}px too wide`); } catch (e) { errors.push(e.message.split('\n').slice(0, 3).join(' ')); }
  if (errors.length) failed.push(`site, ${name}: ${errors.join(' | ')}`); await ctx.close();
};
const eq = (a, b) => { if (a !== b) throw new Error(`expected ${b}, got ${a}`); };
await Promise.all([
  site('search', async q => { await q.goto(base + '#work'); await q.fill('#find', 'ecran tactile'); await q.locator('.none').waitFor(); await q.fill('#find', 'kafka'); eq(await q.locator('.panel').count(), 2); eq(await q.innerText('#count'), '2 projects'); eq(await q.locator('.stars .dim').count(), 14); eq(new URL(q.url()).hash, '#work?q=kafka'); await q.reload(); eq(await q.inputValue('#find'), 'kafka'); eq(await q.locator('.panel').count(), 2); await q.fill('#find', '<img src=x>'); eq(await q.locator('.panel').count(), 0); await q.click('.none [data-clear]'); await q.locator('.panel').first().waitFor(); eq(await q.locator('.panel').count(), 16); }),
  site('skill link', async q => { await q.goto(base + '#hr-crm'); await q.click('.stack [data-tech="MySQL"]'); await q.locator('.using').waitFor(); eq(new URL(q.url()).hash, '#work?tech=MySQL'); const n = await q.locator('.panel').count(); await q.locator('.panel').first().click(); await q.locator('.cover').waitFor(); await q.goBack(); await q.locator('.using').waitFor(); eq(await q.locator('.panel').count(), n); }),
  site('live data', async q => { await q.goto(base); await q.getByText('1 full version built and tested, 110 tests passing.').waitFor(); await q.goto(base + '#trading-lab'); await q.getByRole('link', { name: 'Read the full code' }).waitFor(); await q.locator('#fresh', { hasText: '21 December 2026' }).waitFor(); await q.goto(base + '#hr-crm'); await q.locator('h1', { hasText: 'HR CRM' }).waitFor(); eq(await q.locator('.full').count(), 0); }, { width: 390 }),
  site('without network', async q => { await q.goto(base + '#surf-club'); await q.locator('.cover').waitFor(); await q.waitForTimeout(400); eq(await q.locator('.full').count(), 0); }, { offline: true }),
  site('star wall', async q => { await q.goto(base); const b = await q.locator('.stars').boundingBox(); await q.mouse.move(b.x + b.width / 2, b.y + b.height / 2); await q.mouse.move(b.x + b.width / 2 + 4, b.y + b.height / 2); await q.waitForFunction(() => [...document.querySelectorAll('.stars a')].filter(a => parseFloat(a.style.getPropertyValue('--r')) > 0).length > 3); if (shots) { await q.waitForTimeout(900); await q.screenshot({ path: shots + '/home.png' }); await q.fill('#find', 'java'); await q.waitForTimeout(500); await q.locator('#work').screenshot({ path: shots + '/search.png' }); } })
]);
await browser.close(); server.close();
console.log(failed.length ? failed.join('\n') : `${slugs.length} demos passed`); process.exitCode = failed.length ? 1 : 0;
