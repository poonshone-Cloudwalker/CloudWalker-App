/* ================================================================== Practitioner-Verified
 * A badge for content that a practicing engineer has checked against official documentation. It is separate from the owner's
 * Approve button: Approve means the owner is satisfied; Practitioner-Verified means a named outside reviewer vouched for the
 * accuracy on a date, for a stated scope. Reviewers never need the repository: the owner exports a review copy (markdown), the
 * reviewer returns a verification sheet (JSON), and the owner imports it here.
 *
 * Verification sheet: { format: 'cloudwalker-verification-sheet', v: 1, reviewer: { name, role }, reviewedOn: 'YYYY-MM-DD',
 *   scope: 'what was checked', items: [{ id, result: 'verified' | 'needs-changes', note }], checksum?: { alg: 'SHA-256', value } }
 * The checksum, when present, is SHA-256 of the canonical JSON of { reviewer, reviewedOn, scope, items }.
 * Saved data: S.ws.verified = { v, items: { <id>: { by, role, on, scope } }, flags: { <id>: { by, on, note } }, log: [], updated }.
 * Verification is dropped for an item when its text is edited after the review (the owner can re-import a sheet to restore it).
 * Routes: #/verified. Pure helpers (tested in Node): pvCanon, pvValidateSheet. */
const PV_FORMAT = 'cloudwalker-verification-sheet';
function pvData() { const d = (S.ws.verified ||= { v: 1, items: {}, flags: {}, log: [], updated: 0 }); for (const k of ['items', 'flags']) if (!d[k] || typeof d[k] !== 'object' || Array.isArray(d[k])) d[k] = {}; if (!Array.isArray(d.log)) d.log = []; return d; }
function pvSave() { pvData().updated = Date.now(); markDirty(); persistSoon(SAVE_QUICK); }
const pvIsoD = s => typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s) && !isNaN(Date.parse(s));
const pvCanon = o => JSON.stringify(o, (k, v) => (v && typeof v === 'object' && !Array.isArray(v)) ? Object.fromEntries(Object.keys(v).sort().map(x => [x, v[x]])) : v);
async function pvSha(text) { const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text)); return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join(''); }
/* Pure: shape check. Returns { e: [errors], w: [warnings] }. */
function pvValidateSheet(s) {
  const e = [], w = [];
  if (!s || typeof s !== 'object' || s.format !== PV_FORMAT) return { e: [`not a verification sheet (format must be "${PV_FORMAT}")`], w };
  if (s.v !== 1) e.push('"v" must be 1');
  if (!s.reviewer || typeof s.reviewer.name !== 'string' || s.reviewer.name.trim().length < 2) e.push('"reviewer.name" is required');
  if (!pvIsoD(s.reviewedOn)) e.push('"reviewedOn" must be a date (YYYY-MM-DD)');
  if (typeof s.scope !== 'string' || s.scope.trim().length < 10) e.push('"scope" must say what was checked (at least a short sentence)');
  if (!Array.isArray(s.items) || !s.items.length) e.push('"items" must be a non-empty list');
  else { const seen = new Set(); s.items.forEach((it, i) => { if (!it || typeof it.id !== 'string' || !it.id) e.push(`item ${i + 1}: missing id`); else if (seen.has(it.id)) e.push(`item ${i + 1}: ${it.id} listed twice`); else seen.add(it.id); if (!it || !['verified', 'needs-changes'].includes(it.result)) e.push(`item ${i + 1}: "result" must be verified or needs-changes`); if (it && it.result === 'needs-changes' && !String(it.note || '').trim()) w.push(`${it && it.id}: needs-changes without a note`); }); }
  return { e: e.slice(0, 20), w };
}
/* Text a reviewer is vouching for; used to drop a badge when the item is edited afterwards. */
function pvFingerprint(id) {
  const l = typeof LESSON_BY_ID !== 'undefined' && LESSON_BY_ID.get(id); if (l) return pvCanon({ t: l.title, b: l.body, d: l.decisions, tr: l.traps });
  const q = typeof Q === 'function' && Q(id); if (q) return pvCanon({ q: q.question, o: q.options, c: q.correct_index, r: q.correct_rationale, s: q.distractor_summary });
  return null;
}
const pvKnown = id => pvFingerprint(id) != null;
function pvGet(id) { const v = pvData().items[id]; if (!v) return null; const fp = pvFingerprint(id); return fp != null && v.fp && v.fp !== fp ? null : v; }
function pvBadge(id) { const v = pvGet(id); if (!v) return ''; return `<span class="status ok pv-badge" title="${esc(`Checked by ${v.by}${v.role ? ', ' + v.role : ''} on ${v.on}. Scope: ${v.scope}`)}">Practitioner-Verified</span>`; }
function pvCounts() {
  const d = pvData(); const ids = Object.keys(d.items); const live = ids.filter(id => pvGet(id)); const stale = ids.filter(id => pvKnown(id) && !pvGet(id)).length;
  return { verified: live.length, stale, flagged: Object.keys(d.flags).length, lessons: live.filter(id => typeof LESSON_BY_ID !== 'undefined' && LESSON_BY_ID.has(id)).length };
}
/* Apply a validated sheet. Unknown ids are skipped and reported. */
function pvApply(sheet) {
  const d = pvData(); let ok = 0, flagged = 0; const unknown = [];
  for (const it of sheet.items) {
    if (!pvKnown(it.id)) { unknown.push(it.id); continue; }
    if (it.result === 'verified') { d.items[it.id] = { by: sheet.reviewer.name.trim(), role: String(sheet.reviewer.role || '').trim(), on: sheet.reviewedOn, scope: sheet.scope.trim(), fp: pvFingerprint(it.id) }; delete d.flags[it.id]; ok++; }
    else { d.flags[it.id] = { by: sheet.reviewer.name.trim(), on: sheet.reviewedOn, note: String(it.note || '').trim() }; delete d.items[it.id]; flagged++; }
  }
  d.log.push({ t: Date.now(), by: sheet.reviewer.name.trim(), on: sheet.reviewedOn, verified: ok, flagged, unknown: unknown.length }); d.log = d.log.slice(-30); pvSave();
  return { ok, flagged, unknown };
}
/* Markdown review copy for one exam: the lessons (and optionally questions) that are not yet verified, with a sheet template. */
function pvReviewCopy(exam, withQuestions) {
  const out = [`# Review copy: ${exam}`, '', 'Please check each item against the official documentation. Mark it in the verification sheet (JSON) at the end as "verified" or "needs-changes" with a note. Check for factual accuracy, out-of-date product names or limits, and anything a candidate could be misled by.', ''];
  const ids = [];
  for (const l of ALL_LESSONS.filter(x => x.exam === exam && !pvGet(x.id))) { ids.push(l.id); out.push(`## Lesson ${l.id}: ${l.title}`, '', ...l.body.map(p => p + '\n'), '**Decisions**', ...(l.decisions || []).map(d => `- ${d[0]}: choose "${d[1]}" rather than "${d[2]}"`), '', '**Traps**', ...(l.traps || []).map(t => `- ${t}`), '', '**Links**', ...(l.links || []).map(k => typeof k === 'string' ? `- ${k}` : `- ${k.title}: ${k.url}`), ''); }
  if (withQuestions) for (const q of allQ().filter(x => x.exam_code === exam && !pvGet(x.id)).slice(0, 60)) { ids.push(q.id); out.push(`## Question ${q.id}`, '', q.question, '', ...q.options.map((o, i) => `${i === q.correct_index ? '- [correct]' : '- '} ${o}`), '', `Why: ${q.correct_rationale || ''}`, ''); }
  const sheet = { format: PV_FORMAT, v: 1, reviewer: { name: '', role: '' }, reviewedOn: '', scope: 'Checked each item against the official documentation for accuracy and currency.', items: ids.map(id => ({ id, result: 'verified', note: '' })) };
  out.push('## Verification sheet (fill in and return as a .json file)', '', '```json', JSON.stringify(sheet, null, 1), '```', '');
  return { text: out.join('\n'), count: ids.length };
}
function pvExams() { const c = {}; ALL_LESSONS.forEach(l => { if (l.exam !== 'FOUND') c[l.exam] = (c[l.exam] || 0) + 1; }); return Object.entries(c).sort((a, b) => b[1] - a[1]); }
const PV = { exam: '', msg: '', withQ: false };
function pvView() {
  const c = pvCounts(); const d = pvData(); const exams = pvExams(); const exam = PV.exam && exams.some(x => x[0] === PV.exam) ? PV.exam : (exams[0] || [''])[0];
  const log = d.log.slice(-5).reverse();
  return `<div class="page-head"><div><h1>Practitioner-Verified</h1><p class="muted">A badge means a named practicing engineer checked an item against official documentation, on a date, for a stated scope. It is different from Approve, which only means you are satisfied with it. Editing an item after it was checked removes its badge.</p></div></div>
  ${PV.msg ? `<div class="card" role="status"><p>${esc(PV.msg)}</p></div>` : ''}
  <section class="card" aria-labelledby="h-pv-n"><h2 id="h-pv-n">Where things stand</h2><div class="row"><span class="chip strong">${c.verified} verified</span><span class="chip">${c.lessons} of them lessons</span><span class="chip">${c.flagged} marked needs-changes</span>${c.stale ? `<span class="chip warn-chip">${c.stale} changed since checked</span>` : ''}</div></section>
  <section class="card" aria-labelledby="h-pv-x"><h2 id="h-pv-x">1. Send a review copy</h2><p class="muted small">Pick a certification. The copy lists the lessons that are not verified yet, so a reviewer can read them without installing anything.</p>
  <div class="row"><label for="pv-exam">Certification</label><select id="pv-exam" data-input="verified-exam">${exams.map(([k, n]) => `<option value="${esc(k)}" ${k === exam ? 'selected' : ''}>${esc(k)} (${n} lessons)</option>`).join('')}</select><label><input type="checkbox" data-input="verified-withq" ${PV.withQ ? 'checked' : ''}> include up to 60 questions</label><button class="btn" data-action="verified-export" data-exam="${esc(exam)}">Download review copy</button></div></section>
  <section class="card" aria-labelledby="h-pv-i"><h2 id="h-pv-i">2. Import the reviewer's sheet</h2><p class="muted small">Choose the verification sheet (.json) the reviewer sent back. Only ids this app knows are applied.</p>
  <label class="btn" for="pv-file">Choose sheet</label><input id="pv-file" type="file" accept="application/json,.json" data-input="verified-file" style="position:absolute;left:-9999px"></section>
  ${log.length ? `<section class="card"><h2>Recent reviews</h2><ul>${log.map(x => `<li>${esc(x.on)} · ${esc(x.by)}: ${x.verified} verified, ${x.flagged} needs-changes${x.unknown ? `, ${x.unknown} unknown ids skipped` : ''}</li>`).join('')}</ul></section>` : ''}
  ${c.flagged ? `<section class="card"><h2>Marked needs-changes</h2><ul>${Object.entries(d.flags).slice(0, 30).map(([id, f]) => `<li><strong>${esc(id)}</strong> (${esc(f.by)}, ${esc(f.on)}): ${esc(f.note)}</li>`).join('')}</ul></section>` : ''}`;
}
registerFeature({
  id: 'verified', views: { verified: () => pvView() },
  nav: [{ route: 'verified', label: 'Practitioner-Verified', group: 'Data', after: 'packs', icon: '<path d="M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6z"/><path d="M9 12l2 2 4-4"/>' }],
  actions: { 'verified-export': (d) => { const r = pvReviewCopy(d.exam, PV.withQ); downloadText(`review-copy-${d.exam}-${isoDate(Date.now())}.md`, r.text); PV.msg = `Review copy downloaded with ${r.count} items.`; render(); } },
  inputs: {
    'verified-exam': (d, el) => { PV.exam = el.value; render(); },
    'verified-withq': (d, el) => { PV.withQ = !!el.checked; },
    'verified-file': async (d, el) => {
      const f = el.files && el.files[0]; if (!f) return;
      try {
        const sheet = JSON.parse(await f.text()); const v = pvValidateSheet(sheet);
        if (v.e.length) { PV.msg = 'That sheet was not applied: ' + v.e.slice(0, 4).join('; '); render(); return; }
        if (sheet.checksum) { const want = await pvSha(pvCanon({ reviewer: sheet.reviewer, reviewedOn: sheet.reviewedOn, scope: sheet.scope, items: sheet.items })); if (!sheet.checksum.value || sheet.checksum.value !== want) { PV.msg = 'That sheet was not applied: its checksum does not match, so it was changed after it was made.'; render(); return; } }
        const r = pvApply(sheet); PV.msg = `Applied: ${r.ok} verified, ${r.flagged} marked needs-changes${r.unknown.length ? `, ${r.unknown.length} ids not found in this app were skipped` : ''}.`;
      } catch (err) { PV.msg = 'That file could not be read as a verification sheet.'; }
      render();
    }
  },
  mergeImport(ws) { const inc = ws && ws.verified; if (!inc || typeof inc !== 'object') return; const d = pvData(); for (const k of ['items', 'flags']) for (const [id, v] of Object.entries(inc[k] || {})) { const cur = d[k][id]; if (v && typeof v === 'object' && (!cur || String(v.on) > String(cur.on))) d[k][id] = v; } }
});
