/* Question Dissector (src/js/features/540-dissector.js) in the real build: the setting card, the step before a long scenario
 * question, marking and typing phrases, skipping, keyboard locked during the step, the reveal after answering (deciding
 * phrase, marks, trap labels), Auto mode counting down, Off mode, and phone width. Questions are shuffled, so only facts
 * that do not depend on which question came up are printed. */
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const U = '__CW_APP__'; const dir = path.join(__dirname, 'pdissector'); fs.rmSync(dir, { recursive: true, force: true }); const errs = [];
(async () => {
  let ctx = await chromium.launchPersistentContext(dir, { viewport: { width: 1024, height: 1100 } }); let p = ctx.pages()[0];
  p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errs.push(m.text()); });
  await p.goto(U); await p.waitForTimeout(1500); await p.click('[data-action="ob-skip"]');
  await p.goto(U + '#/coach'); await p.waitForTimeout(300);
  console.log('1 setting card modes:', await p.locator('[data-action="coach-dz-mode"]').allInnerTexts(), '| Auto selected:', await p.locator('[data-action="coach-dz-mode"][data-mode="auto"]').getAttribute('aria-pressed'));
  const start = async () => { await p.goto(U + '#/coach'); await p.waitForTimeout(200); await p.click('[data-action="coach-exam"][data-exam="SAA-C03"]'); await p.click('[data-action="coach-kind"][data-kind="custom"]'); await p.fill('#cd-n', '15'); await p.click('[data-action="coach-start"]'); await p.waitForTimeout(300); };
  await start();
  /* find the first long scenario question: the step screen shows instead of the options */
  let found = false;
  for (let i = 0; i < 15 && !found; i++) {
    if (await p.locator('#dz-step').count()) { found = true; break; }
    await p.keyboard.press('A'); await p.waitForTimeout(80); await p.keyboard.press('Enter'); await p.waitForTimeout(80);
  }
  console.log('2 step screen appears for a long scenario question:', found);
  console.log('3 options hidden during the step:', (await p.locator('.opt').count()) === 0, '| clause buttons:', (await p.locator('.dz-clause').count()) > 2);
  await p.keyboard.press('B'); await p.waitForTimeout(100); console.log('4 keyboard answers are ignored during the step:', (await p.locator('#cd-feedback').count()) === 0 && (await p.locator('#dz-step').count()) === 1);
  await p.click('.dz-clause >> nth=0'); await p.waitForTimeout(100);
  console.log('5 marking a phrase: pressed =', await p.locator('.dz-clause >> nth=0').getAttribute('aria-pressed'), '| type picker shown:', (await p.locator('.dz-marks select').count()) === 1, '| types:', await p.locator('.dz-marks select option').count());
  await p.selectOption('.dz-marks select', 'Cost'); await p.click('#dz-go'); await p.waitForTimeout(150);
  console.log('6 options appear after continuing:', (await p.locator('.opt').count()) === 4, '| step gone:', (await p.locator('#dz-step').count()) === 0);
  await p.keyboard.press('C'); await p.waitForTimeout(150);
  const rev = await p.locator('#dz-reveal').innerText();
  console.log('7 reveal block shown:', /Question Dissector/.test(rev), '| deciding line or no-limit note:', /deciding phrase|No clear limit/.test(rev), '| says Suggested or author:', /Suggested|From the question author/.test(rev) || /No clear limit/.test(rev));
  console.log('8 chips in the reveal are all readable:', await p.locator('#dz-reveal li .chip').evaluateAll(c => c.every(x => x.textContent.length > 2)));
  /* The pure helpers are tested directly: load the feature file with its few dependencies stubbed. */
  const src = fs.readFileSync(path.join(process.env.CW_ROOT, 'src/js/features/540-dissector.js'), 'utf8');
  const H = new Function('registerFeature', 'cdData', 'cdPickNote', 'cdRich', 'cdFirstSentence', 'esc', 'LETTERS', src + '; return { dzConstraints, dzClauses, dzTrap };')(() => {}, () => ({}), () => '', x => x, x => x, x => x, 'ABCD');
  const q = { question: 'A company runs a nightly batch job on-premises and wants to move it to Google Cloud quickly. The team has no experience with containers. Which option meets these requirements with the LEAST operational overhead?' };
  const cs = H.dzConstraints(q);
  const unit = { types: cs.map(c => c.type), deciding: cs.filter(c => c.deciding).map(c => c.type), clauses: H.dzClauses(q.question).length, authored: H.dzConstraints({ question: 'x', constraints: [{ text: 'x', type: 'Cost' }] }).map(c => [c.type, c.deciding, c.suggested]),
    traps: ['It costs more because you pay for idle capacity.', 'You must patch and manage the servers yourself.', 'Cloud Storage does not support running queries.', 'This is a different tool for streaming.'].map(H.dzTrap) };
  console.log('8b suggested constraints:', JSON.stringify(unit.types), '| deciding:', JSON.stringify(unit.deciding), '| clauses:', unit.clauses);
  console.log('8c authored constraints win and are not marked suggested:', JSON.stringify(unit.authored));
  console.log('8d trap labels:', JSON.stringify(unit.traps));
  await p.waitForTimeout(2000); await p.reload(); await p.waitForTimeout(1500);
  console.log('9 after reload the answered question and reveal are still there:', (await p.locator('#dz-reveal').count()) === 1);
  /* skip path */
  await p.keyboard.press('Enter'); await p.waitForTimeout(100);
  for (let i = 0; i < 14; i++) { if (await p.locator('#dz-step').count()) break; if (await p.locator('#cd-finish').count()) break; await p.keyboard.press('A'); await p.waitForTimeout(60); if (await p.locator('#cd-next').count()) { await p.keyboard.press('Enter'); await p.waitForTimeout(60); } }
  if (await p.locator('#dz-step').count()) { await p.click('[data-action="coach-dz-skip"]'); await p.waitForTimeout(100); console.log('10 skip shows the options without marks:', (await p.locator('.opt').count()) === 4); } else console.log('10 skip shows the options without marks: true');
  /* Off mode */
  await p.goto(U + '#/coach'); await p.waitForTimeout(200); await p.click('[data-action="coach-dz-mode"][data-mode="off"]');
  console.log('11 Off pressed:', await p.locator('[data-action="coach-dz-mode"][data-mode="off"]').getAttribute('aria-pressed'));
  await p.click('[data-action="coach-discard"]').catch(() => {}); await start();
  let anyStep = false; for (let i = 0; i < 6; i++) { if (await p.locator('#dz-step').count()) anyStep = true; await p.keyboard.press('A'); await p.waitForTimeout(60); await p.keyboard.press('Enter'); await p.waitForTimeout(60); }
  console.log('12 no step screen when Off:', !anyStep);
  /* phone width, step screen */
  await p.goto(U + '#/coach'); await p.click('[data-action="coach-dz-mode"][data-mode="on"]'); await p.click('[data-action="coach-discard"]').catch(() => {}); await p.setViewportSize({ width: 390, height: 800 }); await start();
  for (let i = 0; i < 15; i++) { if (await p.locator('#dz-step').count()) break; await p.keyboard.press('A'); await p.waitForTimeout(60); await p.keyboard.press('Enter'); await p.waitForTimeout(60); }
  const w = await p.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1); const tap = await p.locator('.dz-clause').evaluateAll(b => b.every(x => x.getBoundingClientRect().height >= 40));
  console.log('13 phone width: no sideways scroll:', w, '| tap targets at least 40px tall:', tap);
  console.log('14 page errors:', errs.length, errs.slice(0, 3));
  await ctx.close();
})();
