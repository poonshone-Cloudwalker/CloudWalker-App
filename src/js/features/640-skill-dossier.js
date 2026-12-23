/* ================================================================== Skill Dossier (signed, verifiable evidence of what you did)
 * Turns finished practice (post-mortem replays, bootcamp labs passed, ADRs, break-fix tickets) into a record a recruiter can check.
 * The record is signed in the browser with an ECDSA P-256 key made on this device (Web Crypto). The private key never leaves the device and
 * is kept outside the saved workspace, so backups and exports do not carry it. The file carries the public key and the signature, so anyone
 * can confirm the content has not been changed since it was signed. The shareable page is one HTML file that verifies itself offline.
 *
 * What a signature proves: the content is exactly what this key signed. It does NOT prove who you are, and it does not prove the timings or
 * notes were honest; the dossier says so. Names are what you type. To tie a dossier to you, publish the key id on a profile you control.
 * Nothing is uploaded: you choose what to include and where to put the file. Free-text notes, links and evidence are never included.
 *
 * Dossier: { format: 'cloudwalker-skill-dossier', v: 1, payload: { issuedAt, learner: { name }, sections: [{ type, title, items: [...] }], notice },
 *   publicKey: <JWK>, keyId, signature: <base64url of the IEEE P1363 signature over the canonical JSON of payload> }
 * Saved data: S.ws.dossier = { v, name, picks: { <section>: bool }, issued: [{ t, keyId, items }], updated }. Private key: localStorage "cw-dossier-key-v1".
 * Routes: #/dossier. Pure/async helpers (tested): pdCanon, pdVerify. */
const PD_FORMAT = 'cloudwalker-skill-dossier', PD_KEY = 'cw-dossier-key-v1';
const PD_NOTICE = 'A valid signature shows that this record has not been changed since the key holder signed it. It does not prove who the person is, or that the times and scores are honest. Treat it as a record that can be checked, not as a credential.';
/* These two functions are also copied into the shareable page, so they must not use anything outside themselves. */
function pdCanon(o) { return JSON.stringify(o, (k, v) => (v && typeof v === 'object' && !Array.isArray(v)) ? Object.fromEntries(Object.keys(v).sort().map(x => [x, v[x]])) : v); }
async function pdVerify(d) {
  try {
    if (!d || (d.format !== 'cloudwalker-skill-dossier' && d.format !== 'cloudwalker-readiness-profile') || d.v !== 1 || !d.payload || !d.publicKey || typeof d.signature !== 'string') return { ok: false, why: 'This is not a signed CloudWalker file.' };
    const canon = (o) => JSON.stringify(o, (k, v) => (v && typeof v === 'object' && !Array.isArray(v)) ? Object.fromEntries(Object.keys(v).sort().map(x => [x, v[x]])) : v);
    const b64 = s => { s = s.replace(/-/g, '+').replace(/_/g, '/'); while (s.length % 4) s += '='; const bin = atob(s); return Uint8Array.from(bin, c => c.charCodeAt(0)); };
    const key = await crypto.subtle.importKey('jwk', d.publicKey, { name: 'ECDSA', namedCurve: 'P-256' }, false, ['verify']);
    const ok = await crypto.subtle.verify({ name: 'ECDSA', hash: 'SHA-256' }, key, b64(d.signature), new TextEncoder().encode(canon(d.payload)));
    const h = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(canon({ crv: d.publicKey.crv, kty: d.publicKey.kty, x: d.publicKey.x, y: d.publicKey.y })));
    const keyId = [...new Uint8Array(h)].slice(0, 8).map(x => x.toString(16).padStart(2, '0')).join('');
    if (d.keyId && d.keyId !== keyId) return { ok: false, why: 'The key id does not match the key.' };
    return ok ? { ok: true, keyId } : { ok: false, why: 'The signature does not match the content. It was changed after it was signed.' };
  } catch (e) { return { ok: false, why: 'This file could not be checked.' }; }
}
const pdB64 = buf => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
async function pdKeyId(pub) { const h = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(pdCanon({ crv: pub.crv, kty: pub.kty, x: pub.x, y: pub.y }))); return [...new Uint8Array(h)].slice(0, 8).map(x => x.toString(16).padStart(2, '0')).join(''); }
function pdStored() { try { const k = JSON.parse(localStorage.getItem(PD_KEY) || 'null'); return k && k.pub && k.priv ? k : null; } catch (e) { return null; } }
async function pdKey(make) {
  let k = pdStored(); if (k || !make) return k;
  const pair = await crypto.subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, true, ['sign', 'verify']);
  k = { pub: await crypto.subtle.exportKey('jwk', pair.publicKey), priv: await crypto.subtle.exportKey('jwk', pair.privateKey), made: Date.now() };
  try { localStorage.setItem(PD_KEY, JSON.stringify(k)); } catch (e) { throw new Error('This browser would not keep the signing key.'); }
  return k;
}
async function pdSign(payload, format) {
  const k = await pdKey(true); const priv = await crypto.subtle.importKey('jwk', k.priv, { name: 'ECDSA', namedCurve: 'P-256' }, false, ['sign']);
  const sig = await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, priv, new TextEncoder().encode(pdCanon(payload)));
  const pub = { kty: k.pub.kty, crv: k.pub.crv, x: k.pub.x, y: k.pub.y };
  return { format: format || PD_FORMAT, v: 1, payload, publicKey: pub, keyId: await pdKeyId(pub), signature: pdB64(sig) };
}
/* ---------- gather */
function pdData() { const d = (S.ws.dossier ||= { v: 1, name: '', picks: {}, issued: [], updated: 0 }); if (!d.picks || typeof d.picks !== 'object') d.picks = {}; if (!Array.isArray(d.issued)) d.issued = []; return d; }
function pdSave() { pdData().updated = Date.now(); markDirty(); persistSoon(SAVE_QUICK); }
const pdLim = (s, n) => String(s ?? '').replace(/\s+/g, ' ').trim().slice(0, n);
function pdSections() {
  const out = [];
  const pm = typeof pmRunsForDossier === 'function' ? pmRunsForDossier() : [];
  if (pm.length) out.push({ type: 'postmortem', title: 'Production incident replays', items: pm.map(r => ({ scenario: pdLim(r.title, 120), cloud: r.cloud, exam: r.exam, attempts: r.attempts, bestScorePct: r.score, timeToResolutionSecs: r.secs, outcome: r.status, steps: r.path.map(p => ({ stage: pdLim(p.title, 100), choice: pdLim(p.label, 200), result: p.outcome, secs: p.secs })) })) });
  let labs = []; try { labs = Object.entries(bcData().labs).filter(([, r]) => r && r.status === 'passed').map(([id, r]) => { const l = bcLab(id); const sc = BC_SCORE_FIELDS.map(f => r[f]).filter(x => Number.isFinite(x)); return { lab: id, title: pdLim(l ? l.title : id, 120), completed: r.completed || '', averageScoreOutOf4: sc.length ? Math.round(sc.reduce((a, b) => a + b, 0) / sc.length * 10) / 10 : null, cleanupVerified: !!r.cleanup_verified }; }); } catch (e) { labs = []; }
  if (labs.length) out.push({ type: 'labs', title: 'Bootcamp labs passed', items: labs });
  const adrs = (S.ws.adrs || []).filter(a => a && a.title).map(a => { let q = null; try { q = adrQuality(a).total; } catch (e) { } return { id: a.id, title: pdLim(a.title, 140), status: pdLim(a.status, 30), optionsConsidered: Array.isArray(a.options) ? a.options.filter(o => o && o.name).length : 0, qualityScore: q }; });
  if (adrs.length) out.push({ type: 'adr', title: 'Architecture decision records', items: adrs });
  let tix = []; try { tix = Object.entries(tbData().runs).filter(([, r]) => r && r.done > 0).map(([id, r]) => { const s = tbGet(id); return { ticket: pdLim(s ? s.title : id, 120), completions: r.done, checksOnLastRun: r.last ? r.last.checks : null }; }); } catch (e) { tix = []; }
  if (tix.length) out.push({ type: 'tickets', title: 'Break-fix tickets resolved', items: tix });
  return out;
}
function pdBuildPayload(name, picks) {
  const secs = pdSections().filter(s => picks[s.type] !== false);
  return { issuedAt: new Date().toISOString().slice(0, 10), learner: { name: pdLim(name, 80) }, tool: 'BluePrint CloudWalker', sections: secs, notice: PD_NOTICE };
}
/* ---------- shareable page */
const CLOSE = '<' + '/script>'; /* a literal closing script tag in this file would end the app's own script */
function pdPage(d) {
  const json = JSON.stringify(d).replace(/</g, String.fromCharCode(92) + 'u003c'); const p = d.payload;
  const items = s => s.items.map(it => `<li>${Object.entries(it).filter(([k, v]) => k !== 'steps' && v !== null && v !== '').map(([k, v]) => `<span><b>${esc(k)}</b>: ${esc(v)}</span>`).join(' · ')}${it.steps ? `<ol>${it.steps.map(t => `<li>${esc(t.stage)}: ${esc(t.choice)} (${esc(t.result)}, ${t.secs}s)</li>`).join('')}</ol>` : ''}</li>`).join('');
  const body = `<h1>Skill Dossier: ${esc(p.learner.name || 'Unnamed')}</h1><p>Issued ${esc(p.issuedAt)} · key ${esc(d.keyId)}</p><div id="v" class="v">Checking signature…</div>${p.sections.map(s => `<h2>${esc(s.title)}</h2><ul>${items(s)}</ul>`).join('')}<p class="n">${esc(p.notice)}</p>`;
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Skill Dossier: ${esc(p.learner.name || 'Unnamed')}</title><style>body{font:16px/1.5 system-ui,sans-serif;max-width:760px;margin:24px auto;padding:0 16px;color:#1b1b1f}li{margin:6px 0}span{margin-right:6px}.v{padding:10px 12px;border-radius:8px;background:#eee;font-weight:600}.v.ok{background:#d9f2e0;color:#0b5a25}.v.no{background:#fbdcd9;color:#8c1d18}.n{color:#555;font-size:14px;margin-top:28px}</style></head><body>${body}<script type="application/json" id="d">${json}${CLOSE}<script>${pdCanon.toString()}\n${pdVerify.toString()}\n(async()=>{const d=JSON.parse(document.getElementById('d').textContent);const r=await pdVerify(d);const e=document.getElementById('v');e.className='v '+(r.ok?'ok':'no');e.textContent=r.ok?'Signature valid: this content has not been changed since it was signed (key '+r.keyId+').':'Signature NOT valid: '+r.why;})();${CLOSE}</body></html>`;
}
/* ---------- view */
const PD = { msg: '', check: null, busy: false };
function pdView() {
  const d = pdData(); const secs = pdSections(); const k = pdStored();
  return `<div class="page-head"><div><h1>Skill Dossier</h1><p class="muted">Turn what you have actually done into a record someone else can check. It lists your incident replays, labs passed, ADRs and tickets. You sign it on this device, and a recruiter can open the file and see whether it was changed. It does not prove who you are or that the times are honest, and it says so.</p></div></div>
  ${PD.msg ? `<div class="card" role="status"><p>${esc(PD.msg)}</p></div>` : ''}
  <section class="card" aria-labelledby="h-pd-1"><h2 id="h-pd-1">1. What to include</h2>
  <div class="row"><label for="pd-name">Name on the dossier</label><input id="pd-name" type="text" maxlength="80" value="${esc(d.name)}" data-input="dossier-name" autocomplete="name"></div>
  ${secs.length ? secs.map(s => `<label class="row"><input type="checkbox" data-input="dossier-pick" data-sec="${esc(s.type)}" ${d.picks[s.type] === false ? '' : 'checked'}> ${esc(s.title)} (${s.items.length})</label>`).join('') : '<p class="muted">Nothing to include yet. Finish a post-mortem replay, pass a bootcamp lab, write an ADR or resolve a ticket first.</p>'}
  <p class="small muted">Free-text notes, personal links and lab evidence are never included.</p></section>
  <section class="card" aria-labelledby="h-pd-2"><h2 id="h-pd-2">2. Sign and download</h2><p class="muted small">${k ? 'Your signing key is on this device.' : 'A signing key will be created on this device the first time.'} The key is not part of your backups; if you lose this device you will get a new key id.</p>
  <div class="row"><button class="btn primary" data-action="dossier-make" ${secs.length && !PD.busy ? '' : 'disabled'}>Create signed dossier</button></div>
  ${d.issued.length ? `<p class="small muted">Issued before: ${d.issued.slice(-3).reverse().map(x => `${esc(isoDate(x.t))} (key ${esc(x.keyId)}, ${x.items} items)`).join(', ')}</p>` : ''}</section>
  <section class="card" aria-labelledby="h-pd-3"><h2 id="h-pd-3">3. Check a dossier</h2><p class="muted small">Choose a dossier file (.json or the shareable .html) to see whether its signature holds.</p><label class="btn" for="pd-file">Choose file</label><input id="pd-file" type="file" accept="application/json,text/html,.json,.html" data-input="dossier-file" style="position:absolute;left:-9999px">
  ${PD.check ? `<p role="status" class="${PD.check.ok ? 'pm-good' : 'pm-bad'}"><strong>${PD.check.ok ? 'Signature valid' : 'Signature not valid'}</strong>: ${esc(PD.check.ok ? 'not changed since signed (key ' + PD.check.keyId + ').' : PD.check.why)}</p>` : ''}</section>`;
}
registerFeature({
  id: 'dossier', views: { dossier: () => pdView() },
  nav: [{ route: 'dossier', label: 'Skill dossier', group: 'Progress', after: 'certify', icon: '<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h7M9 17h5"/>' }],
  actions: { 'dossier-make': async () => {
    const d = pdData(); PD.busy = true; render();
    try { const payload = pdBuildPayload(d.name, d.picks); const n = payload.sections.reduce((a, s) => a + s.items.length, 0); if (!n) { PD.msg = 'Pick at least one section that has items.'; }
      else { const doc = await pdSign(payload); const base = `skill-dossier-${isoDate(Date.now())}`; downloadText(base + '.json', JSON.stringify(doc, null, 1), 'application/json'); setTimeout(() => downloadText(base + '.html', pdPage(doc), 'text/html'), 300); d.issued.push({ t: Date.now(), keyId: doc.keyId, items: n }); d.issued = d.issued.slice(-20); pdSave(); PD.msg = `Signed and downloaded two files: a .json record and a .html page that checks itself when opened. Share the .html file. Key id ${doc.keyId}.`; } }
    catch (err) { PD.msg = 'Could not sign: ' + (err && err.message ? err.message : 'this browser does not support signing.'); }
    PD.busy = false; render(); } },
  inputs: {
    'dossier-name': (d, el) => { pdData().name = el.value; pdSave(); },
    'dossier-pick': (d, el) => { pdData().picks[el.dataset.sec] = !!el.checked; pdSave(); },
    'dossier-file': async (d, el) => { const f = el.files && el.files[0]; if (!f) return; try { let t = await f.text(); const m = t.match(/<script type="application\/json" id="d">([\s\S]*?)<\/script>/); if (m) t = m[1]; PD.check = await pdVerify(JSON.parse(t)); } catch (e) { PD.check = { ok: false, why: 'That file could not be read.' }; } render(); }
  },
  mergeImport(ws) { const inc = ws && ws.dossier; if (!inc || typeof inc !== 'object') return; const d = pdData(); if (!d.name && inc.name) d.name = inc.name; for (const x of inc.issued || []) if (x && !d.issued.some(y => y.t === x.t)) d.issued.push(x); }
});
