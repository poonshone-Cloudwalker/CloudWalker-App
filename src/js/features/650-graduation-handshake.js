/* ================================================================== Graduation Handshake (CloudWalker -> Cloud Boardroom)
 * When a Professional Architect track reaches "Ready" on the Exam readiness page, this exports a readiness profile that Cloud Boardroom can
 * import to unlock its junior-to-principal scenarios. It is a file handoff: there is no live link between the two apps, and nothing is uploaded.
 * The profile records what "Ready" meant at the time (the rules and each check), so Boardroom does not have to guess, and it is signed with the
 * same on-device key as the Skill Dossier, so Boardroom can tell that the file was not edited. Only what Boardroom needs is included: no answers,
 * notes or free text. Format and import rules: docs/readiness-profile.md.
 *
 * Profile: { format: 'cloudwalker-readiness-profile', v: 1, payload: { issuedAt, learner: { name }, track: { exam, name, vendor, tier }, readiness: { verdict,
 *   label, checksMet, checksTotal, checks: [{ id, label, met }], rules: { sim, dom, fresh, drills } }, domains: [{ name, weight, score, enough }],
 *   evidence: { simulations, drills, dossierKeyId }, notice }, publicKey, keyId, signature }
 * Saved data: S.ws.handshake = { v, name, issued: [{ t, exam, keyId }], updated }. Routes: #/handshake. */
const GH_FORMAT = 'cloudwalker-readiness-profile';
const ghIsArchitect = code => { const m = examMetaFor(code) || {}; return /architect/i.test(m.name || '') && ['professional', 'expert'].includes(m.tier); };
function ghData() { const d = (S.ws.handshake ||= { v: 1, name: '', issued: [], updated: 0 }); if (!Array.isArray(d.issued)) d.issued = []; return d; }
function ghSave() { ghData().updated = Date.now(); markDirty(); persistSoon(SAVE_QUICK); }
/* Pure: build the payload from a readiness result (rdCompute output), the exam's meta and the rules. */
function ghPayload(code, meta, r, thr, evidence, name, today) {
  return { issuedAt: today, learner: { name: String(name || '').replace(/\s+/g, ' ').trim().slice(0, 80) }, track: { exam: code, name: meta.name || code, vendor: meta.vendor || '', tier: meta.tier || '' },
    readiness: { verdict: r.verdict, label: ({ ready: 'Exam-ready', almost: 'Almost there', building: 'Building' })[r.verdict] || r.verdict, checksMet: r.met, checksTotal: r.checks.length, checks: r.checks.map(c => ({ id: c.id, label: c.label, met: !!c.met })), rules: { sim: thr.sim, dom: thr.dom, fresh: thr.fresh, drills: thr.drills } },
    domains: r.doms.map(d => ({ name: d.name, weight: d.weight, score: d.score, enough: !!d.enough })), evidence, notice: 'Issued by BluePrint CloudWalker from the learner\'s own practice on one device. A valid signature means the file was not edited since it was signed; it does not prove identity or that the practice was done honestly.' };
}
/* Pure: what Cloud Boardroom (or any importer) should check before it unlocks anything. Returns a list of problems; empty means acceptable. */
function ghAcceptable(p) {
  const e = []; if (!p || typeof p !== 'object' || !p.readiness || !p.track) return ['not a readiness profile'];
  if (p.readiness.verdict !== 'ready') e.push('the track is not marked ready');
  if (p.readiness.checksMet !== p.readiness.checksTotal || !Array.isArray(p.readiness.checks) || p.readiness.checks.some(c => !c.met)) e.push('not every readiness check is met');
  if (!p.track.exam) e.push('no exam code');
  return e;
}
function ghStatus() {
  const codes = rdExams().filter(ghIsArchitect); const rows = codes.map(code => { const r = rdCompute(rdInputs(code)); return { code, meta: examMetaFor(code) || {}, r }; });
  return rows;
}
const GH = { msg: '' };
function ghView() {
  const d = ghData(); const rows = ghStatus();
  return `<div class="page-head"><div><h1>Graduation handshake</h1><p class="muted">When a Professional Architect track reaches Ready, export a signed readiness profile and import it into Cloud Boardroom to unlock its junior-to-principal scenarios. It is a file you carry across: nothing is uploaded and the two apps are not connected.</p></div></div>
  ${GH.msg ? `<div class="card" role="status"><p>${esc(GH.msg)}</p></div>` : ''}
  <section class="card"><div class="row"><label for="gh-name">Name on the profile</label><input id="gh-name" type="text" maxlength="80" value="${esc(d.name)}" data-input="handshake-name" autocomplete="name"></div></section>
  ${rows.length ? rows.map(({ code, meta, r }) => `<section class="card" aria-label="${esc(meta.name || code)}"><div class="row"><h2>${esc(meta.name || code)}</h2><span class="spacer"></span><span class="chip ${r.verdict === 'ready' ? 'strong' : ''}">${esc({ ready: 'Ready', almost: 'Almost there', building: 'Building' }[r.verdict])}</span><span class="chip">${r.met} of ${r.checks.length} checks</span></div>
    <ul>${r.checks.map(c => `<li>${c.met ? '✓' : '○'} ${esc(c.label)}</li>`).join('')}</ul>
    ${r.verdict === 'ready' ? `<button class="btn primary" data-action="handshake-export" data-exam="${esc(code)}">Export readiness profile</button>` : `<p class="muted small">The profile unlocks once every check is met. <a href="#/readiness">See what is left</a></p>`}</section>`).join('') : '<section class="card"><p class="muted">No Professional Architect track has practice questions in this app yet.</p></section>'}
  ${d.issued.length ? `<section class="card"><h2>Exported before</h2><ul>${d.issued.slice(-5).reverse().map(x => `<li>${esc(isoDate(x.t))}: ${esc(x.exam)} (key ${esc(x.keyId)})</li>`).join('')}</ul></section>` : ''}`;
}
registerFeature({
  id: 'handshake', views: { handshake: () => ghView() },
  nav: [{ route: 'handshake', label: 'Graduation handshake', group: 'Progress', after: 'dossier', icon: '<path d="M3 12l5-5 4 3 4-3 5 5"/><path d="M8 17l3 3 2-2 2 2 3-3"/>' }],
  actions: { 'handshake-export': async (d) => {
    try {
      const code = d.exam; const r = rdCompute(rdInputs(code)); if (r.verdict !== 'ready') { GH.msg = 'That track is not ready yet, so nothing was exported.'; render(); return; }
      let sims = 0; try { sims = (rdInputs(code).sims || []).length; } catch (e) { }
      const k = await pdKey(true); const ev = { simulations: sims, drills: rdInputs(code).drills, dossierKeyId: await pdKeyId(k.pub) };
      const payload = ghPayload(code, examMetaFor(code) || {}, r, rdData().thr, ev, ghData().name, isoDate(Date.now()));
      const doc = await pdSign(payload, GH_FORMAT); downloadText(`readiness-profile-${code}-${isoDate(Date.now())}.json`, JSON.stringify(doc, null, 1), 'application/json');
      ghData().issued.push({ t: Date.now(), exam: code, keyId: doc.keyId }); ghData().issued = ghData().issued.slice(-20); ghSave(); GH.msg = `Exported the ${code} readiness profile, signed with key ${doc.keyId}. Import this file in Cloud Boardroom.`;
    } catch (err) { GH.msg = 'Could not export: ' + (err && err.message ? err.message : 'this browser does not support signing.'); }
    render(); } },
  inputs: { 'handshake-name': (d, el) => { ghData().name = el.value; ghSave(); } },
  mergeImport(ws) { const inc = ws && ws.handshake; if (!inc || typeof inc !== 'object') return; const d = ghData(); if (!d.name && inc.name) d.name = inc.name; for (const x of inc.issued || []) if (x && !d.issued.some(y => y.t === x.t)) d.issued.push(x); }
});
