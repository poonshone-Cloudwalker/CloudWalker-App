/* Regression: batch-imported flashcard decks update the saved workspace state and are
 * persisted through persistSoon (fcMergeImport -> markDirty + persistSoon(SAVE_QUICK)).
 * The key assertion reads the IndexedDB "state" record BEFORE the page unloads, so it
 * proves persistSoon wrote the workspace on its own (the pagehide/visibilitychange
 * save has not run yet). A restart then confirms the import survives in the UI. */
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const U = '__CW_APP__'; const dir = path.join(__dirname, 'pflash-import'); fs.rmSync(dir, { recursive: true, force: true }); const errs = [];
const deckFile = path.join(__dirname, 'flashcard-import-deck.json');
(async () => {
  let ctx = await chromium.launchPersistentContext(dir, { viewport: { width: 1024, height: 1000 } }); let p = ctx.pages()[0];
  p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errs.push(m.text()); });
  await p.goto(U); await p.waitForTimeout(1500); await p.click('[data-action="ob-skip"]');

  await p.click('#nav a[href="#/flashcards"]'); await p.waitForTimeout(300);
  console.log('1 baseline summary:', await p.locator('#fc-summary').innerText());

  /* import two cards through the "Load deck files..." control (dynamic file input) */
  const [chooser] = await Promise.all([p.waitForEvent('filechooser'), p.click('[data-action="flashcards-file-import"]')]);
  await chooser.setFiles(deckFile);
  await p.waitForSelector('#h-fc-imp', { timeout: 5000 });
  console.log('2 preview heading:', await p.locator('#h-fc-imp').innerText());

  await p.click('[data-action="flashcards-merge-import"]');
  await p.waitForSelector('#h-fc-imp', { state: 'detached', timeout: 5000 });
  await p.waitForTimeout(300);
  console.log('3 after merge summary:', await p.locator('#fc-summary').innerText());
  console.log('4 imported terms in deck list:', await p.locator('.fc-list li', { hasText: 'Imported Alpha Term' }).count(), await p.locator('.fc-list li', { hasText: 'Imported Beta Term' }).count());

  /* prove persistSoon saved S.ws.flashcardImports BEFORE any navigation/unload */
  const persisted = await p.evaluate(async ids => {
    const openDb = () => new Promise((res, rej) => { const r = indexedDB.open('cloudwalker'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
    const getState = db => new Promise((res, rej) => { const tx = db.transaction('kv', 'readonly'); const g = tx.objectStore('kv').get('state'); g.onsuccess = () => res(g.result); g.onerror = () => rej(g.error); });
    const db = await openDb(); const deadline = Date.now() + 5000; let last = { count: 0, ids: [] };
    while (Date.now() < deadline) {
      try {
        const rec = await getState(db);
        if (rec && rec.json) { const j = JSON.parse(rec.json); const decks = (j && j.data && j.data.workspace && j.data.workspace.flashcardImports && j.data.workspace.flashcardImports.decks) || []; last = { count: decks.length, ids: decks.map(d => d.id).sort() }; if (ids.every(id => last.ids.includes(id))) return last; }
      } catch (e) { /* store may not exist yet; retry */ }
      await new Promise(r => setTimeout(r, 200));
    }
    return last;
  }, ['imp-test-alpha', 'imp-test-beta']);
  console.log('5 persisted via persistSoon (before unload): decks', persisted.count, '| hasAlpha', persisted.ids.includes('imp-test-alpha'), '| hasBeta', persisted.ids.includes('imp-test-beta'));

  await ctx.close();

  /* restart with the same profile: the imported decks were saved and are still there */
  ctx = await chromium.launchPersistentContext(dir, { viewport: { width: 1024, height: 1000 } }); p = ctx.pages()[0]; p.on('pageerror', e => errs.push(e.message));
  await p.goto(U + '#/flashcards'); await p.waitForTimeout(2500);
  console.log('6 after restart summary:', await p.locator('#fc-summary').innerText());
  console.log('7 imported terms after restart:', await p.locator('.fc-list li', { hasText: 'Imported Alpha Term' }).count(), await p.locator('.fc-list li', { hasText: 'Imported Beta Term' }).count());
  console.log('errors:', errs.length ? errs : 'none'); await ctx.close();
})();
