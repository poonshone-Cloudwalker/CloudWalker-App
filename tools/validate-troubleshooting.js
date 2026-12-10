#!/usr/bin/env node
/* Validates src/content/troubleshooting/scenarios.json. Usage: node tools/validate-troubleshooting.js [file]. Exit 1 on errors. */
const fs = require('fs'), path = require('path');
function validate(doc) {
  const errs = []; const e = m => errs.push(m);
  if (!doc || doc.format !== 'cloudwalker-troubleshooting' || doc.version !== 1 || !Array.isArray(doc.scenarios)) return ['The file must be { format: "cloudwalker-troubleshooting", version: 1, scenarios: [...] }.'];
  const ids = new Set();
  for (const s of doc.scenarios) {
    const w = `scenario ${s && s.id}`; if (!s || !/^[a-z0-9][a-z0-9-]{2,60}$/.test(s.id || '')) { e(`${w}: bad id`); continue; } if (ids.has(s.id)) e(`${w}: duplicate id`); ids.add(s.id);
    if (!['AWS', 'Google Cloud', 'Azure'].includes(s.vendor)) e(`${w}: bad vendor`);
    for (const k of ['title', 'topic']) if (!String(s[k] || '').trim()) e(`${w}: ${k} is required`);
    if (!(s.minutes >= 5 && s.minutes <= 15)) e(`${w}: minutes 5 to 15`);
    if (s.origin !== 'generated-practice' || s.reviewStatus !== 'draft') e(`${w}: must be origin generated-practice and reviewStatus draft`);
    if (!s.ticket || !s.ticket.from || !s.ticket.when || !s.ticket.changed) e(`${w}: ticket needs from, when, changed`);
    if (!s.interview || !s.interview.prompt || !s.interview.model) e(`${w}: interview needs prompt and model`);
    if (!Array.isArray(s.docLinks) || !s.docLinks.length || !s.docLinks.every(l => l && l.title && /^https:\/\//.test(l.url))) e(`${w}: docLinks need a title and an https url`);
    const uniq = (arr, what) => { const x = (arr || []).map(a => a.id); if (new Set(x).size !== x.length) e(`${w}: duplicate ${what} ids`); return new Set(x); };
    const checkIds = uniq(s.checks, 'check'), causeIds = uniq(s.causes, 'cause'), fixIds = uniq(s.fixes, 'fix');
    if (checkIds.size < 4 || checkIds.size > 8) e(`${w}: 4 to 8 checks`); if (causeIds.size < 3) e(`${w}: at least 3 causes`); if (fixIds.size < 4) e(`${w}: at least 4 fixes`);
    for (const c of s.causes || []) if (!c.label || !c.no) e(`${w}: cause ${c.id} needs label and "no" text`);
    if (!Array.isArray(s.variants) || s.variants.length < 2 || s.variants.length > 4) { e(`${w}: 2 to 4 variants`); continue; }
    const usedFix = new Set(s.variants.map(v => v.fix));
    for (const f of s.fixes) if (!usedFix.has(f.id) && !String(f.why_not || '').trim()) e(`${w}: decoy fix ${f.id} needs a why_not`);
    const vc = new Set();
    for (const v of s.variants) {
      const vw = `${w} variant ${v.id}`; if (!causeIds.has(v.cause)) e(`${vw}: cause not found`); if (!fixIds.has(v.fix)) e(`${vw}: fix not found`); if (vc.has(v.cause)) e(`${vw}: two variants share a cause`); vc.add(v.cause);
      for (const k of ['symptom', 'root', 'next']) if (!String(v[k] || '').trim()) e(`${vw}: ${k} is required`);
      for (const id of checkIds) if (!String((v.ev || {})[id] || '').trim()) e(`${vw}: evidence missing for check ${id}`);
      if (!Array.isArray(v.quickest) || !v.quickest.length || !v.quickest.every(q => checkIds.has(q))) e(`${vw}: quickest must list valid check ids`);
    }
  }
  return errs;
}
module.exports = { validate };
if (require.main === module) { const f = process.argv[2] || path.join(__dirname, '..', 'src/content/troubleshooting/scenarios.json'); const errs = validate(JSON.parse(fs.readFileSync(f, 'utf8'))); if (errs.length) { console.error(errs.join('\n')); process.exit(1); } console.log('Troubleshooting scenarios are valid.'); }
