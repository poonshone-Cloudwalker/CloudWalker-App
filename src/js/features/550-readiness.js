/* ================================================================== Honest readiness (career-switcher phase 3)
 * Progress > Exam readiness (#/readiness): per-domain bars, an "Exam-Ready" checklist with visible rules, a three-state
 * verdict and the top three next actions. It never shows a percentage without enough evidence behind it.
 *
 * Rules (all editable on the page; real pass marks are not published for most exams, so this is a guide, not a guarantee):
 *   - sim:   each of the last two full simulations at or above this percentage (default 80)
 *   - dom:   no domain below this percentage (default 70), using the latest answer to each question you have tried
 *   - fresh: at least this share of the latest simulation's questions were new to you (default 70)
 *   - drills: at least this many console drills or troubleshooting scenarios completed (default 3)
 * A domain shows a score only after RD_MIN_ANSWERS answers on at least RD_MIN_DAYS different days.
 * Saved data: S.ws.ready = { v, thr: { sim, dom, fresh, drills }, voucher: { price, currency }, updated }.
 * rdCompute() is pure (data in, verdict out) so it can be tested without a browser. */
const RD_MIN_ANSWERS = 20, RD_MIN_DAYS = 2;
const RD_DEFAULT = { sim: 80, dom: 70, fresh: 70, drills: 3 };
function rdData() {
  const d = (S.ws.ready ||= { v: 1, thr: { ...RD_DEFAULT }, voucher: { price: '', currency: '$' }, updated: 0 });
  if (!d.thr || typeof d.thr !== 'object') d.thr = { ...RD_DEFAULT };
  for (const [k, v] of Object.entries(RD_DEFAULT)) if (!Number.isFinite(d.thr[k])) d.thr[k] = v;
  if (!d.voucher || typeof d.voucher !== 'object') d.voucher = { price: '', currency: '$' };
  if (typeof d.voucher.price !== 'string') d.voucher.price = String(d.voucher.price ?? ''); if (typeof d.voucher.currency !== 'string') d.voucher.currency = '$';
  return d;
}
/* Pure: { domains:[{name,weight,answers,days,latest:[bool]}], sims:[{pct,minDom,fresh}], drills, due, thr } -> verdict. */
function rdCompute(inp) {
  const thr = inp.thr; const doms = inp.domains.map(d => {
    const enough = d.answers >= RD_MIN_ANSWERS && d.days >= RD_MIN_DAYS; const n = d.latest.length;
    return { name: d.name, weight: d.weight, answers: d.answers, days: d.days, enough, score: enough && n ? Math.round(d.latest.filter(Boolean).length / n * 100) : null, n };
  });
  const sims = inp.sims.slice(-2); const lastSim = sims[sims.length - 1];
  const checks = [
    { id: 'sim', label: `Your last two full simulations are each ${thr.sim}% or higher`, met: sims.length >= 2 && sims.every(s => s.pct >= thr.sim), detail: !sims.length ? 'No full simulation yet.' : sims.length < 2 ? `Only one full simulation so far (${Math.round(sims[0].pct)}%).` : `Latest two: ${sims.map(s => Math.round(s.pct) + '%').join(' and ')}.` },
    { id: 'dom', label: `No domain is below ${thr.dom}%`, met: doms.length > 0 && doms.every(d => d.enough && d.score >= thr.dom), detail: (() => { const lack = doms.filter(d => !d.enough).length; const low = doms.filter(d => d.enough && d.score < thr.dom); return lack ? `${lack} domain${lack === 1 ? '' : 's'} without enough practice yet.` : low.length ? `${low.length} below ${thr.dom}%: ${low.map(d => d.name.replace(/^\d+\.\s*/, '')).join(', ')}.` : 'Every domain is at or above the line.'; })() },
    { id: 'fresh', label: `At least ${thr.fresh}% of the latest simulation was new to you`, met: !!lastSim && lastSim.fresh >= thr.fresh, detail: lastSim ? `${Math.round(lastSim.fresh)}% of the latest simulation's questions were new.` : 'No full simulation yet.' },
    { id: 'drills', label: `${thr.drills} hands-on drills or troubleshooting scenarios completed`, met: inp.drills >= thr.drills, detail: `${inp.drills} completed so far.` }
  ];
  const met = checks.filter(c => c.met).length;
  const evidence = doms.some(d => d.enough) || sims.length > 0;
  const verdict = met === checks.length ? 'ready' : evidence && (met >= 2 || (lastSim && lastSim.pct >= thr.sim - 10)) ? 'almost' : 'building';
  const actions = [];
  const lowest = doms.filter(d => d.enough && d.score < thr.dom).sort((a, b) => a.score - b.score)[0];
  if (lowest) actions.push({ text: `Practise ${lowest.name.replace(/^\d+\.\s*/, '')}: it is your lowest domain at ${lowest.score}%.`, href: '#/coach' });
  const thin = doms.filter(d => !d.enough)[0];
  if (thin) actions.push({ text: `Answer more ${thin.name.replace(/^\d+\.\s*/, '')} questions on at least ${RD_MIN_DAYS} different days so the score means something.`, href: '#/study' });
  if (inp.due > 0) actions.push({ text: `Clear your review queue (${inp.due} waiting).`, href: '#/retention' });
  if (sims.length < 2) actions.push({ text: sims.length ? 'Take a second full simulation.' : 'Take a full simulation to see where you really stand.', href: '#/exam' });
  else if (lastSim && lastSim.fresh < thr.fresh) actions.push({ text: 'Take another simulation with "Fresh questions only" turned on.', href: '#/exam' });
  if (inp.drills < thr.drills) actions.push({ text: 'Do a hands-on drill or troubleshooting scenario.', href: inp.practiceHref || '#/study' });
  if (sims.length >= 2 && sims.some(s => s.pct < thr.sim)) actions.push({ text: `Review the questions you missed in simulations to move past ${thr.sim}%.`, href: '#/review' });
  return { doms, checks, met, verdict, actions: actions.slice(0, 3) };
}
function rdExam() { const u = RD.exam; const codes = rdExams(); if (u && codes.includes(u)) return u; const t = (tsData().exam) || cwProfile()?.targetExam || ''; return codes.includes(t) ? t : (codes[0] || ''); }
const rdExams = () => S.exams.filter(e => examQs(e.code).length).map(e => e.code);
let RD = { exam: '' };
function rdInputs(code) {
  const meta = examMetaFor(code) || {}; const w = meta.domain_weights || {}; const qs = examQs(code); const byD = new Map();
  for (const q of qs) { const r = byD.get(q.domain) || { ids: [] }; r.ids.push(q.id); byD.set(q.domain, r); }
  const domains = domainsOf(code).map(name => {
    const ids = (byD.get(name) || { ids: [] }).ids; let answers = 0; const days = new Set(); const latest = [];
    for (const id of ids) { const arr = S.progress.answers[id]; if (!arr || !arr.length) continue; answers += arr.length; for (const a of arr) days.add(new Date(a.t).toDateString()); latest.push(!!arr[arr.length - 1].correct); }
    return { name, weight: w[parseInt(name, 10)] || 0, answers, days: days.size, latest };
  });
  const sims = S.progress.sessions.filter(s => s.mode === 'exam' && s.examCode === code && s.sim && s.total).sort((a, b) => a.ended - b.ended)
    .map(s => ({ pct: s.correct / s.total * 100, fresh: s.total ? 100 - (s.seenBefore || 0) / s.total * 100 : 0 }));
  const drills = (typeof dlDoneCount === 'function' ? dlDoneCount() : 0) + (typeof tsDoneCount === 'function' ? tsDoneCount() : 0);
  const practiceHref = typeof VIEWS !== 'undefined' && VIEWS.drills ? '#/drills' : '#/study';
  return { domains, sims, drills, due: typeof reviewCount === 'function' ? reviewCount() : 0, thr: rdData().thr, practiceHref };
}
const rdLabel = { ready: 'Ready to book', almost: 'Almost there', building: 'Keep building' };
const rdWhy = { ready: 'You meet every check below. Book the exam when your schedule allows.', almost: 'You are close. The actions below are the quickest way to close the gap.', building: 'There is still a way to go, and that is normal. Follow the actions below one at a time.' };
function rdSummaryLine() { const c = rdExam(); if (!c) return null; const r = rdCompute(rdInputs(c)); return { exam: c, verdict: r.verdict, label: rdLabel[r.verdict], met: r.met, total: r.checks.length }; }

VIEWS.readiness = () => {
  const codes = rdExams();
  if (!codes.length) return `<div class="page-head"><div><h1>Exam readiness</h1></div></div>${emptyState('No questions yet', 'Add a question bank or import a content pack to see your readiness.', '<a class="btn primary" href="#/packs">Open content updates</a>')}`;
  const code = rdExam(); const r = rdCompute(rdInputs(code)); const d = rdData(); const th = d.thr; const name = examMetaFor(code)?.name || code;
  const price = d.voucher.price.trim(); const need = r.checks.filter(c => !c.met);
  return `<div class="page-head"><div><h1>Exam readiness</h1><p class="muted">A guide, not a guarantee. Real pass marks are not published for most exams.</p></div></div>
  <div class="row" role="group" aria-label="Certification" style="gap:8px;flex-wrap:wrap;margin-bottom:12px">${codes.map(c => `<button type="button" class="chip ${c === code ? 'strong' : ''}" data-action="ready-exam" data-exam="${esc(c)}" aria-pressed="${c === code}">${esc(c)}</button>`).join('')}</div>
  <section class="card rd-verdict rd-${r.verdict}" aria-labelledby="h-rd-v"><p class="small muted" style="margin:0">${esc(name)}</p><h2 id="h-rd-v" style="margin:2px 0 6px">${esc(rdLabel[r.verdict])}</h2><p>${esc(rdWhy[r.verdict])}</p><p class="small muted" style="margin:6px 0 0">${r.met} of ${r.checks.length} checks met.</p></section>
  <section class="card" style="margin-top:16px" aria-labelledby="h-rd-a"><h2 id="h-rd-a">Your next three actions</h2>
    ${r.actions.length ? `<ol class="rd-actions">${r.actions.map(a => `<li><a href="${a.href}">${esc(a.text)}</a></li>`).join('')}</ol>` : '<p>Nothing is holding you back right now. Keep a light review going until your exam day.</p>'}</section>
  <section class="card" style="margin-top:16px" aria-labelledby="h-rd-c"><h2 id="h-rd-c">Exam-Ready checklist</h2>
    <ul class="rd-checks">${r.checks.map(c => `<li class="${c.met ? 'met' : ''}"><span class="rd-mark" aria-hidden="true">${c.met ? '✓' : '○'}</span><div><strong>${esc(c.label)}</strong><span class="sr-only">${c.met ? ' (met)' : ' (not met yet)'}</span><p class="small muted" style="margin:2px 0 0">${esc(c.detail)}</p></div></li>`).join('')}</ul></section>
  <section class="card" style="margin-top:16px" aria-labelledby="h-rd-d"><h2 id="h-rd-d">By domain</h2>
    <p class="small muted">A score appears once a domain has ${RD_MIN_ANSWERS} answers on at least ${RD_MIN_DAYS} different days. It uses your latest answer to each question you have tried.</p>
    <ul class="rd-doms">${r.doms.map(x => `<li><div class="rd-dhead"><strong>${esc(x.name)}</strong>${x.weight ? `<span class="chip">${x.weight}% of exam</span>` : ''}</div>
      ${x.enough ? `<div class="bar" role="img" aria-label="${esc(x.name)}: ${x.score}%"><i style="width:${x.score}%"></i></div><p class="small" style="margin:2px 0 0"><strong>${x.score}%</strong> from ${x.n} question${x.n === 1 ? '' : 's'}${x.score < th.dom ? ` · below your ${th.dom}% line` : ''}</p>`
        : `<p class="small muted" style="margin:2px 0 0">Not enough practice yet (${x.answers} of ${RD_MIN_ANSWERS} answers, ${x.days} of ${RD_MIN_DAYS} days).</p>`}</li>`).join('')}</ul></section>
  <section class="card" style="margin-top:16px" aria-labelledby="h-rd-b"><h2 id="h-rd-b">Book the exam when…</h2>
    ${need.length ? `<ul class="rd-when">${need.map(c => `<li>${esc(c.label)}</li>`).join('')}</ul>` : '<p>You meet every check, so booking is a reasonable next step.</p>'}
    <p class="small" style="margin-top:8px">${price ? `Your exam voucher: <strong>${esc(d.voucher.currency)}${esc(price)}</strong>. ` : ''}<label class="small muted" for="rd-price">Voucher price (optional)</label> <input id="rd-price" class="rd-in" inputmode="decimal" value="${esc(price)}" data-input="ready-price" placeholder="e.g. 125" aria-describedby="rd-price-h"><span class="small muted" id="rd-price-h"> Only stored on this device.</span></p></section>
  <details class="card" style="margin-top:16px"><summary><strong>Change the rules</strong></summary>
    <p class="small muted" style="margin-top:8px">These are study targets you set for yourself. Higher is safer.</p>
    <div class="rd-rules">${[['sim', 'Last two full simulations at or above (%)', 50, 100], ['dom', 'No domain below (%)', 40, 100], ['fresh', 'Latest simulation new to you, at least (%)', 0, 100], ['drills', 'Hands-on drills or scenarios completed', 0, 50]].map(([k, l, lo, hi]) => `<label class="field"><span class="small">${l}</span><input type="number" min="${lo}" max="${hi}" value="${th[k]}" data-input="ready-thr" data-k="${k}" inputmode="numeric" aria-label="${esc(l)}"></label>`).join('')}</div>
    <button class="btn ghost sm" data-action="ready-reset" style="margin-top:8px">Reset to the defaults</button></details>`;
};
registerFeature({
  id: 'ready',
  css: `.rd-verdict{border-left:6px solid var(--color-divider)}.rd-ready{border-left-color:var(--color-success)}.rd-almost{border-left-color:var(--color-primary)}.rd-building{border-left-color:var(--color-warning,#b8860b)}
.rd-actions{margin:6px 0 0;padding-left:20px;display:grid;gap:8px}.rd-actions a{font-weight:600}.rd-checks,.rd-doms,.rd-when{list-style:none;padding:0;margin:8px 0;display:grid;gap:10px}.rd-when{list-style:disc;padding-left:20px}
.rd-checks li{display:flex;gap:10px}.rd-mark{flex:none;width:24px;height:24px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:var(--color-surface-2);font-weight:700}.rd-checks li.met .rd-mark{background:var(--color-success-bg)}
.rd-dhead{display:flex;gap:8px;align-items:center;justify-content:space-between;flex-wrap:wrap}.rd-in{width:7em;min-height:44px}.rd-rules{display:grid;gap:10px;grid-template-columns:repeat(auto-fit,minmax(220px,1fr))}`,
  views: {},
  nav: [{ route: 'readiness', label: 'Exam readiness', group: 'Progress', after: 'dashboard', icon: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>' }],
  actions: {
    'ready-exam': data => { RD.exam = data.exam; render(); $(`[data-action="ready-exam"][data-exam="${CSS.escape(data.exam)}"]`)?.focus(); },
    'ready-reset': () => { const d = rdData(); d.thr = { ...RD_DEFAULT }; d.updated = Date.now(); markDirty(); persistSoon(SAVE_QUICK); render(); showStatus('Rules reset to the defaults.'); },
  },
  inputs: {
    'ready-thr': (data, el) => { const k = el.dataset.k; if (!(k in RD_DEFAULT)) return; const v = Math.max(+el.min, Math.min(+el.max, Math.round(+el.value))); if (!Number.isFinite(v)) return; const d = rdData(); d.thr[k] = v; d.updated = Date.now(); markDirty(); persistSoon(SAVE_QUICK); },
    'ready-price': (data, el) => { const d = rdData(); d.voucher.price = el.value.replace(/[^0-9.,]/g, '').slice(0, 10); d.updated = Date.now(); markDirty(); persistSoon(SAVE_QUICK); },
  },
  mergeImport(w) {
    const x = w && w.ready; if (!x || typeof x !== 'object') return; const d = rdData(); if ((x.updated || 0) <= (d.updated || 0)) return;
    if (x.thr && typeof x.thr === 'object') for (const k of Object.keys(RD_DEFAULT)) if (Number.isFinite(x.thr[k])) d.thr[k] = x.thr[k];
    if (x.voucher && typeof x.voucher === 'object') { if (typeof x.voucher.price === 'string') d.voucher.price = x.voucher.price.slice(0, 10); if (typeof x.voucher.currency === 'string') d.voucher.currency = x.voucher.currency.slice(0, 3); }
    d.updated = x.updated;
  },
});
