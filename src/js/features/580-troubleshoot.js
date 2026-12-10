/* ================================================================== Break-fix troubleshooting (career-switcher phase 6)
 * A support-ticket simulator. The learner reads a ticket, investigates by choosing which checks to run (each reveals
 * simulated evidence), names the root cause, picks the fix, and reads a short post-incident note. Interview mode asks them to
 * explain their steps before the fix is revealed, with a model answer to compare against (self-check, not graded).
 * Content: src/content/troubleshooting/scenarios.json (checker: tools/validate-troubleshooting.js). Each scenario has several
 * variants with different root causes, so repeating it does not give away the answer. Nothing real is touched.
 * Saved data: S.ws.tshoot = { v, runs: { <id>: { done, last } }, interview, active, updated }. */
const TB_STORE = (typeof TROUBLESHOOT_SEED !== 'undefined' && TROUBLESHOOT_SEED && Array.isArray(TROUBLESHOOT_SEED.scenarios)) ? TROUBLESHOOT_SEED.scenarios : [];
const TB = { ui: { vendor: '' } };
function tbData() { const d = (S.ws.tshoot ||= { v: 1, runs: {}, interview: false, active: null, updated: 0 }); if (!d.runs || typeof d.runs !== 'object' || Array.isArray(d.runs)) d.runs = {}; if (typeof d.interview !== 'boolean') d.interview = false; return d; }
function tbSave() { tbData().updated = Date.now(); markDirty(); persistSoon(SAVE_QUICK); }
const tbGet = id => TB_STORE.find(s => s.id === id);
const tbDoneCount = () => Object.values(tbData().runs).filter(r => r && r.done > 0).length;
const tbActive = () => { const a = tbData().active; return a && tbGet(a.id) && tbGet(a.id).variants.some(v => v.id === a.variant) ? a : null; };
const tbVar = (s, a) => s.variants.find(v => v.id === a.variant);
function tbPickVariant(s) { const last = (tbData().runs[s.id] || {}).lastVariant; const pool = s.variants.filter(v => v.id !== last); const list = pool.length ? pool : s.variants; return list[Math.floor(Math.random() * list.length)].id; }
function tbStart(id) { const s = tbGet(id); if (!s) return; tbData().active = { id, variant: tbPickVariant(s), phase: 'investigate', opened: [], mist: 0, msg: null, answer: '', model: false, startedAt: Date.now() }; tbSave(); go('troubleshoot', id); }
function tbFinish(a) { const s = tbGet(a.id); const rec = (tbData().runs[a.id] ||= { done: 0, last: null, lastVariant: '' }); const v = tbVar(s, a); rec.done++; rec.lastVariant = a.variant; rec.last = { t: Date.now(), checks: a.opened.length, quickest: v.quickest.length, mistakes: a.mist }; a.phase = 'done'; a.msg = null; tbSave(); }
/* Pure: explains a wrong fix choice. */
function tbWrongFix(s, v, fixId) { const f = s.fixes.find(x => x.id === fixId); if (f && f.why_not) return f.why_not; const c = s.causes.find(x => x.id === v.cause); return 'That would fix a different problem. The evidence here points to: ' + (c ? c.label.charAt(0).toLowerCase() + c.label.slice(1) : 'something else') + '.'; }
const tbBanner = '<div class="dl-banner" role="note"><strong>Practice scenario:</strong> everything here is simulated. Nothing real is touched, and you can start over at any time.</div>';

function tbListView() {
  const v = TB.ui.vendor; const list = TB_STORE.filter(s => !v || s.vendor === v); const runs = tbData().runs; const act = tbActive();
  return `<div class="page-head"><div><h1>Break-fix scenarios</h1><p class="muted">Practise what a first cloud job is really like: a ticket arrives, something is broken, and you work out why.</p></div></div>${tbBanner}
  ${act ? `<section class="card" style="margin-bottom:16px" aria-labelledby="h-tb-act"><h2 id="h-tb-act">Scenario in progress</h2><p>${esc(tbGet(act.id).title)}</p><a class="btn primary" href="#/troubleshoot/${esc(act.id)}">Resume</a></section>` : ''}
  <div class="row" role="group" aria-label="Cloud" style="gap:8px;flex-wrap:wrap;margin:12px 0">${['', 'AWS', 'Google Cloud', 'Azure'].map(x => `<button type="button" class="chip ${x === v ? 'strong' : ''}" data-action="tshoot-vendor" data-v="${esc(x)}" aria-pressed="${x === v}">${x || 'All clouds'}</button>`).join('')}</div>
  <div class="dl-grid">${list.map(s => { const r = runs[s.id]; return `<article class="card dl-card" data-vendor="${esc(s.vendor)}" aria-labelledby="tb-t-${esc(s.id)}"><p class="small muted" style="margin:0">${esc(s.vendor)} · ${esc(s.topic)} · ${s.minutes} min</p><h2 id="tb-t-${esc(s.id)}" style="font-size:1.1rem;margin:4px 0">${esc(s.title)}</h2><p class="small">${esc(s.ticket.from)}: ${esc(s.ticket.when.toLowerCase())}.</p>
    <div class="row" style="margin-top:8px;gap:10px;align-items:center"><a class="btn primary sm" href="#/troubleshoot/${esc(s.id)}">${r && r.done ? 'Try again' : 'Start'}</a>${r && r.done ? `<span class="chip fc-st-known">Solved${r.done > 1 ? ' ' + r.done + ' times' : ''}</span>` : '<span class="small muted">Not started</span>'}</div></article>`; }).join('')}</div>`;
}
function tbPreview(s) {
  return `<div class="run-head"><a class="btn sm ghost" href="#/troubleshoot">← All scenarios</a></div><div class="page-head"><div><h1>${esc(s.title)}</h1><p class="muted">${esc(s.vendor)} · ${esc(s.topic)} · about ${s.minutes} minutes</p></div></div>${tbBanner}
  <section class="card" aria-labelledby="h-tb-p"><h2 id="h-tb-p">How it works</h2><ol class="dl-steplist"><li>Read the ticket.</li><li>Choose which checks to run. Each shows what you would really see.</li><li>Say what the root cause is, then choose the fix.</li><li>Read a short note on the quickest path.</li></ol>
    <p class="small muted">The cause changes each time you play, so repeating a scenario is useful practice. Running extra checks is allowed. They are only counted, never marked wrong.</p>
    <label class="sp-listen"><input type="checkbox" data-input="tshoot-interview" ${tbData().interview ? 'checked' : ''}> <span><strong>Interview mode:</strong> before the fix is revealed, explain your steps in your own words and compare with a model answer.</span></label>
    <div class="row" style="margin-top:12px"><button class="btn primary" data-action="tshoot-start" data-id="${esc(s.id)}">Start scenario</button></div></section>`;
}
function tbRun(s, a) {
  const v = tbVar(s, a); const ph = a.phase; const msg = a.msg ? `<div class="dl-msg ${a.msg.kind}" id="tb-msg" role="status" tabindex="-1"><strong>${esc(a.msg.title)}</strong>${a.msg.text ? `<p>${esc(a.msg.text)}</p>` : ''}</div>` : '';
  const stage = { investigate: 'Investigate', diagnose: 'Name the cause', interview: 'Explain your steps', fix: 'Choose the fix' }[ph];
  const ticket = `<section class="card tb-ticket" aria-labelledby="h-tb-tk"><h2 id="h-tb-tk" style="font-size:1rem;margin:0 0 6px">Ticket from ${esc(s.ticket.from)}</h2><p style="margin:0"><strong>Problem:</strong> ${esc(s.title)}. Error shown: <code>${esc(v.symptom)}</code></p><p class="small" style="margin:4px 0 0"><strong>When:</strong> ${esc(s.ticket.when)}. <strong>What changed:</strong> ${esc(s.ticket.changed)}</p></section>`;
  const head = `<div class="run-head"><a class="btn sm ghost" href="#/troubleshoot">← All scenarios</a><span class="spacer"></span><span class="chip" id="tb-stage">${esc(stage)}</span> <button class="btn sm ghost" data-action="tshoot-restart" data-id="${esc(s.id)}">Start over</button></div>${tbBanner}${ticket}`;
  const ev = a.opened.length ? `<section class="card" style="margin-top:12px" aria-labelledby="h-tb-ev"><h2 id="h-tb-ev" style="font-size:1rem">What you have found (${a.opened.length} check${a.opened.length === 1 ? '' : 's'})</h2><ul class="tb-ev">${a.opened.map(id => `<li><strong>${esc(s.checks.find(c => c.id === id).label)}</strong><pre class="tb-pre">${esc(v.ev[id])}</pre></li>`).join('')}</ul></section>` : '';
  if (ph === 'investigate') return head + `<section class="card" style="margin-top:12px" aria-labelledby="h-tb-ch"><h2 id="h-tb-ch">What do you want to check?</h2><p class="small muted">Start with the error and what changed. Checks you have run are marked.</p>
    <div class="tb-checks">${s.checks.map(c => { const on = a.opened.includes(c.id); return `<button class="btn ${on ? '' : 'primary'}" data-action="tshoot-check" data-id="${esc(c.id)}" aria-pressed="${on}" ${on ? 'disabled' : ''}>${on ? '✓ ' : ''}${esc(c.label)}</button>`; }).join('')}</div>
    <div class="row" style="margin-top:12px"><button class="btn primary" data-action="tshoot-ready" ${a.opened.length ? '' : 'aria-disabled="true"'}>I think I know the cause</button></div>${msg}</section>${ev}`;
  if (ph === 'diagnose') return head + ev + `<section class="card" style="margin-top:12px" aria-labelledby="h-tb-d"><h2 id="h-tb-d">What is the root cause?</h2><fieldset class="ts-radio-group"><legend class="sr-only">Root cause</legend>${s.causes.map(c => `<label class="ts-radio"><input type="radio" name="tb-cause" value="${esc(c.id)}" data-input="tshoot-pick" data-w="cause" ${a.cause === c.id ? 'checked' : ''}><span>${esc(c.label)}</span></label>`).join('')}</fieldset>
    <div class="row" style="margin-top:8px"><button class="btn primary" data-action="tshoot-diagnose">Confirm the cause</button><button class="btn ghost" data-action="tshoot-back">Run more checks</button></div>${msg}</section>`;
  if (ph === 'interview') return head + ev + `<section class="card" style="margin-top:12px" aria-labelledby="h-tb-i"><h2 id="h-tb-i">Interview mode: explain your steps</h2><p>${esc(s.interview.prompt)}</p><p class="small muted">Say or write it in your own words, as you would to an interviewer. This is for you; it is not graded.</p>
    <label class="sr-only" for="tb-ans">Your explanation</label><textarea id="tb-ans" rows="5" style="width:100%" data-input="tshoot-answer">${esc(a.answer)}</textarea>
    <div class="row" style="margin-top:10px;gap:10px;flex-wrap:wrap">${a.model ? '' : '<button class="btn" data-action="tshoot-model">Show a model answer</button>'}<button class="btn primary" data-action="tshoot-tofix">Continue to the fix</button></div>
    ${a.model ? `<div class="dl-help" id="tb-model"><strong>A model answer:</strong><p>${esc(s.interview.model)}</p><p class="small muted">Compare it with yours. Did you start from the error? Did you change one thing at a time?</p></div>` : ''}</section>`;
  if (ph === 'fix') return head + ev + `<section class="card" style="margin-top:12px" aria-labelledby="h-tb-f"><h2 id="h-tb-f">Which fix is right?</h2><p class="small muted">You found: ${esc(s.causes.find(c => c.id === v.cause).label.toLowerCase())}.</p><fieldset class="ts-radio-group"><legend class="sr-only">Fix</legend>${s.fixes.map(f => `<label class="ts-radio"><input type="radio" name="tb-fix" value="${esc(f.id)}" data-input="tshoot-pick" data-w="fix" ${a.fix === f.id ? 'checked' : ''}><span>${esc(f.label)}</span></label>`).join('')}</fieldset>
    <div class="row" style="margin-top:8px"><button class="btn primary" data-action="tshoot-fix">Apply the fix</button></div>${msg}</section>`;
  const q = v.quickest.map(id => s.checks.find(c => c.id === id).label); const same = a.opened.length <= v.quickest.length;
  const idx = TB_STORE.findIndex(x => x.id === s.id); const next = TB_STORE[idx + 1] || TB_STORE[0];
  return `<div class="run-head"><a class="btn sm ghost" href="#/troubleshoot">← All scenarios</a></div><div class="page-head"><div><h1>Resolved</h1><p class="muted">${esc(s.title)}</p></div></div>${tbBanner}
  <section class="card" aria-labelledby="h-tb-pm"><h2 id="h-tb-pm" tabindex="-1">Post-incident note</h2>
    <p><strong>Root cause:</strong> ${esc(v.root)}</p>
    <p><strong>Quickest path:</strong> ${q.map(esc).join(', then ')}.</p>
    <p id="tb-stats"><strong>Your path:</strong> ${a.opened.length} check${a.opened.length === 1 ? '' : 's'} (the quickest was ${v.quickest.length})${a.mist ? `, with ${a.mist} wrong guess${a.mist === 1 ? '' : 'es'}` : ''}. ${same ? 'That is as direct as it gets.' : 'Extra checks are normal at first. The aim is to let the error message choose your first check.'}</p>
    <p><strong>Next time:</strong> ${esc(v.next)}</p>
    <h3 style="margin:14px 0 4px;font-size:1rem">Official documentation</h3><ul class="fc-list">${s.docLinks.map(l => `<li><a href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">${esc(l.title)}</a></li>`).join('')}</ul>
    <div class="row" style="margin-top:14px;gap:10px;flex-wrap:wrap"><button class="btn primary" data-action="tshoot-restart" data-id="${esc(s.id)}">Play it again (the cause will change)</button><a class="btn" href="#/troubleshoot/${esc(next.id)}">Next: ${esc(next.title)}</a><a class="btn ghost" href="#/readiness">See my readiness</a></div></section>`;
}
registerFeature({
  id: 'tshoot',
  css: `.tb-checks{display:flex;gap:8px;flex-wrap:wrap}.tb-ev{list-style:none;padding:0;margin:8px 0;display:grid;gap:10px}.tb-pre{white-space:pre-wrap;word-break:break-word;background:var(--color-surface-2);border-radius:var(--r-md);padding:8px 10px;margin:4px 0 0;font:.85rem/1.4 ui-monospace,Menlo,Consolas,monospace}.tb-ticket{margin-top:8px}`,
  views: { troubleshoot: arg => { if (!arg) return tbListView(); const s = tbGet(arg); if (!s) return `<div class="page-head"><div><h1>Break-fix scenarios</h1></div></div>${emptyState('That scenario was not found', 'It may have been removed. Choose another.', '<a class="btn primary" href="#/troubleshoot">All scenarios</a>')}`; const a = tbActive(); return a && a.id === arg ? tbRun(s, a) : tbPreview(s); } },
  nav: [{ route: 'troubleshoot', label: 'Break-fix scenarios', group: 'Practice', after: 'drills', icon: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.2-.6-.6-2.2z"/>' }],
  actions: {
    'tshoot-vendor': data => { TB.ui.vendor = data.v; render(); $(`[data-action="tshoot-vendor"][data-v="${CSS.escape(data.v)}"]`)?.focus(); },
    'tshoot-start': data => tbStart(data.id),
    'tshoot-restart': data => { tbStart(data.id); showStatus('Starting again. Nothing was real, so nothing was lost.'); },
    'tshoot-check': data => { const a = tbActive(); if (!a || a.phase !== 'investigate' || a.opened.includes(data.id)) return; a.opened.push(data.id); a.msg = null; tbSave(); render(); $('#h-tb-ev')?.scrollIntoView({ block: 'nearest' }); },
    'tshoot-ready': () => { const a = tbActive(); if (!a) return; if (!a.opened.length) { a.msg = { kind: 'warn', title: 'Run at least one check first.', text: 'Start with the error message and what changed.' }; render(); $('#tb-msg')?.focus(); return; } a.phase = 'diagnose'; a.msg = null; tbSave(); render(); $('#h-tb-d')?.focus(); },
    'tshoot-back': () => { const a = tbActive(); if (!a) return; a.phase = 'investigate'; a.msg = null; tbSave(); render(); },
    'tshoot-diagnose': () => {
      const a = tbActive(); if (!a || a.phase !== 'diagnose') return; const s = tbGet(a.id); const v = tbVar(s, a);
      if (!a.cause) { a.msg = { kind: 'warn', title: 'Choose a root cause first.', text: '' }; render(); $('#tb-msg')?.focus(); return; }
      if (a.cause !== v.cause) { a.mist++; const c = s.causes.find(x => x.id === a.cause); a.msg = { kind: 'bad', title: 'Not this one. Nothing was changed.', text: c.no + ' You can run more checks or try another cause.' }; tbSave(); render(); $('#tb-msg')?.focus(); return; }
      a.phase = tbData().interview ? 'interview' : 'fix'; a.msg = { kind: 'good', title: 'Yes, that is the root cause.', text: '' }; tbSave(); render(); $(a.phase === 'interview' ? '#h-tb-i' : '#h-tb-f')?.focus();
    },
    'tshoot-model': () => { const a = tbActive(); if (!a) return; a.model = true; tbSave(); render(); $('#tb-model')?.scrollIntoView({ block: 'nearest' }); },
    'tshoot-tofix': () => { const a = tbActive(); if (!a) return; a.phase = 'fix'; a.msg = null; tbSave(); render(); $('#h-tb-f')?.focus(); },
    'tshoot-fix': () => {
      const a = tbActive(); if (!a || a.phase !== 'fix') return; const s = tbGet(a.id); const v = tbVar(s, a);
      if (!a.fix) { a.msg = { kind: 'warn', title: 'Choose a fix first.', text: '' }; render(); $('#tb-msg')?.focus(); return; }
      if (a.fix !== v.fix) { a.mist++; a.msg = { kind: 'bad', title: 'That is not the best fix. Nothing was changed.', text: tbWrongFix(s, v, a.fix) }; a.fix = ''; tbSave(); render(); $('#tb-msg')?.focus(); return; }
      tbFinish(a); render(); $('#h-tb-pm')?.focus();
    },
  },
  inputs: {
    'tshoot-pick': (data, el) => { const a = tbActive(); if (!a) return; a[el.dataset.w] = el.value; tbSave(); },
    'tshoot-answer': (data, el) => { const a = tbActive(); if (!a) return; a.answer = el.value.slice(0, 3000); tbSave(); },
    'tshoot-interview': (data, el) => { tbData().interview = !!el.checked; tbSave(); },
  },
  mergeImport(w) {
    const x = w && w.tshoot; if (!x || typeof x !== 'object' || !x.runs || typeof x.runs !== 'object') return; const d = tbData();
    for (const [id, r] of Object.entries(x.runs)) { if (!tbGet(id) || !r || !Number.isFinite(r.done)) continue; const c = d.runs[id]; if (!c || r.done > c.done) d.runs[id] = { done: r.done, last: r.last && typeof r.last === 'object' ? r.last : null, lastVariant: typeof r.lastVariant === 'string' ? r.lastVariant : '' }; }
  },
  onBoot() { const a = tbData().active; if (a && !tbActive()) tbData().active = null; },
});
