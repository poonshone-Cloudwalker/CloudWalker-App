#!/usr/bin/env node
/* Validates src/content/drills/drills.json (the console drills). Usage: node tools/validate-drills.js [file]
 * Exit code 1 if anything is wrong. Also used by tests/suite/drills.js. */
const fs = require('fs'), path = require('path');
const VENDORS = ['AWS', 'Google Cloud', 'Azure'];
function validate(doc) {
  const errs = []; const e = m => errs.push(m);
  if (!doc || doc.format !== 'cloudwalker-drills' || doc.version !== 1 || !Array.isArray(doc.drills)) return ['The file must be { format: "cloudwalker-drills", version: 1, drills: [...] }.'];
  const ids = new Set();
  for (const d of doc.drills) {
    const w = `drill ${d && d.id}`;
    if (!d || !/^[a-z0-9][a-z0-9-]{2,60}$/.test(d.id || '')) { e(`${w}: id must be lowercase letters, digits and hyphens`); continue; }
    if (ids.has(d.id)) e(`${w}: duplicate id`); ids.add(d.id);
    if (!VENDORS.includes(d.vendor)) e(`${w}: vendor must be one of ${VENDORS.join(', ')}`);
    for (const k of ['title', 'goal', 'why', 'topic', 'costNote']) if (typeof d[k] !== 'string' || !d[k].trim()) e(`${w}: ${k} is required`);
    if (!(d.minutes >= 3 && d.minutes <= 15)) e(`${w}: minutes must be 3 to 15`);
    if (!Array.isArray(d.exams) || !d.exams.length) e(`${w}: exams must list at least one exam code`);
    if (typeof d.baseCost !== 'number') e(`${w}: baseCost must be a number`);
    if (d.origin !== 'generated-practice' || d.reviewStatus !== 'draft') e(`${w}: new drills must be origin generated-practice and reviewStatus draft`);
    if (!Array.isArray(d.docLinks) || !d.docLinks.length || !d.docLinks.every(l => l && l.title && /^https:\/\//.test(l.url))) e(`${w}: docLinks need a title and an https url`);
    if (!Array.isArray(d.steps) || d.steps.length < 2 || d.steps.length > 6) { e(`${w}: 2 to 6 steps`); continue; }
    const stepFields = {}; const sids = new Set();
    for (const s of d.steps) {
      const sw = `${w} step ${s && s.id}`;
      if (!s || !/^s\d+$/.test(s.id || '')) { e(`${sw}: id must look like s1`); continue; } if (sids.has(s.id)) e(`${sw}: duplicate step id`); sids.add(s.id);
      for (const k of ['screen', 'title', 'instruction', 'submit', 'nudge', 'hint', 'explain']) if (typeof s[k] !== 'string' || !s[k].trim()) e(`${sw}: ${k} is required`);
      if (!Array.isArray(s.fields) || !s.fields.length) { e(`${sw}: needs fields`); continue; }
      const f = (stepFields[s.id] = {});
      for (const x of s.fields) {
        const fw = `${sw} field ${x && x.id}`; if (!x || !x.id || !x.label) { e(`${fw}: id and label are required`); continue; } if (f[x.id]) e(`${fw}: duplicate field id`); f[x.id] = x;
        if (x.type === 'select') {
          if (!Array.isArray(x.options) || x.options.length < 2) { e(`${fw}: a select needs at least 2 options`); continue; }
          const vs = x.options.map(o => o.v); if (new Set(vs).size !== vs.length) e(`${fw}: option values must be unique`);
          const ok = x.options.filter(o => o.ok).length; if (ok !== 1) e(`${fw}: exactly one option must be ok (found ${ok})`);
          for (const o of x.options) { if (typeof o.l !== 'string' || !o.l) e(`${fw}: option ${o.v} needs a label`); if (!o.ok && !String(o.why || '').trim()) e(`${fw}: wrong option ${o.v} needs a "why" explanation`); if (typeof o.cost !== 'number') e(`${fw}: option ${o.v} needs a numeric cost`); }
        } else if (x.type === 'toggle') { if (typeof x.expect !== 'boolean') e(`${fw}: a toggle needs expect true or false`); if (!String(x.why || '').trim()) e(`${fw}: a toggle needs a "why"`); }
        else e(`${fw}: type must be select or toggle`);
      }
    }
    if (!Array.isArray(d.checks) || !d.checks.length) e(`${w}: needs checks`);
    for (const c of d.checks || []) {
      const f = stepFields[c.step] && stepFields[c.step][c.field]; if (!f) { e(`${w}: check "${c.label}" points at a step or field that does not exist`); continue; }
      if (f.type === 'select' && !f.options.some(o => o.v === c.equals)) e(`${w}: check "${c.label}" expects a value that is not an option`);
      if (f.type === 'toggle' && typeof c.equals !== 'boolean') e(`${w}: check "${c.label}" must expect true or false`);
      if (!c.pass || !c.fail) e(`${w}: check "${c.label}" needs pass and fail text`);
    }
  }
  return errs;
}
module.exports = { validate };
if (require.main === module) {
  const file = process.argv[2] || path.join(__dirname, '..', 'src/content/drills/drills.json'); const errs = validate(JSON.parse(fs.readFileSync(file, 'utf8')));
  if (errs.length) { console.error(errs.join('\n')); process.exit(1); } console.log('Drills are valid.');
}
