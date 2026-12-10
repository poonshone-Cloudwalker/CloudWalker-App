/* Exam readiness (src/js/features/550-readiness.js) in the real build: nav entry, the empty state (no percentages without
 * evidence), the checklist and three actions, editable rules, the voucher price, the Today card, phone width, and the pure
 * rdCompute() verdict logic (loaded with its few dependencies stubbed). */
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const U = '__CW_APP__'; const dir = path.join(__dirname, 'preadiness'); fs.rmSync(dir, { recursive: true, force: true }); const errs = [];
(async () => {
  let ctx = await chromium.launchPersistentContext(dir, { viewport: { width: 1024, height: 1100 } }); let p = ctx.pages()[0];
  p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errs.push(m.text()); });
  await p.goto(U); await p.waitForTimeout(1500); await p.click('[data-action="ob-skip"]');
  const nav = await p.evaluate(() => [...document.querySelectorAll('#nav a')].map(a => a.textContent.trim())); console.log('1 nav has Exam readiness:', nav.includes('Exam readiness'));
  await p.goto(U + '#/readiness'); await p.waitForTimeout(400);
  console.log('2 verdict with no practice:', await p.locator('#h-rd-v').innerText(), '| checks met line:', (await p.locator('.rd-verdict p.small >> nth=1').innerText()));
  console.log('3 four checks:', await p.locator('.rd-checks li').count(), '| none met:', (await p.locator('.rd-checks li.met').count()) === 0);
  const doms = await p.locator('.rd-doms li').count(); const thin = await p.locator('.rd-doms li', { hasText: 'Not enough practice yet' }).count();
  console.log('4 every domain says not enough practice:', doms > 0 && doms === thin, '| no percentage bars yet:', (await p.locator('.rd-doms .bar').count()) === 0);
  console.log('5 three actions, each a link:', await p.locator('.rd-actions li a').count());
  console.log('6 honest wording present:', /guide, not a guarantee/.test(await p.locator('main').innerText()));
  await p.click('details summary'); await p.fill('input[data-k="sim"]', '85'); await p.fill('#rd-price', '125'); await p.waitForTimeout(2000);
  await p.goto(U + '#/home'); await p.waitForTimeout(300); if (await p.locator('[data-action="ts-skip-setup"]').count()) { await p.click('[data-action="ts-skip-setup"]'); await p.waitForTimeout(300); }
  console.log('7 Today card:', (await p.locator('#h-ts-ready').count()) ? (await p.locator('#h-ts-ready').locator('xpath=../..').innerText()).replace(/\s+/g, ' ') : 'missing (setup not finished)');
  await p.goto(U + '#/readiness'); await p.waitForTimeout(300);
  await p.click('details summary'); console.log('8 rule edit kept:', await p.locator('input[data-k="sim"]').inputValue(), '| label shows 85:', /85%/.test(await p.locator('.rd-checks li').first().innerText()), '| price kept:', await p.locator('#rd-price').inputValue());
  await p.click('[data-action="ready-reset"]'); await p.waitForTimeout(200); console.log('9 reset restores 80:', await p.locator('input[data-k="sim"]').inputValue());
  await p.setViewportSize({ width: 390, height: 800 }); await p.waitForTimeout(200);
  console.log('10 phone width: no sideways scroll:', await p.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1));
  /* pure logic */
  const src = fs.readFileSync(path.join(process.env.CW_ROOT, 'src/js/features/550-readiness.js'), 'utf8');
  const H = new Function('registerFeature', 'VIEWS', src + '; return { rdCompute, RD_DEFAULT };')(() => {}, {}); const thr = H.RD_DEFAULT;
  const dom = (name, answers, days, good, n) => ({ name, weight: 20, answers, days, latest: Array.from({ length: n }, (_, i) => i < good) });
  const full = [dom('1. A', 40, 3, 36, 40), dom('2. B', 40, 3, 34, 40)];
  const sim = (pct, fresh) => ({ pct, fresh });
  const run = o => { const r = H.rdCompute({ thr, due: 0, drills: 3, sims: [], domains: full, ...o }); return [r.verdict, r.met, r.actions.length]; };
  console.log('11 all checks met ->', JSON.stringify(run({ sims: [sim(82, 90), sim(85, 80)] })));
  console.log('12 one sim only, drills missing ->', JSON.stringify(run({ sims: [sim(85, 80)], drills: 0 })));
  console.log('13 no evidence at all ->', JSON.stringify(run({ domains: [dom('1. A', 0, 0, 0, 0)], drills: 0 })));
  const thinRes = H.rdCompute({ thr, due: 0, drills: 0, sims: [], domains: [dom('1. A', 19, 5, 19, 19), dom('2. B', 30, 1, 30, 30), dom('3. C', 20, 2, 10, 20)] });
  console.log('14 evidence rule (19 answers, 1 day) ->', JSON.stringify(thinRes.doms.map(d => [d.enough, d.score])));
  const lowDom = H.rdCompute({ thr, due: 4, drills: 3, sims: [sim(90, 90), sim(90, 90)], domains: [dom('1. A', 40, 3, 40, 40), dom('2. Networking', 40, 3, 20, 40)] });
  console.log('15 lowest domain is the first action:', /Networking/.test(lowDom.actions[0].text), '| review queue action present:', lowDom.actions.some(a => /review queue/.test(a.text)), '| verdict:', lowDom.verdict);
  const stale = H.rdCompute({ thr, due: 0, drills: 3, sims: [sim(90, 40), sim(90, 40)], domains: full });
  console.log('16 simulations mostly seen before block Ready:', stale.verdict, '| fresh check met:', stale.checks.find(c => c.id === 'fresh').met);
  console.log('17 page errors:', errs.length, errs.slice(0, 3)); await ctx.close();
})();
