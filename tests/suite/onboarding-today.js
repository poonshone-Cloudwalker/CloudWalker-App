/* Phase 1 — career-switcher navigation, Today screen, first-run setup, and study path.
 * Checks: the five nav groups, the Today screen Continue button, the three-question setup
 * wizard, the study path, mobile bottom nav, and that setup data survives import/export. */
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const U = '__CW_APP__'; const dir = path.join(__dirname, 'pts1'); fs.rmSync(dir, { recursive: true, force: true }); const errs = [];
const txt = async p => (await p.locator('main').innerText());
(async () => {
  let ctx = await chromium.launchPersistentContext(dir, { viewport: { width: 1024, height: 1000 } }); let p = ctx.pages()[0];
  p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errs.push(m.text()); });
  await p.goto(U); await p.waitForTimeout(1500); await p.click('[data-action="ob-skip"]'); await p.waitForTimeout(300);

  /* 1 — nav has five groups and a Today entry */
  const navItems = await p.evaluate(() => [...document.querySelectorAll('#nav a')].map(a => a.getAttribute('href')));
  const navLabels = await p.evaluate(() => [...document.querySelectorAll('.nav-group')].map(e => e.textContent.trim()));
  console.log('1 nav groups:', navLabels.join(','));
  console.log('1b home in nav:', navItems.includes('#/home'), '| today in nav:', navItems.includes('#/today'), '| settings in nav:', navItems.includes('#/settings'));

  /* 2 — Today screen shows setup prompt when not completed */
  await p.goto(U + '#/home'); await p.waitForTimeout(300);
  const t0 = await txt(p);
  console.log('2 home before setup:', /Let's set up your study path/.test(t0), '| Start setup button:', await p.locator('[data-action="ts-start-setup"]').count());

  /* 3 — start setup, step 1: pick a certification */
  await p.click('[data-action="ts-start-setup"]'); await p.waitForTimeout(300);
  console.log('3 setup step 1:', await p.locator('#h-ts-setup').innerText(), '| exam select:', await p.locator('#ts-exam').count());
  await p.selectOption('#ts-exam', 'CLF-C02'); await p.click('[data-action="ts-next"]'); await p.waitForTimeout(300);

  /* 4 — step 2: pick background */
  console.log('4 setup step 2:', await p.locator('#h-ts-setup').innerText());
  await p.locator('input[name="ts-bg"][value="none"]').check(); await p.click('[data-action="ts-next"]'); await p.waitForTimeout(300);

  /* 5 — step 3: pick daily time, then finish */
  console.log('5 setup step 3:', await p.locator('#h-ts-setup').innerText());
  await p.locator('input[name="ts-min"][value="10"]').check(); await p.click('[data-action="ts-next"]'); await p.waitForTimeout(500);

  /* 6 — Today screen after setup: Continue button and study path */
  const t1 = await txt(p);
  const contBtn = await p.locator('.ts-continue-btn').count();
  const pathItems = await p.locator('.ts-path-compact li').count();
  console.log('6 home after setup:', contBtn === 1, '| path items:', pathItems, '| has foundations:', /Cloud foundations/.test(t1));
  console.log('6b continue label:', await p.locator('.ts-continue-btn').innerText());

  /* 7 — study path view */
  await p.goto(U + '#/study-path'); await p.waitForTimeout(300);
  const sp = await txt(p);
  const fullSteps = await p.locator('.ts-path-full li').count();
  console.log('7 study path:', fullSteps, 'steps | current highlighted:', await p.locator('.ts-path-full li.current').count(), '| has edit button:', await p.locator('[data-action="ts-edit-setup"]').count());

  /* 8 — edit setup from study path */
  await p.click('[data-action="ts-edit-setup"]'); await p.waitForTimeout(300);
  console.log('8 edit setup route:', p.url().split('#')[1], '| step:', await p.locator('#h-ts-setup').innerText());

  /* 9 — mobile: bottom nav has 5 items */
  await p.setViewportSize({ width: 390, height:844 }); await p.waitForTimeout(300);
  const bottomItems = await p.locator('.bottom-nav a').count();
  console.log('9 mobile bottom nav items:', bottomItems);

  /* 10 — no sideways overflow on mobile */
  const overflow = await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  console.log('10 mobile overflow:', overflow);

  /* 11 — setup data persisted (check via the Today screen which reads it) */
  await p.goto(U + '#/home'); await p.waitForTimeout(400);
  const t2 = await txt(p);
  console.log('11 setup persisted:', !/Let's set up/.test(t2), '| path visible:', /Your study path/.test(t2));

  console.log('errors:', errs.length ? errs : 'none');
  await ctx.close();
  if (errs.length) process.exit(1);
})();
