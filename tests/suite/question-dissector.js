/* Question Dissector (src/js/features/540-question-dissector.js) in the real build.
 * The "Dissect first" step appears before a long scenario question in Quiz Coach: the learner marks a phrase,
 * chooses its constraint type, picks an answer, then compares marks with the author's/suggested constraints and
 * sees a trap label per wrong option. Skip goes straight to the answer. Turning the setting off removes it, and
 * the Progress screen shows the "Constraint you missed most" insight. Questions are shuffled, so the test walks
 * the session until it meets the screens it needs and prints only facts that do not depend on which question came up. */
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const U = '__CW_APP__'; const dir = path.join(__dirname, 'pdissect'); fs.rmSync(dir, { recursive: true, force: true }); const errs = [];
(async () => {
  let ctx = await chromium.launchPersistentContext(dir, { viewport: { width: 1024, height: 1000 } }); let p = ctx.pages()[0];
  p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errs.push(m.text()); });
  await p.goto(U); await p.waitForTimeout(1500); await p.click('[data-action="ob-skip"]');

  await p.click('#nav a[href="#/coach"]'); await p.waitForTimeout(300);
  const toggleOn = await p.isChecked('#ds-enabled');
  console.log('1 dissect toggle present and on by default:', toggleOn);
  await p.click('[data-action="coach-exam"][data-exam="PCA"]');
  await p.click('[data-action="coach-kind"][data-kind="custom"]');
  await p.fill('#cd-n', '20');
  await p.click('[data-action="coach-start"]'); await p.waitForTimeout(400);

  const seen = { full: false, skip: false, nomark: false };
  const out = { explain: false, phrases: 0, checkboxes: 0, chips: 0, chipSelected: false, step2: false, deciding: false, traps: 0, marks: false, skipOk: false, nomarkOk: false };
  let finished = false;

  for (let step = 0; step < 80 && !finished; step++) {
    if (await p.locator('#ds-find').count()) {
      if (!seen.full) {
        seen.full = true;
        out.explain = /first 10/.test(await p.locator('#ds-intro').innerText());
        out.phrases = await p.locator('.ds-phrase').count();
        out.checkboxes = await p.locator('.ds-cb input').count();
        await p.check('#ds-cb-0'); await p.waitForTimeout(150);
        out.chips = await p.locator('.ds-types:not([hidden]) .chip').count();
        await p.click('.ds-types:not([hidden]) .chip >> nth=0'); await p.waitForTimeout(150);
        out.chipSelected = (await p.locator('.ds-types .chip[aria-pressed="true"]').count()) > 0;
        await p.click('[data-action="dissect-next"]'); await p.waitForTimeout(250);
        out.step2 = (await p.locator('#ds-pick').count()) > 0 && (await p.locator('.opt').count()) >= 2;
      } else if (!seen.skip) {
        seen.skip = true;
        await p.click('[data-action="dissect-skip"]'); await p.waitForTimeout(250);
        out.skipOk = (await p.locator('#ds-find').count()) === 0 && (await p.locator('.opt').count()) >= 2;
      } else if (!seen.nomark) {
        seen.nomark = true;
        await p.click('[data-action="dissect-next"]'); await p.waitForTimeout(250);
      }
      continue;
    }
    if ((await p.locator('.opt').count()) >= 2 && (await p.locator('#cd-feedback').count()) === 0) {
      await p.keyboard.press('A'); await p.waitForTimeout(220);
      if (await p.locator('#ds-reveal').count()) {
        out.deciding = /deciding word is|No single deciding/.test(await p.locator('#ds-deciding').innerText());
        out.traps = await p.locator('#ds-traps .chip').count();
        out.marks = /Your marks/.test(await p.locator('#ds-reveal').innerText());
        if (seen.nomark) out.nomarkOk = /You marked nothing/.test(await p.locator('#ds-reveal').innerText());
      }
      continue;
    }
    if (await p.locator('#cd-next').count()) { await p.click('#cd-next'); await p.waitForTimeout(150); continue; }
    if (await p.locator('#cd-finish').count()) { await p.click('#cd-finish'); await p.waitForTimeout(300); finished = true; continue; }
    await p.waitForTimeout(100);
  }

  console.log('2 find step: explanation shown:', out.explain, '| tappable phrases:', out.phrases > 0, '| checkbox alternative:', out.checkboxes > 0);
  console.log('3 marking: type chips appear after marking:', out.chips > 0, '| chosen chip stays selected:', out.chipSelected);
  console.log('4 step 2: "pick your answer" note and options:', out.step2);
  console.log('5 reveal: deciding line:', out.deciding, '| trap labels per wrong option:', out.traps >= 2, '| your marks listed:', out.marks);
  console.log('6 skip dissection goes straight to the options:', out.skipOk);
  console.log('7 no-mark reveal says you marked nothing:', out.nomarkOk);

  await p.goto(U + '#/analytics'); await p.waitForTimeout(600);
  console.log('8 Progress insight card shown:', (await p.locator('#h-ds-insight').count()) > 0);

  await p.goto(U + '#/coach'); await p.waitForTimeout(500);
  await p.uncheck('#ds-enabled'); await p.waitForTimeout(100);
  await p.click('[data-action="coach-kind"][data-kind="custom"]'); await p.fill('#cd-n', '5');
  await p.click('[data-action="coach-start"]'); await p.waitForTimeout(500);
  console.log('9 setting off hides the dissector:', (await p.locator('#ds-find').count()) === 0 && (await p.locator('.opt').count()) >= 2);

  await p.setViewportSize({ width: 390, height: 900 }); await p.waitForTimeout(200);
  console.log('10 phone width overflow:', await p.evaluate(() => document.documentElement.scrollWidth - innerWidth));
  console.log('page errors:', errs.length ? errs : 'none'); await ctx.close();
})().catch(e => { console.log('TEST FAILED:', e.message); process.exit(1); });
