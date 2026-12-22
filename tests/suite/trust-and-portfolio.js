/* Trust and portfolio features in the real build: Practitioner-Verified (620), Post-mortem replay (630), Skill Dossier (640) and
 * the Graduation handshake (650). Every line is a yes/no result so the output is stable. */
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const U = '__CW_APP__'; const dir = path.join(__dirname, 'ptrust'); fs.rmSync(dir, { recursive: true, force: true }); const errs = []; let bad = 0;
const chk = (label, v) => { if (!v) bad++; console.log(label + ':', !!v); };
(async () => {
  const R = path.join(process.env.CW_ROOT, 'src/js/features/'); const rd = f => fs.readFileSync(R + f, 'utf8'); const grab = (src, n) => src.match(new RegExp('(function|const) ' + n + '[\\s\\S]*?\\n(?=(function|const|/\\* ----------))'))[0];
  const pm = rd('630-postmortem-replay.js'); const gh = rd('650-graduation-handshake.js'); const pv = rd('620-practitioner-verified.js');
  const PMH = new Function(grab(pm, 'PM_FORMAT') + grab(pm, 'pmValidate') + grab(pm, 'pmScoreStage') + 'return {pmValidate,pmScoreStage,PM_FORMAT};')();
  const seedSrc = pm.match(/const PM_SEED = \[[\s\S]*?\n\];/)[0]; const SEED = new Function('const pmL=(...a)=>a;' + seedSrc + ' return PM_SEED;')();
  chk('1 three GCP scenarios', SEED.length === 3 && SEED.every(s => s.cloud === 'GCP'));
  chk('2 all shipped scenarios pass their own validator', PMH.pmValidate({ format: PMH.PM_FORMAT, scenarios: SEED }).length === 0);
  chk('3 every scenario has a secondary-outage stage reachable only from a bad choice', SEED.every(s => { const sec = s.stages.filter(x => x.secondary); return sec.length >= 1 && sec.every(x => s.stages.every(st => st.choices.every(c => c.next !== x.id || c.cascade === true && c.outcome === 'bad'))); }));
  chk('4 validator rejects broken files', PMH.pmValidate({ format: 'x' }).length > 0 && PMH.pmValidate({ format: PMH.PM_FORMAT, scenarios: [{ ...SEED[0], stages: [{ ...SEED[0].stages[0], choices: [{ id: 'a', label: 'x', result: 'y', outcome: 'best', next: 'nowhere' }, SEED[0].stages[0].choices[1]] }, SEED[0].stages[1]] }] }).some(x => /not a stage/.test(x)));
  chk('5 score: best 10, ok 5, bad 0, half when late', PMH.pmScoreStage('best', false) === 10 && PMH.pmScoreStage('ok', false) === 5 && PMH.pmScoreStage('bad', false) === 0 && PMH.pmScoreStage('best', true) === 5);
  const GH = new Function('const examMetaFor=()=>({});' + grab(gh, 'ghPayload') + grab(gh, 'ghAcceptable') + 'return {ghPayload,ghAcceptable};')();
  const r = { verdict: 'ready', met: 4, checks: [{ id: 'sim', label: 'a', met: true }, { id: 'dom', label: 'b', met: true }, { id: 'fresh', label: 'c', met: true }, { id: 'drills', label: 'd', met: true }], doms: [{ name: '1. X', weight: 24, score: 82, enough: true }] };
  const pay = GH.ghPayload('PCA', { name: 'Cloud Architect', vendor: 'Google Cloud', tier: 'professional' }, r, { sim: 80, dom: 70, fresh: 70, drills: 3 }, { simulations: 2, drills: 5, dossierKeyId: 'k' }, '  Pat   Example ', '2027-01-10');
  chk('6 handshake payload: name tidied, rules recorded, no free text fields', pay.learner.name === 'Pat Example' && pay.readiness.rules.sim === 80 && pay.readiness.checksTotal === 4 && !('notes' in pay));
  chk('7 importer rules accept ready, reject not-ready and partly met', GH.ghAcceptable(pay).length === 0 && GH.ghAcceptable({ ...pay, readiness: { ...pay.readiness, verdict: 'almost' } }).length > 0 && GH.ghAcceptable({ ...pay, readiness: { ...pay.readiness, checks: [{ id: 'sim', met: false }] } }).length > 0);
  chk('8 format document exists and names the format', /cloudwalker-readiness-profile/.test(fs.readFileSync(path.join(process.env.CW_ROOT, 'docs/readiness-profile.md'), 'utf8')));
  const ctx = await chromium.launchPersistentContext(dir, { viewport: { width: 1100, height: 1600 }, acceptDownloads: true }); const p = ctx.pages()[0]; const W = n => p.waitForTimeout(n);
  p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errs.push(m.text()); });
  await p.goto(U); await W(1500); await p.click('[data-action="ob-skip"]');
  const nav = await p.evaluate(() => [...document.querySelectorAll('#nav a')].map(a => a.textContent.trim()));
  chk('9 nav entries present, with no "undefined" icon text', ['Practitioner-Verified', 'Post-mortem replay', 'Skill dossier', 'Graduation handshake'].every(x => nav.includes(x)) && !nav.some(x => /undefined/.test(x)));
  /* Practitioner-Verified */
  const sheet = { format: 'cloudwalker-verification-sheet', v: 1, reviewer: { name: 'Test Engineer', role: 'Cloud engineer' }, reviewedOn: '2026-12-22', scope: 'Checked against official documentation for accuracy.', items: [{ id: 'les-saa-1', result: 'verified' }, { id: 'les-not-real', result: 'verified' }, { id: 'les-saa-2', result: 'needs-changes', note: 'Update the limit.' }] };
  fs.writeFileSync('sheet.json', JSON.stringify(sheet)); fs.writeFileSync('bad.json', JSON.stringify({ format: 'nope' })); fs.writeFileSync('sum.json', JSON.stringify({ ...sheet, checksum: { alg: 'SHA-256', value: '0'.repeat(64) } }));
  await p.goto(U + '#/verified'); await W(500); await p.setInputFiles('#pv-file', 'sheet.json'); await W(600); let t = await p.locator('main').innerText();
  chk('10 sheet applied: 1 verified, 1 flagged, 1 unknown skipped', /Applied: 1 verified, 1 marked needs-changes, 1 ids not found/.test(t));
  await p.goto(U + '#/lessons/les-saa-1'); await W(500); chk('11 badge shows on the lesson', (await p.locator('.pv-badge').count()) === 1);
  await p.goto(U + '#/verified'); await W(400); await p.setInputFiles('#pv-file', 'bad.json'); await W(500); chk('12 wrong file is refused', /not applied/.test(await p.locator('main').innerText()));
  await p.setInputFiles('#pv-file', 'sum.json'); await W(600); chk('13 wrong checksum is refused', /checksum does not match/.test(await p.locator('main').innerText()));
  /* Post-mortem */
  await p.goto(U + '#/postmortem'); await W(500); chk('14 three scenarios listed', (await p.locator('[data-action="postmortem-start"]').count()) === 3);
  await p.click('[data-action="postmortem-start"][data-id="pm-gcp-01"]'); await W(400);
  chk('15 stage shows log, metric and IAM evidence with a running clock', (await p.locator('.pm-ev').count()) === 3 && /\d:\d\d/.test(await p.locator('#pm-clock').innerText()));
  await p.click('[data-action="postmortem-pick"][data-id="b"]'); await W(200); await p.click('[data-action="postmortem-next"]'); await W(300);
  chk('16 wrong move leads to a secondary outage stage', /Secondary outage/.test(await p.locator('#pm-h').innerText()) && /new problem/.test(await p.locator('main').innerText()));
  await W(4600); await p.reload(); await W(1500); chk('17 refresh keeps the incident running', (await p.locator('#pm-h').count()) === 1);
  for (let i = 0; i < 6; i++) { if (/debrief/.test(await p.locator('main').innerText())) break; await p.click('[data-action="postmortem-pick"][data-id="a"]'); await W(120); await p.click('[data-action="postmortem-next"]'); await W(200); }
  t = await p.locator('main').innerText(); chk('18 debrief says resolved after a secondary outage, with traps', /Resolved, after a secondary outage/.test(t) && /Traps/.test(t));
  chk('19 the cascade costs points (under 100%)', /· (7\d|[1-6]\d)% ·/.test(t));
  fs.writeFileSync('scen.json', JSON.stringify({ format: PMH.PM_FORMAT, scenarios: [{ ...SEED[1], id: 'pm-custom-01', title: 'Imported scenario' }] })); fs.writeFileSync('scen-bad.json', JSON.stringify({ format: PMH.PM_FORMAT, scenarios: [{ id: 'x' }] }));
  await p.goto(U + '#/postmortem'); await W(400); await p.setInputFiles('#pm-file', 'scen-bad.json'); await W(400); chk('20 broken scenario file is refused', /Not added/.test(await p.locator('main').innerText()));
  await p.setInputFiles('#pm-file', 'scen.json'); await W(400); chk('21 imported scenario appears', (await p.locator('[data-action="postmortem-start"]').count()) === 4);
  /* Dossier */
  await p.goto(U + '#/dossier'); await W(500); await p.fill('#pd-name', 'Pat Example'); const dl = []; p.on('download', d => dl.push(d));
  await p.click('[data-action="dossier-make"]'); await W(2000); chk('22 two files downloaded (json and html)', dl.length === 2 && dl.some(d => d.suggestedFilename().endsWith('.json')) && dl.some(d => d.suggestedFilename().endsWith('.html')));
  for (const d of dl) await d.saveAs(path.join(__dirname, 'ptrust-' + (d.suggestedFilename().endsWith('.html') ? 'a.html' : 'a.json')));
  const jf = path.join(__dirname, 'ptrust-a.json'), hf = path.join(__dirname, 'ptrust-a.html'); const doc = JSON.parse(fs.readFileSync(jf, 'utf8'));
  chk('23 dossier has the replay, a public key and a signature, and no private key', doc.payload.sections[0].type === 'postmortem' && !!doc.publicKey && !!doc.signature && !('d' in doc.publicKey) && !JSON.stringify(doc).includes('"d":'));
  await p.setInputFiles('#pd-file', jf); await W(500); chk('24 untouched file verifies in the app', /Signature valid/.test(await p.locator('main').innerText()));
  doc.payload.sections[0].items[0].timeToResolutionSecs = doc.payload.sections[0].items[0].timeToResolutionSecs + 7; fs.writeFileSync(jf.replace('a.json', 't.json'), JSON.stringify(doc));
  await p.setInputFiles('#pd-file', jf.replace('a.json', 't.json')); await W(500); chk('25 edited file fails to verify', /Signature not valid/.test(await p.locator('main').innerText()));
  const q = await ctx.newPage(); await q.goto('file://' + hf); await q.waitForTimeout(800); chk('26 shareable page verifies itself offline', /Signature valid/.test(await q.locator('#v').innerText()));
  fs.writeFileSync(hf.replace('a.html', 't.html'), fs.readFileSync(hf, 'utf8').replace(/"timeToResolutionSecs":(\d+)/, (m, n) => '"timeToResolutionSecs":' + (+n + 7))); await q.goto('file://' + hf.replace('a.html', 't.html')); await q.waitForTimeout(800); chk('27 edited page says the signature is not valid', /NOT valid/.test(await q.locator('#v').innerText()));
  chk('28 private key is kept outside the saved workspace', await p.evaluate(() => !!localStorage.getItem('cw-dossier-key-v1')));
  /* Handshake */
  await p.goto(U + '#/handshake'); await W(500); t = await p.locator('main').innerText();
  chk('29 handshake page lists architect tracks and keeps export locked until ready', /Cloud Architect/.test(t) && (await p.locator('[data-action="handshake-export"]').count()) === 0 && /unlocks once every check is met/.test(t));
  chk('30 page errors', errs.length === 0); if (errs.length) console.log('errors:', errs.slice(0, 3));
  await ctx.close(); process.exit(bad ? 1 : 0);
})();
