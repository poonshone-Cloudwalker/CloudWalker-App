/* Foundations visuals (src/js/features/600-foundations-visuals.js) in the real build: pure helpers, three new lessons with questions,
 * the "Why this matters" line, the two-panel picture, the six interactives, the explain-it-back box (saved across a refresh), phone width. */
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const U = '__CW_APP__'; const dir = path.join(__dirname, 'pfviz'); fs.rmSync(dir, { recursive: true, force: true }); const errs = [];
(async () => {
  const src = fs.readFileSync(path.join(process.env.CW_ROOT, 'src/js/features/600-foundations-visuals.js'), 'utf8'); const grab = n => src.match(new RegExp('function ' + n + '\\([\\s\\S]*?\\n}\\n'))[0];
  const H = new Function('FV_LAYERS', grab('fvCidr') + grab('fvFirewall') + grab('fvPerm') + grab('fvStatus') + grab('fvResp') + 'return {fvCidr,fvFirewall,fvPerm,fvStatus,fvResp};')(['Physical data centre', 'Network hardware', 'Host and hypervisor', 'Operating system', 'Runtime and middleware', 'Application code', 'Your data and who can access it']);
  const c24 = H.fvCidr(24), c16 = H.fvCidr(16), c28 = H.fvCidr(28);
  console.log('1 cidr: /24', c24.total, c24.mask, c24.first, c24.last, '| /16', c16.total, c16.mask, c16.last, '| /28', c28.total, c28.usable, '| clamps /2 to /' + H.fvCidr(2).prefix);
  const rules = [{ on: true, port: 22, from: 'office' }, { on: true, port: 443, from: 'any' }, { on: false, port: 80, from: 'any' }];
  console.log('2 firewall: web ok', H.fvFirewall(rules, { port: 443, from: 'internet' }).allowed, '| ssh from internet', H.fvFirewall(rules, { port: 22, from: 'internet' }).allowed, '| ssh from office', H.fvFirewall(rules, { port: 22, from: 'office' }).allowed, '| http off', H.fvFirewall(rules, { port: 80, from: 'internet' }).allowed);
  const p640 = H.fvPerm([1, 1, 0, 1, 0, 0, 0, 0, 0]), p777 = H.fvPerm([1, 1, 1, 1, 1, 1, 1, 1, 1]), p600 = H.fvPerm([1, 1, 0, 0, 0, 0, 0, 0, 0]);
  console.log('3 perms:', p640.sym, p640.oct, '|', p777.sym, p777.oct, '| warns on 777:', /almost never/.test(p777.warn), '| 600 note:', /private key/.test(p600.warn), '|', p640.say[2]);
  console.log('4 status: 403', H.fvStatus(403).side, '| 503', H.fvStatus(503).side, '| unknown', H.fvStatus(418));
  console.log('5 responsibility: VM you own', H.fvResp(0).filter(r => r.owner === 'you').length, '| platform', H.fvResp(1).filter(r => r.owner === 'you').length, '| SaaS', H.fvResp(2).filter(r => r.owner === 'you').length, '| data always yours:', [0, 1, 2].every(l => H.fvResp(l).slice(-1)[0].owner === 'you'));
  const ctx = await chromium.launchPersistentContext(dir, { viewport: { width: 1024, height: 1100 } }); const p = ctx.pages()[0];
  p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errs.push(m.text()); });
  await p.goto(U); await p.waitForTimeout(1500); await p.click('[data-action="ob-skip"]');
  const ids = ['fnd-1', 'fnd-2', 'fnd-3', 'fnd-4', 'fnd-5', 'fnd-6', 'fnd-7', 'fnd-8', 'fnd-9', 'fnd-10', 'fnd-11']; const res = [];
  for (const id of ids) { await p.goto(U + '#/lessons/' + id); await p.waitForTimeout(250); res.push(id.replace('fnd-', '') + ':' + [await p.locator('.fv-why').count(), await p.locator('.fv-p.before').count(), await p.locator('.fv-p.after').count(), await p.locator('.fv-widget').count(), await p.locator('.fv-ex textarea').count()].join('')); }
  console.log('6 each lesson why/before/after/widgets/explain:', res.join(' '));
  await p.goto(U + '#/lessons/fnd-11'); await p.waitForTimeout(300); console.log('7 new lesson 11: title:', await p.locator('#h-les').innerText(), '| quiz button:', await p.locator('[data-action="l5-check"]').count(), '| decisions rows:', await p.locator('.les-dec tbody tr').count());
  /* fnd-1: packet + firewall */
  await p.goto(U + '#/lessons/fnd-1'); await p.waitForTimeout(300);
  const c0 = await p.locator('#fv-hop-cap').innerText(); await p.click('[data-action="fndviz-hop"][data-d="1"]'); await p.click('[data-action="fndviz-hop"][data-d="1"]');
  console.log('9 packet: starts at 1:', /^1\. Your laptop/.test(c0), '| after two steps:', (await p.locator('#fv-hop-cap').innerText()).slice(0, 12), '| svg label:', /hop 3 of 6/.test(await p.locator('#fv-w-packet svg').getAttribute('aria-label')));
  for (let i = 0; i < 6; i++) if (await p.locator('[data-action="fndviz-hop"][data-d="1"]:not([disabled])').count()) await p.click('[data-action="fndviz-hop"][data-d="1"]');
  console.log('10 packet end: next disabled:', await p.locator('[data-action="fndviz-hop"][data-d="1"]').isDisabled(), '|', (await p.locator('#fv-hop-cap').innerText()).slice(0, 10)); await p.click('[data-action="fndviz-hop"][data-d="0"]'); console.log('    start over:', (await p.locator('#fv-hop-cap').innerText()).slice(0, 8));
  await p.click('[data-action="fndviz-pkt"][data-k="ssh_net"]'); console.log('11 firewall: ssh from internet:', (await p.locator('#fv-fw-out').innerText()).slice(0, 8));
  await p.click('[data-action="fndviz-pkt"][data-k="ssh_off"]'); console.log('12 ssh from office:', (await p.locator('#fv-fw-out').innerText()).slice(0, 8));
  await p.click('[data-action="fndviz-pkt"][data-k="web"]'); await p.uncheck('[data-input="fndviz-rule"][data-id="https"]'); console.log('13 turn off the HTTPS rule, same packet:', (await p.locator('#fv-fw-out').innerText()).slice(0, 8), '| choice kept:', await p.locator('[data-action="fndviz-pkt"][data-k="web"]').getAttribute('aria-pressed'));
  /* cidr slider */
  await p.goto(U + '#/lessons/fnd-2'); await p.waitForTimeout(300); console.log('14 cidr default:', (await p.locator('#fv-cidr-out').innerText()).slice(0, 18));
  await p.locator('#fv-cidr').fill('16'); console.log('15 slide to /16:', (await p.locator('#fv-cidr-out').innerText()).slice(0, 60), '| label:', await p.locator('#fv-cidr-p').innerText(), '| slider still the same element with focus value 16:', await p.locator('#fv-cidr').inputValue());
  await p.locator('#fv-cidr').fill('28'); console.log('16 slide to /28:', (await p.locator('#fv-cidr-out').innerText()).slice(0, 40));
  /* responsibility */
  await p.goto(U + '#/lessons/fnd-7'); await p.waitForTimeout(300); const you = async () => await p.locator('#fv-resp-out li.you').count();
  const y1 = await you(); await p.locator('#fv-resp').fill('0'); const y0 = await you(); await p.locator('#fv-resp').fill('2'); const y2 = await you();
  console.log('17 responsibility: your layers as service gets more managed:', y0, y1, y2, '| label:', await p.locator('#fv-resp-n').innerText());
  /* permissions */
  await p.goto(U + '#/lessons/fnd-9'); await p.waitForTimeout(300); console.log('18 permission start:', (await p.locator('#fv-perm-out').innerText()).replace(/\s+/g, ' ').slice(0, 40));
  await p.check('[data-input="fndviz-perm"][data-i="7"]'); console.log('19 give others write:', /Others can change/.test(await p.locator('#fv-perm-out').innerText()));
  for (const i of [2, 4, 5, 6, 8, 7]) await p.check(`[data-input="fndviz-perm"][data-i="${i}"]`); console.log('20 everything on:', (await p.locator('#fv-perm-out code').first().innerText()), (await p.locator('#fv-perm-out code').nth(1).innerText()));
  /* status codes */
  await p.goto(U + '#/lessons/fnd-10'); await p.waitForTimeout(300); await p.click('[data-action="fndviz-code"][data-c="403"]');
  console.log('21 status 403:', (await p.locator('#fv-code-out').innerText()).replace(/\s+/g, ' ').slice(0, 90)); await p.click('[data-action="fndviz-code"][data-c="503"]'); console.log('22 status 503:', (await p.locator('#fv-code-out').innerText()).slice(0, 12));
  /* explain it back */
  await p.goto(U + '#/lessons/fnd-3'); await p.waitForTimeout(300); console.log('23 model hidden at first:', await p.locator('.fv-ex .dl-help').isHidden());
  await p.fill('.fv-ex textarea', 'DNS turns names into addresses.'); await p.click('[data-action="fndviz-model"]'); console.log('24 model shown:', await p.locator('.fv-ex .dl-help').isVisible(), '| button says hide:', await p.locator('[data-action="fndviz-model"]').innerText(), '| my text kept:', await p.inputValue('.fv-ex textarea'));
  await p.waitForTimeout(4500); await p.reload(); await p.waitForTimeout(1500); console.log('25 explanation saved across a refresh:', await p.inputValue('.fv-ex textarea'));
  /* new lesson check works */
  await p.goto(U + '#/lessons/fnd-9'); await p.waitForTimeout(300); await p.click('[data-action="l5-check"]'); await p.waitForTimeout(500); console.log('26 lesson check starts for a new lesson:', (/Question 1 of \d+/.exec(await p.locator('main').innerText()) || ['none'])[0]);
  /* phone */
  await p.setViewportSize({ width: 390, height: 800 }); const out = [];
  for (const id of ['fnd-1', 'fnd-2', 'fnd-7', 'fnd-9', 'fnd-10']) { await p.goto(U + '#/lessons/' + id); await p.waitForTimeout(300); out.push(id.replace('fnd-', '') + ':' + (await p.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1)) + '/' + (await p.locator('.fv-p').evaluateAll(a => a.every(x => x.getBoundingClientRect().width > 300)))); }
  console.log('27 phone width no sideways scroll / panels stack full width:', out.join(' '));
  await p.goto(U + '#/lessons/fnd-1'); console.log('28 phone: buttons at least 44px:', await p.locator('.fv-widget button, .fv-widget .fv-chk').evaluateAll(b => b.every(x => x.getBoundingClientRect().height >= 43.5)));
  console.log('29 page errors:', errs.length, errs.slice(0, 3)); await ctx.close();
})();
