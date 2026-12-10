/* Break-fix scenarios (src/js/features/580-troubleshoot.js, src/content/troubleshooting/scenarios.json, tools/validate-troubleshooting.js)
 * in the real build: validator, list and filter, preview, investigating with checks, wrong cause and wrong fix change nothing,
 * interview mode, the post-incident note, a refresh mid-scenario, the readiness count, and phone width. The variant is random, so
 * the test finds it by matching the evidence on screen with the file. */
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const U = '__CW_APP__'; const dir = path.join(__dirname, 'ptshoot'); fs.rmSync(dir, { recursive: true, force: true }); const errs = [];
const { validate } = require(path.join(process.env.CW_ROOT, 'tools/validate-troubleshooting.js'));
(async () => {
  const doc = JSON.parse(fs.readFileSync(path.join(process.env.CW_ROOT, 'src/content/troubleshooting/scenarios.json'), 'utf8'));
  console.log('1 validator: shipped scenarios valid:', validate(doc).length === 0, '| scenarios:', doc.scenarios.length, '| vendors:', JSON.stringify([...new Set(doc.scenarios.map(d => d.vendor))]), '| every scenario has 2+ variants:', doc.scenarios.every(s => s.variants.length >= 2));
  const broken = JSON.parse(JSON.stringify(doc)); delete broken.scenarios[0].variants[0].ev[broken.scenarios[0].checks[0].id]; broken.scenarios[1].variants[0].fix = 'nope'; broken.scenarios[2].docLinks = [{ title: 'x', url: 'http://x' }]; broken.scenarios[3].reviewStatus = 'approved';
  const be = validate(broken); console.log('2 validator catches: missing evidence:', be.some(e => /evidence missing/.test(e)), '| bad fix id:', be.some(e => /fix not found/.test(e)), '| non-https link:', be.some(e => /docLinks/.test(e)), '| not marked draft:', be.some(e => /draft/.test(e)));
  const ctx = await chromium.launchPersistentContext(dir, { viewport: { width: 1024, height: 1100 } }); const p = ctx.pages()[0];
  p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errs.push(m.text()); });
  await p.goto(U); await p.waitForTimeout(1500); await p.click('[data-action="ob-skip"]');
  const nav = await p.evaluate(() => [...document.querySelectorAll('#nav a')].map(a => a.textContent.trim())); console.log('3 nav has Break-fix scenarios:', nav.includes('Break-fix scenarios'));
  await p.goto(U + '#/troubleshoot'); await p.waitForTimeout(300);
  console.log('4 list: cards:', await p.locator('.dl-card').count(), '| banner says simulated:', /simulated/.test(await p.locator('.dl-banner').innerText()));
  await p.click('[data-action="tshoot-vendor"][data-v="Azure"]'); console.log('5 Azure filter:', await p.locator('.dl-card').count(), '| all Azure:', await p.locator('.dl-card').evaluateAll(c => c.every(x => x.dataset.vendor === 'Azure')));
  await p.goto(U + '#/troubleshoot/aws-ssh-fail'); await p.waitForTimeout(300);
  console.log('6 preview: how it works steps:', await p.locator('.dl-steplist li').count(), '| interview toggle off by default:', !(await p.locator('[data-input="tshoot-interview"]').isChecked()));
  await p.click('[data-action="tshoot-start"]'); await p.waitForTimeout(300);
  console.log('7 run: stage:', await p.locator('#tb-stage').innerText(), '| ticket shows an error:', (await p.locator('.tb-ticket code').count()) === 1, '| check buttons:', await p.locator('.tb-checks button').count());
  await p.locator('[data-action="tshoot-ready"]').dispatchEvent('click'); console.log('8 guess before any check is refused:', /Run at least one check/.test(await p.locator('#tb-msg').innerText()), '| still investigating:', await p.locator('#tb-stage').innerText());
  const s = doc.scenarios.find(x => x.id === 'aws-ssh-fail');
  await p.click(`[data-action="tshoot-check"][data-id="${s.checks[0].id}"]`); await p.waitForTimeout(150);
  console.log('9 a check reveals evidence:', await p.locator('.tb-ev li').count(), '| button now marked done:', (await p.locator(`[data-id="${s.checks[0].id}"]`).getAttribute('aria-pressed')) === 'true');
  for (const c of s.checks.slice(1)) await p.click(`[data-action="tshoot-check"][data-id="${c.id}"]`);
  const shown = await p.locator('.tb-pre').allInnerTexts(); const v = s.variants.find(x => s.checks.every(c => shown.includes(x.ev[c.id])));
  console.log('10 variant identified from evidence:', !!v);
  await p.waitForTimeout(2000); await p.reload(); await p.waitForTimeout(1500);
  console.log('11 after a refresh still mid-scenario with evidence:', await p.locator('#tb-stage').innerText(), '|', await p.locator('.tb-ev li').count(), 'checks kept');
  await p.click('[data-action="tshoot-ready"]'); await p.waitForTimeout(150);
  const wrong = s.causes.find(c => c.id !== v.cause); await p.check(`input[name="tb-cause"][value="${wrong.id}"]`); await p.click('[data-action="tshoot-diagnose"]');
  console.log('12 wrong cause: told why not, nothing changed:', /Nothing was changed/.test(await p.locator('#tb-msg').innerText()), '| still at:', await p.locator('#tb-stage').innerText());
  await p.check(`input[name="tb-cause"][value="${v.cause}"]`); await p.click('[data-action="tshoot-diagnose"]'); await p.waitForTimeout(150);
  console.log('13 right cause moves to the fix:', await p.locator('#tb-stage').innerText());
  await p.check('input[name="tb-fix"][value="f-reboot"]'); await p.click('[data-action="tshoot-fix"]');
  console.log('14 wrong fix explained:', /Rebooting does not change/.test(await p.locator('#tb-msg').innerText()), '| not resolved:', (await p.locator('#h-tb-pm').count()) === 0);
  await p.check(`input[name="tb-fix"][value="${v.fix}"]`); await p.click('[data-action="tshoot-fix"]'); await p.waitForTimeout(200);
  const note = (await p.locator('main').innerText()).replace(/\s+/g, ' ');
  console.log('15 post-incident note: root cause:', note.includes(v.root), '| quickest path:', /Quickest path/.test(note), '| your path counts:', /Your path: 5 checks \(the quickest was \d\)/.test(note), '| mistakes counted:', /2 wrong guesses/.test(note), '| docs links safe:', await p.locator('a[target="_blank"]').evaluateAll(a => a.length > 0 && a.every(x => /noopener/.test(x.rel))));
  await p.goto(U + '#/readiness'); await p.waitForTimeout(300); console.log('16 readiness counts the scenario:', /1 completed so far/.test(await p.locator('main').innerText()));
  await p.goto(U + '#/troubleshoot'); await p.waitForTimeout(300); console.log('17 list shows it solved:', await p.locator('.dl-card .fc-st-known').count());
  /* interview mode */
  await p.goto(U + '#/troubleshoot/gcp-bill-spike'); await p.check('[data-input="tshoot-interview"]'); await p.click('[data-action="tshoot-start"]'); await p.waitForTimeout(200);
  const g = doc.scenarios.find(x => x.id === 'gcp-bill-spike'); await p.click(`[data-action="tshoot-check"][data-id="${g.checks[0].id}"]`); await p.click(`[data-action="tshoot-check"][data-id="${g.checks[1].id}"]`);
  const shown2 = await p.locator('.tb-pre').allInnerTexts(); const gv = g.variants.find(x => [g.checks[0], g.checks[1]].every(c => shown2.includes(x.ev[c.id])));
  await p.click('[data-action="tshoot-ready"]'); await p.check(`input[name="tb-cause"][value="${gv.cause}"]`); await p.click('[data-action="tshoot-diagnose"]'); await p.waitForTimeout(150);
  console.log('18 interview mode asks for an explanation first:', await p.locator('#tb-stage').innerText(), '| model answer hidden:', (await p.locator('#tb-model').count()) === 0);
  await p.fill('#tb-ans', 'I would look at the cost breakdown first.'); await p.click('[data-action="tshoot-model"]'); console.log('19 model answer appears, my text kept:', /Compare it with yours/.test(await p.locator('#tb-model').innerText()), await p.inputValue('#tb-ans'));
  await p.click('[data-action="tshoot-tofix"]'); await p.check(`input[name="tb-fix"][value="${gv.fix}"]`); await p.click('[data-action="tshoot-fix"]'); await p.waitForTimeout(200);
  console.log('20 finishes:', await p.locator('#h-tb-pm').innerText());
  await p.goto(U + '#/troubleshoot/aws-s3-denied'); await p.click('[data-action="tshoot-start"]'); await p.waitForTimeout(200);
  await p.setViewportSize({ width: 390, height: 800 }); await p.waitForTimeout(200);
  console.log('21 phone width: no sideways scroll:', await p.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), '| check buttons at least 44px:', await p.locator('.tb-checks button').evaluateAll(b => b.every(x => x.getBoundingClientRect().height >= 44)));
  console.log('22 page errors:', errs.length, errs.slice(0, 3)); await ctx.close();
})();
