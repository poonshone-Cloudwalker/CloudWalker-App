/* ================================================================== Console drills (career-switcher phase 5)
 * A simulated, risk-free cloud console. Each drill is a few short steps (forms made from data) in the style of AWS, Google
 * Cloud or Azure, with no real account, no network and no cost. Content: src/content/drills/drills.json (schema and checker:
 * tools/validate-drills.js; authoring notes: src/content/drills/README.md).
 *
 * How a step works: the learner fills the form and presses the button. Strict steps only move on when every field is right;
 * a wrong choice shows a friendly "what would really happen" and nothing is applied. Judgement steps (lenient) accept any
 * choice, warn about it, and the end-of-drill checks mark it so the learner can redo that step. Help has three levels
 * (nudge, hint, show me); help use is recorded, never penalised. A cost meter shows the illustrative monthly cost.
 * Saved data: S.ws.drills = { v, runs: { <id>: { done, last: { t, mistakes, helps, pass, total } } }, active, updated }. */
const DL_STORE = (typeof DRILLS_SEED !== 'undefined' && DRILLS_SEED && Array.isArray(DRILLS_SEED.drills)) ? DRILLS_SEED.drills : [];
const DL_VENDORS = ['AWS', 'Google Cloud', 'Azure'];
const DL = { ui: { vendor: '' } };
function dlData() { const d = (S.ws.drills ||= { v: 1, runs: {}, active: null, updated: 0 }); if (!d.runs || typeof d.runs !== 'object' || Array.isArray(d.runs)) d.runs = {}; return d; }
function dlSave() { dlData().updated = Date.now(); markDirty(); persistSoon(SAVE_QUICK); }
const dlGet = id => DL_STORE.find(d => d.id === id);
const dlDoneCount = () => Object.values(dlData().runs).filter(r => r && r.done > 0).length;
const dlActive = () => { const a = dlData().active; return a && dlGet(a.id) ? a : null; };
const dlOptOf = (f, v) => (f.options || []).find(o => o.v === v);
function dlDefault(f) { return f.type === 'toggle' ? !f.expect : ''; }
function dlVal(a, step, f) { const v = a.vals[step.id] && a.vals[step.id][f.id]; return v === undefined ? dlDefault(f) : v; }
/* Pure: how one submission reads. Returns { unset: [labels], issues: [{ label, why }], ok } */
function dlEval(step, getVal) {
  const unset = [], issues = [];
  for (const f of step.fields) {
    const v = getVal(f);
    if (f.type === 'select') { if (v === '' || v == null) { unset.push(f.label); continue; } const o = dlOptOf(f, v); if (!o) { unset.push(f.label); continue; } if (!o.ok) issues.push({ label: f.label, choice: o.l, why: o.why }); }
    else if (v !== f.expect) issues.push({ label: f.label, choice: v ? 'On' : 'Off', why: f.why });
  }
  return { unset, issues, ok: !unset.length && !issues.length };
}
function dlCost(d, acc) {
  let c = d.baseCost || 0;
  for (const s of d.steps) { const m = acc[s.id]; if (!m) continue; for (const f of s.fields) { const v = m[f.id]; if (f.type === 'select') { const o = dlOptOf(f, v); if (o) c += o.cost || 0; } else if (v === true) c += f.cost || 0; } }
  return Math.max(0, c);
}
function dlChecks(d, acc) { return d.checks.map(c => { const got = acc[c.step] ? acc[c.step][c.field] : undefined; return { ...c, met: got === c.equals }; }); }
function dlStart(id) { const d = dlGet(id); if (!d) return; dlData().active = { id, i: 0, vals: {}, acc: {}, helps: {}, tries: {}, mist: 0, startedAt: Date.now(), phase: 'run', msg: null }; dlSave(); go('drills', id); }
function dlFinish(a) {
  const d = dlGet(a.id); const cs = dlChecks(d, a.acc); const rec = (dlData().runs[a.id] ||= { done: 0, last: null });
  rec.done++; rec.last = { t: Date.now(), mistakes: a.mist, helps: Object.values(a.helps).filter(x => x > 0).length, pass: cs.filter(c => c.met).length, total: cs.length };
  a.phase = 'done'; a.msg = null; dlSave();
}

/* ---------- Views */
const dlBanner = (cost, id) => `<div class="dl-banner" role="note"><strong>Practice mode:</strong> nothing here is real. No cloud account is used and nothing can be charged.${cost === null ? '' : ` <span class="dl-cost" id="dl-cost">In a real account this would cost about <strong>$${cost}</strong> a month (illustrative).</span>`}${id ? ` <button class="btn sm ghost" data-action="drills-reset" data-id="${esc(id)}">Reset drill</button>` : ''}</div>`;
function dlListView() {
  const v = DL.ui.vendor; const list = DL_STORE.filter(d => !v || d.vendor === v); const runs = dlData().runs; const act = dlActive();
  return `<div class="page-head"><div><h1>Console drills</h1><p class="muted">Short, safe practice in a simulated cloud console. Each takes 8 to 10 minutes, and nothing real can be changed or charged.</p></div></div>
  ${dlBanner(null)}
  ${act ? `<section class="card" style="margin-bottom:16px" aria-labelledby="h-dl-act"><h2 id="h-dl-act">Drill in progress</h2><p>${esc(dlGet(act.id).title)}</p><a class="btn primary" href="#/drills/${esc(act.id)}">Resume</a></section>` : ''}
  <div class="row" role="group" aria-label="Cloud" style="gap:8px;flex-wrap:wrap;margin:12px 0">${['', ...DL_VENDORS].map(x => `<button type="button" class="chip ${x === v ? 'strong' : ''}" data-action="drills-vendor" data-v="${esc(x)}" aria-pressed="${x === v}">${x || 'All clouds'}</button>`).join('')}</div>
  <div class="dl-grid">${list.map(d => { const r = runs[d.id]; return `<article class="card dl-card" data-vendor="${esc(d.vendor)}" aria-labelledby="dl-t-${esc(d.id)}"><p class="small muted" style="margin:0">${esc(d.vendor)} · ${esc(d.topic)} · ${d.minutes} min</p><h2 id="dl-t-${esc(d.id)}" style="font-size:1.1rem;margin:4px 0">${esc(d.title)}</h2><p class="small">${esc(d.goal)}</p>
    <div class="row" style="margin-top:8px;gap:10px;align-items:center"><a class="btn primary sm" href="#/drills/${esc(d.id)}">${r && r.done ? 'Do it again' : 'Start'}</a>${r && r.done ? `<span class="chip fc-st-known">Done${r.done > 1 ? ' ' + r.done + ' times' : ''}</span>` : '<span class="small muted">Not started</span>'}</div></article>`; }).join('')}</div>`;
}
function dlPreview(d) {
  return `<div class="run-head"><a class="btn sm ghost" href="#/drills">← All drills</a></div><div class="page-head"><div><h1>${esc(d.title)}</h1><p class="muted">${esc(d.vendor)} · ${esc(d.topic)} · about ${d.minutes} minutes</p></div></div>${dlBanner(null)}
  <section class="card" aria-labelledby="h-dl-p"><h2 id="h-dl-p">What you will do</h2><p>${esc(d.goal)}</p><p class="small muted">${esc(d.why)}</p>
    <ol class="dl-steplist">${d.steps.map(s => `<li>${esc(s.title)}</li>`).join('')}</ol>
    <p class="small muted">Relevant to: ${d.exams.map(esc).join(', ')}. You can ask for help at any step, and you can reset at any time.</p>
    <div class="row" style="margin-top:12px"><button class="btn primary" data-action="drills-start" data-id="${esc(d.id)}">Start drill</button></div></section>`;
}
function dlRun(d, a) {
  const s = d.steps[a.i]; const cost = dlCost(d, a.acc); const lvl = a.helps[s.id] || 0;
  const field = f => {
    const v = dlVal(a, s, f); const id = `dl-f-${s.id}-${f.id}`;
    return f.type === 'toggle'
      ? `<div class="dl-field"><label class="dl-toggle" for="${id}"><input type="checkbox" id="${id}" data-input="drills-val" data-step="${s.id}" data-field="${f.id}" data-type="toggle" ${v ? 'checked' : ''}> <span>${esc(f.label)}</span></label>${f.help ? `<p class="small muted">${esc(f.help)}</p>` : ''}</div>`
      : `<div class="dl-field"><label for="${id}">${esc(f.label)}</label><select id="${id}" data-input="drills-val" data-step="${s.id}" data-field="${f.id}" data-type="select"><option value="">Choose…</option>${f.options.map(o => `<option value="${esc(o.v)}" ${v === o.v ? 'selected' : ''}>${esc(o.l)}</option>`).join('')}</select></div>`;
  };
  const m = a.msg; let msg = '';
  if (m) msg = `<div class="dl-msg ${m.kind}" id="dl-msg" role="status" tabindex="-1"><strong>${esc(m.title)}</strong>${m.items.map(x => `<p>${x}</p>`).join('')}</div>`;
  const helpBtn = lvl >= 3 ? '' : `<button class="btn ghost" data-action="drills-help">${['Give me a nudge', 'Show a hint', 'Show me'][lvl]}</button>`;
  const helpTxt = lvl >= 1 ? `<div class="dl-help"><p><strong>Nudge:</strong> ${esc(s.nudge)}</p>${lvl >= 2 ? `<p><strong>Hint:</strong> ${esc(s.hint)}</p>` : ''}${lvl >= 3 ? '<p><strong>Filled in for you.</strong> Check the answers and press the button. Using help is fine and is only noted.</p>' : ''}</div>` : '';
  return `<div class="run-head"><a class="btn sm ghost" href="#/drills">← All drills</a><span class="spacer"></span><span class="chip" id="dl-pos">Step ${a.i + 1} of ${d.steps.length}</span></div>
  ${dlBanner(cost, d.id)}
  <div class="dl-layout"><ol class="dl-steps" aria-label="Steps">${d.steps.map((x, i) => `<li class="${i < a.i ? 'done' : i === a.i ? 'cur' : ''}"${i === a.i ? ' aria-current="step"' : ''}><span>${i < a.i ? '✓ ' : ''}${esc(x.title)}</span></li>`).join('')}</ol>
  <section class="dl-console" data-vendor="${esc(d.vendor)}" aria-labelledby="dl-title"><div class="dl-crumb">${esc(s.screen)}</div><h2 id="dl-title" tabindex="-1">${esc(s.title)}</h2><p>${esc(s.instruction)}</p>
    <div class="dl-form">${s.fields.map(field).join('')}</div>
    <div class="row" style="margin-top:12px;gap:10px;flex-wrap:wrap"><button class="btn primary" id="dl-submit" data-action="drills-submit">${esc(s.submit)}</button>${helpBtn}</div>${helpTxt}${msg}</section></div>`;
}
function dlDone(d, a) {
  const cs = dlChecks(d, a.acc); const bad = cs.filter(c => !c.met); const helps = Object.values(a.helps).filter(x => x > 0).length; const idx = DL_STORE.findIndex(x => x.id === d.id); const next = DL_STORE[idx + 1] || DL_STORE[0];
  return `<div class="run-head"><a class="btn sm ghost" href="#/drills">← All drills</a></div><div class="page-head"><div><h1>Drill complete</h1><p class="muted">${esc(d.title)}</p></div></div>${dlBanner(dlCost(d, a.acc), d.id)}
  <section class="card" aria-labelledby="h-dl-r"><h2 id="h-dl-r" tabindex="-1">${bad.length ? `${cs.length - bad.length} of ${cs.length} checks passed. One more look will make it solid.` : `All ${cs.length} checks passed. Well done.`}</h2>
    <p class="small muted" id="dl-stats">${a.mist ? `${a.mist} wrong attempt${a.mist === 1 ? '' : 's'}, which is normal while learning. ` : 'No wrong attempts. '}${helps ? `You used help on ${helps} step${helps === 1 ? '' : 's'}.` : 'You used no help.'}</p>
    <ul class="dl-checks">${cs.map(c => `<li class="${c.met ? 'ok' : 'bad'}"><span aria-hidden="true">${c.met ? '✓' : '✗'}</span> <div><strong>${esc(c.label)}</strong> <span class="sr-only">${c.met ? '(passed)' : '(needs another look)'}</span><p class="small" style="margin:2px 0 0">${esc(c.met ? c.pass : c.fail)}</p>${c.met ? '' : `<button class="btn sm" data-action="drills-redo" data-step="${esc(c.step)}">Redo that step</button>`}</div></li>`).join('')}</ul>
    <h3 style="margin:14px 0 4px;font-size:1rem">What this teaches</h3><p class="small">${esc(d.why)}</p><p class="small muted">${esc(d.costNote)}</p>
    <h3 style="margin:14px 0 4px;font-size:1rem">Official documentation</h3><ul class="fc-list">${d.docLinks.map(l => `<li><a href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">${esc(l.title)}</a></li>`).join('')}</ul>
    <div class="row" style="margin-top:14px;gap:10px;flex-wrap:wrap"><a class="btn primary" href="#/drills/${esc(next.id)}">Next drill: ${esc(next.title)}</a><button class="btn" data-action="drills-reset" data-id="${esc(d.id)}">Do this one again</button><a class="btn ghost" href="#/readiness">See my readiness</a></div></section>`;
}
registerFeature({
  id: 'drills',
  css: `.dl-banner{border:1px solid var(--color-divider);background:var(--color-surface-2);border-radius:var(--r-md);padding:10px 14px;margin:8px 0 14px;display:flex;gap:6px 14px;flex-wrap:wrap;align-items:center}.dl-cost strong{font-variant-numeric:tabular-nums}
.dl-grid{display:grid;gap:14px;grid-template-columns:repeat(auto-fill,minmax(260px,1fr))}.dl-card{border-top:4px solid var(--color-divider)}.dl-card[data-vendor="AWS"]{border-top-color:#9a5b00}.dl-card[data-vendor="Google Cloud"]{border-top-color:#1a56b8}.dl-card[data-vendor="Azure"]{border-top-color:#0b6a9a}
.dl-layout{display:grid;gap:16px;grid-template-columns:minmax(150px,220px) 1fr}.dl-steps,.dl-steplist{margin:0;padding-left:20px;display:grid;gap:6px}.dl-steps li.cur{font-weight:700}.dl-steps li.done{color:var(--color-text-muted)}
.dl-console{border:1px solid var(--color-divider);border-top:6px solid var(--color-divider);border-radius:var(--r-md);padding:16px;background:var(--color-surface)}.dl-console[data-vendor="AWS"]{border-top-color:#9a5b00}.dl-console[data-vendor="Google Cloud"]{border-top-color:#1a56b8}.dl-console[data-vendor="Azure"]{border-top-color:#0b6a9a}
.dl-crumb{font-size:.8rem;color:var(--color-text-muted);margin-bottom:6px}.dl-field{margin:12px 0}.dl-field label{display:block;font-weight:600;margin-bottom:4px}.dl-field select{min-height:44px;max-width:100%;width:100%}.dl-toggle{display:flex!important;gap:10px;align-items:center;min-height:44px;cursor:pointer}.dl-toggle input{width:22px;height:22px}
.dl-help,.dl-msg{margin-top:12px;padding:10px 12px;border-radius:var(--r-md);background:var(--color-surface-2)}.dl-msg.warn{border-left:4px solid var(--color-warning,#b8860b)}.dl-msg.bad{border-left:4px solid var(--color-error)}.dl-msg.good{border-left:4px solid var(--color-success)}.dl-msg p{margin:6px 0 0}
.dl-checks{list-style:none;padding:0;margin:10px 0;display:grid;gap:10px}.dl-checks li{display:flex;gap:10px}.dl-checks li.ok>span{color:var(--color-success)}.dl-checks li.bad>span{color:var(--color-error)}
@media(max-width:700px){.dl-layout{grid-template-columns:1fr}.dl-steps{display:flex;flex-wrap:wrap;gap:4px 14px;list-style:none;padding:0}}`,
  views: { drills: arg => { if (!arg) return dlListView(); const d = dlGet(arg); if (!d) return `<div class="page-head"><div><h1>Console drills</h1></div></div>${emptyState('That drill was not found', 'It may have been removed. Choose another.', '<a class="btn primary" href="#/drills">All drills</a>')}`; const a = dlActive(); if (a && a.id === arg) return a.phase === 'done' ? dlDone(d, a) : dlRun(d, a); return dlPreview(d); } },
  nav: [{ route: 'drills', label: 'Console drills', group: 'Practice', after: 'sprint', icon: '<rect x="3" y="4" width="18" height="14" rx="2"/><path d="M7 9l3 3-3 3M13 15h4"/>' }],
  actions: {
    'drills-vendor': data => { DL.ui.vendor = data.v; render(); $(`[data-action="drills-vendor"][data-v="${CSS.escape(data.v)}"]`)?.focus(); },
    'drills-start': data => dlStart(data.id),
    'drills-reset': data => { dlStart(data.id); showStatus('Drill reset. Nothing was real, so nothing was lost.'); },
    'drills-help': () => {
      const a = dlActive(); if (!a) return; const d = dlGet(a.id); const s = d.steps[a.i]; const l = Math.min(3, (a.helps[s.id] || 0) + 1); a.helps[s.id] = l;
      if (l === 3) { const m = (a.vals[s.id] ||= {}); for (const f of s.fields) m[f.id] = f.type === 'toggle' ? f.expect : (f.options.find(o => o.ok) || {}).v; }
      dlSave(); render(); $(l === 3 ? '#dl-submit' : '[data-action="drills-help"]')?.focus();
    },
    'drills-submit': () => {
      const a = dlActive(); if (!a || a.phase !== 'run') return; const d = dlGet(a.id); const s = d.steps[a.i]; const r = dlEval(s, f => dlVal(a, s, f));
      if (r.unset.length) { a.msg = { kind: 'warn', title: 'Choose an option first', items: [esc('Still to choose: ' + r.unset.join(', ') + '.')] }; render(); $('#dl-msg')?.focus(); return; }
      const warn = r.issues.map(x => `<strong>${esc(x.label)}: ${esc(x.choice)}.</strong> ${esc(x.why)}`);
      if (!r.ok && !s.lenient) { a.mist++; a.tries[s.id] = (a.tries[s.id] || 0) + 1; a.msg = { kind: 'bad', title: 'That would not work out well in a real account. Nothing was changed.', items: warn }; dlSave(); render(); $('#dl-msg')?.focus(); return; }
      const m = (a.acc[s.id] = {}); for (const f of s.fields) m[f.id] = dlVal(a, s, f);
      const last = a.i >= d.steps.length - 1 || d.steps.every(x => a.acc[x.id]); if (!last) a.i++;
      a.msg = r.ok ? { kind: 'good', title: 'Done. ' + (last ? '' : 'On to the next step.'), items: [esc(s.explain)] } : { kind: 'warn', title: 'Accepted, but look at this.', items: [...warn, esc(s.explain), 'The final checks will show whether this needs another look.'] };
      if (last) return dlFinish(a), render();
      dlSave(); render(); $('#dl-msg')?.focus();
    },
    'drills-redo': data => { const a = dlActive(); if (!a) return; const d = dlGet(a.id); const i = d.steps.findIndex(s => s.id === data.step); if (i < 0) return; a.i = i; a.phase = 'run'; delete a.vals[data.step]; delete a.acc[data.step]; a.msg = null; dlSave(); render(); $('#dl-title')?.focus(); },
  },
  inputs: { 'drills-val': (data, el) => { const a = dlActive(); if (!a) return; const m = (a.vals[el.dataset.step] ||= {}); m[el.dataset.field] = el.dataset.type === 'toggle' ? el.checked : el.value; dlSave(); } },
  mergeImport(w) {
    const x = w && w.drills; if (!x || typeof x !== 'object' || !x.runs || typeof x.runs !== 'object') return; const d = dlData();
    for (const [id, r] of Object.entries(x.runs)) { if (!dlGet(id) || !r || !Number.isFinite(r.done)) continue; const c = d.runs[id]; if (!c || r.done > c.done) d.runs[id] = { done: r.done, last: r.last && typeof r.last === 'object' ? r.last : null }; }
  },
  onBoot() { const a = dlData().active; if (a && (!dlGet(a.id) || !a.vals || !a.acc)) dlData().active = null; },
});
