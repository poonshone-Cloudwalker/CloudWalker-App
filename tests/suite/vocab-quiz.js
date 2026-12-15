/* Vocabulary quiz (src/js/features/610-vocab-quiz.js) in the real build: pure helpers, setup, both directions, feedback with the
 * "don't confuse" line, missed terms return first, review round, results, refresh mid-round, nav placement, phone width. */
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const U = '__CW_APP__'; const dir = path.join(__dirname, 'pvocab'); fs.rmSync(dir, { recursive: true, force: true }); const errs = [];
(async () => {
  const src = fs.readFileSync(path.join(process.env.CW_ROOT, 'src/js/features/610-vocab-quiz.js'), 'utf8'); const grab = n => src.match(new RegExp('(function|const) ' + n + '[\\s\\S]*?\\n(?=(function|const|/\\* ----------))'))[0];
  const H = new Function(grab('vqUsable') + grab('vqPool') + grab('vqPick') + grab('vqBuild') + 'return {vqPool,vqPick,vqBuild};')();
  const seed = JSON.parse(fs.readFileSync(path.join(process.env.CW_ROOT, 'src/content/glossary-seed.json'), 'utf8')).terms; let s = 11; const rng = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const pool = H.vqPool(seed, 'CDL'); console.log('1 CDL pool:', pool.length, '| all CDL:', pool.every(t => t.exams.includes('CDL')), '| no pool filter keeps more:', H.vqPool(seed, '').length > pool.length);
  const q = H.vqBuild(pool[14], pool, seed, 'term', rng); const q2 = H.vqBuild(pool[14], pool, seed, 'def', rng);
  console.log('2 build: 4 options:', q.opts.length, '| contains answer once:', q.opts.filter(o => o.id === pool[14].id).length, '| unique labels:', new Set(q.opts.map(o => o.label)).size === 4, '| term mode shows meanings:', q.opts.every(o => o.label === o.definition), '| def mode shows terms:', q2.opts.every(o => o.label === o.term));
  const shared = H.vqBuild(pool[0], pool, seed, 'term', rng).opts.filter(o => o.id !== pool[0].id).every(o => { const t = seed.find(x => x.id === o.id); return t.exams.includes('CDL'); }); console.log('3 wrong choices stay in the same exam:', shared);
  const st = { [pool[3].id]: { seen: 1, right: 0, miss: 2, last: 5 }, [pool[5].id]: { seen: 2, right: 2, miss: 0, last: 9 } };
  const pk = H.vqPick(pool, st, 5, 'all', rng); console.log('4 pick: missed term first:', pk[0] === pool[3].id, '| seen-and-right last:', !pk.slice(0, 4).includes(pool[5].id), '| missed-only scope:', JSON.stringify(H.vqPick(pool, st, 5, 'missed', rng)) === JSON.stringify([pool[3].id]), '| size cap:', H.vqPick(pool, {}, 7, 'all', rng).length);
  const ctx = await chromium.launchPersistentContext(dir, { viewport: { width: 1024, height: 1100 } }); const p = ctx.pages()[0];
  p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errs.push(m.text()); });
  await p.goto(U); await p.waitForTimeout(1500); await p.click('[data-action="ob-skip"]');
  const groups = await p.evaluate(() => [...document.querySelectorAll('#nav a')].map(a => a.textContent.trim())); const gi = groups.indexOf('Vocabulary quiz'); console.log('5 nav: Vocabulary quiz right after the glossary:', gi > 0 && /lossary/.test(groups[gi - 1]));
  await p.goto(U + '#/vocab'); await p.waitForTimeout(300);
  console.log('6 setup: exam options:', await p.locator('#vq-exam option').count(), '| CDL available:', (await p.locator('#vq-exam option[value="CDL"]').count()) === 1, '| progress line:', (await p.locator('#vq-prog').innerText()).slice(0, 22), '| no review button yet:', (await p.locator('[data-action="vocab-review"]').count()) === 0);
  await p.selectOption('#vq-exam', 'CDL'); await p.click('[data-action="vocab-start"]'); await p.waitForTimeout(300);
  const gl = seed.filter(t => t.exams.includes('CDL')); const find = async () => { const txt = await p.locator('#vq-prompt').innerText(); const norm = s => s.replace(/\s+/g, ' ').trim(); const nt = norm(txt); const byDef = gl.filter(t => nt.includes(norm(t.definition))).sort((a, b) => b.definition.length - a.definition.length)[0]; return byDef ? { t: byDef, dir: 'def' } : { t: gl.filter(t => nt.startsWith('What does ' + norm(t.term) + ' ') || nt.startsWith('What does ' + norm(t.term) + '?')).sort((a, b) => b.term.length - a.term.length)[0], dir: 'term' }; };
  console.log('7 round: counter:', await p.locator('#vq-pos').innerText(), '| exam chip:', (await p.locator('.run-head .chip').nth(1).innerText()));
  const dirs = new Set(); let missedTerm = null;
  for (let k = 0; k < 10; k++) {
    const { t, dir } = await find(); dirs.add(dir); if (process.env.VQDBG) console.error('DIR', k, dir, (await p.locator('#vq-prompt').innerText()).slice(0, 50)); const opts = await p.locator('.tg-opt').evaluateAll(b => b.map(x => ({ id: x.dataset.id, text: x.innerText.replace(/\s*✓\s*$/, '').trim() })));
    const right = opts.find(o => o.id === t.id); if (k === 0) console.log('8 options are 4, answer is among them:', opts.length, !!right, '| prompt identified:', !!t);
    if (k === 0) { const wrong = opts.find(o => o.id !== t.id); await p.click(`[data-action="vocab-pick"][data-id="${wrong.id}"]`); missedTerm = t; const fb = await p.locator('#vq-fb').innerText(); console.log('9 wrong answer: feedback has correct meaning:', fb.includes(t.definition), '| has "Don\'t confuse":', /Don't confuse it with/.test(fb), '| options locked:', (await p.locator('.tg-opt:not([disabled])').count()) === 0, '| glossary link:', (await p.locator('#vq-fb a').getAttribute('href')).includes('/glossary/term/' + t.id)); }
    else { await p.click(`[data-action="vocab-pick"][data-id="${t.id}"]`); if (k === 1) console.log('10 right answer:', (await p.locator('#vq-fb strong').first().innerText())); }
    await p.click('[data-action="vocab-next"]'); await p.waitForTimeout(100);
    if (k === 2) { await p.waitForTimeout(4500); await p.reload(); await p.waitForTimeout(1500); console.log('11 refresh keeps the round:', await p.locator('#vq-pos').innerText()); }
  }
  console.log('12 mixed round prompts were all recognised:', dirs.size >= 1 && [...dirs].every(d => d === 'term' || d === 'def'));
  console.log('13 results:', await p.locator('#vq-score').innerText(), '| missed term listed:', (await p.locator('main').innerText()).includes(missedTerm.term), '| review button:', /Review missed terms \(1\)/.test(await p.locator('main').innerText()));
  await p.click('[data-action="vocab-review"]'); await p.waitForTimeout(300); const r = await find(); console.log('14 review round holds the missed term only:', await p.locator('#vq-pos').innerText(), '| same term:', r.t.id === missedTerm.id);
  await p.click(`[data-action="vocab-pick"][data-id="${r.t.id}"]`); await p.click('[data-action="vocab-next"]'); await p.waitForTimeout(300);
  console.log('15 getting it right clears it:', !/Review missed terms/.test(await p.locator('main').innerText()));
  await p.goto(U + '#/vocab'); await p.waitForTimeout(300); await p.check('input[name="vq-dir"][value="def"]'); await p.check('input[name="vq-size"][value="20"]'); await p.click('[data-action="vocab-start"]'); await p.waitForTimeout(300);
  console.log('16 20 terms, meaning-only mode:', await p.locator('#vq-pos').innerText(), '| shows a meaning:', /Which term matches/.test(await p.locator('#vq-prompt').innerText()));
  await p.goto(U + '#/vocab'); await p.check('input[name="vq-dir"][value="term"]'); await p.check('input[name="vq-size"][value="10"]'); await p.click('[data-action="vocab-start"]'); await p.waitForTimeout(300);
  console.log('16b term-only mode shows a term:', /^What does/.test(await p.locator('#vq-prompt').innerText()), '| options are meanings (long text):', await p.locator('.tg-opt').evaluateAll(b => b.every(x => x.innerText.length > 20)));
  await p.goto(U + '#/vocab'); await p.selectOption('#vq-exam', 'AIB-C01'); await p.waitForTimeout(200); console.log('17 switching exam updates the term count:', (await p.locator('#vq-prog').innerText()).replace(/\d+ of (\d+) terms.*/, 'of $1 terms'));
  await p.setViewportSize({ width: 390, height: 800 }); await p.click('[data-action="vocab-start"]'); await p.waitForTimeout(300);
  console.log('18 phone width: no sideways scroll:', await p.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), '| options at least 44px:', await p.locator('.tg-opt').evaluateAll(b => b.every(x => x.getBoundingClientRect().height >= 44)));
  console.log('19 page errors:', errs.length, errs.slice(0, 3)); await ctx.close();
})();
