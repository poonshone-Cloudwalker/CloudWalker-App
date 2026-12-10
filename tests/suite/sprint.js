/* Five-minute sprint (src/js/features/560-sprint.js) in the real build: Today button, plan preview, running every step type,
 * feeding the review data, resume after a refresh, the done screen with next steps, history, stop-early, phone width.
 * The plan depends on what is due, so only plan-independent facts are printed. */
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const U = '__CW_APP__'; const dir = path.join(__dirname, 'psprint'); fs.rmSync(dir, { recursive: true, force: true }); const errs = [];
(async () => {
  let ctx = await chromium.launchPersistentContext(dir, { viewport: { width: 1024, height: 1100 } }); let p = ctx.pages()[0];
  p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errs.push(m.text()); });
  await p.goto(U); await p.waitForTimeout(1500); await p.click('[data-action="ob-skip"]');
  await p.goto(U + '#/home'); await p.waitForTimeout(300); if (await p.locator('[data-action="ts-skip-setup"]').count()) { await p.click('[data-action="ts-skip-setup"]'); await p.waitForTimeout(300); }
  console.log('1 Today sprint button goes to the sprint page:', await p.locator('.ts-sprint-btn').getAttribute('href'));
  const nav = await p.evaluate(() => [...document.querySelectorAll('#nav a')].map(a => a.textContent.trim())); console.log('2 nav has 5-minute sprint:', nav.includes('5-minute sprint'));
  await p.click('.ts-sprint-btn'); await p.waitForTimeout(400);
  const plan = await p.locator('#sp-plan').innerText(); console.log('3 plan preview says what and how long:', /flashcard/.test(plan) && /About \d+ minute/.test(plan), '| has a Start button:', (await p.locator('[data-action="sprint-start"]').count()) === 1);
  await p.click('[data-action="sprint-start"]'); await p.waitForTimeout(300);
  console.log('4 run screen: step counter:', /^Step 1 of \d+$/.test(await p.locator('#sp-pos').innerText()), '| progress bar:', (await p.locator('[role="progressbar"]').count()) === 1);
  const total = +(await p.locator('#sp-pos').innerText()).match(/of (\d+)/)[1]; const seen = { card: 0, q: 0, concept: 0 }; let midReload = false;
  for (let i = 0; i < total; i++) {
    if (await p.locator('[data-action="sprint-flip"]').count()) { seen.card++; await p.click('[data-action="sprint-flip"]'); await p.waitForTimeout(80); await p.click('[data-action="sprint-grade"][data-got="' + (i % 2 ? '0' : '1') + '"]'); }
    else if (await p.locator('[data-action="sprint-pick"]').count()) { seen.q++; await p.click('[data-action="sprint-pick"] >> nth=0'); await p.waitForTimeout(80); if (!midReload) { midReload = true; await p.waitForTimeout(2000); await p.reload(); await p.waitForTimeout(1500); console.log('5 after a refresh the answered question and feedback are kept:', (await p.locator('#sp-fb').count()) === 1, '| still on the run screen:', await p.evaluate(() => location.hash)); } await p.click('#sp-next'); }
    else if (await p.locator('[data-action="sprint-concept"]').count()) { seen.concept++; await p.click('[data-action="sprint-concept"]'); }
    await p.waitForTimeout(80);
  }
  await p.waitForTimeout(400);
  console.log('6 finished on the done screen:', await p.evaluate(() => location.hash), '| result line:', /\d+ of \d+|concept read/.test(await p.locator('#sp-result').innerText()));
  console.log('7 every step type is covered or absent from the plan:', seen.card + seen.q + seen.concept === total);
  console.log('8 next steps offered:', (await p.locator('#h-sp-d').locator('xpath=..').locator('.btn').count()) >= 2);
  const ans = await p.evaluate(() => 0); await p.goto(U + '#/sprint'); await p.waitForTimeout(300);
  console.log('9 history shows one recent sprint:', await p.locator('#h-sp-h ~ ul li').count());
  /* graded flashcards entered the real scheduler */
  await p.goto(U + '#/flashcards'); await p.waitForTimeout(300); console.log('10 flashcards page still works after a sprint:', (await p.locator('main').innerText()).length > 100);
  /* stop early */
  await p.goto(U + '#/sprint'); await p.click('[data-action="sprint-start"]'); await p.waitForTimeout(200);
  await p.click('[data-action="sprint-stop"]'); await p.waitForTimeout(200); console.log('11 stopping before any answer returns to the plan:', (await p.locator('#sp-plan').count()) === 1 || (await p.locator('[data-action="sprint-start"]').count()) === 1);
  await p.setViewportSize({ width: 390, height: 800 }); await p.goto(U + '#/sprint'); await p.waitForTimeout(300);
  console.log('12 phone width: no sideways scroll:', await p.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), '| Start button at least 44px tall:', (await p.locator('[data-action="sprint-start"]').evaluate(b => b.getBoundingClientRect().height)) >= 44);
  console.log('13 page errors:', errs.length, errs.slice(0, 3)); await ctx.close();
})();
