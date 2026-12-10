/* ================================================================== V11: quiz coach
 * One question at a time with instant feedback, then a diagnostic summary and three one-click drills.
 * It reuses the question bank and the attempt log (record()), so every answer also feeds Analytics, spaced
 * review and the weak-area lists. It adds no runner of its own beside the exam runner; sessions live here.
 *
 * Question fields it reads (each falls back to what the bank already has, so no question has to change):
 *   concept_tag            the specific service or pattern tested, ideally "X vs Y". If absent: the first service,
 *                          then the first tag, then the subdomain.
 *   why_correct            same as correct_rationale; either name is accepted in a pack.
 *   distractor_explanations { A, B, C, D } one sentence per wrong option; the same as distractor_rationales
 *                          (or optionRationales). If a question has none, the short distractor_summary is shown instead.
 *
 * Saved data (S.ws.coach): { v, sessions: [newest first, max 60], tags: { "<exam>||<tag>": { seen, missed, last } },
 * active: the session in progress (so a refresh does not lose it), updated }. Created on first use only.
 * Score benchmark: 70% is a study benchmark. Official pass marks differ by exam and many are not published. */
const CD_PASS = 70, CD_BORDER = 60, CD_KEEP = 60;
const CD_DRILLS = {
  weak: { label: 'Drill weakest domain', n: 10, hint: 'Your lowest-scoring domain from the last session' },
  trap: { label: 'Targeted trap drill', n: 15, hint: 'Unseen questions on the concepts you missed' },
  boss: { label: 'Boss battle mix', n: 10, hint: 'Hard, multi-concept questions from your borderline domains' }
};
let CD = { ui: { exam: '', kind: 'mock', domain: '', n: 20 }, s: null, shownAt: 0 };

function cdData() {
  const d = (S.ws.coach ||= { v: 1, sessions: [], tags: {}, active: null, updated: 0 });
  if (!Array.isArray(d.sessions)) d.sessions = []; if (!d.tags || typeof d.tags !== 'object' || Array.isArray(d.tags)) d.tags = {};
  return d;
}
function cdSave() { cdData().updated = Date.now(); markDirty(); persistSoon(SAVE_QUICK); }

/* ---------- Question helpers (accept the bank's names or the coach names) */
const cdWhy = q => q.correct_rationale || q.explanation || '';
function cdPickNote(q, i) {
  const o = (q.optionRationales && q.optionRationales[i]) || (q.distractor_rationales && q.distractor_rationales[i]);
  return typeof o === 'string' ? o.trim() : '';
}
function cdTag(q) {
  if (q.concept_tag) return q.concept_tag;
  const sv = (q.services || []).filter(Boolean); if (sv.length) return sv[0];
  if ((q.tags || []).length) return q.tags[0];
  return q.subdomain || 'General';
}
const cdFirstSentence = t => { const s = String(t || '').trim(); const m = s.match(/^.*?[.!?](?=\s|$)/); return (m ? m[0] : s).slice(0, 220); };
const cdStatus = p => p >= CD_PASS ? ['pass', 'Passing ≥70%'] : p >= CD_BORDER ? ['border', 'Borderline 60–69%'] : ['review', 'Priority Review <60%'];
const cdSeen = id => isSeen(id);
const cdExamsWithQs = () => S.exams.filter(e => examQs(e.code).length).map(e => e.code);
const cdDomains = code => uniq(examQs(code).sort((a, b) => a.domain_number - b.domain_number).map(q => q.domain));

/* Bold service names and trigger phrases safely: escape first, then wrap **x** and the question's own services. */
function cdRich(text, services) {
  let h = esc(text || '').replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>').replace(/`([^`]+)`/g, '<code>$1</code>');
  const names = uniq((services || []).filter(s => s && s.length > 2)).sort((a, b) => b.length - a.length);
  if (!names.length) return h;
  const re = new RegExp('(^|[^\\w])(' + names.map(n => esc(n).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')(?![\\w])', 'g');
  let depth = 0;
  return h.split(/(<[^>]+>)/).map(part => {
    if (part[0] === '<') { if (/^<strong>/.test(part)) depth++; else if (/^<\/strong>/.test(part)) depth--; return part; }
    return depth > 0 ? part : part.replace(re, '$1<strong>$2</strong>');
  }).join('');
}

/* ---------- Selecting questions */
const cdTagStat = (code, tag) => cdData().tags[code + '||' + tag] || { seen: 0, missed: 0, last: 0 };
function cdOrder(pool, weakTags) {
  /* unseen first, weak concepts before others inside each group; then seen-but-missed; then the rest */
  const rank = q => {
    const t = cdTagStat(q.exam_code, cdTag(q)); const weak = weakTags && weakTags.has(cdTag(q)) ? 0 : 1; const miss = t.seen ? t.missed / t.seen : 0;
    return [cdSeen(q.id) ? (isMissed(q.id) ? 1 : 2) : 0, weak, -miss];
  };
  return shuffle(pool).map(q => ({ q, r: rank(q) })).sort((a, b) => a.r[0] - b.r[0] || a.r[1] - b.r[1] || a.r[2] - b.r[2]).map(x => x.q);
}
function cdMockLength(code) {
  const p = EXAM_PROFILES[code]; const n = (p && (p.questions || (p.questionRange && p.questionRange[0]))) || 50; return Math.max(5, Math.min(100, n));
}
function cdBuild(kind, code, opt = {}) {
  const pool = examQs(code); const last = cdData().sessions.find(s => s.exam === code);
  if (kind === 'mock') return blueprintSample(code, Math.min(cdMockLength(code), pool.length), DIFFS);
  if (kind === 'domain') return cdOrder(pool.filter(q => q.domain === opt.domain)).slice(0, opt.n).map(q => q.id);
  if (kind === 'custom') return cdOrder(pool).slice(0, opt.n).map(q => q.id);
  if (!last) return [];
  const rows = Object.entries(last.byDomain || {}).map(([d, v]) => ({ d, t: v.t, c: v.c, p: pct(v.c, v.t) })).filter(r => r.t);
  if (kind === 'weak') {
    const w = rows.slice().sort((a, b) => a.p - b.p || b.t - a.t)[0]; if (!w) return [];
    const weak = new Set(Object.keys(last.missedTags || {}));
    return cdOrder(pool.filter(q => q.domain === w.d), weak).slice(0, CD_DRILLS.weak.n).map(q => q.id);
  }
  if (kind === 'trap') {
    const tags = new Set(Object.keys(last.missedTags || {})); if (!tags.size) return [];
    const hit = pool.filter(q => tags.has(cdTag(q)));
    const fresh = cdOrder(hit.filter(q => !cdSeen(q.id)), tags); const redo = cdOrder(hit.filter(q => cdSeen(q.id)), tags);
    return fresh.concat(redo).slice(0, CD_DRILLS.trap.n).map(q => q.id);
  }
  if (kind === 'boss') {
    let doms = rows.filter(r => r.p >= CD_BORDER && r.p < CD_PASS).map(r => r.d);
    if (!doms.length) doms = rows.filter(r => r.p < CD_PASS).map(r => r.d);
    const inDom = pool.filter(q => !doms.length || doms.includes(q.domain));
    const hard = inDom.filter(q => q.difficulty === 'hard'); const base = hard.length >= CD_DRILLS.boss.n ? hard : inDom.filter(q => q.difficulty !== 'easy');
    const multi = q => (q.services || []).length;
    return cdOrder(base).sort((a, b) => (cdSeen(a.id) ? 1 : 0) - (cdSeen(b.id) ? 1 : 0) || multi(b) - multi(a)).slice(0, CD_DRILLS.boss.n).map(q => q.id);
  }
  return [];
}

/* ---------- Session control */
function cdStart(kind, code, ids, title) {
  if (!ids.length) { toast('No questions are available for that session yet.'); return false; }
  CD.s = { id: 'c' + Date.now(), kind, exam: code, title, ids, idx: 0, resp: {}, startedAt: Date.now() };
  CD.shownAt = Date.now(); cdData().active = CD.s; cdSave(); go('coach', 'run'); return true;
}
function cdActive() { return CD.s || (CD.s = cdData().active && Array.isArray(cdData().active.ids) ? cdData().active : null); }
function cdAnswer(i) {
  const s = cdActive(); if (!s) return; const id = s.ids[s.idx]; if (s.resp[id]) return;
  const q = Q(id); if (!q || i < 0 || i >= q.options.length) return;
  const correct = record(id, i, 'learn', Date.now() - CD.shownAt); s.resp[id] = { choice: i, correct }; try { dzOnAnswer(q, s); } catch (e) { console.error(e); }
  const d = cdData(); const k = q.exam_code + '||' + cdTag(q); const t = (d.tags[k] ||= { seen: 0, missed: 0, last: 0 });
  t.seen++; if (!correct) t.missed++; t.last = Date.now(); d.active = s;
  announce(correct ? 'Correct.' : `Incorrect. The correct answer is ${LETTERS[q.correct_index]}.`);
  cdSave(); render(); ($('#cd-next') || $('#cd-finish'))?.focus();
}
function cdNext() {
  const s = cdActive(); if (!s || !s.resp[s.ids[s.idx]]) return;
  if (s.idx >= s.ids.length - 1) return cdFinish();
  s.idx++; CD.shownAt = Date.now(); cdData().active = s; cdSave(); render(); $('#cd-qtext')?.focus();
}
function cdFinish() {
  const s = cdActive(); if (!s) return; const byDomain = {}, missedTags = {}, missed = [];
  const done = s.ids.filter(id => s.resp[id]);
  for (const id of done) {
    const q = Q(id); const d = byDomain[q.domain] ||= { t: 0, c: 0 }; d.t++; if (s.resp[id].correct) d.c++;
    else { const tag = cdTag(q); (missedTags[tag] ||= []).push(id); missed.push(id); }
  }
  const sum = { id: s.id, t: Date.now(), exam: s.exam, kind: s.kind, title: s.title, total: done.length, planned: s.ids.length, correct: done.filter(id => s.resp[id].correct).length, byDomain, missedTags, missed };
  const d = cdData(); d.sessions.unshift(sum); d.sessions = d.sessions.slice(0, CD_KEEP); d.active = null; CD.s = null; cdSave(); go('coach', 'summary');
}
function cdEnd() {
  const s = cdActive(); if (!s) return;
  if (!s.ids.some(id => s.resp[id])) { cdData().active = null; CD.s = null; cdSave(); go('coach'); return; }
  confirmModal('End this session?', 'Your answers so far are kept and you will see the summary.', 'End and see summary', cdFinish);
}

/* ---------- Views */
function cdSetupView() {
  const ex = cdExamsWithQs(); const u = CD.ui; if (!ex.includes(u.exam)) u.exam = ex[0] || '';
  const d = cdData(); const act = d.active && d.active.ids && d.active.ids.length ? d.active : null;
  if (!ex.length) return `<div class="page-head"><div><h1>Coach</h1></div></div>${emptyState('No questions yet', 'Add a question bank or import a content pack to practise here.', '<a class="btn primary" href="#/settings">Open settings</a>')}`;
  const doms = cdDomains(u.exam); if (!doms.includes(u.domain)) u.domain = doms[0] || '';
  const name = c => examMetaFor(c)?.name || c; const kinds = [['mock', 'Full mock'], ['domain', 'Domain quiz'], ['custom', 'Custom length']];
  const len = u.kind === 'mock' ? Math.min(cdMockLength(u.exam), examQs(u.exam).length) : Math.min(u.n, examQs(u.exam).filter(q => u.kind !== 'domain' || q.domain === u.domain).length);
  const hist = d.sessions.filter(s => s.exam === u.exam).slice(0, 5);
  const weak = Object.entries(d.tags).filter(([k, v]) => k.startsWith(u.exam + '||') && v.seen >= 2 && v.missed).map(([k, v]) => ({ tag: k.slice(u.exam.length + 2), ...v, rate: pct(v.missed, v.seen) })).sort((a, b) => b.rate - a.rate || b.missed - a.missed).slice(0, 5);
  return `<div class="page-head"><div><h1>Coach</h1><p class="muted">One question at a time. You see why you were right or wrong straight away, then get a diagnostic and quick drills.</p></div></div>
  ${act ? `<section class="card" aria-labelledby="h-cd-resume"><h2 id="h-cd-resume">Session in progress</h2><p>${esc(act.title)}: question ${Math.min(act.idx + 1, act.ids.length)} of ${act.ids.length}.</p><div class="row" style="margin-top:10px"><button class="btn primary" data-action="coach-resume">Resume</button><button class="btn" data-action="coach-discard">Discard</button></div></section>` : ''}
  <section class="card" style="margin-top:16px" aria-labelledby="h-cd-setup"><h2 id="h-cd-setup">Start a session</h2>
    <p class="small muted" style="margin-top:8px" id="cd-l-exam">Certification</p>
    <div class="row" role="group" aria-labelledby="cd-l-exam" style="gap:8px;flex-wrap:wrap">${ex.map(c => `<button type="button" class="chip ${c === u.exam ? 'strong' : ''}" data-action="coach-exam" data-exam="${esc(c)}" aria-pressed="${c === u.exam}">${esc(c)}</button>`).join('')}</div>
    <p class="small muted" style="margin-top:12px" id="cd-l-kind">Session type</p>
    <div class="seg-control" role="group" aria-labelledby="cd-l-kind">${kinds.map(([k, l]) => `<button type="button" data-action="coach-kind" data-kind="${k}" aria-pressed="${u.kind === k}">${l}</button>`).join('')}</div>
    ${u.kind === 'domain' ? `<label class="small muted" for="cd-domain" style="display:block;margin-top:12px">Domain</label><select id="cd-domain" data-input="coach-domain">${doms.map(x => `<option value="${esc(x)}" ${x === u.domain ? 'selected' : ''}>${esc(x)}</option>`).join('')}</select>` : ''}
    ${u.kind !== 'mock' ? `<label class="small muted" for="cd-n" style="display:block;margin-top:12px">Number of questions (5–100)</label><input id="cd-n" type="number" min="5" max="100" value="${u.n}" data-input="coach-n" inputmode="numeric" style="max-width:120px">` : ''}
    <p class="small muted" style="margin-top:12px" id="cd-plan">${esc(name(u.exam))}: ${len} question${len === 1 ? '' : 's'}${u.kind === 'mock' ? ' in the proportions of the exam blueprint' : ', new questions first'}.</p>
    <div class="row" style="margin-top:12px"><button class="btn primary" data-action="coach-start">Start</button></div></section>
  ${typeof dzSettingView === 'function' ? dzSettingView() : ''}
  <section class="card" style="margin-top:16px" aria-labelledby="h-cd-hist"><h2 id="h-cd-hist">Your history for ${esc(u.exam)}</h2>
    ${hist.length ? `<ul class="fc-list">${hist.map(s => `<li><span>${esc(new Date(s.t).toLocaleDateString())}</span> <strong>${s.correct}/${s.total}</strong> <span class="chip">${pct(s.correct, s.total)}%</span> <span class="muted small">${esc(s.title)}</span></li>`).join('')}</ul>` : '<p class="small muted">No sessions yet.</p>'}
    ${weak.length ? `<h3 style="margin:14px 0 6px;font-size:1rem">Concepts you miss most</h3><ul class="fc-list">${weak.map(w => `<li><strong>${esc(w.tag)}</strong> <span class="chip">${w.missed} missed of ${w.seen}</span></li>`).join('')}</ul>` : ''}</section>`;
}

function cdRunView() {
  const s = cdActive();
  if (!s) return `<div class="page-head"><div><h1>Coach</h1></div></div>${emptyState('No session in progress', 'Start one from the Coach page.', '<a class="btn primary" href="#/coach">Open Coach</a>')}`;
  const id = s.ids[s.idx]; const q = Q(id); const resp = s.resp[id]; const done = s.ids.filter(x => s.resp[x]); const cor = done.filter(x => s.resp[x].correct).length;
  const last = s.idx >= s.ids.length - 1;
  const opts = q.options.map((o, i) => {
    let cls = '', verdict = ''; if (resp) { if (i === q.correct_index) { cls = 'correct'; verdict = 'Correct answer'; } else if (i === resp.choice) { cls = 'wrong'; verdict = 'Your pick'; } }
    return `<button class="opt ${cls}" data-action="coach-answer" data-i="${i}" ${resp ? 'disabled' : ''} aria-describedby="cd-qtext"><span class="key" aria-hidden="true">${LETTERS[i]}</span><span><span class="sr-only">Option ${LETTERS[i]}: </span>${cdRich(o, q.services)}</span><span class="verdict">${verdict}</span></button>`;
  }).join('');
  const dzStep = typeof dzNeedsStep === 'function' && dzNeedsStep(q, s, resp);
  let fb = '';
  if (resp) {
    const L = LETTERS[q.correct_index]; const note = resp.correct ? '' : cdPickNote(q, resp.choice);
    fb = `<section class="explain ${resp.correct ? 'ok' : 'no'}" id="cd-feedback" aria-label="Feedback" style="border-left-color:${resp.correct ? 'var(--color-success)' : 'var(--color-error)'}">
      <p class="result-line" style="font-weight:700;color:${resp.correct ? 'var(--color-success)' : 'var(--color-error)'}">${resp.correct ? 'Correct!' : `Incorrect — Correct Answer: ${L}`}</p>
      <div class="blk"><p>${cdRich(cdWhy(q), q.services)}</p></div>
      ${resp.correct ? '' : note ? `<div class="blk"><h3>Why ${LETTERS[resp.choice]} is wrong:</h3><p>${cdRich(note, q.services)}</p></div>` : q.distractor_summary ? `<div class="blk"><h3>Why the other options are wrong:</h3><p>${cdRich(q.distractor_summary, q.services)}</p></div>` : ''}
    </section>${typeof dzRevealView === 'function' ? dzRevealView(q, s, resp) : ''}`;
  }
  return `<div class="run-head"><span class="title">${esc(s.title)}</span><span class="spacer"></span><button class="btn sm" data-action="coach-end">End session</button></div>
  <div class="card" id="cd-bar" role="status" aria-label="Session status" style="display:flex;flex-wrap:wrap;gap:6px 18px;align-items:center;padding:10px 16px;margin-bottom:14px">
    <strong id="cd-pos">Question ${s.idx + 1} of ${s.ids.length}</strong><span id="cd-score">Current Score: ${cor} / ${done.length} (${pct(cor, done.length)}%)</span><span class="muted" id="cd-dom">${esc(q.domain)}</span></div>
  <div class="bar" style="margin-bottom:14px" role="progressbar" aria-label="Session progress" aria-valuemin="0" aria-valuemax="${s.ids.length}" aria-valuenow="${done.length}"><i style="width:${pct(done.length, s.ids.length)}%"></i></div>
  <article class="card qcard" aria-labelledby="cd-qtext">
    <p class="qtext" id="cd-qtext" tabindex="-1">${cdRich(q.question, q.services)}</p>
    ${dzStep ? dzStepView(q, s) : `<div class="options" role="group" aria-label="Answer options">${opts}</div>`}
    ${fb}
    <div class="run-foot"><span class="spacer"></span>${resp ? (last ? '<button class="btn primary" id="cd-finish" data-action="coach-next">See results →</button>' : '<button class="btn primary" id="cd-next" data-action="coach-next">Next Question →</button>') : '<span class="small muted">Press <span class="kbd">A</span>–<span class="kbd">D</span> to answer, <span class="kbd">Enter</span> for next.</span>'}</div>
  </article>`;
}

function cdSummaryView() {
  const sum = cdData().sessions[0];
  if (!sum) return `<div class="page-head"><div><h1>Coach summary</h1></div></div>${emptyState('No finished session yet', 'Finish a session to see your diagnostic.', '<a class="btn primary" href="#/coach">Open Coach</a>')}`;
  const p = pct(sum.correct, sum.total); const need = Math.max(0, Math.ceil(CD_PASS / 100 * sum.total) - sum.correct); const ok = p >= CD_PASS;
  const rows = Object.entries(sum.byDomain).map(([d, v]) => ({ d, ...v, p: pct(v.c, v.t) })).sort((a, b) => a.p - b.p);
  const groups = Object.entries(sum.missedTags).map(([tag, ids]) => ({ tag, ids })).sort((a, b) => b.ids.length - a.ids.length).slice(0, 4);
  const rule = ids => { for (const id of ids) { const q = Q(id); if (!q) continue; const t = cdFirstSentence(cdWhy(q) || q.distractor_summary); if (t) return t; } return ''; };
  const eligible = k => cdBuild(k, sum.exam).length > 0;
  return `<div class="page-head"><div><h1>Coach summary</h1><p class="muted">${esc(sum.title)}</p></div></div>
  <section class="card" aria-labelledby="h-cd-score"><h2 id="h-cd-score" tabindex="-1">Overall score</h2>
    <p style="font-size:1.8rem;font-weight:700;margin:6px 0" id="cd-total">${sum.correct} / ${sum.total} (${p}%)</p>
    <p class="notice ${ok ? 'ok' : 'err'}" id="cd-pass">${ok ? 'Passing: at or above the 70% study benchmark.' : `Below the 70% study benchmark: ${need} more correct answer${need === 1 ? '' : 's'} needed on this session to pass.`}</p>
    <p class="small muted" style="margin-top:6px">70% is a study benchmark. Official pass marks differ by exam and many are not published.${sum.total < sum.planned ? ` You ended early (${sum.total} of ${sum.planned} answered).` : ''}</p></section>
  <section class="card" style="margin-top:16px" aria-labelledby="h-cd-dom"><h2 id="h-cd-dom">By domain</h2><div style="overflow-x:auto"><table><thead><tr><th scope="col">Domain</th><th scope="col" class="num">Score</th><th scope="col" class="num">Percentage</th><th scope="col">Status</th></tr></thead><tbody>
    ${rows.map(r => { const [k, l] = cdStatus(r.p); return `<tr><th scope="row">${esc(r.d)}</th><td class="num">${r.c}/${r.t}</td><td class="num">${r.p}%</td><td><span class="chip ${k === 'pass' ? 'fc-st-known' : k === 'border' ? 'fc-st-learning' : ''}" data-status="${k}">${l}</span></td></tr>`; }).join('')}</tbody></table></div></section>
  <section class="card" style="margin-top:16px" aria-labelledby="h-cd-pat"><h2 id="h-cd-pat">Top missed patterns</h2>
    ${groups.length ? `<ul class="fc-list">${groups.map(g => `<li><div><strong>${esc(g.tag)}</strong> <span class="chip">${g.ids.length} missed</span>${rule(g.ids) ? `<p class="small" style="margin:4px 0 0">Rule of thumb: ${cdRich(rule(g.ids), (Q(g.ids[0]) || {}).services)}</p>` : ''}</div></li>`).join('')}</ul>` : '<p class="small">No missed questions this time. Nothing to review.</p>'}</section>
  <section class="card" style="margin-top:16px" aria-labelledby="h-cd-act"><h2 id="h-cd-act">Keep going</h2>
    <div class="row" style="gap:10px;flex-wrap:wrap">${Object.entries(CD_DRILLS).map(([k, v]) => `<button class="btn ${k === 'weak' ? 'primary' : ''}" data-action="coach-drill" data-kind="${k}" ${eligible(k) ? '' : 'disabled'} title="${esc(v.hint)}">${esc(v.label)} (${v.n} Qs)</button>`).join('')}<a class="btn ghost" href="#/coach">New session</a></div>
    <p class="small muted" style="margin-top:8px">Drills use your last session. New questions come first, and concepts you miss most come before the rest.</p></section>`;
}

registerFeature({
  id: 'coach',
  css: `#cd-bar #cd-score{font-weight:600}#h-cd-dom ~ div .chip{white-space:nowrap}.qcard .explain .result-line{margin:0 0 6px}@media (max-width:520px){#cd-bar{padding:8px 12px}}`,
  views: { coach: arg => arg === 'run' ? cdRunView() : arg === 'summary' ? cdSummaryView() : cdSetupView() },
  nav: [{ route: 'coach', label: 'Quiz coach', group: 'Practice', after: 'flashcards', icon: '<path d="M4 5h16v11H8l-4 4z"/><path d="M8 9h8M8 12h5"/>' }],
  actions: {
    'coach-exam': data => { CD.ui.exam = data.exam; render(); $(`[data-action="coach-exam"][data-exam="${CSS.escape(data.exam)}"]`)?.focus(); },
    'coach-kind': data => { CD.ui.kind = data.kind; render(); $(`[data-action="coach-kind"][data-kind="${data.kind}"]`)?.focus(); },
    'coach-start': () => {
      const u = CD.ui; const n = Math.max(5, Math.min(100, Math.round(+u.n) || 20));
      const title = u.kind === 'mock' ? `${u.exam} full mock` : u.kind === 'domain' ? `${u.exam} domain quiz` : `${u.exam} custom quiz`;
      cdStart(u.kind, u.exam, cdBuild(u.kind, u.exam, { domain: u.domain, n }), title);
    },
    'coach-resume': () => { const a = cdData().active; if (a) { CD.s = a; CD.shownAt = Date.now(); go('coach', 'run'); } },
    'coach-discard': () => { cdData().active = null; CD.s = null; cdSave(); render(); },
    'coach-answer': data => cdAnswer(+data.i),
    'coach-dz-mark': data => { const s = cdActive(); if (!s) return; const q = Q(s.ids[s.idx]); const st = dzSess(s, q.id); const k = +data.k; if (st.marks[k]) delete st.marks[k]; else st.marks[k] = (dzConstraints(q).find(c => c.k === k) || {}).type || 'Other'; cdSave(); render(); $(`[data-action="coach-dz-mark"][data-k="${k}"]`)?.focus(); },
    'coach-dz-go': () => { const s = cdActive(); if (!s) return; const q = Q(s.ids[s.idx]); dzSess(s, q.id).done = true; cdSave(); render(); $('#cd-qtext')?.focus(); },
    'coach-dz-skip': () => { const s = cdActive(); if (!s) return; const q = Q(s.ids[s.idx]); const st = dzSess(s, q.id); st.marks = {}; st.done = true; cdSave(); render(); $('#cd-qtext')?.focus(); },
    'coach-dz-mode': data => { const d = dzData(); d.mode = data.mode; d.updated = Date.now(); cdSave(); render(); $(`[data-action="coach-dz-mode"][data-mode="${data.mode}"]`)?.focus(); },
    'coach-next': () => cdNext(),
    'coach-end': () => cdEnd(),
    'coach-drill': data => { const sum = cdData().sessions[0]; if (!sum) return; const k = data.kind; cdStart(k, sum.exam, cdBuild(k, sum.exam), `${sum.exam} ${CD_DRILLS[k].label.toLowerCase()}`); },
  },
  inputs: {
    'coach-domain': (data, el) => { CD.ui.domain = el.value; },
    'coach-dz-type': (data, el) => { const s = cdActive(); if (!s) return; const q = Q(s.ids[s.idx]); dzSess(s, q.id).marks[+el.dataset.k] = el.value; cdSave(); },
    'coach-n': (data, el) => { CD.ui.n = Math.max(5, Math.min(100, Math.round(+el.value) || 20)); const p = $('#cd-plan'); if (p) { const c = examQs(CD.ui.exam).filter(q => CD.ui.kind !== 'domain' || q.domain === CD.ui.domain).length; const n = Math.min(CD.ui.n, c); p.textContent = `${examMetaFor(CD.ui.exam)?.name || CD.ui.exam}: ${n} question${n === 1 ? '' : 's'}, new questions first.`; } },
  },
  onBoot() { const a = S.ws.coach && S.ws.coach.active; if (a && Array.isArray(a.ids) && a.ids.length) CD.s = a; },
  mergeImport(w) {
    const x = w && w.coach; if (!x || typeof x !== 'object') return; const d = cdData();
    const have = new Set(d.sessions.map(s => s.id));
    for (const s of Array.isArray(x.sessions) ? x.sessions : []) if (s && typeof s.id === 'string' && Number.isFinite(s.t) && s.byDomain && typeof s.byDomain === 'object' && !have.has(s.id)) d.sessions.push(s);
    d.sessions.sort((a, b) => b.t - a.t); d.sessions = d.sessions.slice(0, CD_KEEP);
    for (const [k, v] of Object.entries(x.tags && typeof x.tags === 'object' ? x.tags : {})) if (v && Number.isFinite(v.seen) && Number.isFinite(v.missed) && (v.last || 0) > ((d.tags[k] || {}).last || 0)) d.tags[k] = { seen: v.seen, missed: v.missed, last: v.last || 0 };
    if (x.dz && typeof x.dz === 'object' && typeof dzData === 'function') { const z = dzData(), y = x.dz; if ((y.updated || 0) > (z.updated || 0)) { if (['auto', 'on', 'off'].includes(y.mode)) z.mode = y.mode; z.updated = y.updated; } if (Number.isFinite(y.count)) z.count = Math.max(z.count, y.count); for (const [k, v] of Object.entries(y.miss && typeof y.miss === 'object' ? y.miss : {})) if (Number.isFinite(v)) z.miss[k] = Math.max(z.miss[k] || 0, v); }
    d.updated = Math.max(d.updated || 0, x.updated || 0);
  },
});

/* Keyboard: A–D (or 1–4) answer, Enter goes on. Active only on the coach run screen. */
document.addEventListener('keydown', e => {
  const r = route(); if (r.name !== 'coach' || r.arg !== 'run' || !cdActive() || $('#dlg').open) return;
  if (e.target.closest('input,select,textarea') || e.metaKey || e.ctrlKey || e.altKey) return;
  const k = e.key.toLowerCase(); const s = cdActive(); const answered = !!s.resp[s.ids[s.idx]];
  if (typeof dzNeedsStep === 'function' && dzNeedsStep(Q(s.ids[s.idx]), s, s.resp[s.ids[s.idx]])) return;
  const i = 'abcd'.indexOf(k) >= 0 && k.length === 1 ? 'abcd'.indexOf(k) : '1234'.indexOf(k) >= 0 && k.length === 1 ? '1234'.indexOf(k) : -1;
  if (i >= 0) { e.preventDefault(); if (!answered) cdAnswer(i); }
  else if (k === 'enter' && answered && !e.target.closest('button,a')) { e.preventDefault(); cdNext(); }
});

/* Keep the coach field names on questions that a pack supplies: concept_tag, why_correct, distractor_explanations { A, B, C, D }. */
const _normalizeCoach = normalizeQuestion;
normalizeQuestion = function (q) {
  const n = _normalizeCoach(q);
  if (typeof q.concept_tag === 'string' && q.concept_tag.trim()) n.concept_tag = q.concept_tag.trim();
  if (!n.correct_rationale && typeof q.why_correct === 'string') { n.correct_rationale = q.why_correct; n.explanation = n.explanation || q.why_correct; }
  const de = q.distractor_explanations;
  if (de && typeof de === 'object' && !Array.isArray(de) && !n.distractor_rationales.length) n.distractor_rationales = n.options.map((_, i) => (i === n.correct_index ? '' : String(de[LETTERS[i]] || '')));
  return n;
};
