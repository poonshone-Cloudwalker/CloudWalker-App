/* Triage (src/js/features/590-triage.js, src/content/triage/triage.json, tools/validate-triage.js) in the real build: validator,
 * pure round picker, hub, gauntlet (answer feedback, wrong pick saved as a confused pair, trade-off table, review round, timer
 * off by default), decision trees (walk, back, result), cross-cloud map (search, key difference on every row), refresh, phone width. */
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const U = '__CW_APP__'; const dir = path.join(__dirname, 'ptriage'); fs.rmSync(dir, { recursive: true, force: true }); const errs = [];
const { validate } = require(path.join(process.env.CW_ROOT, 'tools/validate-triage.js'));
(async () => {
  const doc = JSON.parse(fs.readFileSync(path.join(process.env.CW_ROOT, 'src/content/triage/triage.json'), 'utf8'));
  console.log('1 validator: shipped content valid:', validate(doc).length === 0, '| cards:', doc.cards.length, '| trees:', doc.trees.length, '| map rows:', doc.map.length, '| clouds:', JSON.stringify([...new Set(doc.cards.map(c => c.cloud))]));
  const b = JSON.parse(JSON.stringify(doc)); b.cards[0].answer = 'zz'; b.trees[0].nodes.n1.yes = 'nowhere'; b.map[0].key = ''; b.trees[1].nodes.orphan = { q: 'x', yes: 'r-block', no: 'r-block' };
  const be = validate(b); console.log('2 validator catches: bad answer:', be.some(e => /answer is not/.test(e)), '| broken tree link:', be.some(e => /neither a node nor a result/.test(e)), '| missing key difference:', be.some(e => /key difference/.test(e)), '| unreachable node:', be.some(e => /unreachable/.test(e)));
  /* pure round picker, loaded from the feature source with stubs */
  const src = fs.readFileSync(path.join(process.env.CW_ROOT, 'src/js/features/590-triage.js'), 'utf8'); const grab = n => { const m = src.match(new RegExp('function ' + n + '\\([\\s\\S]*?\\n}\\n')); return m[0]; };
  const pick = new Function(grab('tgPickRound') + '; return tgPickRound;')(); let seed = 7; const rng = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const r10 = pick(doc.cards, {}, 10, 'all', rng), rA = pick(doc.cards, {}, 50, 'AWS', rng), rM = pick(doc.cards, { 'gcp-d1': { n: 1 } }, 5, 'mine', rng), rF = pick(doc.cards, { 'az-i1': { n: 1 } }, 10, 'all', rng);
  console.log('3 round picker: size:', r10.length, '| unique:', new Set(r10).size === 10, '| AWS only:', rA.every(id => id.startsWith('aws-')), '| mine only:', JSON.stringify(rM), '| missed card first:', rF[0] === 'az-i1');
  const ctx = await chromium.launchPersistentContext(dir, { viewport: { width: 1024, height: 1100 } }); const p = ctx.pages()[0];
  p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errs.push(m.text()); });
  await p.goto(U); await p.waitForTimeout(1500); await p.click('[data-action="ob-skip"]');
  const nav = await p.evaluate(() => [...document.querySelectorAll('#nav a')].map(a => a.textContent.trim())); console.log('4 nav has Which service?:', nav.includes('Which service?'));
  await p.goto(U + '#/triage'); await p.waitForTimeout(300); console.log('5 hub: three tools:', await p.locator('main article.card').count(), '| draft note:', /draft written for practice/.test(await p.locator('main').innerText()));
  await p.goto(U + '#/triage/gauntlet'); await p.waitForTimeout(300);
  console.log('6 setup: 10 cards selected:', await p.locator('input[name="tg-size"][value="10"]').isChecked(), '| timer off:', !(await p.locator('[data-input="triage-timer"]').isChecked()), '| confusions option disabled:', await p.locator('#tg-scope option[value="mine"]').isDisabled());
  await p.selectOption('#tg-scope', 'Azure'); await p.click('[data-action="triage-start"]'); await p.waitForTimeout(300);
  const total = doc.cards.filter(c => c.cloud === 'Azure').length;
  console.log('7 round: card counter:', await p.locator('#tg-pos').innerText(), '| Azure total:', total, '| no timer shown:', (await p.locator('#tg-time').count()) === 0);
  let wrongSeen = 0;
  for (let k = 0; k < 10; k++) {
    const promptText = await p.locator('#tg-prompt').innerText(); const c = doc.cards.find(x => x.prompt === promptText);
    if (k === 0) { const wrong = c.options.find(o => o.id !== c.answer); await p.click(`[data-action="triage-pick"][data-id="${wrong.id}"]`); wrongSeen++; console.log('8 wrong pick: feedback:', (await p.locator('#tg-fb strong').innerText()), '| reason shown:', (await p.locator('#tg-fb').innerText()).includes(c.why), '| options locked:', await p.locator('.tg-opt:not([disabled])').count() === 0, '| correct one marked:', await p.locator('.tg-opt.good').count()); }
    else await p.click(`[data-action="triage-pick"][data-id="${c.answer}"]`);
    if (k === 1) console.log('9 right pick: feedback:', (await p.locator('#tg-fb strong').innerText()));
    await p.click('[data-action="triage-next"]'); await p.waitForTimeout(120);
    if (k === 2) { await p.waitForTimeout(4500); await p.reload(); await p.waitForTimeout(1500); console.log('10 after a refresh still in the round:', await p.locator('#tg-pos').innerText()); }
  }
  console.log('11 round complete:', (await p.locator('#tg-score').innerText()), '| trade-off rows:', await p.locator('.tg-row').count(), '| wrong row marked:', await p.locator('.tg-row.bad').count(), '| best fit marked in each row:', await p.locator('.tg-row').evaluateAll(r => r.every(x => x.querySelectorAll('li.best').length === 1)));
  console.log('12 review button offers the confused pair:', /Review pairs I confused \(1\)/.test(await p.locator('main').innerText()));
  await p.click('[data-action="triage-review"]'); await p.waitForTimeout(300); console.log('13 review round has only that card:', await p.locator('#tg-pos').innerText());
  const rp = await p.locator('#tg-prompt').innerText(); const rc = doc.cards.find(x => x.prompt === rp); await p.click(`[data-action="triage-pick"][data-id="${rc.answer}"]`); await p.click('[data-action="triage-next"]'); await p.waitForTimeout(300);
  console.log('14 answering it right clears it:', !/Review pairs I confused/.test(await p.locator('main').innerText()));
  await p.goto(U + '#/triage/gauntlet'); await p.waitForTimeout(300); console.log('15 setup now has no confusion list:', (await p.locator('#h-tg-conf').count()) === 0);
  /* timer */
  await p.check('[data-input="triage-timer"]'); await p.selectOption('#tg-scope', 'AWS'); await p.check('input[name="tg-size"][value="20"]'); await p.click('[data-action="triage-start"]'); await p.waitForTimeout(1300);
  console.log('16 timer on when asked:', /^\d+:\d\d$/.test(await p.locator('#tg-time').innerText()), '| 20-card round capped by AWS cards:', await p.locator('#tg-pos').innerText());
  /* trees */
  await p.goto(U + '#/triage/trees'); await p.waitForTimeout(300); console.log('17 trees listed:', await p.locator('main article.card').count());
  await p.goto(U + '#/triage/tree-compute'); await p.waitForTimeout(300); const q1 = await p.locator('#h-tg-q').innerText();
  await p.click('[data-action="triage-tree-step"][data-a="no"]'); await p.click('[data-action="triage-tree-step"][data-a="no"]'); await p.click('[data-action="triage-tree-step"][data-a="yes"]');
  console.log('18 tree walk: first question:', q1.slice(0, 40), '| result:', await p.locator('#h-tg-res').innerText(), '| names all three clouds:', /EC2/.test(await p.locator('main').innerText()) && /Compute Engine/.test(await p.locator('main').innerText()) && /Virtual Machines/.test(await p.locator('main').innerText()), '| trail steps:', await p.locator('.tg-trail li').count());
  await p.click('[data-action="triage-tree-reset"]'); console.log('19 start again returns to question 1:', (await p.locator('#h-tg-q').innerText()) === q1);
  await p.click('[data-action="triage-tree-step"][data-a="no"]'); await p.click('[data-action="triage-tree-back"]'); console.log('20 back one step:', (await p.locator('#h-tg-q').innerText()) === q1);
  /* map */
  await p.goto(U + '#/triage/map'); await p.waitForTimeout(300); console.log('21 map: rows:', await p.locator('.tg-r').count(), '| every row shows a key difference:', await p.locator('.tg-r .tg-key').evaluateAll(k => k.every(x => x.innerText.replace('Key difference', '').trim().length > 10)));
  await p.fill('#tg-q', 'spanner'); await p.waitForTimeout(200); console.log('22 search "spanner":', await p.locator('#tg-count').innerText(), '| input keeps focus:', await p.evaluate(() => document.activeElement && document.activeElement.id), '| row:', (await p.locator('.tg-r strong').first().innerText()));
  await p.fill('#tg-q', 'zzzz'); await p.waitForTimeout(200); console.log('23 no match message:', /Nothing matches/.test(await p.locator('main').innerText()));
  await p.fill('#tg-q', ''); await p.setViewportSize({ width: 390, height: 800 }); await p.waitForTimeout(300);
  console.log('24 phone width, map: no sideways scroll:', await p.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), '| header row hidden, labels shown:', (await p.locator('.tg-hd').isHidden()) && (await p.locator('.tg-lb').first().isVisible()));
  await p.goto(U + '#/triage/gauntlet'); await p.selectOption('#tg-scope', 'all'); await p.check('[data-input="triage-timer"]'); await p.uncheck('[data-input="triage-timer"]'); await p.click('[data-action="triage-start"]'); await p.waitForTimeout(300);
  console.log('25 phone width, round: no sideways scroll:', await p.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), '| options at least 44px:', await p.locator('.tg-opt').evaluateAll(b => b.every(x => x.getBoundingClientRect().height >= 44)));
  console.log('26 page errors:', errs.length, errs.slice(0, 3)); await ctx.close();
})();
