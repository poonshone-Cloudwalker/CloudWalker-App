/* ================================================================== Triage gauntlets, decision trees, cross-cloud map (phase 7)
 * "Which service?" is the question that decides most exam items and most real design choices. Three tools, one page:
 *   - Gauntlet: rounds of 10 or 20 scenario cards, one service to pick from 3 or 4 look-alikes. Optional elapsed timer (off by default).
 *     After a round: a trade-off table of every option in the round. Wrong picks are saved as "confused pairs" for a review round.
 *   - Decision trees: yes/no questions that end in a service type, with the names in each cloud.
 *   - Cross-cloud map: searchable table, and every row must have a "key difference" (the part that actually trips people up).
 * Content: src/content/triage/triage.json (checker: tools/validate-triage.js). Draft content, not reviewed by an expert.
 * Saved data: S.ws.triage = { v, rounds, miss: {cardId:{n,picked}}, timer, size, scope, best, active, last, updated }. Routes: #/triage[/gauntlet|run|done|trees|<tree-id>|map]. */
const TG_DOC = (typeof TRIAGE_SEED !== 'undefined' && TRIAGE_SEED && Array.isArray(TRIAGE_SEED.cards)) ? TRIAGE_SEED : { cards: [], trees: [], map: [] };
const TG = { q: '', t: null };
function tgData() { const d = (S.ws.triage ||= { v: 1, rounds: 0, miss: {}, timer: false, size: 10, scope: 'all', best: 0, active: null, last: null, updated: 0 }); if (!d.miss || typeof d.miss !== 'object' || Array.isArray(d.miss)) d.miss = {}; if (![10, 20].includes(d.size)) d.size = 10; return d; }
function tgSave() { tgData().updated = Date.now(); markDirty(); persistSoon(SAVE_QUICK); }
const tgCard = id => TG_DOC.cards.find(c => c.id === id);
const tgMissCount = () => Object.keys(tgData().miss).filter(id => tgCard(id)).length;
const tgActive = () => { const a = tgData().active; return a && Array.isArray(a.ids) && a.ids.length && a.ids.every(tgCard) && a.i >= 0 && a.i <= a.ids.length ? a : null; };
/* Pure: choose the cards for a round. scope: 'all' | 'AWS' | 'Google Cloud' | 'Azure' | 'mine'. rng is Math.random-like. */
function tgPickRound(cards, miss, size, scope, rng) {
  let pool = scope === 'mine' ? cards.filter(c => miss[c.id]) : scope === 'all' ? cards.slice() : cards.filter(c => c.cloud === scope);
  for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
  if (scope !== 'mine') pool.sort((a, b) => (miss[b.id] ? 1 : 0) - (miss[a.id] ? 1 : 0)); /* cards you have missed come first, others stay shuffled */
  return pool.slice(0, size).map(c => c.id);
}
function tgShuffleOptions(card, rng) { const o = card.options.slice(); for (let i = o.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [o[i], o[j]] = [o[j], o[i]]; } return o.map(x => x.id); }
function tgStart(scope, size) {
  const d = tgData(); d.scope = scope; d.size = size; const ids = tgPickRound(TG_DOC.cards, d.miss, size, scope, Math.random);
  if (!ids.length) { showStatus('No cards in that set yet.'); return; }
  d.active = { ids, i: 0, picks: [], order: ids.map(id => tgShuffleOptions(tgCard(id), Math.random)), answered: false, t0: Date.now() }; tgSave(); go('triage', 'run');
}
function tgAnswer(optId) {
  const a = tgActive(); if (!a || a.answered || a.i >= a.ids.length) return; const c = tgCard(a.ids[a.i]); if (!c.options.some(o => o.id === optId)) return;
  a.picks[a.i] = optId; a.answered = true; const d = tgData();
  if (optId === c.answer) { const m = d.miss[c.id]; if (m) { m.n--; if (m.n <= 0) delete d.miss[c.id]; } } else { const m = (d.miss[c.id] ||= { n: 0, picked: [] }); m.n = Math.min(3, m.n + 1); if (!m.picked.includes(optId)) m.picked.push(optId); }
  tgSave(); render(); $('#tg-fb')?.focus();
}
function tgNext() { const a = tgActive(); if (!a || !a.answered) return; a.i++; a.answered = false; if (a.i >= a.ids.length) { const right = a.ids.filter((id, k) => a.picks[k] === tgCard(id).answer).length; const d = tgData(); d.rounds++; d.best = Math.max(d.best, Math.round(100 * right / a.ids.length)); d.last = { t: Date.now(), n: a.ids.length, right, secs: Math.round((Date.now() - a.t0) / 1000), timed: !!d.timer }; tgSave(); go('triage', 'done'); return; } tgSave(); render(); $('#tg-prompt')?.focus(); }
const tgOpt = (c, id) => c.options.find(o => o.id === id);
const tgTabs = cur => `<nav class="row" aria-label="Triage tools" style="gap:8px;flex-wrap:wrap;margin:8px 0 14px">${[['', 'Overview'], ['gauntlet', 'Gauntlet'], ['trees', 'Decision trees'], ['map', 'Cross-cloud map']].map(([k, l]) => `<a class="chip ${k === cur ? 'strong' : ''}" href="#/triage${k ? '/' + k : ''}" ${k === cur ? 'aria-current="page"' : ''}>${l}</a>`).join('')}</nav>`;
const tgDraft = '<p class="small muted">This content is a draft written for practice. Confirm details in the official documentation before relying on it.</p>';
function tgHub() {
  const d = tgData();
  return `<div class="page-head"><div><h1>Which service?</h1><p class="muted">Most exam questions, and most real design choices, come down to picking the right service from a few look-alikes. Practise that choice here.</p></div></div>${tgTabs('')}
  <div class="dl-grid">
   <article class="card"><h2 style="font-size:1.1rem">Gauntlet</h2><p>Rounds of ${TG_DOC.cards.length ? '10 or 20' : ''} quick scenarios. Pick the service, see why, and get a trade-off table at the end.</p><p class="small muted">${d.rounds ? `${d.rounds} round${d.rounds === 1 ? '' : 's'} done · best ${d.best}%` : 'No rounds yet'}${tgMissCount() ? ` · ${tgMissCount()} to review` : ''}</p><a class="btn primary" href="#/triage/gauntlet">Open the gauntlet</a></article>
   <article class="card"><h2 style="font-size:1.1rem">Decision trees</h2><p>Answer a few yes or no questions and land on the kind of service you need, with its name in each cloud.</p><p class="small muted">${TG_DOC.trees.length} trees</p><a class="btn" href="#/triage/trees">Browse trees</a></article>
   <article class="card"><h2 style="font-size:1.1rem">Cross-cloud map</h2><p>Look up the AWS, Google Cloud and Azure name for any concept, with the one difference that matters.</p><p class="small muted">${TG_DOC.map.length} concepts</p><a class="btn" href="#/triage/map">Open the map</a></article></div>${tgDraft}`;
}
function tgGauntletSetup() {
  const d = tgData(); const n = tgMissCount();
  return `<div class="page-head"><div><h1>Gauntlet</h1><p class="muted">Pick the service that fits each scenario. You see the reason after every card.</p></div></div>${tgTabs('gauntlet')}
  <section class="card" aria-labelledby="h-tg-set"><h2 id="h-tg-set">Set up a round</h2>
   <fieldset class="ts-radio-group"><legend>Number of cards</legend>${[10, 20].map(s => `<label class="ts-radio"><input type="radio" name="tg-size" value="${s}" data-input="triage-size" ${d.size === s ? 'checked' : ''}><span>${s} cards</span></label>`).join('')}</fieldset>
   <label for="tg-scope" style="display:block;margin-top:10px"><strong>Cards from</strong></label><select id="tg-scope" data-input="triage-scope">${[['all', 'All clouds'], ['AWS', 'AWS'], ['Google Cloud', 'Google Cloud'], ['Azure', 'Azure'], ['mine', `Pairs I confused (${n})`]].map(([k, l]) => `<option value="${esc(k)}" ${d.scope === k ? 'selected' : ''} ${k === 'mine' && !n ? 'disabled' : ''}>${esc(l)}</option>`).join('')}</select>
   <label class="sp-listen" style="margin-top:12px"><input type="checkbox" data-input="triage-timer" ${d.timer ? 'checked' : ''}> <span><strong>Show a timer.</strong> Off by default. It only shows how long a round took; there is no time limit.</span></label>
   <div class="row" style="margin-top:14px"><button class="btn primary" data-action="triage-start">Start round</button></div></section>${n ? tgConfusions() : ''}${tgDraft}`;
}
function tgConfusions() {
  const d = tgData(); const ids = Object.keys(d.miss).filter(tgCard);
  return `<section class="card" style="margin-top:16px" aria-labelledby="h-tg-conf"><h2 id="h-tg-conf">Pairs you confused</h2><p class="small muted">Answer a card correctly to take it off this list.</p><ul class="fc-list">${ids.map(id => { const c = tgCard(id), m = d.miss[id], ans = tgOpt(c, c.answer); const p = m.picked.map(x => tgOpt(c, x)).filter(Boolean); return `<li><strong>${esc(ans.label)}</strong> <span class="muted">not</span> ${p.map(x => `<strong>${esc(x.label)}</strong>`).join(', ')}<div class="small">${esc(ans.label)}: ${esc(ans.when)}${p.map(x => `<br>${esc(x.label)}: ${esc(x.when)}`).join('')}</div></li>`; }).join('')}</ul></section>`;
}
function tgRun() { 
  const a = tgActive(); if (!a) return `<div class="page-head"><div><h1>Gauntlet</h1></div></div>${emptyState('No round in progress', 'Start a new round.', '<a class="btn primary" href="#/triage/gauntlet">Set up a round</a>')}`;
  if (a.i >= a.ids.length) return tgDone(); const c = tgCard(a.ids[a.i]); const order = a.order[a.i]; const pick = a.picks[a.i]; const timer = tgData().timer;
  const opts = order.map(id => { const o = tgOpt(c, id); let cls = ''; if (a.answered) cls = id === c.answer ? 'good' : id === pick ? 'bad' : ''; return `<button class="btn tg-opt ${cls}" data-action="triage-pick" data-id="${esc(id)}" ${a.answered ? 'disabled' : ''} aria-pressed="${pick === id}">${esc(o.label)}${a.answered && id === c.answer ? ' <span class="sr-only">(correct)</span> ✓' : ''}${a.answered && id === pick && id !== c.answer ? ' <span class="sr-only">(your choice, not correct)</span>' : ''}</button>`; }).join('');
  const fb = a.answered ? `<div class="dl-msg ${pick === c.answer ? 'good' : 'bad'}" id="tg-fb" role="status" tabindex="-1"><strong>${pick === c.answer ? 'Correct.' : 'Not quite.'}</strong><p>${esc(c.why)}</p>${pick !== c.answer ? `<p class="small">You chose ${esc(tgOpt(c, pick).label)}: ${esc(tgOpt(c, pick).when)}</p>` : ''}</div><div class="row" style="margin-top:10px"><button class="btn primary" data-action="triage-next">${a.i + 1 >= a.ids.length ? 'Finish round' : 'Next card'}</button></div>` : '';
  return `<div class="run-head"><a class="btn sm ghost" href="#/triage/gauntlet" data-action="triage-quit">Leave round</a><span class="spacer"></span><span class="chip" id="tg-pos">Card ${a.i + 1} of ${a.ids.length}</span>${timer ? ` <span class="chip" id="tg-time" aria-label="Time so far">0:00</span>` : ''}</div>
  <section class="card" aria-labelledby="tg-prompt"><p class="small muted" style="margin:0">${esc(c.cloud)} · ${esc(c.topic)}</p><h2 id="tg-prompt" tabindex="-1" style="font-size:1.15rem;margin:4px 0 12px">${esc(c.prompt)}</h2><div class="tg-opts" role="group" aria-label="Choose a service">${opts}</div>${fb}</section>`;
}
function tgDone() {
  const a = tgData().active, d = tgData(); const l = d.last; if (!a || !l) return `<div class="page-head"><div><h1>Gauntlet</h1></div></div>${emptyState('No finished round', 'Start one to see results.', '<a class="btn primary" href="#/triage/gauntlet">Set up a round</a>')}`;
  const rows = a.ids.map((id, k) => { const c = tgCard(id); return { c, ok: a.picks[k] === c.answer, pick: a.picks[k] }; });
  const mm = Math.floor(l.secs / 60), ss = String(l.secs % 60).padStart(2, '0');
  return `<div class="page-head"><div><h1>Round complete</h1><p class="muted" id="tg-score">${l.right} of ${l.n} correct${l.timed ? ` in ${mm}:${ss}` : ''}</p></div></div>${tgTabs('gauntlet')}
  <section class="card" aria-labelledby="h-tg-tab"><h2 id="h-tg-tab" tabindex="-1">Trade-offs for this round</h2><p class="small muted">Each row shows the right choice and when you would pick each of the alternatives instead.</p>
  ${rows.map(r => `<article class="tg-row ${r.ok ? 'ok' : 'bad'}"><h3 style="font-size:1rem;margin:0 0 4px">${r.ok ? '✓' : '✗'} ${esc(r.c.prompt)}</h3><ul class="tg-when">${r.c.options.map(o => `<li class="${o.id === r.c.answer ? 'best' : ''}"><strong>${esc(o.label)}</strong>${o.id === r.c.answer ? ' (best fit)' : !r.ok && o.id === r.pick ? ' (your choice)' : ''}: ${esc(o.when)}</li>`).join('')}</ul></article>`).join('')}</section>
  <div class="row" style="margin-top:14px;gap:10px;flex-wrap:wrap"><button class="btn primary" data-action="triage-start">Another round</button>${tgMissCount() ? `<button class="btn" data-action="triage-review">Review pairs I confused (${tgMissCount()})</button>` : ''}<a class="btn ghost" href="#/triage/trees">Decision trees</a></div>`;
}
function tgTreeList() { return `<div class="page-head"><div><h1>Decision trees</h1><p class="muted">Answer yes or no. You end on the kind of service to use.</p></div></div>${tgTabs('trees')}<div class="dl-grid">${TG_DOC.trees.map(t => `<article class="card"><h2 style="font-size:1.05rem">${esc(t.title)}</h2><a class="btn primary sm" href="#/triage/${esc(t.id)}">Start</a></article>`).join('')}</div>${tgDraft}`; }
function tgTree(id) {
  const t = TG_DOC.trees.find(x => x.id === id); if (!t) return `<div class="page-head"><div><h1>Decision trees</h1></div></div>${emptyState('That tree was not found', 'Choose another.', '<a class="btn primary" href="#/triage/trees">All trees</a>')}`;
  const path = TG.path && TG.path.id === id ? TG.path.steps : []; let cur = t.start; const trail = [];
  for (const s of path) { const n = t.nodes[cur]; if (!n) break; trail.push({ q: n.q, a: s }); cur = s === 'yes' ? n.yes : n.no; }
  const res = t.results[cur]; const n = t.nodes[cur];
  return `<div class="run-head"><a class="btn sm ghost" href="#/triage/trees">← All trees</a></div><div class="page-head"><div><h1>${esc(t.title)}</h1></div></div>
  ${trail.length ? `<ol class="tg-trail" aria-label="Your answers so far">${trail.map(x => `<li>${esc(x.q)} <strong>${x.a === 'yes' ? 'Yes' : 'No'}</strong></li>`).join('')}</ol>` : ''}
  ${res ? `<section class="card" aria-labelledby="h-tg-res"><p class="small muted" style="margin:0">Use</p><h2 id="h-tg-res" tabindex="-1">${esc(res.answer)}</h2><p><strong>In each cloud:</strong> ${esc(res.names)}</p><p>${esc(res.why)}</p><div class="row" style="gap:10px;flex-wrap:wrap"><button class="btn" data-action="triage-tree-reset" data-id="${esc(id)}">Start again</button><a class="btn ghost" href="#/triage/map">Cross-cloud map</a></div></section>`
  : `<section class="card" aria-labelledby="h-tg-q"><h2 id="h-tg-q" tabindex="-1" style="font-size:1.15rem">${esc(n.q)}</h2><div class="row" style="gap:10px"><button class="btn primary" data-action="triage-tree-step" data-id="${esc(id)}" data-a="yes">Yes</button><button class="btn primary" data-action="triage-tree-step" data-id="${esc(id)}" data-a="no">No</button>${trail.length ? `<button class="btn ghost" data-action="triage-tree-back" data-id="${esc(id)}">Back one step</button>` : ''}</div></section>`}${tgDraft}`;
}
function tgMap() {
  const q = TG.q.trim().toLowerCase(); const rows = TG_DOC.map.filter(r => !q || [r.concept, r.aws, r.gcp, r.azure, r.key].some(x => x.toLowerCase().includes(q)));
  return `<div class="page-head"><div><h1>Cross-cloud map</h1><p class="muted">The same idea under three names. Read the last column: it is where the clouds really differ.</p></div></div>${tgTabs('map')}
  <label for="tg-q" class="sr-only">Search the map</label><input id="tg-q" type="search" placeholder="Search a concept or a service name" value="${esc(TG.q)}" data-input="triage-search" style="width:100%;max-width:420px"><p class="small muted" id="tg-count" role="status">${rows.length} of ${TG_DOC.map.length} concepts</p>
  <div class="tg-map" role="table" aria-label="Cross-cloud map"><div class="tg-hd" role="row"><span role="columnheader">Concept</span><span role="columnheader">AWS</span><span role="columnheader">Google Cloud</span><span role="columnheader">Azure</span><span role="columnheader">Key difference</span></div>
  ${rows.map(r => `<div class="tg-r" role="row"><strong role="cell">${esc(r.concept)}</strong><span role="cell"><em class="tg-lb">AWS</em>${esc(r.aws)}</span><span role="cell"><em class="tg-lb">Google Cloud</em>${esc(r.gcp)}</span><span role="cell"><em class="tg-lb">Azure</em>${esc(r.azure)}</span><span role="cell" class="tg-key"><em class="tg-lb">Key difference</em>${esc(r.key)}</span></div>`).join('') || '<p class="muted">Nothing matches. Try a shorter word.</p>'}</div>${tgDraft}`;
}
registerFeature({
  id: 'triage',
  css: `.tg-opts{display:grid;gap:8px}.tg-opt{text-align:left;min-height:48px;white-space:normal}.tg-opt.good{border-color:var(--color-success,#2a7a3b);background:rgba(42,122,59,.12)}.tg-opt.bad{border-color:var(--color-danger,#b3261e);background:rgba(179,38,30,.1)}.tg-row{padding:10px 0;border-top:1px solid var(--color-border,#ddd)}.tg-when{margin:4px 0 0;padding-left:18px}.tg-when .best{font-weight:600}.tg-trail{margin:0 0 12px;padding-left:20px}.tg-map{display:grid;gap:0;margin-top:8px}.tg-hd,.tg-r{display:grid;grid-template-columns:1.1fr 1fr 1fr 1fr 1.8fr;gap:10px;padding:8px 6px;border-top:1px solid var(--color-border,#ddd);align-items:start}.tg-hd{font-weight:700;position:sticky;top:0;background:var(--color-surface,#fff)}.tg-lb{display:none;font-style:normal;font-size:.75rem;color:var(--color-text-muted,#666);margin-right:6px}.tg-key{font-size:.92rem}@media(max-width:760px){.tg-hd{display:none}.tg-r{grid-template-columns:1fr}.tg-lb{display:inline-block;min-width:92px}}`,
  views: { triage: arg => { if (arg === 'gauntlet') return tgGauntletSetup(); if (arg === 'run') return tgRun(); if (arg === 'done') return tgDone(); if (arg === 'trees') return tgTreeList(); if (arg === 'map') return tgMap(); if (arg && /^tree-/.test(arg)) return tgTree(arg); return tgHub(); } },
  nav: [{ route: 'triage', label: 'Which service?', group: 'Practice', after: 'troubleshoot', icon: '<circle cx="6" cy="6" r="2"/><circle cx="18" cy="6" r="2"/><circle cx="12" cy="18" r="2"/><path d="M6 8v3a3 3 0 0 0 3 3h6a3 3 0 0 0 3-3V8M12 14v2"/>' }],
  actions: {
    'triage-start': () => { const d = tgData(); tgStart(d.scope, d.size); },
    'triage-review': () => tgStart('mine', tgData().size),
    'triage-pick': data => tgAnswer(data.id),
    'triage-next': () => tgNext(),
    'triage-quit': () => { /* keeps the round so the learner can resume from the setup page */ },
    'triage-tree-step': data => { const t = TG.path && TG.path.id === data.id ? TG.path : (TG.path = { id: data.id, steps: [] }); t.steps.push(data.a); render(); ($('#h-tg-res') || $('#h-tg-q'))?.focus(); },
    'triage-tree-back': data => { if (TG.path && TG.path.id === data.id) TG.path.steps.pop(); render(); $('#h-tg-q')?.focus(); },
    'triage-tree-reset': data => { TG.path = { id: data.id, steps: [] }; render(); $('#h-tg-q')?.focus(); },
  },
  inputs: {
    'triage-size': (data, el) => { const d = tgData(); d.size = el.value === '20' ? 20 : 10; tgSave(); },
    'triage-scope': (data, el) => { const d = tgData(); d.scope = el.value; tgSave(); },
    'triage-timer': (data, el) => { tgData().timer = !!el.checked; tgSave(); },
    'triage-search': (data, el) => { TG.q = el.value; const pos = el.selectionStart; render(); const n = $('#tg-q'); if (n) { n.focus(); try { n.setSelectionRange(pos, pos); } catch (e) { } } },
  },
  mergeImport(w) {
    const x = w && w.triage; if (!x || typeof x !== 'object') return; const d = tgData();
    if (Number.isFinite(x.rounds) && x.rounds > d.rounds) { d.rounds = x.rounds; d.best = Math.max(d.best, Number.isFinite(x.best) ? x.best : 0); }
    if (x.miss && typeof x.miss === 'object') for (const [id, m] of Object.entries(x.miss)) if (tgCard(id) && m && Number.isFinite(m.n) && !d.miss[id]) d.miss[id] = { n: Math.min(3, Math.max(1, m.n)), picked: Array.isArray(m.picked) ? m.picked.filter(p => typeof p === 'string').slice(0, 4) : [] };
  },
  onBoot() { const a = tgData().active; if (a && !tgActive()) tgData().active = null; if (!window.__tgClock) window.__tgClock = setInterval(() => { const el = document.getElementById('tg-time'), a2 = tgData().active; if (!el || !a2) return; const s = Math.floor((Date.now() - a2.t0) / 1000); el.textContent = Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); }, 1000); },
});
