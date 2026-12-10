/* ================================================================== Career-switcher Phase 1
 * Navigation restructure, Today screen, first-run setup, and study path.
 *
 * Navigation: five groups — Today, Learn, Practice, Review, Progress — plus Data (settings).
 * The bottom bar (phones) and left rail (desktop/tablet) both use the same groups.  Every
 * existing route still works; nothing is redirected or removed.
 *
 * Today screen (#/home): one large "Continue" button that resumes the most useful next thing,
 * a 5-minute sprint button, the daily goal ring, a one-line recommendation, and the study
 * path summary.  Shows a setup prompt if the learner has not answered the three setup questions.
 *
 * First-run setup (#/setup): three questions (target certification, IT background, daily time).
 * Skippable, editable later.  Stored in S.ws.setup (new key, travels with export/import).
 *
 * Study path (#/study-path): a numbered list generated from the setup answers, with the
 * current step highlighted.  For "never worked in IT" the path starts with the Foundations track.
 */
const TS = { step: 0 };
function tsData() {
  const d = (S.ws.setup ||= { exam: '', background: '', dailyMinutes: 10, completedAt: 0, skippedAt: 0 });
  if (typeof d.exam !== 'string') d.exam = '';
  if (typeof d.background !== 'string') d.background = '';
  if (typeof d.dailyMinutes !== 'number') d.dailyMinutes = 10;
  if (typeof d.completedAt !== 'number') d.completedAt = 0;
  if (typeof d.skippedAt !== 'number') d.skippedAt = 0;
  return d;
}
function tsDone() { const d = tsData(); return !!(d.completedAt || d.skippedAt); }
function tsExamList() { return Object.keys(EXAM_PROFILES || {}).filter(k => EXAM_PROFILES[k] && EXAM_PROFILES[k].status !== 'retired').sort(); }
function tsExamName(code) { return EXAM_PROFILES[code]?.name || code; }

/* ---------- Study path generation */
function tsStudyPath() {
  const d = tsData(); const exam = d.exam || cwProfile()?.targetExam || '';
  const steps = [];
  if (d.background === 'none') {
    const fAll = typeof lessonsOf === 'function' ? lessonsOf('FOUND').length : 8;
    const fDone = typeof foundationsDone === 'function' ? foundationsDone() : 0;
    steps.push({ id: 'foundations', title: 'Cloud foundations', desc: fAll + ' short lessons on networking, storage, compute and more. ' + fDone + '/' + fAll + ' done.', route: '#/lessons', done: fDone >= fAll, progress: fDone + '/' + fAll });
  }
  const examT = exam ? totals(x => x.exam_code === exam) : { att: 0 };
  steps.push({ id: 'study', title: 'Study by domain', desc: 'Practice questions grouped by exam domain, with explanations.', route: '#/study', done: examT.att >= 20, progress: examT.att ? examT.att + ' answered' : 'Not started' });
  const fcCards = Object.keys(S.ws.flashcards?.cards || {}).length;
  steps.push({ id: 'flashcards', title: 'Flashcards', desc: 'Key-term decks for every certification, with spaced repetition.', route: '#/flashcards', done: fcCards >= 10, progress: fcCards ? fcCards + ' graded' : 'Not started' });
  const coachS = S.progress.sessions.filter(s => s.mode === 'learn' || s.mode === 'drill').length;
  steps.push({ id: 'coach', title: 'Quiz coach', desc: 'Adaptive practice with teach-back and confidence checks.', route: '#/coach', done: coachS >= 3, progress: coachS ? coachS + ' sessions' : 'Not started' });
  const examS = S.progress.sessions.filter(s => s.mode === 'exam').length;
  steps.push({ id: 'exam', title: 'Exam simulation', desc: 'Timed full-length exam to test readiness.', route: '#/exam', done: examS >= 2, progress: examS ? examS + ' sims' : 'Not started' });
  const due = typeof reviewCount === 'function' ? reviewCount() : 0;
  steps.push({ id: 'review', title: 'Review missed items', desc: 'Spaced-repetition review queue for anything you got wrong.', route: '#/retention', done: false, progress: due ? due + ' due now' : 'All clear' });
  const currentIdx = steps.findIndex(s => !s.done);
  return { steps, currentIdx: currentIdx < 0 ? steps.length - 1 : currentIdx, exam };
}

/* ---------- Today screen (Continue target) */
function tsContinueTarget() {
  if (S.runner && !S.runner.finished) return { label: 'Resume session', href: '#/run', why: 'You have a session in progress.' };
  const due = typeof reviewCount === 'function' ? reviewCount() : 0;
  if (due > 0) return { label: 'Review ' + due + ' due card' + (due === 1 ? '' : 's'), href: '#/retention', why: due + ' item' + (due === 1 ? '' : 's') + ' waiting for review.' };
  try {
    const les = typeof nextLessonInfo === 'function' ? nextLessonInfo() : null;
    if (les) return { label: 'Continue: ' + les.title, href: '#/lessons/' + les.id, why: 'Pick up where you left off in ' + (les.exam === 'FOUND' ? 'Cloud foundations' : les.exam) + '.' };
  } catch { /* */ }
  const path = tsStudyPath(); const cur = path.steps[path.currentIdx];
  if (cur) return { label: 'Start: ' + cur.title, href: cur.route, why: 'Your study path recommends this as the next step.' };
  return { label: 'Start studying', href: '#/study', why: 'Answer practice questions grouped by exam domain.' };
}

/* ---------- Today screen view */
VIEWS.home = () => {
  const d = tsData();
  if (!tsDone()) {
    return `<div class="page-head"><div><h1>Welcome to CloudWalker</h1><p class="muted">Answer three quick questions to get a study path that fits you. Takes about 30 seconds.</p></div></div>
    <section class="card" aria-labelledby="h-ts-welcome"><h2 id="h-ts-welcome">Let's set up your study path</h2><p class="muted">You can change any of this later.</p>
    <div class="row" style="margin-top:12px"><button class="btn primary" data-action="ts-start-setup">Start setup</button><button class="btn ghost" data-action="ts-skip-setup">Skip for now</button></div></section>`;
  }
  const cont = tsContinueTarget();
  const h = typeof HB === 'function' ? HB() : null;
  const g = h?.goal || { type: 'cards', value: 20 };
  const st = typeof streakInfo === 'function' ? streakInfo() : { today: { min: 0, cards: 0 }, todayMet: false, streak: 0 };
  const cur = g.type === 'minutes' ? st.today.min : st.today.cards;
  const ringPct = Math.min(1, cur / (g.value || 1));
  const path = tsStudyPath();
  return `<div class="page-head"><div><h1>Today</h1><p class="muted">${esc(cont.why)}</p></div></div>
  <section class="card ts-hero" aria-labelledby="h-ts-continue">
    <h2 id="h-ts-continue" class="sr-only">Continue</h2>
    <a class="btn primary ts-continue-btn" href="${cont.href}">${esc(cont.label)}</a>
    <div class="ts-secondary">
      <a class="btn ts-sprint-btn" href="#/sprint" aria-label="Start a 5-minute sprint"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>5-min sprint</a>
      <div class="ts-goal-mini" role="img" aria-label="Daily goal: ${Math.floor(cur)} of ${g.value} ${g.type === 'minutes' ? 'minutes' : 'cards'}">
        <svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="26" fill="none" stroke="var(--color-divider)" stroke-width="6"/><circle cx="32" cy="32" r="26" fill="none" stroke="var(--color-primary)" stroke-width="6" stroke-linecap="round" stroke-dasharray="${(2 * Math.PI * 26 * ringPct).toFixed(1)} ${(2 * Math.PI * 26).toFixed(1)}" transform="rotate(-90 32 32)"/></svg>
        <span>${Math.floor(cur)}<small>/${g.value}</small></span>
      </div>
    </div>
  </section>
  <section class="card" style="margin-top:16px" aria-labelledby="h-ts-path">
    <div class="card-head"><h2 id="h-ts-path">Your study path</h2><a class="small" href="#/study-path">Full path</a></div>
    <ol class="ts-path-compact">${path.steps.map((s, i) => `<li class="${i === path.currentIdx ? 'current' : s.done ? 'done' : ''}"><span class="ts-n">${s.done ? '✓' : i + 1}</span><a href="${s.route}">${esc(s.title)}</a></li>`).join('')}</ol>
  </section>
  ${(() => { const r = typeof rdSummaryLine === 'function' ? rdSummaryLine() : null; return r ? `<section class="card" style="margin-top:16px" aria-labelledby="h-ts-ready"><div class="card-head"><h2 id="h-ts-ready">Exam readiness</h2><a class="small" href="#/readiness">Open</a></div><p><strong>${esc(r.label)}</strong> for ${esc(r.exam)}: ${r.met} of ${r.total} checks met.</p></section>` : ''; })()}
  <section class="card" style="margin-top:16px" aria-labelledby="h-ts-habits">
    <div class="card-head"><h2 id="h-ts-habits">Daily goal</h2><a class="small" href="#/today">Edit goal</a></div>
    <p class="small">${st.todayMet ? 'Goal met today.' : Math.max(0, Math.ceil(g.value - cur)) + ' ' + (g.type === 'minutes' ? 'minutes' : 'cards') + ' to go.'} Streak: <strong>${st.streak} day${st.streak === 1 ? '' : 's'}</strong>.</p>
  </section>`;
};

/* ---------- First-run setup wizard */
VIEWS.setup = () => {
  if (!TS.step) TS.step = 0;
  const d = tsData();
  const exams = tsExamList();
  const examVal = TS.d?.exam ?? d.exam;
  const bgVal = TS.d?.background ?? d.background;
  const minVal = TS.d?.dailyMinutes ?? d.dailyMinutes;
  const steps = ['Your certification', 'Your background', 'Your daily time'];
  const stepBars = steps.map((s, i) => `<span class="ts-step-dot ${i === TS.step ? 'active' : i < TS.step ? 'done' : ''}">${i + 1}</span>`).join('<span class="ts-step-line"></span>');
  let body = '';
  if (TS.step === 0) {
    body = `<div class="field"><label for="ts-exam">Which certification are you aiming for?</label><select id="ts-exam" data-input="ts-exam-select"><option value="">Choose a certification</option>${exams.map(c => `<option value="${esc(c)}" ${c === examVal ? 'selected' : ''}>${esc(c)} — ${esc(tsExamName(c))}</option>`).join('')}</select></div>
    <p class="small muted" style="margin-top:8px">${exams.length} certifications available across AWS, Google Cloud, Azure and CompTIA.</p>`;
  } else if (TS.step === 1) {
    body = `<fieldset class="ts-radio-group"><legend>Which describes you?</legend>
    ${[['none', 'I have never worked in IT', 'Start with cloud foundations — no prior knowledge needed.'], ['some', 'I know some IT', 'Skip foundations, go straight to exam practice.'], ['it', 'I work in IT already', 'Jump to practice and simulation.']].map(([v, l, desc]) => `<label class="ts-radio ${v === bgVal ? 'selected' : ''}"><input type="radio" name="ts-bg" value="${v}" ${v === bgVal ? 'checked' : ''} data-input="ts-bg-radio"><span><strong>${l}</strong><br><span class="small muted">${desc}</span></span></label>`).join('')}</fieldset>`;
  } else {
    body = `<fieldset class="ts-radio-group"><legend>How much time can you give on a normal day?</legend>
    ${[5, 10, 20, 30].map(v => `<label class="ts-radio ${v === minVal ? 'selected' : ''}"><input type="radio" name="ts-min" value="${v}" ${v === minVal ? 'checked' : ''} data-input="ts-min-radio"><span><strong>${v === 30 ? '30+ minutes' : v + ' minutes'}</strong></span></label>`).join('')}</fieldset>
    <p class="small muted" style="margin-top:8px">You can change this any time. Missing a day never loses anything.</p>`;
  }
  const last = TS.step === 2;
  return `<div class="page-head"><div><h1>Quick setup</h1><p class="muted">Three questions, about 30 seconds. You can change everything later.</p></div></div>
  <section class="card ts-setup" aria-labelledby="h-ts-setup">
    <div class="ts-steps" aria-label="Step ${TS.step + 1} of 3">${stepBars}</div>
    <h2 id="h-ts-setup">${steps[TS.step]}</h2>
    ${body}
    <div class="row" style="margin-top:16px">
      ${TS.step > 0 ? '<button class="btn ghost" data-action="ts-prev">Back</button>' : ''}
      <button class="btn primary" data-action="ts-next">${last ? 'Finish' : 'Next'}</button>
      <button class="btn ghost" data-action="ts-skip">Skip</button>
    </div>
  </section>`;
};

/* ---------- Study path view */
VIEWS['study-path'] = () => {
  const path = tsStudyPath();
  const d = tsData();
  return `<div class="page-head"><div><h1>Study path</h1><p class="muted">${d.exam ? 'For ' + esc(tsExamName(d.exam)) : 'Pick a certification in setup first.'} ${d.background === 'none' ? 'Starting with cloud foundations.' : 'Starting with exam practice.'}</p></div></div>
  <section class="card" aria-labelledby="h-ts-fullpath">
    <div class="card-head"><h2 id="h-ts-fullpath">Your path</h2><button class="btn ghost sm" data-action="ts-edit-setup">Edit setup</button></div>
    <ol class="ts-path-full">${path.steps.map((s, i) => {
      const cls = i === path.currentIdx ? 'current' : s.done ? 'done' : '';
      return `<li class="${cls}"><span class="ts-n ${s.done ? 'check' : ''}">${s.done ? '✓' : i + 1}</span><div class="ts-step-body"><strong>${esc(s.title)}</strong><p class="small muted">${esc(s.desc)}</p><p class="small"><span class="chip ${s.done ? 'ok-chip' : 'muted-chip'}">${esc(s.progress)}</span> <a href="${s.route}">${s.done ? 'Review' : 'Open'}</a></p></div></li>`;
    }).join('')}</ol>
  </section>`;
};

/* ---------- Feature registration */
registerFeature({
  id: 'ts',
  css: `.ts-hero{display:flex;flex-direction:column;gap:16px;padding:24px}
.ts-continue-btn{font-size:1.2rem;padding:18px 24px;min-height:64px;text-align:center}
.ts-secondary{display:flex;align-items:center;gap:12px;flex-wrap:wrap}
.ts-sprint-btn{display:inline-flex;align-items:center;gap:8px;min-height:48px}
.ts-sprint-btn svg{width:18px;height:18px}
.ts-goal-mini{position:relative;width:56px;height:56px;flex:none;display:flex;align-items:center;justify-content:center;margin-left:auto}
.ts-goal-mini svg{position:absolute;inset:0;width:56px;height:56px}
.ts-goal-mini span{font-size:.72rem;font-weight:700;line-height:1}
.ts-goal-mini small{font-size:.6rem;font-weight:500;color:var(--color-text-muted)}
.ts-path-compact{list-style:none;padding:0;margin:0;display:grid;gap:4px}
.ts-path-compact li{display:flex;align-items:center;gap:8px;padding:6px 0;border-bottom:1px solid var(--color-divider)}
.ts-path-compact li:last-child{border-bottom:none}
.ts-path-compact .ts-n{flex:none;width:24px;height:24px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:.75rem;font-weight:700;background:var(--color-surface-2);color:var(--color-text-muted)}
.ts-path-compact li.done .ts-n{background:var(--color-success-bg);color:var(--color-text)}
.ts-path-compact li.current .ts-n{background:var(--color-primary);color:var(--color-on-primary)}
.ts-path-compact li a{color:var(--color-text);text-decoration:none;font-weight:500}
.ts-path-compact li.current a{color:var(--color-primary-ink);font-weight:700}
.ts-path-compact li.done a{text-decoration:line-through;color:var(--color-text-muted)}
.ts-setup{max-width:560px}
.ts-steps{display:flex;align-items:center;gap:4px;margin-bottom:16px}
.ts-step-dot{flex:none;width:28px;height:28px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:.8rem;font-weight:700;background:var(--color-surface-2);color:var(--color-text-muted)}
.ts-step-dot.active{background:var(--color-primary);color:var(--color-on-primary)}
.ts-step-dot.done{background:var(--color-success-bg);color:var(--color-text)}
.ts-step-line{flex:1;height:2px;background:var(--color-divider);min-width:12px}
.ts-radio-group{border:none;padding:0;margin:0}
.ts-radio-group legend{font-weight:600;margin-bottom:8px}
.ts-radio{display:flex;align-items:flex-start;gap:10px;padding:12px;border:1px solid var(--color-divider);border-radius:var(--r-md);margin-bottom:8px;cursor:pointer;min-height:44px}
.ts-radio.selected{border-color:var(--color-primary);background:var(--color-primary-highlight)}
.ts-radio input{flex:none;margin-top:4px}
.ts-radio span{display:block}
.ts-path-full{list-style:none;padding:0;margin:0;display:grid;gap:12px}
.ts-path-full li{display:flex;gap:12px;padding:12px;border:1px solid var(--color-divider);border-radius:var(--r-md)}
.ts-path-full li.current{border-color:var(--color-primary);background:var(--color-primary-highlight)}
.ts-path-full li.done{opacity:.7}
.ts-path-full .ts-n{flex:none;width:28px;height:28px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:.85rem;font-weight:700;background:var(--color-surface-2);color:var(--color-text-muted)}
.ts-path-full .ts-n.check{background:var(--color-success-bg);color:var(--color-text)}
.ts-path-full li.current .ts-n{background:var(--color-primary);color:var(--color-on-primary)}
.ts-step-body strong{display:block;margin-bottom:2px}
.muted-chip{background:var(--color-surface-2);color:var(--color-text-muted)}
@media(max-width:520px){.ts-continue-btn{font-size:1.05rem;padding:16px}.ts-hero{padding:18px}}`,
  onBoot() {
    /* Collect labels from existing NAV before restructure */
    const labelMap = {}; for (const [k, l] of NAV) labelMap[k] = l;
    /* Restructure navigation into 5 groups + Data */
    const newNav = [
      ['home', 'Today', 'Today'],
      ['study', labelMap.study || 'Study', 'Learn'],
      ['lessons', labelMap.lessons || 'Foundations & lessons', 'Learn'],
      ['flashcards', labelMap.flashcards || 'Flashcards', 'Learn'],
      ['glossary', labelMap.glossary || 'Glossary', 'Learn'],
      ['atlas', labelMap.atlas || 'Decision atlas', 'Learn'],
      ['library', labelMap.library || 'Question library', 'Learn'],
      ['content', labelMap.content || 'Content review', 'Learn'],
      ['exams', labelMap.exams || 'All exams', 'Learn'],
      ['coach', labelMap.coach || 'Quiz coach', 'Practice'],
      ['exam', labelMap.exam || 'Exam simulation', 'Practice'],
      ['bootcamp', labelMap.bootcamp || 'Bootcamp', 'Practice'],
      ['lab', labelMap.lab || 'Architecture lab', 'Practice'],
      ['retention', labelMap.retention || 'Review queue', 'Review'],
      ['review', labelMap.review || 'Incorrect & flagged', 'Review'],
      ['dashboard', labelMap.dashboard || 'Overview', 'Progress'],
      ['certify', labelMap.certify || 'Certification overview', 'Progress'],
      ['analytics', labelMap.analytics || 'Analytics', 'Progress'],
      ['today', labelMap.today || 'Today & habits', 'Progress'],
      ['weekly', labelMap.weekly || 'Weekly review', 'Progress'],
      ['path', labelMap.path || 'Certification path', 'Progress'],
      ['plan', labelMap.plan || 'Study plan', 'Progress'],
      ['career', labelMap.career || 'Career command', 'Progress'],
      ['calibration', labelMap.calibration || 'Calibration & outcomes', 'Progress'],
      ['adr', labelMap.adr || 'ADR studio', 'Progress'],
      ['portfolio', labelMap.portfolio || 'Portfolio', 'Progress'],
      ['outputs', labelMap.outputs || 'Career outputs', 'Progress'],
      ['interview', labelMap.interview || 'Interview arena', 'Progress'],
      ['blueprint', labelMap.blueprint || 'AWS blueprints', 'Progress'],
      ['settings', labelMap.settings || 'Settings & data', 'Data'],
      ['install', labelMap.install || 'Install & offline', 'Data'],
      ['packs', labelMap.packs || 'Content updates', 'Data'],
      ['about', labelMap.about || 'About & privacy', 'Data']
    ];
    /* Preserve any routes we missed (from features registered after our list) */
    const known = new Set(newNav.map(([k]) => k));
    /* Each one goes at the end of its own group, so a late feature does not start a second "Practice" or "Progress" section. */
    for (const [k, l, g] of NAV) {
      if (known.has(k)) continue; const grp = g || 'Data'; let at = -1;
      for (let i = newNav.length - 1; i >= 0; i--) if (newNav[i][2] === grp) { at = i + 1; break; }
      if (at < 0) newNav.push([k, l, grp]); else newNav.splice(at, 0, [k, l, grp]);
    }
    NAV.length = 0; NAV.push(...newNav);
    /* Update bottom nav: 5 groups, each linking to its main route */
    BOTTOM.length = 0; BOTTOM.push(['home', 'Today'], ['study', 'Learn'], ['coach', 'Practice'], ['retention', 'Review'], ['analytics', 'Progress']);
    /* Icon for the new home route */
    if (!ICON.home) ICON.home = '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5"/>';
  },
  views: {},
  nav: [],
  actions: {
    'ts-start-setup': () => { TS.step = 0; TS.d = null; go('setup'); },
    'ts-skip-setup': () => { tsData().skippedAt = Date.now(); markDirty(); persistSoon(SAVE_QUICK); go('home'); showStatus('Setup skipped. You can set it up any time from Today.'); },
    'ts-next': () => { if (TS.step < 2) { TS.step++; render(); $('#h-ts-setup')?.focus(); } else { tsFinishSetup(); } },
    'ts-prev': () => { if (TS.step > 0) { TS.step--; render(); $('#h-ts-setup')?.focus(); } },
    'ts-skip': () => { tsData().skippedAt = Date.now(); TS.step = 0; markDirty(); persistSoon(SAVE_QUICK); go('home'); showStatus('Setup skipped. You can change it any time from Today.'); },
    'ts-edit-setup': () => { TS.step = 0; TS.d = { ...tsData() }; go('setup'); },
  },
  inputs: {
    'ts-exam-select': (data, el) => { (TS.d ||= {}).exam = el.value; },
    'ts-bg-radio': (data, el) => { (TS.d ||= {}).background = el.value; render(); },
    'ts-min-radio': (data, el) => { (TS.d ||= {}).dailyMinutes = +el.value; render(); },
  },
  mergeImport(w) {
    const x = w && w.setup; if (!x || typeof x !== 'object') return; const d = tsData();
    if (typeof x.exam === 'string') d.exam = x.exam;
    if (typeof x.background === 'string') d.background = x.background;
    if (typeof x.dailyMinutes === 'number') d.dailyMinutes = x.dailyMinutes;
    if (typeof x.completedAt === 'number' && x.completedAt > (d.completedAt || 0)) d.completedAt = x.completedAt;
  },
});

function tsFinishSetup() {
  const d = tsData(); const t = TS.d || {};
  d.exam = t.exam || d.exam || ''; d.background = t.background || d.background || ''; d.dailyMinutes = t.dailyMinutes || d.dailyMinutes || 10;
  d.completedAt = Date.now(); d.skippedAt = 0; TS.step = 0; TS.d = null;
  try { if (d.exam) { cwProfile().targetExam = d.exam; cwProfile().focusExam = d.exam; } } catch { /* */ }
  try { if (typeof HB === 'function') { HB().goal = { type: 'minutes', value: d.dailyMinutes, updated: Date.now() }; } } catch { /* */ }
  markDirty(); persistSoon(SAVE_QUICK); go('home');
  showStatus('Setup complete. Your study path is ready.');
}
