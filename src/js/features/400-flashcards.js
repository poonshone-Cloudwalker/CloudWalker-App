/* ================================================================== V10: flashcards (key-term decks)
 * A deck of key-term flashcards for every certification, built from the terms that appear
 * in the approved questions of each exam (see tools/build-flashcard-decks.js). Every card
 * carries { term, definition, useWhen, dontConfuseWith } and is marked "draft" until reviewed.
 *
 * Deck picker: one deck per certification plus an "All decks" option and a domain filter.
 * Tap to flip. After flipping, grade with "Got it" or "Missed it".
 * Spaced repetition reuses the retention engine's LADDER (same day, 1, 3, 7, 14, 30 days):
 *   Got it  → advance one step (longer gap). Missed it → reset to step 0 (same day) and re-show soon.
 *   A card is "new" until first graded, "learning" below the 7-day step, "learned" from it.
 *   "Missed" cards (lapses > 0) come back sooner and more often by resetting to the same-day step.
 *
 * Saved data (S.ws.flashcards): { exam, domain, cards: { <id>: { step, due, last, reviews, lapses, updated } }, updated }.
 * The study session itself (queue, position, flipped) is screen state and is not saved. The saved
 * record is created the first time the feature is used, so workspaces of people who never open it
 * are unchanged. Works fully offline, like the rest of the app. */
const FC_KNOWN_STEP = 3, FC_SESSION_MAX = 25, FC_AGAIN_GAP = 4;
const FC_EXAM_ORDER = ['CLF-C02','AIF-C01','AIB-C01','DEA-C01','DVA-C03','SAA-C03','SOA-C03','SCS-C03','SAP-C03','AZ-305','SY0-701','CDL','ACE','PCA','PCNE','PAA','PMLE'];
const FC_EXAM_NAMES = {
  'CLF-C02':'AWS Cloud Practitioner (CLF-C02)','AIF-C01':'AWS AI Practitioner (AIF-C01)','AIB-C01':'AWS AI Business Strategist (AIB-C01)',
  'DEA-C01':'AWS Data Engineer – Associate (DEA-C01)','DVA-C03':'AWS Developer – Associate (DVA-C03)','SAA-C03':'AWS Solutions Architect – Associate (SAA-C03)',
  'SOA-C03':'AWS CloudOps Engineer – Associate (SOA-C03)','SCS-C03':'AWS Security – Specialty (SCS-C03)','SAP-C03':'AWS Solutions Architect – Professional (SAP-C03)',
  'AZ-305':'Azure Infrastructure Solutions (AZ-305)','SY0-701':'CompTIA Security+ (SY0-701)',
  'CDL':'Google Cloud Digital Leader (CDL)','ACE':'Google Associate Cloud Engineer (ACE)','PCA':'Google Professional Cloud Architect (PCA)',
  'PCNE':'Google Professional Cloud Network Engineer (PCNE)','PAA':'Google Professional Agentic Architect (PAA)','PMLE':'Google Professional ML Engineer (PMLE)',
};
let FC = { session: null };

function fcData() {
  const d = (S.ws.flashcards ||= { exam: '', domain: '', cards: {}, updated: 0 });
  if (!d.cards || typeof d.cards !== 'object') d.cards = {};
  if (typeof d.exam !== 'string') d.exam = '';
  if (typeof d.domain !== 'string') d.domain = '';
  return d;
}
const fcName = code => FC_EXAM_NAMES[code] || examMetaFor(code)?.name || EXAM_PROFILES[code]?.name || code;
function fcAllCards() {
  const seed = (FLASHCARD_DECKS_SEED && FLASHCARD_DECKS_SEED.decks) || [];
  const imported = (S.ws.flashcardImports && Array.isArray(S.ws.flashcardImports.decks)) ? S.ws.flashcardImports.decks : [];
  if (!imported.length) return seed;
  // Merge by id: imported decks override seed decks with the same id
  const byId = new Map(seed.map(c => [c.id, c]));
  for (const c of imported) byId.set(c.id, c);
  return [...byId.values()];
}
// A deck counts as reviewed when every one of its cards is approved.
function fcReviewed(exam) { const cs = fcCards(exam, ''); return cs.length > 0 && cs.every(c => c.status === 'approved'); }
function fcExams() { const s = new Set(fcAllCards().map(c => c.exam_code)); return FC_EXAM_ORDER.filter(e => s.has(e)); }
function fcCards(exam, domain) {
  return fcAllCards().filter(c => (!exam || c.exam_code === exam) && (!domain || c.domain === domain));
}
function fcDomains(exam) {
  if (!exam) return [];
  const s = new Set(); for (const c of fcAllCards()) if (c.exam_code === exam && c.domain) s.add(c.domain);
  return [...s].sort();
}
function fcState(id, cards) { const c = cards[id]; if (!c) return 'new'; return c.step >= FC_KNOWN_STEP ? 'learned' : 'learning'; }
const fcDue = (id, now = Date.now()) => { const c = fcData().cards[id]; return !!c && c.due <= now; };
function fcCounts(cards) {
  const st = fcData().cards, now = Date.now(); const n = { total: cards.length, new: 0, learning: 0, learned: 0, due: 0, missed: 0 };
  for (const c of cards) {
    const r = st[c.id]; if (!r) { n.new++; continue; }
    if (r.step >= FC_KNOWN_STEP) n.learned++; else n.learning++;
    if (r.due <= now) n.due++;
    if (r.lapses > 0) n.missed++;
  }
  return n;
}
function fcBuildSession() {
  const d = fcData(); const cards = fcCards(d.exam, d.domain); const now = Date.now(); const st = d.cards;
  const due = cards.filter(c => st[c.id] && st[c.id].due <= now).sort((a, b) => st[a.id].due - st[b.id].due);
  const fresh = cards.filter(c => !st[c.id]);
  const ids = [...due, ...fresh].slice(0, FC_SESSION_MAX).map(c => c.id);
  FC.session = { exam: d.exam, domain: d.domain, ids, i: 0, flipped: false, graded: 0, missed: 0 };
  return FC.session;
}
function fcGrade(gotIt) {
  const s = FC.session; if (!s || !s.flipped) return; const id = s.ids[s.i]; const d = fcData(); const now = Date.now();
  const prev = d.cards[id]; const step0 = prev ? prev.step : 0;
  const step = gotIt ? Math.min(LADDER.length - 1, step0 + 1) : 0;
  d.cards[id] = { step, due: now + LADDER[step][0], last: now, reviews: (prev?.reviews || 0) + 1, lapses: (prev?.lapses || 0) + (gotIt ? 0 : 1), updated: now };
  d.updated = now; s.graded++;
  if (!gotIt) { s.missed++; s.ids.splice(Math.min(s.ids.length, s.i + 1 + FC_AGAIN_GAP), 0, id); }
  s.i++; s.flipped = false;
  markDirty(); persistSoon(SAVE_QUICK);
}

/* ---------- Views */
function fcExamPicker(cur) {
  const opts = [['', 'All decks'], ...fcExams().map(c => [c, fcName(c) + (fcReviewed(c) ? ' (reviewed)' : ' (draft)')])];
  return `<div class="row fc-exams" role="group" aria-label="Deck">${opts.map(([c, l]) => `<button type="button" class="chip ${c === cur ? 'strong' : ''}" data-action="flashcards-exam" data-exam="${esc(c)}" aria-pressed="${c === cur}"${c ? ` title="${esc(l)}"` : ''}>${esc(l)}</button>`).join('')}</div>`;
}
function fcDomainPicker(cur, exam) {
  const doms = fcDomains(exam); if (!doms.length) return '';
  const opts = [['', 'All domains'], ...doms.map(d => [d, d.replace(/^\d+\.\s*/, '')])];
  return `<div class="field" style="margin-top:12px"><label for="fc-domain" class="small">Domain</label><select id="fc-domain" data-input="flashcards-domain">${opts.map(([v, l]) => `<option value="${esc(v)}" ${v === cur ? 'selected' : ''}>${esc(l)}</option>`).join('')}</select></div>`;
}
function fcDeckView() {
  const d = fcData(); const cards = fcCards(d.exam, d.domain); const n = fcCounts(cards);
  const ready = Math.min(FC_SESSION_MAX, n.due + n.new);
  const label = { new: 'New', learning: 'Learning', learned: 'Learned' };
  const heading = d.exam ? fcName(d.exam) : 'All decks';
  return `<div class="page-head"><div><h1>Flashcards</h1><p class="muted">Tap a card to flip it, then mark it "Got it" or "Missed it." Key terms come from the approved questions of each certification. Decks marked "reviewed" have been checked; the rest are still drafts.</p></div></div>
  <section class="card" aria-labelledby="h-fc-pick"><h2 id="h-fc-pick">Choose a deck</h2>${fcExamPicker(d.exam)}${fcDomainPicker(d.domain, d.exam)}</section>
  <section class="card" style="margin-top:16px" aria-labelledby="h-fc-deck"><h2 id="h-fc-deck">${esc(heading)}</h2>
    <div class="grid g-3 fc-kpis" style="margin-top:8px">
      <div class="kpi"><div class="v" id="fc-n-due">${n.due}</div><div class="l">Due today</div></div>
      <div class="kpi"><div class="v" id="fc-n-learned">${n.learned}</div><div class="l">Learned</div></div>
      <div class="kpi"><div class="v" id="fc-n-missed">${n.missed}</div><div class="l">Missed</div></div>
    </div>
    <p class="small muted" style="margin-top:8px" id="fc-summary">${n.total} term${n.total === 1 ? '' : 's'} in this deck. ${n.due} due for review now, ${n.new} still new, ${n.learned} learned.</p>
    <div class="row" style="margin-top:12px">${ready ? `<button class="btn primary" data-action="flashcards-start">Study ${ready} card${ready === 1 ? '' : 's'}</button>` : `<p class="small" role="status">Nothing is due and there are no new terms in this deck. Come back later, or pick another deck.</p>`}</div></section>
  ${fcImportHtml()}
  ${fcImportPreviewHtml()}
  <section class="card" style="margin-top:16px" aria-labelledby="h-fc-list"><h2 id="h-fc-list">Terms in this deck</h2>
    ${cards.length ? `<ul class="fc-list">${cards.map(c => { const st = fcState(c.id, fcData().cards); return `<li data-fc-id="${esc(c.id)}"><span class="fc-term-li">${esc(c.term)}</span>${c.domain ? ` <span class="muted small">${esc(c.domain.replace(/^\d+\.\s*/, ''))}</span>` : ''} <span class="chip fc-st-${st}">${label[st]}</span>${fcDue(c.id) ? ' <span class="chip">Due</span>' : ''}</li>`; }).join('')}</ul>` : emptyState('No terms in this deck', 'Pick a certification deck above.')}</section>`;
}
function fcCardBack(c) {
  return `<div id="fc-back" class="fc-back" tabindex="-1" aria-labelledby="fc-back-l">
    <p class="small muted fc-side" id="fc-back-l">Definition</p>
    <p class="fc-def">${esc(c.definition)}</p>
    ${c.useWhen ? `<p class="fc-hint"><strong>Use it when:</strong> ${esc(c.useWhen)}</p>` : ''}
    ${c.dontConfuseWith ? `<p class="fc-hint"><strong>Don't confuse it with:</strong> ${esc(c.dontConfuseWith)}</p>` : ''}</div>
    <div class="fc-grades" role="group" aria-labelledby="fc-grade-l"><p class="small" id="fc-grade-l">How well did you recall it?</p>
      <div class="fc-grade-row"><button class="btn primary" data-action="flashcards-grade" data-grade="got">Got it</button><button class="btn" data-action="flashcards-grade" data-grade="missed">Missed it</button></div></div>`;
}
function fcStudyView() {
  const d = fcData();
  const s = FC.session && FC.session.exam === d.exam && FC.session.domain === d.domain ? FC.session : fcBuildSession();
  const back = '<a class="btn sm ghost" href="#/flashcards">← Deck</a>';
  if (!s.ids.length) return `<div class="run-head">${back}</div><div class="page-head"><div><h1>Flashcard study</h1></div></div>${emptyState('Nothing to study right now', 'No cards are due and every term in this deck has been seen. Pick another deck on the flashcards page.', '<a class="btn primary" href="#/flashcards">Back to the deck</a>')}`;
  if (s.i >= s.ids.length) return `<div class="run-head">${back}</div><div class="page-head"><div><h1>Session complete</h1></div></div>
    <section class="card" aria-labelledby="h-fc-done"><h2 id="h-fc-done" tabindex="-1">Well done</h2><p id="fc-done-text">You graded ${s.graded} card${s.graded === 1 ? '' : 's'}${s.missed ? `, and ${s.missed} came back for another try` : ''}.</p>
    <div class="row" style="margin-top:12px"><button class="btn primary" data-action="flashcards-again-session">Study more</button><a class="btn" href="#/flashcards">Back to the deck</a></div></section>`;
  const c = fcAllCards().find(x => x.id === s.ids[s.i]); const pos = s.i + 1, total = s.ids.length; const pct = Math.round(s.i / total * 100);
  if (!c) { s.i++; return fcStudyView(); }
  return `<div class="run-head">${back}<span class="chip" id="fc-pos">Card ${pos} of ${total}</span></div>
  <div class="page-head"><div><h1>Flashcard study</h1><p class="muted">${esc(s.exam ? fcName(s.exam) : 'All decks')}${s.domain ? ` · ${esc(s.domain.replace(/^\d+\.\s*/, ''))}` : ''}</p></div></div>
  <div class="bar fc-progress" role="progressbar" aria-label="Session progress" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${s.i}"><i style="width:${pct}%"></i></div>
  <section class="card fc-card" aria-labelledby="fc-term" style="margin-top:16px">
    <p class="small muted fc-side">Term</p>
    <h2 id="fc-term" class="fc-term" tabindex="-1">${esc(c.term)}</h2>
    ${s.flipped ? fcCardBack(c)
      : `<p class="small muted" style="margin-top:12px">Recall the definition to yourself, then check.</p><div class="row" style="margin-top:12px"><button class="btn primary" id="fc-flip" data-action="flashcards-flip">Show definition</button></div>`}
  </section>`;
}

/* ---------- Batch import of flashcard decks from URLs */
const FC_DECK_FORMAT = 'cloudwalker-flashcard-decks';
FC.importState = FC.importState || { urls: '', busy: false, preview: null };
function fcValidateDeck(deck) {
  const errs = [];
  if (!deck || typeof deck !== 'object') return ['Not a JSON object.'];
  if (deck.format !== FC_DECK_FORMAT) errs.push(`Expected format "${FC_DECK_FORMAT}".`);
  if (!Array.isArray(deck.decks)) errs.push('Missing "decks" array.');
  if (errs.length) return errs;
  const seen = new Set();
  for (const c of deck.decks) {
    if (!c.id || typeof c.id !== 'string') { errs.push('A card is missing an id.'); continue; }
    if (seen.has(c.id)) errs.push(`Duplicate id: ${c.id}`); seen.add(c.id);
    if (!c.term || typeof c.term !== 'string') errs.push(`Card ${c.id}: missing "term".`);
    if (!c.exam_code || typeof c.exam_code !== 'string') errs.push(`Card ${c.id}: missing "exam_code".`);
    if (typeof c.definition !== 'string') errs.push(`Card ${c.id}: missing or invalid "definition".`);
  }
  return errs;
}
async function fcFetchDeck(url) {
  if (!safeUrl(url)) throw new Error('Enter an https address.');
  if (navigator.onLine === false) throw new Error('You are offline.');
  let res; try { res = await fetch(url, { cache: 'no-store', credentials: 'omit', referrerPolicy: 'no-referrer' }); } catch { throw new Error('Could not download. Check the address and CORS.'); }
  if (!res.ok) throw new Error(`Status ${res.status}.`);
  const txt = await res.text(); if (txt.length > 10e6) throw new Error('File larger than 10 MB.');
  try { return JSON.parse(txt); } catch { throw new Error('Not valid JSON.'); }
}
function fcImportPreviewHtml() {
  const reps = FC.importState.preview; if (!reps || !reps.length) return '';
  const good = reps.filter(r => r.ok);
  const bad = reps.length - good.length;
  if (reps.length === 1 && good.length) return fcImportSinglePreview(reps[0]);
  return `<section class="card pk-batch" style="margin-top:16px" aria-labelledby="h-fc-imp-batch"><div class="card-head"><h2 id="h-fc-imp-batch" tabindex="-1">Preview: ${reps.length} deck file${reps.length === 1 ? '' : 's'}</h2><span class="chip ${bad ? 'warn-chip' : 'ok-chip'}">${good.length} of ${reps.length} ready</span></div>
    <div class="cmp-wrap" style="margin-top:12px"><table><thead><tr><th scope="col">Source</th><th scope="col">Cards</th><th scope="col">Status</th></tr></thead><tbody>${reps.map(r => `<tr><td>${esc(r.src)}${r.errors.length ? `<div class="small muted">${esc(r.errors.join('; '))}</div>` : ''}</td><td class="num">${r.deck?.decks?.length || 0}</td><td class="small">${r.ok ? 'Ready' : 'Cannot merge'}</td></tr>`).join('')}</tbody></table></div>
    <div class="row" style="margin-top:12px">${good.length ? '<button class="btn primary" data-action="flashcards-merge-import">Merge decks</button>' : ''}<button class="btn ghost" data-action="flashcards-cancel-import">Close</button></div></section>`;
}
function fcImportSinglePreview(rep) {
  return `<section class="card pk-preview" style="margin-top:16px" aria-labelledby="h-fc-imp"><div class="card-head"><h2 id="h-fc-imp" tabindex="-1">Preview: ${esc(rep.deck?.decks?.length || 0)} cards from ${esc(rep.src)}</h2><span class="chip ${rep.ok ? 'ok-chip' : 'warn-chip'}">${rep.ok ? 'Ready' : 'Cannot merge'}</span></div>
    ${rep.errors.length ? `<div class="notice notice-err" role="alert" style="margin-top:10px"><ul>${rep.errors.map(e => `<li>${esc(e)}</li>`).join('')}</ul></div>` : ''}
    ${rep.ok && rep.deck?.decks?.length ? `<p class="small muted">${rep.deck.decks.length} card${rep.deck.decks.length === 1 ? '' : 's'} across ${new Set(rep.deck.decks.map(c => c.exam_code)).size} deck${new Set(rep.deck.decks.map(c => c.exam_code)).size === 1 ? '' : 's'}.</p>` : ''}
    <div class="row" style="margin-top:12px">${rep.ok ? '<button class="btn primary" data-action="flashcards-merge-import">Merge into this app</button>' : ''}<button class="btn ghost" data-action="flashcards-cancel-import">Close</button></div></section>`;
}
function fcImportHtml() {
  const st = FC.importState;
  return `<section class="card" style="margin-top:16px" aria-labelledby="h-fc-imp-u"><h2 id="h-fc-imp-u">Import decks</h2>
    <div class="field"><label for="fc-url">Deck addresses (https, one per line)</label><textarea id="fc-url" rows="2" placeholder="https://example.org/flashcards/decks.json" autocomplete="off" autocapitalize="none" spellcheck="false">${esc(st.urls || '')}</textarea></div>
    <div class="row" style="margin-top:10px"><button class="btn primary" data-action="flashcards-check-import" ${st.busy ? 'disabled aria-busy="true"' : ''}>${st.busy ? 'Checking…' : 'Check for decks'}</button><button class="btn" data-action="flashcards-file-import">Load deck files…</button></div>
    <p class="small muted" style="margin-top:8px">Paste one address per line, or choose several deck files at once. Each file uses the <code>${FC_DECK_FORMAT}</code> format. Imported decks appear alongside built-in decks and stay on this device.</p></section>`;
}
function fcMergeImport() {
  const reps = (FC.importState.preview || []).filter(r => r.ok && r.deck?.decks?.length);
  if (!reps.length) return;
  const d = (S.ws.flashcardImports ||= { decks: [], updated: 0 });
  const byId = new Map(d.decks.map(c => [c.id, c]));
  let added = 0, updated = 0;
  for (const rep of reps) for (const c of rep.deck.decks) {
    if (byId.has(c.id)) updated++; else added++; byId.set(c.id, c);
  }
  d.decks = [...byId.values()]; d.updated = Date.now();
  FC.importState.preview = null; FC.session = null;
  markDirty(); persistSoon(SAVE_QUICK);
  showStatus(`Imported ${added} new card${added === 1 ? '' : 's'}, updated ${updated}.`);
}

registerFeature({
  id: 'flashcards',
  css: `.fc-exams{gap:8px;flex-wrap:wrap}.fc-list{list-style:none;padding:0;margin:8px 0 0;display:grid;gap:6px}.fc-list li{display:flex;flex-wrap:wrap;align-items:center;gap:6px;padding:6px 0;border-bottom:1px solid var(--color-divider)}.fc-term-li{font-weight:600}
.fc-st-learned{background:var(--color-success-bg);color:var(--color-text)}.fc-st-learning{background:var(--color-warning-bg);color:var(--color-text)}
.fc-card{min-height:280px;cursor:pointer}.fc-term{font-size:1.6rem;margin:4px 0 0}.fc-side{text-transform:uppercase;letter-spacing:.06em;margin:0}
.fc-back{margin-top:16px;padding-top:12px;border-top:1px dashed var(--color-border)}.fc-def{font-size:1.15rem;line-height:1.55;margin:6px 0 0}.fc-hint{margin:10px 0 0;line-height:1.5}
.fc-back:focus-visible,.fc-term:focus-visible{outline:3px solid var(--color-primary);outline-offset:4px;border-radius:6px}
.fc-grades{margin-top:18px}.fc-grade-row{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin-top:6px}.fc-grade-row .btn{min-height:56px;font-size:1.05rem;justify-content:center}
@media (max-width:520px){.fc-grade-row{gap:10px}.fc-term{font-size:1.4rem}}
@media (prefers-reduced-motion:no-preference){.fc-back{animation:fcIn .2s ease-out}@keyframes fcIn{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:none}}}`,
  views: { flashcards: arg => arg === 'study' ? fcStudyView() : fcDeckView() },
  nav: [{ route: 'flashcards', label: 'Flashcards', group: 'Learn', after: 'study', icon: '<rect x="3" y="6" width="14" height="12" rx="2"/><path d="M7 6V4.5A1.5 1.5 0 0 1 8.5 3H19a2 2 0 0 1 2 2v10.5a1.5 1.5 0 0 1-1.5 1.5H17"/>' }],
  actions: {
    'flashcards-exam': data => { const d = fcData(); d.exam = data.exam || ''; d.domain = ''; d.updated = Date.now(); FC.session = null; markDirty(); persistSoon(SAVE_QUICK); render(); $(`[data-action="flashcards-exam"][data-exam="${CSS.escape(d.exam)}"]`)?.focus(); },
    'flashcards-start': () => { fcBuildSession(); go('flashcards', 'study'); },
    'flashcards-flip': () => { if (!FC.session) return; FC.session.flipped = true; render(); $('#fc-back')?.focus(); },
    'flashcards-grade': data => { fcGrade(data.grade === 'got'); render(); ($('#fc-flip') || $('#h-fc-done') || $('main h1'))?.focus(); },
    'flashcards-again-session': () => { fcBuildSession(); render(); ($('#fc-flip') || $('main h1'))?.focus(); },
    'flashcards-check-import': () => {
      const urls = ($('#fc-url')?.value || '').split(/\s+/).map(s => s.trim()).filter(Boolean);
      FC.importState.urls = urls.join('\n'); FC.importState.busy = true; render();
      if (!urls.length) { FC.importState.busy = false; render(); showStatus('Enter at least one https address.'); return; }
      Promise.all(urls.map(url => fcFetchDeck(url).then(deck => {
        const errs = fcValidateDeck(deck); return { ok: !errs.length, src: url, deck, errors: errs };
      }, err => ({ ok: false, src: url, deck: null, errors: [err.message] }))))
        .then(reps => { FC.importState.busy = false; FC.importState.preview = reps; render(); (reps.length > 1 ? $('#h-fc-imp-batch') : $('#h-fc-imp'))?.focus(); });
    },
    'flashcards-file-import': () => {
      const i = document.createElement('input'); i.type = 'file'; i.accept = '.json,application/json'; i.multiple = true; i.className = 'sr-only';
      i.addEventListener('change', async () => {
        const fs = [...(i.files || [])]; i.remove(); if (!fs.length) return;
        const reps = await Promise.all(fs.map(async f => {
          let j; try { j = JSON.parse(await f.text()); } catch { return { ok: false, src: f.name, deck: null, errors: [`${f.name} is not valid JSON.`] }; }
          const errs = fcValidateDeck(j); return { ok: !errs.length, src: f.name, deck: j, errors: errs };
        }));
        FC.importState.preview = reps; render(); (reps.length > 1 ? $('#h-fc-imp-batch') : $('#h-fc-imp'))?.focus();
      });
      document.body.append(i); i.click();
    },
    'flashcards-merge-import': () => { fcMergeImport(); render(); $('#h-fc-pick')?.focus(); },
    'flashcards-cancel-import': () => { FC.importState.preview = null; render(); $('#h-fc-imp-u')?.focus(); },
  },
  inputs: {
    'flashcards-domain': (data, el) => { const d = fcData(); d.domain = el.value || ''; d.updated = Date.now(); FC.session = null; markDirty(); persistSoon(SAVE_QUICK); render(); $('#fc-domain')?.focus(); },
  },
  mergeImport(w) {
    const x = w && w.flashcards; if (!x || typeof x !== 'object') return; const d = fcData();
    for (const [id, c] of Object.entries(x.cards || {})) if (c && typeof c === 'object' && Number.isInteger(c.step) && c.step >= 0 && c.step < LADDER.length && typeof c.due === 'number' && (c.updated || 0) > (d.cards[id]?.updated || 0)) d.cards[id] = c;
    if (typeof x.exam === 'string' && (x.updated || 0) > (d.updated || 0)) d.exam = x.exam;
    if (typeof x.domain === 'string' && (x.updated || 0) > (d.updated || 0)) d.domain = x.domain;
    d.updated = Math.max(d.updated || 0, x.updated || 0); FC.session = null;
    /* Merge imported flashcard decks from the workspace file */
    const imp = w && w.flashcardImports;
    if (imp && Array.isArray(imp.decks)) { const cur = S.ws.flashcardImports ||= { decks: [], updated: 0 }; const byId = new Map(cur.decks.map(c => [c.id, c])); for (const c of imp.decks) byId.set(c.id, c); cur.decks = [...byId.values()]; cur.updated = Math.max(cur.updated || 0, imp.updated || 0); }
  },
});
