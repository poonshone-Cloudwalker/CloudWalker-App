/* ================================================================== Five-minute sprints (career-switcher phase 4)
 * One button builds a session of about five minutes from what is most useful right now: due flashcards and a few new ones,
 * questions you missed or marked low-confidence (then due, then unseen), and one short concept card from your next lesson.
 * The plan is shown before it starts. Every answer goes through the normal record() and flashcard scheduler, so a sprint
 * feeds Review, Analytics and Readiness like any other practice. Minutes count toward the daily goal automatically.
 *
 * Saved data: S.ws.sprint = { v, runs: [newest first, max 40], active: { items, i, flipped, startedAt, done: [...] } | null,
 * listen: bool, updated }. A refresh resumes the sprint where it stopped. Listen mode uses the device's built-in speech
 * (speechSynthesis) and is hidden when the device has none. */
const SP_CARDS = 4, SP_QS = 3, SP_KEEP = 40;
function spData() {
  const d = (S.ws.sprint ||= { v: 1, runs: [], active: null, listen: false, updated: 0 });
  if (!Array.isArray(d.runs)) d.runs = []; if (typeof d.listen !== 'boolean') d.listen = false; return d;
}
function spSave() { spData().updated = Date.now(); markDirty(); persistSoon(SAVE_QUICK); }
const spCanSpeak = () => typeof window !== 'undefined' && 'speechSynthesis' in window && typeof SpeechSynthesisUtterance === 'function';
function spSpeak(text) { if (!spCanSpeak() || !text) return; try { speechSynthesis.cancel(); speechSynthesis.speak(new SpeechSynthesisUtterance(String(text).slice(0, 1200))); } catch { /* */ } }
function spStopSpeech() { if (spCanSpeak()) try { speechSynthesis.cancel(); } catch { /* */ } }
const spExam = () => { try { return (tsData().exam) || cwProfile()?.targetExam || ''; } catch { return ''; } };

/* ---------- Plan */
function spPlan() {
  const exam = spExam(); const now = Date.now(); const items = []; const cards = fcAllCards(); const st = fcData().cards;
  const pool = exam ? cards.filter(c => c.exam_code === exam) : cards;
  const due = cards.filter(c => st[c.id] && st[c.id].due <= now).sort((a, b) => (a.exam_code === exam ? 0 : 1) - (b.exam_code === exam ? 0 : 1) || st[a.id].due - st[b.id].due);
  const fresh = pool.filter(c => !st[c.id]);
  for (const c of [...due, ...fresh].slice(0, SP_CARDS)) items.push({ k: 'card', id: c.id });
  const qs = queues(exam ? { exam } : {}); const seen = new Set();
  for (const id of [...qs.missed, ...qs.low, ...qs.due, ...qs.unseen]) { if (items.filter(x => x.k === 'q').length >= SP_QS) break; if (!seen.has(id) && Q(id)) { seen.add(id); items.push({ k: 'q', id }); } }
  const les = (() => { try { return nextLessonInfo(); } catch { return null; } })(); if (les) items.push({ k: 'concept', id: les.id });
  return items;
}
function spSummary(items) {
  const n = k => items.filter(x => x.k === k).length; const c = n('card'), q = n('q'), k = n('concept');
  const mins = Math.max(1, Math.round(c * 0.3 + q * 1 + k * 1)); const parts = [];
  if (c) parts.push(`${c} flashcard${c === 1 ? '' : 's'}`); if (q) parts.push(`${q} question${q === 1 ? '' : 's'}`); if (k) parts.push(`${k} concept`);
  return { parts, mins, c, q, k };
}
function spActive() { const a = spData().active; return a && Array.isArray(a.items) && a.items.length ? a : null; }
function spStart() { const items = spPlan(); if (!items.length) return false; const d = spData(); d.active = { items, i: 0, flipped: false, picked: null, startedAt: Date.now(), shownAt: Date.now(), done: [] }; spSave(); go('sprint', 'run'); return true; }
function spAdvance(a, rec) { a.done.push(rec); a.i++; a.flipped = false; a.picked = null; a.shownAt = Date.now(); if (a.i >= a.items.length) return spFinish(); spSave(); render(); $('#sp-title')?.focus(); }
function spFinish() {
  const d = spData(); const a = d.active; if (!a) return; spStopSpeech();
  const cards = a.done.filter(x => x.k === 'card'), qs = a.done.filter(x => x.k === 'q');
  d.runs.unshift({ id: 's' + a.startedAt, t: Date.now(), ms: Date.now() - a.startedAt, cards: cards.length, cardsGot: cards.filter(x => x.ok).length, qs: qs.length, qsRight: qs.filter(x => x.ok).length, concepts: a.done.filter(x => x.k === 'concept').length });
  d.runs = d.runs.slice(0, SP_KEEP); d.active = null; spSave(); go('sprint', 'done');
}

/* ---------- Views */
function spChrome(inner) { return `<div class="page-head"><div><h1>5-minute sprint</h1></div></div>${inner}`; }
function spPreview() {
  const d = spData(); const act = spActive(); const items = spPlan(); const sum = spSummary(items);
  if (act) return spChrome(`<section class="card" aria-labelledby="h-sp-res"><h2 id="h-sp-res">Sprint in progress</h2><p>Step ${Math.min(act.i + 1, act.items.length)} of ${act.items.length}.</p><div class="row" style="margin-top:10px"><button class="btn primary" data-action="sprint-resume">Resume sprint</button><button class="btn ghost" data-action="sprint-discard">Start over</button></div></section>`);
  if (!items.length) return spChrome(emptyState('Nothing to practise yet', 'There are no flashcards, questions or lessons to build a sprint from. Pick a certification in setup, or open Study to begin.', '<a class="btn primary" href="#/study">Open Study</a> <a class="btn" href="#/setup">Open setup</a>'));
  return spChrome(`<section class="card" aria-labelledby="h-sp-plan"><h2 id="h-sp-plan">Today's sprint</h2>
    <p style="font-size:1.1rem;margin:4px 0" id="sp-plan">${esc(sum.parts.join(', '))}. About ${sum.mins} minute${sum.mins === 1 ? '' : 's'}.</p>
    <p class="small muted">Built from what is due, what you missed, and your next lesson. You can stop at any time and your answers are kept.</p>
    <div class="row" style="margin-top:12px"><button class="btn primary sp-big" data-action="sprint-start">Start sprint</button></div>
    ${spCanSpeak() ? `<label class="sp-listen"><input type="checkbox" data-input="sprint-listen" ${d.listen ? 'checked' : ''}> <span>Listen mode (optional): add a Read aloud button using your device's voice</span></label>` : ''}</section>
    ${d.runs.length ? `<section class="card" style="margin-top:16px" aria-labelledby="h-sp-h"><h2 id="h-sp-h">Recent sprints</h2><ul class="fc-list">${d.runs.slice(0, 5).map(r => `<li><span>${esc(new Date(r.t).toLocaleDateString())}</span> <strong>${r.cards} cards, ${r.qsRight}/${r.qs} questions</strong> <span class="muted small">${Math.max(1, Math.round(r.ms / 60000))} min</span></li>`).join('')}</ul></section>` : ''}`);
}
function spSpeakBtn(text) { const d = spData(); return d.listen && spCanSpeak() ? `<button type="button" class="btn ghost sm" data-action="sprint-speak" data-t="${esc(String(text).slice(0, 600))}" aria-label="Read aloud">🔊 Read aloud</button>` : ''; }
function spRun() {
  const a = spActive(); if (!a) return spChrome(emptyState('No sprint in progress', 'Start one from the sprint page.', '<a class="btn primary" href="#/sprint">Open sprint</a>'));
  const it = a.items[a.i]; const total = a.items.length; const pctDone = Math.round(a.i / total * 100);
  const head = `<div class="run-head"><span class="title">5-minute sprint</span><span class="spacer"></span><button class="btn sm" data-action="sprint-stop">Stop now</button></div>
    <div class="card" style="padding:10px 16px;margin-bottom:12px" role="status"><strong id="sp-pos">Step ${a.i + 1} of ${total}</strong> <span class="muted small">${it.k === 'card' ? 'Flashcard' : it.k === 'q' ? 'Question' : 'Concept'}</span></div>
    <div class="bar" style="margin-bottom:14px" role="progressbar" aria-label="Sprint progress" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${a.i}"><i style="width:${pctDone}%"></i></div>`;
  if (it.k === 'card') {
    const c = fcAllCards().find(x => x.id === it.id); if (!c) { a.i++; spSave(); return spRun(); }
    return head + `<section class="card fc-card" aria-labelledby="sp-title"><p class="small muted fc-side">Term</p><h2 id="sp-title" class="fc-term" tabindex="-1">${esc(c.term)}</h2>
      ${a.flipped ? `<div class="fc-back" id="sp-back"><p class="small muted fc-side">Definition</p><p class="fc-def">${esc(c.definition)}</p>${c.useWhen ? `<p class="fc-hint"><strong>Use it when:</strong> ${esc(c.useWhen)}</p>` : ''}</div>
        <div class="row" style="margin-top:12px;gap:10px"><button class="btn primary" data-action="sprint-grade" data-got="1">Got it</button><button class="btn" data-action="sprint-grade" data-got="0">Missed it</button>${spSpeakBtn(c.term + '. ' + c.definition)}</div>`
        : `<p class="small muted" style="margin-top:12px">Recall the definition to yourself, then check.</p><div class="row" style="margin-top:12px;gap:10px"><button class="btn primary" id="sp-flip" data-action="sprint-flip">Show the answer</button>${spSpeakBtn(c.term)}</div>`}</section>`;
  }
  if (it.k === 'q') {
    const q = Q(it.id); if (!q) { a.i++; spSave(); return spRun(); } const p = a.picked;
    const opts = q.options.map((o, i) => { let cls = '', v = ''; if (p !== null) { if (i === q.correct_index) { cls = 'correct'; v = 'Correct answer'; } else if (i === p) { cls = 'wrong'; v = 'Your pick'; } }
      return `<button class="opt ${cls}" data-action="sprint-pick" data-i="${i}" ${p !== null ? 'disabled' : ''}><span class="key" aria-hidden="true">${LETTERS[i]}</span><span><span class="sr-only">Option ${LETTERS[i]}: </span>${cdRich(o, q.services)}${v ? ` <span class="small muted">· ${v}</span>` : ''}</span></button>`; }).join('');
    const ok = p === q.correct_index; const note = p !== null && !ok ? cdPickNote(q, p) : '';
    return head + `<article class="card qcard" aria-labelledby="sp-title"><p class="qtext" id="sp-title" tabindex="-1">${cdRich(q.question, q.services)}</p><div class="options" role="group" aria-label="Answer options">${opts}</div>
      ${p !== null ? `<section class="explain ${ok ? 'ok' : 'no'}" id="sp-fb"><p class="result-line" style="font-weight:700">${ok ? 'Correct!' : 'Not quite. Here is the clue to keep:'}</p><p>${cdRich(cdFirstSentence(cdWhy(q)) || cdWhy(q), q.services)}</p>${note ? `<p class="small">${cdRich(cdFirstSentence(note), q.services)}</p>` : ''}</section><div class="run-foot"><span class="spacer"></span><button class="btn primary" id="sp-next" data-action="sprint-next">${a.i >= total - 1 ? 'Finish' : 'Next'}</button></div>` : `<div class="run-foot">${spSpeakBtn(q.question)}</div>`}</article>`;
  }
  const les = LESSON_BY_ID.get(it.id); const para = les ? (les.body && les.body[0]) || '' : '';
  if (!les) { a.i++; spSave(); return spRun(); }
  return head + `<section class="card" aria-labelledby="sp-title"><p class="small muted fc-side">Concept</p><h2 id="sp-title" tabindex="-1">${esc(les.title)}</h2><p>${esc(para)}</p>
    <div class="row" style="margin-top:12px;gap:10px"><button class="btn primary" id="sp-next" data-action="sprint-concept">${a.i >= total - 1 ? 'Finish' : 'Got it'}</button><a class="btn ghost" href="#/lessons/${esc(les.id)}">Read the full lesson</a>${spSpeakBtn(les.title + '. ' + para)}</div></section>`;
}
function spDone() {
  const r = spData().runs[0]; if (!r) return spChrome(emptyState('No finished sprint yet', 'Start one and it will show up here.', '<a class="btn primary" href="#/sprint">Open sprint</a>'));
  const due = typeof reviewCount === 'function' ? reviewCount() : 0; const c = typeof tsContinueTarget === 'function' ? tsContinueTarget() : null;
  return spChrome(`<section class="card" aria-labelledby="h-sp-d"><h2 id="h-sp-d" tabindex="-1">Sprint done. Nice work.</h2>
    <p id="sp-result">${r.cards ? `${r.cardsGot} of ${r.cards} flashcards recalled. ` : ''}${r.qs ? `${r.qsRight} of ${r.qs} questions right. ` : ''}${r.concepts ? 'One concept read. ' : ''}It took about ${Math.max(1, Math.round(r.ms / 60000))} minute${Math.round(r.ms / 60000) <= 1 ? '' : 's'}.</p>
    <p class="small muted">Anything you missed is now in your review queue. Missing a sprint never loses anything.</p>
    <h3 style="margin:14px 0 6px;font-size:1rem">What to do next</h3>
    <div class="row" style="gap:10px;flex-wrap:wrap"><a class="btn primary" href="#/sprint" data-action="sprint-again">Another sprint</a>${due ? `<a class="btn" href="#/retention">Review ${due} due item${due === 1 ? '' : 's'}</a>` : ''}${c ? `<a class="btn" href="${c.href}">${esc(c.label)}</a>` : ''}<a class="btn ghost" href="#/home">Back to Today</a></div></section>`);
}
registerFeature({
  id: 'sprint',
  css: `.sp-big{font-size:1.15rem;min-height:56px;padding:14px 28px}.sp-listen{display:flex;gap:10px;align-items:flex-start;margin-top:14px;min-height:44px}.sp-listen input{margin-top:4px}`,
  views: { sprint: arg => arg === 'run' ? spRun() : arg === 'done' ? spDone() : spPreview() },
  nav: [{ route: 'sprint', label: '5-minute sprint', group: 'Practice', after: 'coach', icon: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2M9 2h6"/>' }],
  actions: {
    'sprint-start': () => { if (!spStart()) showStatus('There is nothing to build a sprint from yet.'); },
    'sprint-resume': () => { const a = spActive(); if (a) { a.shownAt = Date.now(); go('sprint', 'run'); } },
    'sprint-discard': () => { spData().active = null; spSave(); render(); },
    'sprint-stop': () => { const a = spActive(); if (!a) return; if (!a.done.length) { spData().active = null; spSave(); go('sprint'); return; } confirmModal('Stop this sprint?', 'Your answers so far are kept.', 'Stop and see results', spFinish); },
    'sprint-flip': () => { const a = spActive(); if (!a) return; a.flipped = true; spSave(); render(); $('#sp-back')?.focus(); },
    'sprint-grade': data => {
      const a = spActive(); if (!a || !a.flipped) return; const it = a.items[a.i]; const saved = FC.session; const got = data.got === '1';
      FC.session = { exam: '', domain: '', ids: [it.id], i: 0, flipped: true, graded: 0, missed: 0 }; try { fcGrade(got); } finally { FC.session = saved; }
      spAdvance(a, { k: 'card', id: it.id, ok: got });
    },
    'sprint-pick': data => { const a = spActive(); if (!a || a.picked !== null) return; const it = a.items[a.i]; const q = Q(it.id); const i = +data.i; if (!q || i < 0 || i >= q.options.length) return; a.picked = i; const ok = record(it.id, i, 'learn', Date.now() - (a.shownAt || Date.now())); a.done.push({ k: 'q', id: it.id, ok }); a.pendingAdvance = true; spSave(); render(); $('#sp-next')?.focus(); },
    'sprint-next': () => { const a = spActive(); if (!a || a.picked === null) return; a.pendingAdvance = false; a.i++; a.flipped = false; a.picked = null; a.shownAt = Date.now(); if (a.i >= a.items.length) return spFinish(); spSave(); render(); $('#sp-title')?.focus(); },
    'sprint-concept': () => { const a = spActive(); if (a) spAdvance(a, { k: 'concept', id: a.items[a.i].id, ok: true }); },
    'sprint-speak': data => spSpeak(data.t),
  },
  inputs: { 'sprint-listen': (data, el) => { spData().listen = !!el.checked; spSave(); } },
  mergeImport(w) {
    const x = w && w.sprint; if (!x || typeof x !== 'object') return; const d = spData(); const have = new Set(d.runs.map(r => r.id));
    for (const r of Array.isArray(x.runs) ? x.runs : []) if (r && typeof r.id === 'string' && Number.isFinite(r.t) && !have.has(r.id)) d.runs.push({ id: r.id, t: r.t, ms: +r.ms || 0, cards: +r.cards || 0, cardsGot: +r.cardsGot || 0, qs: +r.qs || 0, qsRight: +r.qsRight || 0, concepts: +r.concepts || 0 });
    d.runs.sort((a, b) => b.t - a.t); d.runs = d.runs.slice(0, SP_KEEP); if ((x.updated || 0) > (d.updated || 0) && typeof x.listen === 'boolean') { d.listen = x.listen; d.updated = x.updated; }
  },
  onBoot() { const a = spData().active; if (a && !Array.isArray(a.items)) spData().active = null; },
});
document.addEventListener('visibilitychange', () => { if (document.hidden) spStopSpeech(); });
