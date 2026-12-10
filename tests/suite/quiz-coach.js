/* Quiz coach (src/js/features/520-quiz-coach.js) in the real build: nav entry, one-by-one session with instant feedback,
 * A–D and Enter keys, locked answers, the live score header, the summary (score, domain table, missed patterns),
 * the three drills, resume after a restart, and phone width. Questions are shuffled, so only facts that do not depend
 * on which question came up are printed. */
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const U = '__CW_APP__'; const dir = path.join(__dirname, 'pquizcoach'); fs.rmSync(dir, { recursive: true, force: true }); const errs = [];
(async () => {
  let ctx = await chromium.launchPersistentContext(dir, { viewport: { width: 1024, height: 1000 } }); let p = ctx.pages()[0];
  p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errs.push(m.text()); });
  await p.goto(U); await p.waitForTimeout(1500); await p.click('[data-action="ob-skip"]');
  const nav = await p.evaluate(() => [...document.querySelectorAll('#nav a')].map(a => [a.getAttribute('href'), a.textContent.trim()]));
  const at = nav.findIndex(n => n[0] === '#/flashcards'); console.log('1 nav: after Flashcards comes', JSON.stringify(nav[at + 1]));

  await p.click('#nav a[href="#/coach"]'); await p.waitForTimeout(300);
  await p.click('[data-action="coach-dz-mode"][data-mode="off"]'); /* the Dissector step has its own test (dissector.js) */
  await p.click('[data-action="coach-exam"][data-exam="CDL"]'); await p.click('[data-action="coach-kind"][data-kind="custom"]');
  await p.fill('#cd-n', '10'); console.log('2 setup plan:', await p.locator('#cd-plan').innerText());
  await p.click('[data-action="coach-start"]'); await p.waitForTimeout(400);
  console.log('3 run route:', await p.evaluate(() => location.hash), '| header:', (await p.locator('#cd-pos').innerText()), '| score starts:', await p.locator('#cd-score').innerText());
  console.log('  four option cards A-D:', await p.locator('.opt .key').allInnerTexts(), '| no feedback yet:', (await p.locator('#cd-feedback').count()) === 0);

  let right = 0, tried = 0, sawWrongNote = false, bannerOk = true, locked = true, keysUsed = ['a', 'b', 'c', 'd'];
  for (let i = 0; i < 10; i++) {
    await p.keyboard.press(keysUsed[i % 4].toUpperCase()); await p.waitForTimeout(120); tried++;
    const banner = (await p.locator('#cd-feedback .result-line').innerText()).trim(); const good = banner === 'Correct!'; if (good) right++;
    if (!good && !/^Incorrect — Correct Answer: [A-D]$/.test(banner)) bannerOk = false;
    if (!good) sawWrongNote = sawWrongNote || (await p.locator('#cd-feedback h3').count()) > 0;
    if (i === 0) { const before = await p.locator('.opt.wrong, .opt.chosen').count(); await p.keyboard.press('B'); await p.keyboard.press('C'); await p.waitForTimeout(100); locked = (await p.locator('#cd-feedback').count()) === 1 && (await p.locator('.opt[disabled]').count()) === 4; console.log('4 first answer: banner ok', bannerOk, '| options disabled and a second key ignored:', locked, '| header score:', (await p.locator('#cd-score').innerText()).replace(/\d+ \/ \d+ \(\d+%\)/, 'X / 1 (P%)')); }
    const tallyHeader = await p.locator('#cd-score').innerText(); if (tallyHeader !== `Current Score: ${right} / ${tried} (${Math.round(right / tried * 100)}%)`) bannerOk = false;
    if (i < 9) { await p.keyboard.press('Enter'); await p.waitForTimeout(120); }
  }
  console.log('5 all ten answered: banners and live header always matched:', bannerOk, '| finish button:', await p.locator('#cd-finish').innerText());
  await p.click('#cd-finish'); await p.waitForTimeout(400);
  console.log('6 summary route:', await p.evaluate(() => location.hash), '| total matches:', (await p.locator('#cd-total').innerText()) === `${right} / 10 (${right * 10}%)`);
  const pass = await p.locator('#cd-pass').innerText(); const need = Math.max(0, 7 - right);
  console.log('7 pass line correct:', right >= 7 ? /^Passing/.test(pass) : pass.includes(`${need} more correct answer`));
  const rows = await p.evaluate(() => [...document.querySelectorAll('#h-cd-dom ~ div tbody tr')].map(tr => [tr.querySelector('.num:nth-of-type(2)')?.textContent, tr.querySelector('[data-status]').dataset.status]));
  const okRows = rows.every(([pc, st]) => { const n = parseInt(pc, 10); return st === (n >= 70 ? 'pass' : n >= 60 ? 'border' : 'review'); });
  console.log('8 domain table: has rows', rows.length > 0, '| status badges follow 70/60 thresholds:', okRows);
  const pats = await p.locator('#h-cd-pat ~ ul > li').count(); console.log('9 missed patterns shown:', right === 10 ? pats === 0 : pats > 0 && pats <= 4);
  console.log('10 drill buttons:', await p.locator('[data-action="coach-drill"]').evaluateAll(b => b.map(x => x.textContent.trim())));

  if (right < 10) {
    await p.click('[data-action="coach-drill"][data-kind="trap"]'); await p.waitForTimeout(400);
    const pos = await p.locator('#cd-pos').innerText(); console.log('11 trap drill started:', /^Question 1 of \d+$/.test(pos), '| length at most 15:', +pos.split(' of ')[1] <= 15);
    await p.keyboard.press('A'); await p.waitForTimeout(100);
    await p.waitForTimeout(1800); await p.reload(); await p.waitForTimeout(1500);
    console.log('12 after reload the session is still there:', await p.evaluate(() => location.hash), '| answered kept:', (await p.locator('#cd-feedback').count()) === 1);
  } else console.log('11 trap drill skipped (perfect score)\n12 reload check skipped');

  await p.setViewportSize({ width: 390, height: 900 }); await p.waitForTimeout(200);
  console.log('13 phone width overflow:', await p.evaluate(() => document.documentElement.scrollWidth - innerWidth));
  await p.goto(U + '#/coach'); await p.waitForTimeout(500);
  console.log('14 setup after session shows resume card or history:', (await p.locator('[data-action="coach-resume"]').count()) + (await p.locator('#h-cd-hist').count()) > 0);
  console.log('page errors:', errs.length ? errs : 'none'); await ctx.close();
})().catch(e => { console.log('TEST FAILED:', e.message); process.exit(1); });
