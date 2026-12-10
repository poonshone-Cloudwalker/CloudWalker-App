/* ================================================================== Question Dissector (career-switcher phase 2)
 * An optional step inside the Quiz Coach for long scenario questions. The learner first marks the parts of the question
 * that limit the answer (cost, operational effort, speed, security, availability, scale, skills/time), then answers, then
 * sees the deciding constraint and why each wrong option is a trap.
 *
 * Question field (optional): constraints: [{ text, type, deciding }]. When a question has none, constraints are SUGGESTED
 * from a keyword list and labelled "Suggested". No existing question has to change.
 * Saved data: S.ws.coach.dz = { mode: 'auto'|'on'|'off', count, miss: { <type>: n }, updated }; per-session marks live in
 * the active session (s.dz[questionId] = { marks: { <clauseIndex>: <type> }, done }) so a refresh does not lose them.
 * Auto mode dissects the first 10 scenario questions, then turns itself off; the learner can pick On or Off at any time.
 * Not used in timed exam simulations (those use the exam runner, not the coach). */
const DZ_AUTO_N = 10, DZ_MIN_LEN = 220;
const DZ_TYPES = ['Cost', 'Operational effort', 'Speed and latency', 'Security and compliance', 'Availability', 'Scale', 'Skills and time', 'Other'];
const DZ_RULES = [
  ['Cost', /\b(cheapest|lowest[- ]cost|least[- ]cost|cost[- ]effective|most cost|minimi[sz]e (?:the )?costs?|reduce (?:the )?costs?|budget|lowest price|pay only|pay[- ]per)\b/i],
  ['Operational effort', /\b(least operational|minimal operational|operational overhead|operational effort|without managing|fully managed|managed service|least administrative|serverless|no servers?|minimal management|least (?:effort|maintenance|management)|minimi[sz]e (?:the )?(?:operational|management|administrative))\b/i],
  ['Speed and latency', /\b(low[- ]latency|lowest latency|real[- ]time|near[- ]real[- ]time|milliseconds?|fastest|single-digit|sub-second|within seconds)\b/i],
  ['Security and compliance', /\b(encrypt\w*|compliance|compliant|least privilege|audit\w*|private|pii|sensitive|regulat\w+|hipaa|pci|gdpr|isolat\w+|confidential|customer-managed|data residency)\b/i],
  ['Availability', /\b(highly available|high availability|fault[- ]toleran\w+|disaster recovery|fail ?over|multi-region|multi-az|resilien\w+|rpo|rto|uptime|99\.9\d*%?|no single point)\b/i],
  ['Scale', /\b(scal\w+|millions?|petabytes?|terabytes?|spikes?|unpredictable|burst\w*|elastic\w*|global(?:ly)?|thousands of)\b/i],
  ['Skills and time', /\b(no experience|existing skills|familiar|limited (?:expertise|experience)|small team|no developers|quickly|within a (?:week|day|month)|minimal changes|lift[- ]and[- ]shift|without (?:rewriting|code changes)|existing (?:code|on-premises|application))\b/i]
];
function dzData() {
  const c = cdData(); const d = (c.dz ||= { mode: 'auto', count: 0, miss: {}, updated: 0 });
  if (!['auto', 'on', 'off'].includes(d.mode)) d.mode = 'auto'; if (!Number.isFinite(d.count)) d.count = 0; if (!d.miss || typeof d.miss !== 'object' || Array.isArray(d.miss)) d.miss = {};
  return d;
}
const dzIsScenario = q => !!q && String(q.question || '').length >= DZ_MIN_LEN;
function dzActive() { const d = dzData(); return d.mode === 'on' || (d.mode === 'auto' && d.count < DZ_AUTO_N); }
/* Split into tappable clauses: sentences, then commas, merging very short fragments into the one before. */
function dzClauses(text) {
  const raw = String(text || '').split(/(?<=[.;?!:])\s+|,\s+/).map(x => x.trim()).filter(Boolean); const out = [];
  for (const r of raw) { if (out.length && (r.length < 18 || /^(and|or|but|so|then|which|while)\b/i.test(r) && r.length < 40)) out[out.length - 1] += ', ' + r; else out.push(r); }
  return out;
}
/* Constraints: the author's, or suggested from keywords. Each has the clause index it appears in, so marks can be compared. */
function dzConstraints(q) {
  const cl = dzClauses(q.question); const out = [];
  if (Array.isArray(q.constraints) && q.constraints.length) {
    for (const c of q.constraints) { if (!c || !c.text) continue; const k = cl.findIndex(x => x.toLowerCase().includes(String(c.text).toLowerCase())); out.push({ text: String(c.text), type: DZ_TYPES.includes(c.type) ? c.type : 'Other', deciding: !!c.deciding, k, suggested: false }); }
    if (out.length && !out.some(c => c.deciding)) out[out.length - 1].deciding = true; return out;
  }
  cl.forEach((c, k) => { for (const [type, re] of DZ_RULES) { const m = c.match(re); if (m) { out.push({ text: m[0], type, deciding: false, k, suggested: true }); break; } } });
  /* The requirement usually sits in the last sentence ("...with the LEAST operational overhead?"), so the last match is the likely decider. */
  if (out.length) out[out.length - 1].deciding = true; return out;
}
function dzTrap(note) {
  const t = String(note || '').toLowerCase(); if (!t) return '';
  if (/\b(costs?|costly|expensive|more money|pricier|higher price)\b/.test(t)) return 'Works, but costs more';
  if (/\b(manag\w+|operational|maintain|maintenance|administ\w+|overhead|patch\w*|provision\w*|you must)\b/.test(t)) return 'Works, but needs more management';
  if (/\b(not (?:available|supported|designed)|does not support|doesn't support|cannot|can't|unavailable|not a feature)\b/.test(t)) return 'Not available in that service';
  if (/\b(latency|slow\w*|not (?:real|fast)|batch)\b/.test(t)) return 'Too slow for the requirement';
  return 'Solves a different problem';
}
function dzSess(s, id) { const m = (s.dz ||= {}); return (m[id] ||= { marks: {}, done: false }); }
const dzNeedsStep = (q, s, resp) => !resp && dzActive() && dzIsScenario(q) && !dzSess(s, q.id).done;

/* ---------- Step 1 screen (replaces the answer options until the learner continues or skips) */
function dzStepView(q, s) {
  const st = dzSess(s, q.id); const cl = dzClauses(q.question); const d = dzData();
  const marked = Object.keys(st.marks).map(Number).sort((a, b) => a - b);
  const left = d.mode === 'auto' ? Math.max(0, DZ_AUTO_N - d.count) : 0;
  return `<section class="dz-step" id="dz-step" aria-labelledby="h-dz-step">
    <h2 id="h-dz-step" class="dz-h">Step 1: find the limits</h2>
    <p class="small">Tap the parts of the question that limit the answer, such as cost, effort, speed, security or team skills. Then choose a type for each one. You can skip this.</p>
    <p class="dz-passage" id="dz-passage">${cl.map((c, i) => `<button type="button" class="dz-clause${st.marks[i] ? ' on' : ''}" data-action="coach-dz-mark" data-k="${i}" aria-pressed="${!!st.marks[i]}">${esc(c)}</button>`).join(' ')}</p>
    ${marked.length ? `<ul class="dz-marks" aria-label="Your marked phrases">${marked.map(i => `<li><span class="dz-mtext">${esc(cl[i].length > 70 ? cl[i].slice(0, 67) + '…' : cl[i])}</span><label class="sr-only" for="dz-t-${i}">Type for this phrase</label><select id="dz-t-${i}" data-input="coach-dz-type" data-k="${i}">${DZ_TYPES.map(t => `<option ${st.marks[i] === t ? 'selected' : ''}>${esc(t)}</option>`).join('')}</select></li>`).join('')}</ul>` : '<p class="small muted">Nothing marked yet.</p>'}
    <div class="row" style="margin-top:12px;gap:10px;flex-wrap:wrap"><button class="btn primary" id="dz-go" data-action="coach-dz-go">${marked.length ? 'Done marking: show the answers' : 'Show the answers'}</button><button class="btn ghost" data-action="coach-dz-skip">Skip this step</button></div>
    <p class="small muted" style="margin-top:8px">${left ? `Dissecting is on for your first ${DZ_AUTO_N} long scenario questions (${left} to go).` : 'Dissecting is on.'} Change it any time under Dissect on the Coach page.</p></section>`;
}

/* ---------- Reveal block (after answering): deciding constraint, marks vs suggestions, trap labels */
function dzRevealView(q, s, resp) {
  if (!dzIsScenario(q)) return '';
  const cs = dzConstraints(q); const cl = dzClauses(q.question); const st = (s.dz && s.dz[q.id]) || { marks: {}, done: false }; const marks = st.marks || {};
  const did = Object.keys(marks).length > 0;
  const src = cs.length && cs[0].suggested ? 'Suggested' : 'From the question author';
  const dec = cs.find(c => c.deciding);
  const rows = cs.map(c => { const hit = c.k >= 0 && marks[c.k]; return `<li><span class="chip">${esc(c.type)}</span> <strong>${esc(c.text)}</strong>${c.deciding ? ' <span class="chip strong">Deciding</span>' : ''}${did ? (hit ? ' <span class="small dz-ok">You marked this</span>' : ' <span class="small dz-miss">You did not mark this</span>') : ''}</li>`; }).join('');
  const extra = did ? Object.keys(marks).map(Number).filter(i => !cs.some(c => c.k === i)).map(i => `<li class="small muted">You also marked: “${esc(cl[i].length > 60 ? cl[i].slice(0, 57) + '…' : cl[i])}” (${esc(marks[i])}). Not every phrase is a limit.</li>`).join('') : '';
  const traps = q.options.map((o, i) => i === q.correct_index ? '' : { i, note: cdPickNote(q, i) }).filter(x => x && x.note).map(x => `<li><strong>${LETTERS[x.i]}</strong> <span class="chip">${esc(dzTrap(x.note))}</span><p class="small" style="margin:4px 0 0">${cdRich(cdFirstSentence(x.note), q.services)}</p></li>`).join('');
  return `<section class="dz-reveal" id="dz-reveal" aria-labelledby="h-dz-rev"><h3 id="h-dz-rev">Question Dissector</h3>
    ${dec ? `<p><strong>The deciding phrase</strong> is “${esc(dec.text)}” (${esc(dec.type)}). Choose the option that meets that limit first, then check the rest.</p>` : '<p class="small muted">No clear limit was found in this question.</p>'}
    ${rows ? `<ul class="dz-list">${rows}${extra}</ul><p class="small muted">${src}${cs[0] && cs[0].suggested ? ' by a keyword scan, so treat it as a guide.' : '.'}</p>` : ''}
    ${traps ? `<h4 class="dz-sub">Why the other options are traps</h4><ul class="dz-list">${traps}</ul><p class="small muted">Trap types are suggested from each explanation.</p>` : ''}</section>`;
}
/* Called when an answer is recorded: count the dissect, and remember which limits were overlooked. */
function dzOnAnswer(q, s) {
  if (!dzIsScenario(q)) return; const st = s.dz && s.dz[q.id]; if (!st) return; const d = dzData(); const marks = st.marks || {};
  if (st.done && !st.counted) { d.count++; st.counted = true; }
  if (Object.keys(marks).length) for (const c of dzConstraints(q)) if (c.k >= 0 && !marks[c.k]) d.miss[c.type] = (d.miss[c.type] || 0) + 1;
  d.updated = Date.now();
}
function dzSettingView() {
  const d = dzData(); const top = Object.entries(d.miss).sort((a, b) => b[1] - a[1])[0];
  return `<section class="card" style="margin-top:16px" aria-labelledby="h-dz-set"><h2 id="h-dz-set">Dissect first</h2>
    <p class="small muted">Before answering a long scenario question, mark the limits in it (cost, effort, speed, security, and so on). It trains the habit that decides these questions.</p>
    <div class="seg-control" role="group" aria-label="Dissect first">${[['auto', 'Auto (first 10)'], ['on', 'Always on'], ['off', 'Off']].map(([m, l]) => `<button type="button" data-action="coach-dz-mode" data-mode="${m}" aria-pressed="${d.mode === m}">${l}</button>`).join('')}</div>
    ${top ? `<p class="small" style="margin-top:10px">The limit you overlook most: <strong>${esc(top[0])}</strong> (${top[1]} time${top[1] === 1 ? '' : 's'}).</p>` : ''}</section>`;
}
registerFeature({
  id: 'coachdz',
  css: `.dz-step{border:1px solid var(--color-divider);border-radius:var(--r-md);padding:14px;margin:10px 0}.dz-h{font-size:1.05rem;margin:0 0 6px}.dz-passage{line-height:2.1;margin:10px 0}
.dz-clause{font:inherit;text-align:left;background:var(--color-surface-2);color:var(--color-text);border:1px dashed var(--color-divider);border-radius:var(--r-md);padding:4px 8px;margin:0 2px;min-height:44px;cursor:pointer}
.dz-clause.on{background:var(--color-primary-highlight);border:2px solid var(--color-primary);font-weight:600}.dz-marks{list-style:none;padding:0;margin:8px 0;display:grid;gap:8px}
.dz-marks li{display:flex;gap:8px;align-items:center;flex-wrap:wrap}.dz-mtext{flex:1 1 200px}.dz-reveal{margin-top:14px;padding:12px 14px;border-left:4px solid var(--color-primary);background:var(--color-surface-2);border-radius:var(--r-md)}
.dz-reveal h3{margin:0 0 6px;font-size:1.05rem}.dz-sub{margin:12px 0 4px;font-size:.95rem}.dz-list{list-style:none;padding:0;margin:6px 0;display:grid;gap:8px}.dz-ok{color:var(--color-success)}.dz-miss{color:var(--color-error)}`,
});
