#!/usr/bin/env node
/* Validates src/content/triage/triage.json (gauntlet cards, decision trees, cross-cloud map). Usage: node tools/validate-triage.js [file] */
const fs = require('fs'), path = require('path');
function validate(doc) {
  const errs = []; const e = m => errs.push(m);
  if (!doc || doc.format !== 'cloudwalker-triage' || doc.version !== 1 || !Array.isArray(doc.cards) || !Array.isArray(doc.trees) || !Array.isArray(doc.map)) return ['The file must be { format: "cloudwalker-triage", version: 1, cards, trees, map }.'];
  const ids = new Set();
  for (const c of doc.cards) {
    const w = `card ${c && c.id}`; if (!c || !/^[a-z0-9][a-z0-9-]{2,40}$/.test(c.id || '')) { e(`${w}: bad id`); continue; } if (ids.has(c.id)) e(`${w}: duplicate id`); ids.add(c.id);
    if (!['AWS', 'Google Cloud', 'Azure'].includes(c.cloud)) e(`${w}: bad cloud`);
    for (const k of ['topic', 'prompt', 'why']) if (!String(c[k] || '').trim()) e(`${w}: ${k} is required`);
    const o = c.options || []; if (o.length < 3 || o.length > 4) e(`${w}: 3 or 4 options`);
    if (new Set(o.map(x => x.id)).size !== o.length) e(`${w}: duplicate option ids`);
    if (new Set(o.map(x => x.label)).size !== o.length) e(`${w}: duplicate option labels`);
    for (const x of o) if (!String(x.label || '').trim() || !String(x.when || '').trim()) e(`${w}: option ${x.id} needs label and "when"`);
    if (!o.some(x => x.id === c.answer)) e(`${w}: answer is not one of the options`);
  }
  const tids = new Set();
  for (const t of doc.trees) {
    const w = `tree ${t && t.id}`; if (!t || !/^tree-[a-z0-9-]+$/.test(t.id || '')) { e(`${w}: id must start with "tree-"`); continue; } if (tids.has(t.id)) e(`${w}: duplicate id`); tids.add(t.id);
    if (!String(t.title || '').trim()) e(`${w}: title required`);
    const N = t.nodes || {}, R = t.results || {}; if (!N[t.start]) e(`${w}: start node missing`);
    const seen = new Set(), usedR = new Set(); const walk = (id, stack) => {
      if (R[id]) { usedR.add(id); return; } const n = N[id]; if (!n) { e(`${w}: "${id}" is neither a node nor a result`); return; }
      if (stack.includes(id)) { e(`${w}: loop at ${id}`); return; } if (seen.has(id)) return; seen.add(id);
      if (!String(n.q || '').trim()) e(`${w}: node ${id} needs a question`); walk(n.yes, [...stack, id]); walk(n.no, [...stack, id]);
    }; walk(t.start, []);
    for (const k of Object.keys(N)) if (!seen.has(k)) e(`${w}: node ${k} is unreachable`); for (const k of Object.keys(R)) { if (!usedR.has(k)) e(`${w}: result ${k} is never reached`); const r = R[k]; if (!r.answer || !r.names || !r.why) e(`${w}: result ${k} needs answer, names, why`); }
  }
  const cs = new Set();
  for (const r of doc.map) { const w = `map row ${r && r.concept}`; for (const k of ['concept', 'aws', 'gcp', 'azure', 'key']) if (!String((r || {})[k] || '').trim()) e(`${w}: ${k} is required (the key difference is mandatory)`); if (cs.has(r.concept)) e(`${w}: duplicate`); cs.add(r.concept); }
  return errs;
}
module.exports = { validate };
if (require.main === module) { const f = process.argv[2] || path.join(__dirname, '..', 'src/content/triage/triage.json'); const errs = validate(JSON.parse(fs.readFileSync(f, 'utf8'))); if (errs.length) { console.error(errs.join('\n')); process.exit(1); } console.log('Triage content is valid.'); }
