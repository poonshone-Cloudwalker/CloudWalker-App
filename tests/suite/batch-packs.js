const { chromium } = require('playwright'); const fs = require('fs');
const U = '__CW_APP__';
const dir = __dirname + '/bp1'; fs.rmSync(dir, { recursive: true, force: true });
const errs = []; const txt = async p => (await p.locator('main').innerText());
const PK = __dirname + '/packs';
(async () => {
  let ctx = await chromium.launchPersistentContext(dir, { viewport: { width: 1024, height: 1200 }, acceptDownloads: true });
  let p = ctx.pages()[0]; p.on('pageerror', e => errs.push(e.message)); p.on('dialog', d => d.accept());
  const bodies = { '/a.json': 'demo-pack.json', '/b.json': 'demo-pack-v2.json' };
  await ctx.route('https://packs.example.test/**', r => { const key = new URL(r.request().url()).pathname; const file = bodies[key]; r.fulfill(file ? { status: 200, headers: { 'Access-Control-Allow-Origin': '*', 'Content-Type': 'application/json' }, body: fs.readFileSync(__dirname + '/' + file, 'utf8') } : { status: 404, body: 'no' }); });
  await p.goto(U); await p.waitForTimeout(1200); await p.click('[data-action="ob-skip"]'); await p.waitForTimeout(300);
  await p.goto(U + '#/packs'); await p.waitForTimeout(400);
  // 1: several files at once
  let [fc] = await Promise.all([p.waitForEvent('filechooser'), p.click('[data-action="p8-file"]')]);
  await fc.setFiles([PK + '/cw-az-900-practice-2026.10.1.json', PK + '/cw-clf-c02-practice-2026.10.1.json']);
  await p.waitForTimeout(1200);
  console.log('1 batch heading:', (await p.locator('#h-pk-batch').innerText()).split('\n')[0], '| chip:', await p.locator('.pk-batch .chip').innerText());
  console.log('  rows:', (await p.locator('.pk-batch tbody tr').allInnerTexts()).map(x => x.replace(/\s+/g, ' ')).join(' | '));
  console.log('  merge buttons:', await p.locator('[data-action="p8-merge"]').count(), '| label:', await p.locator('[data-action="p8-merge"]').innerText(), '| pack previews:', await p.locator('.pk-preview').count());
  await p.click('[data-action="p8-merge"]'); await p.waitForTimeout(1500);
  console.log('2 merged status:', (await p.locator('#statusSlot').innerText()).replace(/\s+/g, ' '), '| installed:', await p.locator('#h-pk-i').locator('xpath=..').locator('tbody tr').count());
  // 3: several addresses at once
  await p.fill('#pk-url', 'https://packs.example.test/a.json\nhttps://packs.example.test/b.json');
  await p.click('[data-action="p8-check"]'); await p.waitForTimeout(1200);
  console.log('3 url batch chip:', await p.locator('.pk-batch .chip').innerText(), '| rows:', await p.locator('.pk-batch tbody tr').count(), '|', await p.locator('[data-action="p8-merge"]').innerText());
  await p.click('[data-action="p8-merge"]'); await p.waitForTimeout(1500);
  const inst = await p.locator('#h-pk-i').locator('xpath=..').locator('tbody tr').allInnerTexts();
  console.log('4 after url batch:', inst.length, '| cw-demo row:', (inst.find(x => /cw-demo/.test(x)) || 'missing').replace(/\s+/g, ' '));
  // 5: one good pack and one tampered file in the same batch
  [fc] = await Promise.all([p.waitForEvent('filechooser'), p.click('[data-action="p8-file"]')]);
  await fc.setFiles([PK + '/cw-az-104-practice-2026.10.1.json', __dirname + '/demo-pack-tampered.json']);
  await p.waitForTimeout(1200);
  console.log('5 mixed chip:', await p.locator('.pk-batch .chip').innerText(), '|', await p.locator('[data-action="p8-merge"]').innerText());
  console.log('  tampered card:', (await p.locator('.pk-preview', { hasText: 'Cannot merge' }).innerText()).match(/Checksum does not match[^\n]*/)?.[0]?.slice(0, 60));
  await p.click('[data-action="p8-merge"]'); await p.waitForTimeout(1200);
  console.log('6 mixed merge status:', (await p.locator('#statusSlot').innerText()).replace(/\s+/g, ' '), '| installed:', await p.locator('#h-pk-i').locator('xpath=..').locator('tbody tr').count());
  // 7: reload persistence (wait past the debounce plus the idle-save timeout)
  await p.waitForTimeout(2800);
  await ctx.close(); ctx = await chromium.launchPersistentContext(dir, { viewport: { width: 1024, height: 1200 } }); p = ctx.pages()[0]; p.on('pageerror', e => errs.push(e.message));
  await p.goto(U + '#/packs'); await p.waitForTimeout(2200);
  console.log('7 after reload installed:', await p.locator('#h-pk-i').locator('xpath=..').locator('tbody tr').count());
  await p.setViewportSize({ width: 390, height: 900 }); await p.goto(U + '#/packs'); await p.waitForTimeout(400);
  console.log('8 overflow 390:', await p.evaluate(() => document.documentElement.scrollWidth - innerWidth));
  await ctx.close(); console.log('errors:', errs.length ? errs : 'none');
})();
