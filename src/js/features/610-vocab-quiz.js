/* ================================================================== Vocabulary quiz
 * Short rounds that test the glossary's own terms, for one certification at a time. Two directions: given a term, pick its meaning;
 * given a meaning, pick the term. Wrong choices are other real terms from the same exam (same topic first), so you have to tell
 * look-alikes apart. Missed terms come back first in later rounds. After each answer you see the meaning of the term you chose
 * as well as the right one ("don't confuse these"). Uses glTerms() as it is, so terms you add or import are included.
 * Saved data: S.ws.vocab = { v, exam, size, dir, stats: { <termId>: { seen, right, miss, last } }, active, last, updated }.
 * Routes: #/vocab, #/vocab/run, #/vocab/done. Pure helpers (tested in Node): vqPool, vqPick, vqBuild. */
const VQ = { };
function vqData() { const d = (S.ws.vocab ||= { v: 1, exam: '', size: 10, dir: 'mixed', stats: {}, active: null, last: null, updated: 0 }); if (!d.stats || typeof d.stats !== 'object' || Array.isArray(d.stats)) d.stats = {}; if (![10, 20].includes(d.size)) d.size = 10; if (!['mixed', 'term', 'def'].includes(d.dir)) d.dir = 'mixed'; return d; }
function vqSave() { vqData().updated = Date.now(); markDirty(); persistSoon(SAVE_QUICK); }
/* ---------- pure helpers */
const vqUsable = t => t && t.id && t.term && String(t.definition || '').trim().length >= 20;
function vqPool(terms, exam) { return terms.filter(t => vqUsable(t) && (!exam || (t.exams || []).includes(exam))); }
/* Missed terms first, then terms never seen, then the least recently seen. scope 'missed' keeps only terms with an open miss. */
function vqPick(pool, stats, size, scope, rng) {
  let p = pool.slice(); if (scope === 'missed') p = p.filter(t => (stats[t.id] || {}).miss > 0);
  for (let i = p.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [p[i], p[j]] = [p[j], p[i]]; }
  const rank = t => { const s = stats[t.id]; return !s ? 1 : s.miss > 0 ? 0 : 2 + (s.last || 0) / 1e15; };
  p.sort((a, b) => rank(a) - rank(b)); return p.slice(0, size).map(t => t.id);
}
/* Build one question for term t. dir: 'term' (show the term, choose the meaning) or 'def' (show the meaning, choose the term). */
function vqBuild(t, pool, all, dir, rng) {
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const bad = new Set([t.id]); const alias = new Set([t.term.toLowerCase(), ...(t.aliases || []).map(x => String(x).toLowerCase())]);
  const ok = x => vqUsable(x) && !bad.has(x.id) && !alias.has(x.term.toLowerCase()) && x.definition !== t.definition;
  const dom = new Set(t.domains || []); const tiers = [pool.filter(x => ok(x) && (x.domains || []).some(d => dom.has(d))), pool.filter(ok), all.filter(ok)];
  const chosen = []; for (const tier of tiers) { for (const x of shuffle(tier)) { if (chosen.length >= 3) break; if (!chosen.some(c => c.id === x.id)) chosen.push(x); } if (chosen.length >= 3) break; }
  const opts = shuffle([t, ...chosen]).map(x => ({ id: x.id, label: dir === 'term' ? x.definition : x.term, term: x.term, definition: x.definition }));
  return { id: t.id, dir, opts };
}
/* ---------- state */
const vqTerms = () => (typeof glTerms === 'function' ? glTerms() : []);
const vqExams = () => { const c = {}; vqTerms().filter(vqUsable).forEach(t => (t.exams || []).forEach(e => { c[e] = (c[e] || 0) + 1; })); return Object.entries(c).filter(([, n]) => n >= 8).sort((a, b) => b[1] - a[1]); };
const vqExamDefault = () => { const d = vqData(); const ex = vqExams().map(x => x[0]); if (d.exam && ex.includes(d.exam)) return d.exam; let t = ''; try { t = (typeof tsData === 'function' && tsData().exam) || cwProfile()?.targetExam || ''; } catch { /* */ } return ex.includes(t) ? t : (ex.includes('CDL') ? 'CDL' : ex[0] || ''); };
const vqActive = () => { const a = vqData().active; return a && Array.isArray(a.qs) && a.qs.length && a.i >= 0 && a.i <= a.qs.length && a.qs.every(q => q && q.opts && q.opts.length >= 2 && vqById(q.id)) ? a : null; };
const vqById = id => vqTerms().find(t => t.id === id);
const vqMissedCount = exam => { const st = vqData().stats; return vqPool(vqTerms(), exam).filter(t => (st[t.id] || {}).miss > 0).length; };
function vqStart(scope) {
  const d = vqData(); const exam = d.exam = vqExamDefault(); const pool = vqPool(vqTerms(), exam); const all = vqTerms();
  const ids = vqPick(pool, d.stats, d.size, scope, Math.random); if (ids.length < 1) { showStatus(scope === 'missed' ? 'No missed terms to review.' : 'No terms for that certification yet.'); return; }
  const qs = ids.map(id => { const t = pool.find(x => x.id === id); const dir = d.dir === 'mixed' ? (Math.random() < 0.5 ? 'term' : 'def') : d.dir; return vqBuild(t, pool, all, dir, Math.random); });
  d.active = { exam, qs, i: 0, picks: [], t0: Date.now() }; vqSave(); go('vocab', 'run');
}
function vqAnswer(optId) {
  const a = vqActive(); if (!a || a.i >= a.qs.length || a.picks[a.i] != null) return; const q = a.qs[a.i]; if (!q.opts.some(o => o.id === optId)) return;
  a.picks[a.i] = optId; const d = vqData(); const s = (d.stats[q.id] ||= { seen: 0, right: 0, miss: 0, last: 0 }); s.seen++; s.last = Date.now();
  if (optId === q.id) { s.right++; if (s.miss > 0) s.miss--; } else s.miss = Math.min(3, s.miss + 1);
  vqSave(); render(); $('#vq-fb')?.focus();
}
function vqNext() {
  const a = vqActive(); if (!a || a.picks[a.i] == null) return; a.i++;
  if (a.i >= a.qs.length) { const right = a.qs.filter((q, k) => a.picks[k] === q.id).length; const d = vqData(); d.last = { t: Date.now(), n: a.qs.length, right, exam: a.exam, secs: Math.round((Date.now() - a.t0) / 1000) }; vqSave(); go('vocab', 'done'); return; }
  vqSave(); render(); $('#vq-prompt')?.focus();
}
/* ---------- views */
function vqSetup() {
  const d = vqData(); const exam = vqExamDefault(); const exams = vqExams(); const pool = vqPool(vqTerms(), exam); const miss = vqMissedCount(exam);
  const st = d.stats; const seen = pool.filter(t => st[t.id]).length; const solid = pool.filter(t => st[t.id] && st[t.id].right > 0 && !(st[t.id].miss > 0)).length;
  return `<div class="page-head"><div><h1>Vocabulary quiz</h1><p class="muted">Exam questions are written in a small set of terms. If a word is fuzzy, a question you understand can still go wrong. Drill the words here.</p></div></div>
  <section class="card" aria-labelledby="h-vq-set"><h2 id="h-vq-set">Set up a round</h2>
   <label for="vq-exam" style="display:block"><strong>Certification</strong></label><select id="vq-exam" data-input="vocab-exam">${exams.map(([e, n]) => `<option value="${esc(e)}" ${e === exam ? 'selected' : ''}>${esc(e)} (${n} terms)</option>`).join('')}</select>
   <p class="small muted" id="vq-prog" style="margin:8px 0 0">${seen} of ${pool.length} terms tried · ${solid} answered right${miss ? ` · ${miss} to review` : ''}</p>
   <fieldset class="ts-radio-group" style="margin-top:10px"><legend>Number of terms</legend>${[10, 20].map(s => `<label class="ts-radio"><input type="radio" name="vq-size" value="${s}" data-input="vocab-size" ${d.size === s ? 'checked' : ''}><span>${s}</span></label>`).join('')}</fieldset>
   <fieldset class="ts-radio-group" style="margin-top:6px"><legend>What to show</legend>${[['mixed', 'A mix of both'], ['term', 'The term, pick the meaning'], ['def', 'The meaning, pick the term']].map(([k, l]) => `<label class="ts-radio"><input type="radio" name="vq-dir" value="${k}" data-input="vocab-dir" ${d.dir === k ? 'checked' : ''}><span>${l}</span></label>`).join('')}</fieldset>
   <div class="row" style="margin-top:14px;gap:10px;flex-wrap:wrap"><button class="btn primary" data-action="vocab-start">Start round</button>${miss ? `<button class="btn" data-action="vocab-review">Review missed terms (${miss})</button>` : ''}<a class="btn ghost" href="#/glossary/terms">Browse the glossary</a></div></section>
  <p class="small muted">The terms and meanings come from your glossary. This is practice material, so check unfamiliar terms against the official documentation.</p>`;
}
function vqRun() {
  const a = vqActive(); if (!a) return `<div class="page-head"><div><h1>Vocabulary quiz</h1></div></div>${emptyState('No round in progress', 'Start a new round.', '<a class="btn primary" href="#/vocab">Set up a round</a>')}`;
  if (a.i >= a.qs.length) return vqDone(); const q = a.qs[a.i]; const t = vqById(q.id); const pick = a.picks[a.i]; const answered = pick != null;
  const prompt = q.dir === 'term' ? `What does <strong>${esc(t.term)}</strong>${t.acronym && t.acronym !== t.term ? ` (${esc(t.acronym)})` : ''} mean?` : `Which term matches this meaning?<span class="vq-def">${esc(t.definition)}</span>`;
  const opts = q.opts.map(o => { let cls = ''; if (answered) cls = o.id === q.id ? 'good' : o.id === pick ? 'bad' : ''; return `<button class="btn tg-opt ${cls}" data-action="vocab-pick" data-id="${esc(o.id)}" ${answered ? 'disabled' : ''} aria-pressed="${pick === o.id}">${esc(o.label)}${answered && o.id === q.id ? ' <span class="sr-only">(correct)</span> ✓' : ''}${answered && o.id === pick && o.id !== q.id ? ' <span class="sr-only">(your choice, not correct)</span>' : ''}</button>`; }).join('');
  const chosen = answered && pick !== q.id ? q.opts.find(o => o.id === pick) : null;
  const fb = answered ? `<div class="dl-msg ${pick === q.id ? 'good' : 'bad'}" id="vq-fb" role="status" tabindex="-1"><strong>${pick === q.id ? 'Correct.' : 'Not quite.'}</strong><p><strong>${esc(t.term)}:</strong> ${esc(t.definition)}</p>${chosen ? `<p class="small"><strong>Don't confuse it with ${esc(chosen.term)}:</strong> ${esc(chosen.definition)}</p>` : ''}<p class="small"><a href="#/glossary/term/${esc(t.id)}">Open in the glossary</a></p></div><div class="row" style="margin-top:10px"><button class="btn primary" data-action="vocab-next">${a.i + 1 >= a.qs.length ? 'Finish round' : 'Next term'}</button></div>` : '';
  return `<div class="run-head"><a class="btn sm ghost" href="#/vocab">Leave round</a><span class="spacer"></span><span class="chip" id="vq-pos">Term ${a.i + 1} of ${a.qs.length}</span> <span class="chip">${esc(a.exam)}</span></div>
  <section class="card" aria-labelledby="vq-prompt"><h2 id="vq-prompt" tabindex="-1" style="font-size:1.15rem;margin:0 0 12px">${prompt}</h2><div class="tg-opts" role="group" aria-label="Choose an answer">${opts}</div>${fb}</section>`;
}
function vqDone() {
  const a = vqData().active, l = vqData().last; if (!a || !l || a.i < a.qs.length) return `<div class="page-head"><div><h1>Vocabulary quiz</h1></div></div>${emptyState('No finished round', 'Start one to see results.', '<a class="btn primary" href="#/vocab">Set up a round</a>')}`;
  const missed = a.qs.filter((q, k) => a.picks[k] !== q.id).map(q => vqById(q.id)).filter(Boolean); const left = vqMissedCount(a.exam);
  return `<div class="page-head"><div><h1>Round complete</h1><p class="muted" id="vq-score">${l.right} of ${l.n} correct · ${esc(l.exam)}</p></div></div>
  ${missed.length ? `<section class="card" aria-labelledby="h-vq-miss"><h2 id="h-vq-miss" tabindex="-1">Terms to learn</h2><ul class="fc-list">${missed.map(t => `<li><strong>${esc(t.term)}</strong>: ${esc(t.definition)} <a class="small" href="#/glossary/term/${esc(t.id)}">Glossary</a></li>`).join('')}</ul></section>` : `<section class="card"><h2 id="h-vq-miss" tabindex="-1">No misses</h2><p>Every term in this round was right. Another round will bring terms you haven't tried yet.</p></section>`}
  <div class="row" style="margin-top:14px;gap:10px;flex-wrap:wrap"><button class="btn primary" data-action="vocab-start">Another round</button>${left ? `<button class="btn" data-action="vocab-review">Review missed terms (${left})</button>` : ''}<a class="btn ghost" href="#/vocab">Change settings</a></div>`;
}
registerFeature({
  id: 'vocab',
  css: `.vq-def{display:block;margin-top:8px;font-weight:400;font-size:1rem;padding:8px 10px;border-left:4px solid var(--color-accent,#1a5fb4);background:var(--color-surface-2,#f1f1f1);border-radius:6px}`,
  views: { vocab: arg => arg === 'run' ? vqRun() : arg === 'done' ? vqDone() : vqSetup() },
  nav: [{ route: 'vocab', label: 'Vocabulary quiz', group: 'Learn', after: 'glossary', icon: '<path d="M4 5h7a3 3 0 0 1 3 3v11a2 2 0 0 0-2-2H4z"/><path d="M20 5h-3a3 3 0 0 0-3 3"/><path d="M17 12l2 2 3-4"/>' }],
  actions: { 'vocab-start': () => vqStart('all'), 'vocab-review': () => vqStart('missed'), 'vocab-pick': data => vqAnswer(data.id), 'vocab-next': () => vqNext() },
  inputs: {
    'vocab-exam': (data, el) => { vqData().exam = el.value; vqSave(); render(); $('#vq-exam')?.focus(); },
    'vocab-size': (data, el) => { vqData().size = el.value === '20' ? 20 : 10; vqSave(); },
    'vocab-dir': (data, el) => { vqData().dir = ['term', 'def'].includes(el.value) ? el.value : 'mixed'; vqSave(); },
  },
  mergeImport(w) {
    const x = w && w.vocab; if (!x || !x.stats || typeof x.stats !== 'object') return; const d = vqData();
    for (const [id, s] of Object.entries(x.stats)) { if (!s || !Number.isFinite(s.seen)) continue; const c = d.stats[id]; if (!c || (s.last || 0) > (c.last || 0)) d.stats[id] = { seen: s.seen, right: Number.isFinite(s.right) ? s.right : 0, miss: Math.min(3, Math.max(0, Number.isFinite(s.miss) ? s.miss : 0)), last: s.last || 0 }; }
  },
  onBoot() { /* the Today setup rebuilds the menu at boot and puts late items at the end of their group; sit next to the glossary instead */ const gi = NAV.findIndex(n => n[0] === 'glossary'), vi = NAV.findIndex(n => n[0] === 'vocab'); if (gi >= 0 && vi >= 0 && vi !== gi + 1) { const [it] = NAV.splice(vi, 1); NAV.splice(NAV.findIndex(n => n[0] === 'glossary') + 1, 0, it); } const a = vqData().active; if (a && !vqActive()) vqData().active = null; },
});
