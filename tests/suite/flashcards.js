/* Flashcards (src/js/features/400-flashcards.js) in the real build: nav entry, per-cert deck
 * counts with a domain filter, keyboard flip and Got it / Missed it grading, a Missed card
 * reappearing later in the same session, saving across a restart, and import merge. */
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const U = '__CW_APP__'; const dir = path.join(__dirname, 'pflashcards'); fs.rmSync(dir, { recursive: true, force: true }); const errs = [];
const kpis = async p => (await Promise.all(['due', 'learned', 'missed'].map(k => p.locator('#fc-n-' + k).innerText()))).join('/');
const card = async p => `${(await p.locator('#fc-pos').innerText())} | ${(await p.locator('#fc-term').innerText())}`;
(async () => {
  let ctx = await chromium.launchPersistentContext(dir, { viewport: { width: 1024, height: 1000 } }); let p = ctx.pages()[0];
  p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errs.push(m.text()); });
  await p.goto(U); await p.waitForTimeout(1500); await p.click('[data-action="ob-skip"]');
  const nav = await p.evaluate(() => [...document.querySelectorAll('#nav a')].map(a => [a.getAttribute('href'), a.textContent.trim()]));
  const at = nav.findIndex(n => n[0] === '#/study'); console.log('1 nav: after Study comes', JSON.stringify(nav[at + 1]));

  await p.click('#nav a[href="#/flashcards"]'); await p.waitForTimeout(300);
  console.log('2 deck, all decks:', await kpis(p), '|', await p.locator('#fc-summary').innerText());
  await p.click('[data-action="flashcards-exam"][data-exam="CDL"]'); await p.waitForTimeout(300);
  console.log('3 deck, CDL:', await kpis(p), '| pressed:', await p.locator('[data-action="flashcards-exam"][aria-pressed="true"]').innerText(), '| focus kept on chip:', await p.evaluate(() => document.activeElement.dataset.exam), '| list items:', await p.locator('.fc-list li').count(), '| domains:', await p.locator('#fc-domain option').count());
  const dom = await p.evaluate(() => document.querySelector('#fc-domain option:not([value=""])').value);
  await p.selectOption('#fc-domain', dom); await p.waitForTimeout(300);
  const filtered = await p.locator('.fc-list li').count();
  console.log('4 domain filter shrinks list:', filtered, '(< 45:', filtered < 45, ') | domain label:', await p.evaluate(() => document.querySelector('#fc-domain option:checked').textContent.trim()));
  await p.selectOption('#fc-domain', ''); await p.waitForTimeout(300);
  await p.click('[data-action="flashcards-start"]'); await p.waitForTimeout(400);
  const total = await p.evaluate(() => parseInt(document.querySelector('#fc-pos').textContent.match(/of (\d+)/)[1]));
  console.log('5 study:', await p.evaluate(() => location.hash), '|', await card(p), '| progress', await p.locator('.fc-progress').getAttribute('aria-valuenow'));
  const first = await p.locator('#fc-term').innerText();

  /* keyboard only: flip, then Tab to the first grade (Got it) and press Enter to grade it "got" */
  await p.focus('#fc-flip'); await p.keyboard.press('Enter'); await p.waitForTimeout(200);
  console.log('6 flipped by keyboard: focus on', await p.evaluate(() => document.activeElement.id), '| definition shown:', await p.locator('.fc-def').isVisible());
  await p.keyboard.press('Tab'); console.log('  Tab reaches:', await p.evaluate(() => document.activeElement.textContent.trim()));
  await p.keyboard.press('Enter'); await p.waitForTimeout(200);
  console.log('7 after Got it:', await card(p));

  /* Missed it re-inserts the card later in the session; grade Got it through the gap, then the missed term reappears */
  await p.click('#fc-flip'); const missed = await p.locator('#fc-term').innerText(); await p.click('[data-action="flashcards-grade"][data-grade="missed"]'); await p.waitForTimeout(150);
  console.log('8 after Missed it:', await card(p), '| re-inserted (total grew):', await p.evaluate(() => parseInt(document.querySelector('#fc-pos').textContent.match(/of (\d+)/)[1])), '>', total);
  for (let i = 0; i < 4; i++) { await p.click('#fc-flip'); await p.click('[data-action="flashcards-grade"][data-grade="got"]'); await p.waitForTimeout(120); }
  await p.click('#fc-flip'); const back = await p.locator('#fc-term').innerText();
  console.log('9 missed term reappears:', back === missed, '|', await card(p));
  await p.click('[data-action="flashcards-grade"][data-grade="got"]'); await p.waitForTimeout(150);

  await p.setViewportSize({ width: 390, height: 900 }); await p.waitForTimeout(150);
  console.log('10 phone width: overflow', await p.evaluate(() => document.documentElement.scrollWidth - innerWidth), '| grade grid columns after flip:', (await (async () => { await p.click('#fc-flip'); return p.locator('.fc-grade-row').evaluate(e => getComputedStyle(e).gridTemplateColumns.split(' ').length); })()));
  await p.setViewportSize({ width: 1024, height: 1000 });
  await p.goto(U + '#/flashcards'); await p.waitForTimeout(300); console.log('11 deck after grades:', await kpis(p), '|', await p.locator('#fc-summary').innerText());

  /* mobile responsiveness on the deck page: no horizontal overflow, KPI grid stacks to one
     column, exam chips wrap onto multiple rows, domain selector and term list stay visible. */
  await p.setViewportSize({ width: 390, height: 844 }); await p.waitForTimeout(300);
  const mOv = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  const mKpiCols = await p.evaluate(() => getComputedStyle(document.querySelector('.fc-kpis')).gridTemplateColumns.split(' ').length);
  const mChipsWrapped = await p.evaluate(() => { const cs = [...document.querySelectorAll('[data-action="flashcards-exam"]')]; if (cs.length < 2) return false; const tops = new Set(cs.map(c => Math.round(c.getBoundingClientRect().top))); return tops.size > 1; });
  const mDomain = await p.locator('#fc-domain').isVisible();
  const mList = await p.locator('.fc-list').isVisible();
  const mItems = await p.locator('.fc-list li').count();
  const mStudy = await p.locator('[data-action="flashcards-start"]').isVisible();
  console.log('12 mobile deck: overflow', mOv, '| kpi cols', mKpiCols, '| chips wrapped', mChipsWrapped, '| domain', mDomain, '| list', mList, 'items', mItems, '| study btn', mStudy);
  await p.setViewportSize({ width: 1024, height: 1000 });

  const ids = await p.evaluate(() => [...document.querySelectorAll('.fc-list li')].slice(0, 2).map(li => li.dataset.fcId));
  await p.waitForTimeout(1800); await ctx.close();

  ctx = await chromium.launchPersistentContext(dir, { viewport: { width: 1024, height: 1000 } }); p = ctx.pages()[0]; p.on('pageerror', e => errs.push(e.message));
  await p.goto(U + '#/flashcards'); await p.waitForTimeout(2500);
  console.log('13 after restart:', await kpis(p), '| exam kept:', await p.locator('[data-action="flashcards-exam"][aria-pressed="true"]').innerText());

  /* import: one card newer (moves to the 14-day step, so learned), one card older (ignored), an older exam choice (ignored) */
  const now = Date.now(); const ws = { format: 'cloudwalker-workspace', version: 4, workspace: { flashcards: { exam: 'ACE', updated: 1, cards: {
    [ids[0]]: { step: 4, due: now + 14 * 864e5, last: now, reviews: 9, lapses: 0, updated: now + 5000 },
    [ids[1]]: { step: 5, due: now + 30 * 864e5, last: 1, reviews: 1, lapses: 0, updated: 1 } } } } };
  await p.goto(U + '#/settings'); await p.waitForTimeout(400);
  await p.evaluate(txt => { const inp = document.querySelector('#fileWorkspace'); const dt = new DataTransfer(); dt.items.add(new File([txt], 'ws.json', { type: 'application/json' })); inp.files = dt.files; inp.dispatchEvent(new Event('change', { bubbles: true })); }, JSON.stringify(ws));
  await p.waitForTimeout(1200); await p.goto(U + '#/flashcards'); await p.waitForTimeout(300);
  console.log('14 after import merge:', await kpis(p), '| exam still:', await p.locator('[data-action="flashcards-exam"][aria-pressed="true"]').innerText());
  console.log('errors:', errs.length ? errs : 'none'); await ctx.close();
})();
