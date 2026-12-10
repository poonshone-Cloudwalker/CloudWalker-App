/* ================================================================== Career-switcher Phase 2: Question Dissector
 * An optional "Dissect first" step before a long scenario question in Quiz Coach. The learner marks the phrases
 * that decide the question and tags each with a constraint, picks an answer, then compares their marks with the
 * author's (or the suggested) constraints and sees a trap label for each wrong option.
 *
 * It is on by default for the learner's first ten scenario questions, then it is a remembered setting in the
 * Coach tab. It never runs inside a timed exam simulation. Answers still go through record() in the coach, so
 * everything also feeds Analytics and the review queue.
 *
 * Question fields it reads (all optional, so no existing question has to change):
 *   constraints  [{ text, type, deciding }]  authored deciding phrases. Without it, phrases are Suggested from
 *                a keyword list and clearly labelled "Suggested".
 *   trap_labels  optional per-option trap labels; otherwise derived from the option and its rationale.
 *
 * Saved data (S.ws.dissect): { enabled, seen, missed: { "<type>": n }, updated }. Created on first use only.
 * `seen` counts scenario questions that showed the dissector (the first ten show a short explanation); `missed`
 * counts how often the learner did not mark the constraint type that decides the question. */
const DS_TYPES = ['Cost', 'Operational effort', 'Speed/latency', 'Security/compliance', 'Availability', 'Scale', 'Skills/time'];
const DS_RE = {
  Cost: /cost|expensive|price|pricing|billing|charge|spend|cheaper|cheapest|budget/i,
  'Operational effort': /operational|overhead|least effort|hands-off|managed service|maintenance|maintain|patch|administrative|no servers|serverless/i,
  'Speed/latency': /latency|low-latency|fast|quick|speed|response time|real-time|milliseconds|slow/i,
  'Security/compliance': /secure|security|encrypt|least privilege|compliance|compliant|audit|private|public access|permission|IAM|credential|firewall|isolat/i,
  Availability: /availability|high availability|downtime|failover|redundant|redundancy|multi-zone|multi-region|resilien|disaster recovery/i,
  Scale: /scalab|scale|traffic|peak|burst|grow|thousands|millions|volume/i,
  'Skills/time': /team|skill|experience|deadline|time to|familiar|expertise|trained|short on time/i
};

function dsData() {
  const d = (S.ws.dissect ||= { enabled: true, seen: 0, missed: {}, updated: 0 });
  if (typeof d.enabled !== 'boolean') d.enabled = true;
  if (!Number.isFinite(d.seen)) d.seen = 0;
  if (!d.missed || typeof d.missed !== 'object' || Array.isArray(d.missed)) d.missed = {};
  return d;
}
function dsSave() { dsData().updated = Date.now(); markDirty(); persistSoon(SAVE_QUICK); }

/* ---------- Constraint candidates: the author's tags, or phrases suggested from the wording */
function dsTypeOf(text) {
  const t = String(text || '');
  for (const k of DS_TYPES) if (DS_RE[k].test(t)) return k;
  return '';
}
function dsCandidates(q) {
  const authored = Array.isArray(q.constraints) ? q.constraints.filter(c => c && typeof c.text === 'string' && c.text.trim()) : [];
  if (authored.length) return authored.slice(0, 8).map(c => ({ text: String(c.text).trim(), type: DS_TYPES.includes(c.type) ? c.type : '', deciding: c.deciding === true, authored: true }));
  const raw = String(q.question || '');
  const parts = raw.split(/[.;:?]\s+|,\s+/).map(s => s.trim()).filter(s => s.length >= 12 && s.length <= 160);
  const out = [], seen = new Set();
  for (const p of parts) {
    const type = dsTypeOf(p); if (!type) continue;
    const key = p.toLowerCase(); if (seen.has(key)) continue;
    seen.add(key); out.push({ text: p, type, deciding: false, authored: false });
    if (out.length >= 6) break;
  }
  if (!out.length) { const longest = parts.slice().sort((a, b) => b.length - a.length)[0]; if (longest) out.push({ text: longest, type: '', deciding: false, authored: false }); }
  return out;
}
function dsEligible(q) { return !!q && q.question_type === 'scenario' && String(q.question || '').length >= 140 && dsCandidates(q).length > 0; }
function dsDeciding(cands, q) {
  const authored = cands.find(c => c.deciding); if (authored) return authored;
  const type = dsTypeOf(cdWhy(q) || '');
  return (type && cands.find(c => c.type === type)) || cands[0] || null;
}
function dsTrap(q, i) {
  if (Array.isArray(q.trap_labels) && q.trap_labels[i]) return String(q.trap_labels[i]);
  const note = (cdPickNote(q, i) || '') + ' ' + (q.options[i] || '');
  if (/not (available|supported|offered)|does not|cannot|isn't|is not (available|supported)/i.test(note)) return 'Not available in that service';
  if (/cost|expensive|price|pricing|billing|charge|spend|double|larger|always-on|around the clock|all week|committed|premium/i.test(note)) return 'Works, but costs more';
  if (/manage|management|operational|overhead|patch|maintain|admin|manual|operate/i.test(note)) return 'Works, but needs more management';
  return 'Solves a different problem';
}

/* ---------- Session hooks the coach calls */
function dsStep(s, q) {
  if (!dsData().enabled || !dsEligible(q)) return '';
  if (s.ds && s.ds.qid === q.id) return s.ds.step || '';
  if (s.resp && s.resp[q.id]) return '';
  return 'find';
}
function dsBlocksAnswer(s) { return !!s && s.ds && s.ds.step === 'find' && dsEligible(Q(s.ids[s.idx])); }
function dsOnAnswered(s, q) {
  if (!s || !s.ds || s.ds.qid !== q.id || s.ds.step !== 'pick') return;
  s.ds.step = 'reveal';
  const dec = dsDeciding(dsCandidates(q), q); if (!dec || !dec.type) return;
  if (!Object.values(s.ds.marks || {}).includes(dec.type)) { const d = dsData(); d.missed[dec.type] = (d.missed[dec.type] || 0) + 1; dsSave(); }
}
function dsToggleMark(i) {
  const s = cdActive(); if (!s) return; const q = Q(s.ids[s.idx]); if (!q) return;
  const cands = dsCandidates(q);
  s.ds = s.ds && s.ds.qid === q.id ? s.ds : { qid: q.id, step: 'find', marks: {} };
  s.ds.marks ||= {};
  if (Object.prototype.hasOwnProperty.call(s.ds.marks, i)) delete s.ds.marks[i];
  else s.ds.marks[i] = (cands[i] && cands[i].type) || '';
  cdData().active = s; cdSave(); render(); $('#ds-cb-' + i)?.focus();
}

/* ---------- Views */
function dsSetupToggle() {
  const d = dsData();
  return `<div style="margin-top:14px"><label style="display:flex;gap:10px;align-items:flex-start;min-height:44px;padding:6px 0"><input type="checkbox" id="ds-enabled" data-input="dissect-enabled" ${d.enabled ? 'checked' : ''}><span><strong>Dissect first</strong><br><span class="small muted">${d.seen < 10 ? 'On for your first 10 scenario questions: find the deciding words, then answer. Turn it off any time.' : 'Find the deciding words before answering a long scenario. Turn it off any time.'}</span></span></label></div>`;
}
function dsQuestionHtml(q, cands, marks) {
  const raw = String(q.question || '');
  const spans = [];
  cands.forEach((c, i) => { if (!c.text) return; const at = raw.indexOf(c.text); if (at >= 0) spans.push({ i, start: at, end: at + c.text.length }); });
  spans.sort((a, b) => a.start - b.start || b.end - a.end);
  let out = '', pos = 0;
  for (const s of spans) {
    if (s.start < pos) continue;
    out += esc(raw.slice(pos, s.start));
    const on = Object.prototype.hasOwnProperty.call(marks, s.i);
    out += `<button type="button" class="ds-phrase${on ? ' on' : ''}" data-action="dissect-mark" data-i="${s.i}" aria-pressed="${on}">${esc(raw.slice(s.start, s.end))}</button>`;
    pos = s.end;
  }
  return out + esc(raw.slice(pos));
}
function dsFindView(s, q) {
  const cands = dsCandidates(q);
  const ds = s.ds && s.ds.qid === q.id ? s.ds : { qid: q.id, step: 'find', marks: {} };
  const marks = ds.marks || {};
  const first = dsData().seen < 10;
  const list = cands.map((c, i) => {
    const on = Object.prototype.hasOwnProperty.call(marks, i);
    return `<li class="ds-cand"><label class="ds-cb"><input type="checkbox" id="ds-cb-${i}" data-input="dissect-cb" data-i="${i}" ${on ? 'checked' : ''}> <span>${esc(c.text)}</span></label><div class="ds-types" ${on ? '' : 'hidden'} role="group" aria-label="Constraint type for this phrase">${DS_TYPES.map(t => `<button type="button" class="chip ${marks[i] === t ? 'strong' : ''}" data-action="dissect-type" data-i="${i}" data-type="${esc(t)}" aria-pressed="${marks[i] === t}">${esc(t)}</button>`).join('')}</div></li>`;
  }).join('');
  return `<div class="run-head"><span class="title">${esc(s.title)}</span><span class="spacer"></span><button class="btn sm" data-action="coach-end">End session</button></div>
  <div class="card" id="ds-find" aria-labelledby="ds-h">
    <p class="small muted">Question ${s.idx + 1} of ${s.ids.length} · Step 1 of 3</p>
    <h2 id="ds-h" style="margin:4px 0 6px">Dissect first</h2>
    <p id="ds-intro">${esc(first ? 'Find the words that decide the answer, then pick your answer. This is on for your first 10 scenario questions; you can turn it off in the Coach settings.' : 'Find the words that decide the answer, then pick your answer.')}</p>
    <p class="qtext" style="margin-top:14px">${dsQuestionHtml(q, cands, marks)}</p>
    <h3 style="font-size:1rem;margin:16px 0 2px">Mark the deciding phrases</h3>
    <p class="small muted" style="margin:0 0 6px">Tap a phrase above, or tick it in this list, then choose what kind of constraint it is.</p>
    <ul class="ds-list" id="ds-list">${list}</ul>
    <div class="run-foot"><span class="small muted" id="ds-count">${Object.keys(marks).length ? Object.keys(marks).length + ' phrase' + (Object.keys(marks).length === 1 ? '' : 's') + ' marked' : 'Nothing marked yet'}</span><span class="spacer"></span><button class="btn" data-action="dissect-skip">Skip dissection</button><button class="btn primary" data-action="dissect-next">Next: pick your answer →</button></div>
  </div>`;
}
function dsRevealView(s, q) {
  const cands = dsCandidates(q);
  const ds = (s.ds && s.ds.qid === q.id) ? s.ds : { marks: {} };
  const marks = Object.entries(ds.marks || {}).map(([i, t]) => ({ text: (cands[+i] || {}).text || '', type: t })).filter(m => m.text);
  const dec = dsDeciding(cands, q);
  const authored = Array.isArray(q.constraints) && q.constraints.length > 0;
  return `<section class="card" id="ds-reveal" aria-labelledby="ds-rh" style="margin-top:14px">
    <p class="small muted">Step 3 of 3 · Compare</p>
    <h3 id="ds-rh" style="margin:4px 0 8px">What decides this question</h3>
    <p id="ds-deciding">${dec ? `The deciding word is “${esc(dec.text)}”${dec.type ? ` (${esc(dec.type)})` : ''}.` : 'No single deciding phrase was found for this question.'}</p>
    <div class="grid g-2" style="margin-top:8px">
      <div><h4 style="font-size:.95rem;margin:0 0 4px">Your marks</h4>${marks.length ? `<ul class="fc-list">${marks.map(m => `<li>“${esc(m.text)}” <span class="chip">${esc(m.type || 'No type chosen')}</span></li>`).join('')}</ul>` : '<p class="small muted">You marked nothing.</p>'}</div>
      <div><h4 style="font-size:.95rem;margin:0 0 4px">Author’s constraints</h4><ul class="fc-list">${cands.map(c => `<li>“${esc(c.text)}” <span class="chip">${esc(c.type || 'Constraint')}</span>${c.authored ? '' : ' <span class="chip">Suggested</span>'}${c.deciding ? ' <span class="chip strong">Deciding</span>' : ''}</li>`).join('')}</ul>${authored ? '' : '<p class="small muted" style="margin:4px 0 0">These phrases are Suggested from the question wording; the author has not tagged this question yet.</p>'}</div>
    </div>
    <h4 style="font-size:.95rem;margin:14px 0 4px">Why the other options fail</h4>
    <ul class="fc-list" id="ds-traps">${q.options.map((o, i) => i === q.correct_index ? '' : `<li><span class="chip">${esc(dsTrap(q, i))}</span> <span><strong>${LETTERS[i]}:</strong> ${cdRich(cdPickNote(q, i) || q.distractor_summary || '', q.services)}</span></li>`).join('')}</ul>
  </section>`;
}

/* ---------- Progress insight */
function dsProgressCard() {
  const d = S.ws && S.ws.dissect; if (!d || !d.seen) return '';
  const worst = Object.entries(d.missed || {}).filter(([, n]) => n > 0).sort((a, b) => b[1] - a[1])[0];
  return `<section class="card" style="margin-top:20px" aria-labelledby="h-ds-insight"><h2 id="h-ds-insight">Constraint you missed most</h2>
    ${worst ? `<p><strong>${esc(worst[0])}</strong> was the deciding constraint on ${worst[1]} of ${d.seen} dissected scenario${d.seen === 1 ? '' : 's'}, and you did not mark it.</p>` : `<p>Nothing missed yet across ${d.seen} dissected scenario${d.seen === 1 ? '' : 's'}. Keep marking the deciding words.</p>`}
    <p class="small muted">When you dissect a question, look first for the words that name cost, effort, speed, security, availability, scale, or skills.</p></section>`;
}

registerFeature({
  id: 'dissect',
  css: `.ds-phrase{display:inline;background:none;border:0;border-bottom:2px dotted var(--color-accent,#c58a2a);color:inherit;font:inherit;padding:0 1px;cursor:pointer;text-align:left}.ds-phrase.on{background:rgba(197,138,42,.18);border-bottom-style:solid}.ds-list{list-style:none;padding:0;margin:0}.ds-cand{margin:6px 0}.ds-cb{display:flex;gap:8px;align-items:flex-start;min-height:44px;padding:6px 0;cursor:pointer}.ds-types{display:flex;flex-wrap:wrap;gap:6px;margin:2px 0 0 26px}.ds-types[hidden]{display:none}`,
  actions: {
    'dissect-mark': data => dsToggleMark(+data.i),
    'dissect-type': data => { const s = cdActive(); if (!s || !s.ds || !s.ds.marks) return; const i = +data.i; if (!Object.prototype.hasOwnProperty.call(s.ds.marks, i)) return; s.ds.marks[i] = data.type; cdSave(); render(); },
    'dissect-next': () => { const s = cdActive(); if (!s) return; const q = Q(s.ids[s.idx]); if (!q) return; s.ds = s.ds && s.ds.qid === q.id ? s.ds : { qid: q.id, step: 'find', marks: {} }; s.ds.step = 'pick'; if (!s.ds.counted) { s.ds.counted = true; dsData().seen++; dsSave(); } cdData().active = s; cdSave(); render(); $('#cd-qtext')?.focus(); },
    'dissect-skip': () => { const s = cdActive(); if (!s) return; const q = Q(s.ids[s.idx]); if (!q) return; s.ds = { qid: q.id, step: 'skipped', marks: {}, counted: true }; dsData().seen++; dsSave(); cdData().active = s; cdSave(); render(); },
  },
  inputs: {
    'dissect-cb': (data, el) => dsToggleMark(+data.i),
    'dissect-enabled': (data, el) => { dsData().enabled = !!el.checked; dsSave(); },
  },
  onBoot() { dsData(); },
  mergeImport(w) {
    const x = w && w.dissect; if (!x || typeof x !== 'object') return; const d = dsData();
    if (typeof x.enabled === 'boolean') d.enabled = x.enabled;
    if (Number.isFinite(x.seen)) d.seen = Math.max(d.seen, x.seen);
    for (const [k, v] of Object.entries(x.missed && typeof x.missed === 'object' ? x.missed : {})) if (Number.isFinite(v)) d.missed[k] = Math.max(d.missed[k] || 0, v);
  },
});

/* Keep an optional author-supplied constraints field on questions from a pack. */
const _normalizeDs = normalizeQuestion;
normalizeQuestion = function (q) {
  const n = _normalizeDs(q);
  if (Array.isArray(q.constraints)) n.constraints = q.constraints.filter(c => c && typeof c.text === 'string' && c.text.trim()).slice(0, 8).map(c => ({ text: String(c.text).trim(), type: DS_TYPES.includes(c.type) ? c.type : '', deciding: c.deciding === true }));
  if (Array.isArray(q.trap_labels)) n.trap_labels = q.trap_labels.map(t => typeof t === 'string' ? t : '');
  return n;
};
