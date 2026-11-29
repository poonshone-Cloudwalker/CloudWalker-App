// Import packs through the real app UI and report what the app's validators say.
const { chromium } = require('playwright'); const path = require('path'); const fs = require('fs');
const [app, ...packs] = process.argv.slice(2);
(async () => {
  const dir = fs.mkdtempSync(path.join(path.dirname(packs[0]), 'pw-')); const errs = [];
  const ctx = await chromium.launchPersistentContext(dir, { viewport: { width: 1200, height: 1400 } }); const p = ctx.pages()[0];
  p.on('pageerror', e => errs.push(e.message)); p.on('dialog', d => d.accept());
  await p.goto('file://' + app); await p.waitForTimeout(1200); await p.click('[data-action="ob-skip"]').catch(() => {}); await p.waitForTimeout(300);
  for (const f of packs) {
    await p.goto('file://' + app + '#/packs'); await p.waitForTimeout(400);
    const [fc] = await Promise.all([p.waitForEvent('filechooser'), p.click('[data-action="p8-file"]')]); await fc.setFiles(f); await p.waitForTimeout(800);
    for (const d of await p.locator('.pk-preview details').all()) await d.click().catch(() => {});
    const t = await p.locator('main').innerText();
    console.log('=== ' + path.basename(f)); console.log(t.slice(t.indexOf(path.basename(f).replace('.json','')) >= 0 ? 0 : 0).split('\n').filter(l => /added|changed|rejected|unchanged|warning|error|Checksum|question|gcp-paa-/i.test(l)).slice(0, 60).join('\n'));
    const can = await p.locator('[data-action="p8-merge"]').count(); console.log('merge button:', can);
    if (can) { await p.click('[data-action="p8-merge"]'); await p.waitForTimeout(800); }
  }
  await p.goto('file://' + app + '#/exams'); await p.waitForTimeout(600);
  const ex = await p.locator('main').innerText(); console.log('=== exams page PAA lines'); console.log(ex.split('\n').filter(l => /Agentic|PAA/.test(l)).slice(0, 6).join('\n'));
  console.log('page errors:', errs.length ? errs : 'none'); await ctx.close(); fs.rmSync(dir, { recursive: true, force: true });
})();
