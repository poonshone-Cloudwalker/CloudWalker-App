/* ================================================================== Production Post-Mortem Replay drills
 * Interactive incident timelines. Each stage shows simulated evidence (audit-log lines, a metrics table, an IAM diff) and asks for
 * one mitigation under a clock. A wrong choice does not just lose points: it sends you to a secondary-outage stage that you then have to
 * clean up. Nothing real is touched; every log line, address and account name is invented.
 *
 * Scenario: { id, title, cloud, exam, level, minutes, brief, stages: [{ id, title, secs, evidence: [{ kind: 'log' | 'metric' | 'iam', title, lines }],
 *   prompt, choices: [{ id, label, outcome: 'best' | 'ok' | 'bad', result, next, cascade? }] }], debrief: { summary, bestPath: [text], traps: [text] } }
 * `next` is a stage id or 'end'. A stage marked secondary:true is only reachable from a bad choice. Points per choice: best 10, ok 5, bad 0;
 * a stage answered after its clock ran out scores at most half. Scenario files can be imported (format cloudwalker-postmortem-scenarios).
 * Saved data: S.ws.postmortem = { v, runs: { <id>: { attempts, best, bestSecs, last } }, custom: [scenario], active, updated }.
 * Routes: #/postmortem, #/postmortem/run, #/postmortem/done. Pure helpers (tested in Node): pmValidate, pmScoreStage, pmMaxPoints. */
const PM_FORMAT = 'cloudwalker-postmortem-scenarios', PM_PTS = { best: 10, ok: 5, bad: 0 };
const pmL = (...a) => a;
const PM_SEED = [
{ id: 'pm-gcp-01', title: 'The invoice bucket went public', cloud: 'GCP', exam: 'ACE', level: 'Associate', minutes: 8,
  brief: 'A Security Command Center finding says the production invoice bucket is readable by anyone. Finance is generating invoices from it right now. Contain it without breaking the business, then find out who downloaded what.',
  stages: [
  { id: 's1', title: '09:47 Alert: public bucket', secs: 90, evidence: [
    { kind: 'log', title: 'Cloud Audit Logs (Admin Activity)', lines: pmL('09:41:07 storage.buckets.setIamPolicy  bucket=acme-invoices-prod', '  principal: dev-lead@acme.example   callerIp: 203.0.113.44', '  bindingDeltas: ADD role=roles/storage.objectViewer member=allUsers', '09:41:09 status: OK') },
    { kind: 'metric', title: 'Bucket egress (MB per hour)', lines: pmL('08:00  118', '09:00  124', '10:00  9,310  <-- spike after the policy change') },
    { kind: 'iam', title: 'IAM policy diff on gs://acme-invoices-prod', lines: pmL('  roles/storage.admin          group:platform-admins@acme.example', '  roles/storage.objectCreator  serviceAccount:invoice-svc@acme-prod.iam.gserviceaccount.com', '+ roles/storage.objectViewer   allUsers') }],
    prompt: 'Data is leaving the bucket now. What do you do first?',
    choices: [
    { id: 'a', label: 'Remove the allUsers binding and turn on public access prevention for the bucket', outcome: 'best', result: 'Egress drops to normal within minutes and the invoice service keeps working, because its own service account access was untouched.', next: 's2' },
    { id: 'b', label: 'Delete the bucket so nothing more can be downloaded', outcome: 'bad', result: 'The exposure stops, but so does everything else: the invoice service starts returning errors and the evidence is gone.', next: 's1x', cascade: true },
    { id: 'c', label: 'Rotate every service account key in the project', outcome: 'ok', result: 'Reasonable hygiene, but it does nothing about the allUsers binding. Egress keeps climbing while you work.', next: 's2' }] },
  { id: 's1x', secondary: true, title: '09:58 Secondary outage: invoicing is down', secs: 90, evidence: [
    { kind: 'log', title: 'invoice-svc application log', lines: pmL('09:57:31 ERROR googleapi: Error 404: The specified bucket does not exist. bucket=acme-invoices-prod', '09:57:31 ERROR failed to write invoice INV-88213', '09:57:44 ERROR failed to write invoice INV-88214') },
    { kind: 'metric', title: 'invoice-svc error rate', lines: pmL('09:50  0%', '09:55  0%', '09:58  100%') }],
    prompt: 'You created an outage. What now?',
    choices: [
    { id: 'a', label: 'Recreate the bucket with the same name, public access prevention on, and restore objects from the backup bucket', outcome: 'best', result: 'Invoicing recovers. You lost about ten minutes of invoices that must be regenerated, and the original audit trail now needs to be rebuilt from logs.', next: 's2' },
    { id: 'b', label: 'Change invoice-svc to write to a new bucket name and redeploy', outcome: 'ok', result: 'Service recovers, but downstream jobs that read the old name now fail quietly. You will meet them later.', next: 's2' },
    { id: 'c', label: 'Wait for the team that owns invoicing to notice', outcome: 'bad', result: 'The outage runs for 40 more minutes and finance escalates. The incident now has a customer impact line.', next: 's2' }] },
  { id: 's2', title: '10:20 Scope: who downloaded what?', secs: 90, evidence: [
    { kind: 'log', title: 'Data Access logs (storage.objects.get)', lines: pmL('09:43:12 principal=allUsers  callerIp=198.51.100.7   object=2026/11/INV-88001.pdf', '09:43:15 principal=allUsers  callerIp=198.51.100.7   object=2026/11/INV-88002.pdf', '... 1,942 more matching entries from 6 external addresses ...') }],
    prompt: 'The policy is fixed. How do you handle what already left?',
    choices: [
    { id: 'a', label: 'Query the Data Access logs for anonymous reads, export the list of objects and addresses, and hand it to the incident lead', outcome: 'best', result: 'You can state exactly which invoices were read and when. Legal can decide on notification.', next: 's3' },
    { id: 'b', label: 'Assume nothing important was taken since the policy is fixed now', outcome: 'bad', result: 'Roughly 1,900 invoices were downloaded. Nobody knows, so nobody notifies customers, and it comes out two weeks later.', next: 's3' },
    { id: 'c', label: 'Ask every developer whether they shared the link', outcome: 'ok', result: 'Slow and not evidence. It tells you who changed it, not what was read.', next: 's3' }] },
  { id: 's3', title: '11:05 Stop it happening again', secs: 60, evidence: [
    { kind: 'iam', title: 'Organization policy (current)', lines: pmL('  constraints/storage.uniformBucketLevelAccess   not enforced', '  constraints/storage.publicAccessPrevention      not enforced') }],
    prompt: 'What is the best prevention step?',
    choices: [
    { id: 'a', label: 'Enforce the public access prevention constraint at the organization or folder, and alert on setIamPolicy changes that add allUsers', outcome: 'best', result: 'Nobody can make a bucket public by accident again, and attempts are visible.', next: 'end' },
    { id: 'b', label: 'Remove the Storage Admin role from everyone', outcome: 'ok', result: 'It reduces who can do it, but the platform team still needs the role and the guard-rail is missing.', next: 'end' },
    { id: 'c', label: 'Turn off Data Access logs to cut noise', outcome: 'bad', result: 'You have just removed the only evidence you used in the last stage.', next: 'end' }] }],
  debrief: { summary: 'Contain the exposure with the smallest change that stops it, keep the evidence, then measure what was taken and add a guard-rail.', bestPath: ['Remove the allUsers binding and turn on public access prevention', 'Use Data Access logs to list what anonymous users read', 'Enforce public access prevention by organization policy and alert on allUsers bindings'], traps: ['Deleting a resource to stop an exposure destroys evidence and creates an outage.', 'A fixed policy does not tell you what was already downloaded.', 'Disabling logs removes the evidence you need.'] } },
{ id: 'pm-gcp-02', title: 'Deploy went green, the site went dark', cloud: 'GCP', exam: 'ACE', level: 'Associate', minutes: 8,
  brief: 'A pipeline deploy finished successfully, and then every request through the external load balancer started returning 502. Restore service, confirm the fix, and make sure it cannot happen again.',
  stages: [
  { id: 's1', title: '14:12 Alert: 502 on shop.acme.example', secs: 90, evidence: [
    { kind: 'log', title: 'Cloud Audit Logs (Admin Activity)', lines: pmL('14:03:40 compute.firewalls.insert  name=deny-all-ingress  priority=100', '  principal: ci-deployer@acme-prod.iam.gserviceaccount.com', '  direction=INGRESS  action=DENY  sourceRanges=0.0.0.0/0', '14:03:41 status: OK') },
    { kind: 'metric', title: 'Load balancer backend health (healthy of 4)', lines: pmL('14:00  4 of 4', '14:05  1 of 4', '14:08  0 of 4', 'HTTP 502 rate: 0% -> 100%') },
    { kind: 'log', title: 'Load balancer log', lines: pmL('14:09:12 502 backend_connection_closed  reason=failed_to_connect_to_backend') }],
    prompt: 'No healthy backends. What is your first move?',
    choices: [
    { id: 'a', label: 'Add a higher-priority allow rule for the health-check ranges 130.211.0.0/22 and 35.191.0.0/16 (or remove the bad rule)', outcome: 'best', result: 'Health checks reach the instances again. Backends turn healthy within a minute or two.', next: 's2' },
    { id: 'b', label: 'Restart every instance in the managed instance group', outcome: 'bad', result: 'The instances come back, fail health checks again and autohealing recreates them in a loop. Capacity is now worse than before.', next: 's1x', cascade: true },
    { id: 'c', label: 'Roll the application back to the previous release', outcome: 'ok', result: 'The release was not the cause, so the rollback changes nothing, but it costs ten minutes you did not have.', next: 's2' }] },
  { id: 's1x', secondary: true, title: '14:25 Secondary outage: instances flapping', secs: 90, evidence: [
    { kind: 'log', title: 'Managed instance group activity', lines: pmL('14:19 autohealer: recreating web-mig-x2k1 (unhealthy)', '14:21 autohealer: recreating web-mig-m8q4 (unhealthy)', '14:23 autohealer: recreating web-mig-t1v7 (unhealthy)') },
    { kind: 'metric', title: 'Instance CPU during startup', lines: pmL('14:19  97%', '14:21  96%', '14:23  98%') }],
    prompt: 'Instances are being recreated in a loop. What breaks the loop?',
    choices: [
    { id: 'a', label: 'Fix the firewall so health checks pass, then let the group stabilise', outcome: 'best', result: 'Once health checks pass, autohealing stops recreating instances and the group settles.', next: 's2' },
    { id: 'b', label: 'Increase the group size to get more instances', outcome: 'bad', result: 'More instances, all unhealthy for the same reason. You hit the regional quota and now deployments elsewhere also fail.', next: 's2' },
    { id: 'c', label: 'Turn autohealing off and fix the firewall', outcome: 'ok', result: 'The loop stops and the firewall is fixed, but you must remember to turn autohealing back on.', next: 's2' }] },
  { id: 's2', title: '14:40 Confirm before you call it fixed', secs: 75, evidence: [
    { kind: 'metric', title: 'After the change', lines: pmL('14:36  backends 2 of 4 healthy', '14:38  backends 4 of 4 healthy', 'HTTP 502 rate: 100% -> 12% -> 0%') }],
    prompt: 'Metrics look better. What do you do?',
    choices: [
    { id: 'a', label: 'Watch backend health and error rate for a few more minutes, test the site from outside, then record the fix', outcome: 'best', result: 'You confirm the recovery is stable before standing down.', next: 's3' },
    { id: 'b', label: 'Close the incident immediately', outcome: 'bad', result: 'Twenty minutes later one zone drops out again because the allow rule only covered one network tag. The incident reopens.', next: 's3' },
    { id: 'c', label: 'Ask the deploying engineer to check the dashboards', outcome: 'ok', result: 'You get a second pair of eyes, but you handed off the verification without a clear check.', next: 's3' }] },
  { id: 's3', title: '15:10 Prevent a repeat', secs: 60, evidence: [
    { kind: 'iam', title: 'ci-deployer service account', lines: pmL('  roles/compute.securityAdmin   project acme-prod', '  (no review step before firewall changes reach production)') }],
    prompt: 'What prevents this from happening again?',
    choices: [
    { id: 'a', label: 'Manage firewall rules in reviewed infrastructure code with a test that fails if health-check ranges are blocked', outcome: 'best', result: 'The bad rule would have been caught in review and in the pipeline.', next: 'end' },
    { id: 'b', label: 'Tell engineers to be more careful with firewall rules', outcome: 'bad', result: 'There is no control behind it. The same mistake is a matter of time.', next: 'end' },
    { id: 'c', label: 'Remove the deployer account’s firewall permission entirely', outcome: 'ok', result: 'It prevents this exact case, but now firewall changes need a manual step and people will find workarounds.', next: 'end' }] }],
  debrief: { summary: 'A deny-all rule that blocks the load balancer’s health-check ranges makes every backend look unhealthy. Fix the cause, do not churn the instances, and verify before standing down.', bestPath: ['Allow the health-check ranges at a higher priority', 'Verify backends and error rate stay healthy', 'Review firewall changes as code with a health-check test'], traps: ['Restarting instances that fail health checks only loops autohealing.', 'Rolling back a release that did not cause the problem wastes time.', 'Closing the incident before checking every zone.'] } },
{ id: 'pm-gcp-03', title: 'The $14,000 weekend', cloud: 'GCP', exam: 'ACE', level: 'Associate', minutes: 8,
  brief: 'A budget alert fires on Sunday: this month’s spend has jumped from $900 to $14,000 in two days. Find the cause, stop the spend without breaking production, and close the door.',
  stages: [
  { id: 's1', title: 'Sun 07:30 Alert: spend is 15x normal', secs: 90, evidence: [
    { kind: 'log', title: 'Cloud Audit Logs (Admin Activity)', lines: pmL('Sat 22:14 compute.instances.insert x58  zone=us-central1-a  machineType=n2-highcpu-96', '  principal: reporting-sa@acme-prod.iam.gserviceaccount.com   callerIp: 192.0.2.88 (not a known office or cloud range)') },
    { kind: 'metric', title: 'Compute Engine vCPUs in use', lines: pmL('Fri   64', 'Sat   5,600', 'Sun   5,600') },
    { kind: 'iam', title: 'IAM diff for reporting-sa', lines: pmL('  roles/bigquery.dataViewer    reporting-sa', '+ roles/editor                  reporting-sa   (added 41 days ago)') }],
    prompt: 'Someone is using the reporting service account to run 58 large VMs. What first?',
    choices: [
    { id: 'a', label: 'Disable the reporting service account’s keys, then stop the unauthorized instances', outcome: 'best', result: 'The attacker loses access and the spend stops growing. The legitimate reporting job pauses until you issue a safe credential.', next: 's2' },
    { id: 'b', label: 'Delete the reporting service account', outcome: 'bad', result: 'The spend stops, but the nightly finance report and a Cloud Run job that uses the account now fail, and recreating it will not restore the old bindings.', next: 's1x', cascade: true },
    { id: 'c', label: 'Set a lower budget on the billing account', outcome: 'ok', result: 'A budget only sends alerts. It does not stop spending, so the instances keep running.', next: 's2' }] },
  { id: 's1x', secondary: true, title: 'Sun 08:10 Secondary outage: finance jobs failing', secs: 90, evidence: [
    { kind: 'log', title: 'Cloud Run job: nightly-finance-report', lines: pmL('08:02 ERROR Permission denied: service account reporting-sa@acme-prod does not exist', '08:02 job execution failed') }],
    prompt: 'You deleted an account production depends on. How do you recover?',
    choices: [
    { id: 'a', label: 'Create a new service account with only the roles the report needs and point the job at it, without creating a key', outcome: 'best', result: 'The job runs again with least privilege and an attached identity, so there is no key to leak.', next: 's2' },
    { id: 'b', label: 'Recreate the same name with the editor role to restore behavior quickly', outcome: 'bad', result: 'You rebuilt the over-privileged account that caused the problem.', next: 's2' },
    { id: 'c', label: 'Run the report manually this week', outcome: 'ok', result: 'It buys time but leaves the job broken.', next: 's2' }] },
  { id: 's2', title: 'Sun 09:00 Remove the cause', secs: 75, evidence: [
    { kind: 'log', title: 'Key usage', lines: pmL('reporting-sa key id ...c91d  created 212 days ago, last used from 192.0.2.88 (new) and 10.8.0.5 (internal)') }],
    prompt: 'How do you eradicate the problem?',
    choices: [
    { id: 'a', label: 'Delete the leaked key, remove roles/editor, grant only the roles needed, and prefer attached identity over keys', outcome: 'best', result: 'The credential is dead, the blast radius is small, and nothing needs a downloadable key.', next: 's3' },
    { id: 'b', label: 'Keep the key and change the instances’ firewall rules', outcome: 'bad', result: 'The key can still be used to create resources in any region.', next: 's3' },
    { id: 'c', label: 'Remove the editor role but keep the old key', outcome: 'ok', result: 'The blast radius shrinks, but a leaked key is still valid for what remains.', next: 's3' }] },
  { id: 's3', title: 'Mon 10:00 Prevent and detect', secs: 60, evidence: [
    { kind: 'iam', title: 'Organization policy (current)', lines: pmL('  constraints/iam.disableServiceAccountKeyCreation   not enforced', '  billing alerts:  one at 100% of monthly budget') }],
    prompt: 'What changes best reduce the chance and the cost of a repeat?',
    choices: [
    { id: 'a', label: 'Block service account key creation by organization policy, add alerts at lower budget thresholds, and set a quota on large machine types', outcome: 'best', result: 'Keys cannot be created by default, you learn about odd spend earlier, and a quota caps the damage.', next: 'end' },
    { id: 'b', label: 'Ask engineers to store keys in a private repository', outcome: 'bad', result: 'The repository is exactly where leaked keys come from.', next: 'end' },
    { id: 'c', label: 'Only add an alert at 50% of budget', outcome: 'ok', result: 'You hear about it sooner, but nothing prevents or limits it.', next: 'end' }] }],
  debrief: { summary: 'Cut off the credential first, then the spend. Replace over-privileged keys with narrow, keyless identities, and add preventive controls and early alerts.', bestPath: ['Disable the key and stop the instances', 'Remove the key and excess role; use an attached identity', 'Block key creation, alert early, and set quotas'], traps: ['A budget is an alert, not a limit.', 'Deleting a service account production depends on creates a second incident.', 'Recreating the account with the same broad role rebuilds the vulnerability.'] } }
];
/* ---------- pure helpers */
function pmValidate(f) {
  const e = []; if (!f || typeof f !== 'object' || f.format !== PM_FORMAT) return ['not a scenario file (format must be "' + PM_FORMAT + '")'];
  if (!Array.isArray(f.scenarios) || !f.scenarios.length) return ['"scenarios" must be a non-empty list'];
  f.scenarios.forEach((s, i) => {
    const t = `scenario ${i + 1}`; if (!s || typeof s !== 'object') { e.push(`${t}: not an object`); return; }
    if (!/^pm-[a-z0-9-]{2,40}$/.test(s.id || '')) e.push(`${t}: id must look like pm-gcp-04`);
    for (const k of ['title', 'cloud', 'exam', 'brief']) if (typeof s[k] !== 'string' || !s[k].trim()) e.push(`${t}: missing "${k}"`);
    if (!Array.isArray(s.stages) || s.stages.length < 2) { e.push(`${t}: needs at least two stages`); return; }
    const ids = new Set(s.stages.map(x => x && x.id)); if (ids.size !== s.stages.length) e.push(`${t}: stage ids must be unique`);
    s.stages.forEach((st, j) => {
      const u = `${t} stage ${j + 1}`; if (!st || !Array.isArray(st.choices) || st.choices.length < 2) { e.push(`${u}: needs at least two choices`); return; }
      if (!Number.isFinite(st.secs) || st.secs < 10 || st.secs > 600) e.push(`${u}: "secs" must be 10-600`);
      if (!Array.isArray(st.evidence) || !st.evidence.length || st.evidence.some(x => !x || !['log', 'metric', 'iam'].includes(x.kind) || !Array.isArray(x.lines) || !x.lines.length)) e.push(`${u}: evidence must be [{kind: log|metric|iam, title, lines[]}]`);
      if (!st.prompt) e.push(`${u}: missing prompt`);
      if (!st.choices.some(c => c.outcome === 'best')) e.push(`${u}: needs one "best" choice`);
      st.choices.forEach(c => { if (!c || !['best', 'ok', 'bad'].includes(c.outcome) || !c.label || !c.result) e.push(`${u}: each choice needs label, result and outcome best|ok|bad`); else if (c.next !== 'end' && !ids.has(c.next)) e.push(`${u}: next "${c.next}" is not a stage`); });
    });
    if (!s.debrief || !s.debrief.summary) e.push(`${t}: missing debrief.summary`);
  });
  return e.slice(0, 15);
}
const pmScoreStage = (outcome, timedOut) => Math.round((PM_PTS[outcome] || 0) * (timedOut ? 0.5 : 1));
function pmMainPath(s) { const out = []; let id = s.stages[0].id, guard = 0; while (id && id !== 'end' && guard++ < 30) { const st = s.stages.find(x => x.id === id); if (!st) break; out.push(st); id = (st.choices.find(c => c.outcome === 'best') || {}).next; } return out; }
const pmMaxPoints = s => pmMainPath(s).length * PM_PTS.best;
/* ---------- state */
function pmData() { const d = (S.ws.postmortem ||= { v: 1, runs: {}, custom: [], active: null, updated: 0 }); if (!d.runs || typeof d.runs !== 'object' || Array.isArray(d.runs)) d.runs = {}; if (!Array.isArray(d.custom)) d.custom = []; return d; }
function pmSave() { pmData().updated = Date.now(); markDirty(); persistSoon(SAVE_QUICK); }
const pmAll = () => [...PM_SEED, ...pmData().custom.filter(s => !PM_SEED.some(x => x.id === s.id))];
const pmGet = id => pmAll().find(s => s.id === id);
const pmActive = () => { const a = pmData().active; const s = a && pmGet(a.id); return s && s.stages.some(x => x.id === a.stage) ? a : null; };
const PM = { msg: '', timer: null };
function pmStart(id) { const s = pmGet(id); if (!s) return; const now = Date.now(); pmData().active = { id, stage: s.stages[0].id, t0: now, st0: now, path: [], pts: 0, cascaded: false, timedOut: false }; pmSave(); go('postmortem', 'run'); }
function pmChoose(cid) {
  const a = pmActive(); if (!a) return; const s = pmGet(a.id); const st = s.stages.find(x => x.id === a.stage); const c = st.choices.find(x => x.id === cid); if (!c) return;
  const now = Date.now(); const secs = Math.max(0, Math.round((now - a.st0) / 1000)); const late = secs > st.secs;
  a.path.push({ stage: st.id, title: st.title, choice: c.id, label: c.label, outcome: c.outcome, result: c.result, secs, late, pts: pmScoreStage(c.outcome, late), cascade: !!c.cascade });
  a.pts += pmScoreStage(c.outcome, late); if (c.cascade) a.cascaded = true; a.feedback = { result: c.result, outcome: c.outcome, late }; a.pendingNext = c.next; pmSave(); render();
}
function pmNext() {
  const a = pmActive(); if (!a || !a.feedback) return; const s = pmGet(a.id);
  if (a.pendingNext === 'end' || !s.stages.some(x => x.id === a.pendingNext)) { pmFinish(a, s); return; }
  a.stage = a.pendingNext; a.st0 = Date.now(); a.feedback = null; a.pendingNext = null; pmSave(); render();
}
function pmFinish(a, s) {
  const total = Math.round((Date.now() - a.t0) / 1000); const secs = a.path.reduce((x, p) => x + p.secs, 0); const max = pmMaxPoints(s);
  const pct = Math.max(0, Math.min(100, Math.round(a.pts / Math.max(max, a.path.length * PM_PTS.best) * 100))); /* every stage you had to play counts, so a secondary outage costs you */ const lastBad = a.path.length && a.path[a.path.length - 1].outcome === 'bad';
  const result = { t: Date.now(), pct, secs, wall: total, cascaded: a.cascaded, status: lastBad ? 'unresolved' : a.cascaded ? 'resolved-with-impact' : 'resolved', path: a.path.map(p => ({ stage: p.stage, title: p.title, choice: p.choice, label: p.label, outcome: p.outcome, secs: p.secs, late: p.late, cascade: p.cascade })) };
  const r = (pmData().runs[s.id] ||= { attempts: 0, best: 0, bestSecs: null, last: null }); r.attempts++; r.last = result;
  if (pct > r.best || (pct === r.best && (r.bestSecs == null || secs < r.bestSecs))) { r.best = pct; r.bestSecs = secs; r.bestRun = result; }
  pmData().active = null; pmSave(); go('postmortem', 'done');
}
const pmFmt = n => `${Math.floor(n / 60)}:${String(n % 60).padStart(2, '0')}`;
/* Completed runs for other features (the Skill Dossier). */
function pmRunsForDossier() { return Object.entries(pmData().runs).filter(([, r]) => r && r.bestRun).map(([id, r]) => { const s = pmGet(id); return s ? { id, title: s.title, cloud: s.cloud, exam: s.exam, attempts: r.attempts, score: r.best, secs: r.bestSecs, status: r.bestRun.status, path: r.bestRun.path } : null; }).filter(Boolean); }
/* ---------- views */
function pmEvidence(ev) {
  return `<div class="pm-ev"><div class="pm-ev-h">${esc(ev.title || ev.kind)}</div><pre class="pm-pre ${esc(ev.kind)}">${ev.lines.map(l => { const c = ev.kind === 'iam' ? (l[0] === '+' ? 'pm-add' : l[0] === '-' ? 'pm-del' : '') : /<--|ERROR|502|Permission denied/.test(l) ? 'pm-hot' : ''; return `<span class="${c}">${esc(l)}</span>`; }).join('\n')}</pre></div>`;
}
function pmList() {
  const d = pmData(); const act = pmActive();
  return `<div class="page-head"><div><h1>Post-mortem replay</h1><p class="muted">Production incidents as timelines. Read the evidence, pick a mitigation before the clock runs out, and live with what it causes. A wrong move can start a second outage. Everything here is simulated.</p></div></div>
  ${PM.msg ? `<div class="card" role="status"><p>${esc(PM.msg)}</p></div>` : ''}
  ${act ? `<section class="card"><h2>In progress</h2><p>${esc(pmGet(act.id).title)}</p><a class="btn primary" href="#/postmortem/run">Resume</a></section>` : ''}
  <div class="stack">${pmAll().map(s => { const r = d.runs[s.id]; return `<section class="card" aria-label="${esc(s.title)}"><div class="row"><h2>${esc(s.title)}</h2><span class="spacer"></span><span class="chip">${esc(s.cloud)}</span><span class="chip">${esc(s.exam)}</span><span class="chip">${s.stages.filter(x => !x.secondary).length} stages</span></div><p class="muted">${esc(s.brief)}</p><div class="row">${r && r.attempts ? `<span class="chip strong">Best ${r.best}% in ${pmFmt(r.bestSecs || 0)}</span><span class="chip">${r.attempts} attempt${r.attempts > 1 ? 's' : ''}</span>` : '<span class="chip">Not tried</span>'}<span class="spacer"></span><button class="btn primary" data-action="postmortem-start" data-id="${esc(s.id)}">${r && r.attempts ? 'Try again' : 'Start'}</button></div></section>`; }).join('')}</div>
  <section class="card"><h2>Add scenarios</h2><p class="muted small">Import a scenario file (format ${PM_FORMAT}). Each scenario needs stages with evidence, choices and a debrief.</p><label class="btn" for="pm-file">Choose file</label><input id="pm-file" type="file" accept="application/json,.json" data-input="postmortem-file" style="position:absolute;left:-9999px"></section>`;
}
function pmRun() {
  const a = pmActive(); if (!a) return emptyState('No incident running', 'Start a scenario from the list.', '<a class="btn" href="#/postmortem">Scenarios</a>');
  const s = pmGet(a.id); const st = s.stages.find(x => x.id === a.stage); const n = a.path.length + 1; const fb = a.feedback;
  setTimeout(pmClock, 0);
  return `<div class="run-head"><a class="btn sm ghost" href="#/postmortem">← Scenarios</a><span class="title">${esc(s.title)}</span><span class="chip">Step ${n}</span><span class="chip ${st.secondary ? 'warn-chip' : ''}" id="pm-clock" role="timer" aria-live="off">${pmFmt(st.secs)}</span></div>
  <section class="card"><h2 id="pm-h" tabindex="-1">${esc(st.title)}</h2>${st.secondary ? '<p class="muted"><strong>This is a new problem caused by your last choice.</strong></p>' : ''}${st.evidence.map(pmEvidence).join('')}<p><strong>${esc(st.prompt)}</strong></p>
  ${fb ? `<div class="card ${fb.outcome === 'bad' ? 'pm-bad' : fb.outcome === 'best' ? 'pm-good' : ''}" role="status" id="pm-fb" tabindex="-1"><p>${esc(fb.result)}</p>${fb.late ? '<p class="small muted">You ran out of time on this step, so it scores half.</p>' : ''}<button class="btn primary" data-action="postmortem-next">Continue</button></div>`
  : `<div class="stack">${st.choices.map(c => `<button class="btn" style="text-align:left" data-action="postmortem-pick" data-id="${esc(c.id)}">${esc(c.label)}</button>`).join('')}</div>`}</section>`;
}
function pmDone() {
  const s = pmGet((pmData().lastDone || '')) ; const id = Object.entries(pmData().runs).sort((x, y) => (y[1].last?.t || 0) - (x[1].last?.t || 0))[0]; const sc = id && pmGet(id[0]); const r = id && id[1].last;
  if (!sc || !r) return emptyState('Nothing to show yet', 'Finish a scenario first.', '<a class="btn" href="#/postmortem">Scenarios</a>');
  const label = { resolved: 'Resolved cleanly', 'resolved-with-impact': 'Resolved, after a secondary outage', unresolved: 'Left unresolved' }[r.status];
  return `<div class="page-head"><div><h1>${esc(sc.title)}: debrief</h1><p class="muted">${esc(label)} · ${r.pct}% · resolution time ${pmFmt(r.secs)}</p></div></div>
  <section class="card"><h2>Your path</h2><ol>${r.path.map(p => `<li><strong>${esc(p.title)}</strong> (${pmFmt(p.secs)}${p.late ? ', late' : ''}): ${esc(p.label)} <span class="chip ${p.outcome === 'bad' ? 'warn-chip' : p.outcome === 'best' ? 'strong' : ''}">${p.outcome === 'best' ? 'best' : p.outcome === 'ok' ? 'partial' : 'wrong'}</span></li>`).join('')}</ol></section>
  <section class="card"><h2>What the best response looks like</h2><p>${esc(sc.debrief.summary)}</p><ol>${(sc.debrief.bestPath || []).map(x => `<li>${esc(x)}</li>`).join('')}</ol><h3>Traps</h3><ul>${(sc.debrief.traps || []).map(x => `<li>${esc(x)}</li>`).join('')}</ul></section>
  <div class="row"><button class="btn primary" data-action="postmortem-start" data-id="${esc(sc.id)}">Try again</button><a class="btn" href="#/postmortem">All scenarios</a></div>`;
}
function pmClock() {
  clearInterval(PM.timer); PM.timer = null; const a = pmActive(); if (!a || a.feedback) return;
  const tick = () => { const el = document.getElementById('pm-clock'); const cur = pmActive(); if (!el || !cur || cur.feedback) { clearInterval(PM.timer); PM.timer = null; return; }
    const st = pmGet(cur.id).stages.find(x => x.id === cur.stage); const left = Math.round(st.secs - (Date.now() - cur.st0) / 1000);
    if (left >= 0) el.textContent = pmFmt(left); else { el.textContent = '+' + pmFmt(-left) + ' late'; el.classList.add('warn-chip'); } };
  tick(); PM.timer = setInterval(tick, 1000);
}
registerFeature({
  id: 'postmortem',
  css: '.pm-pre{background:var(--card-2,#f4f4f6);border:1px solid var(--line,#ddd);border-radius:8px;padding:10px;overflow:auto;font:12px/1.5 ui-monospace,Menlo,monospace;white-space:pre}.pm-ev-h{font-weight:600;font-size:13px;margin:10px 0 4px}.pm-hot{color:#b3261e;font-weight:600}.pm-add{color:#146c2e}.pm-del{color:#b3261e}.pm-good{border-color:#146c2e}.pm-bad{border-color:#b3261e}',
  views: { postmortem: arg => arg === 'run' ? pmRun() : arg === 'done' ? pmDone() : pmList() },
  nav: [{ route: 'postmortem', label: 'Post-mortem replay', group: 'Practice', after: 'bootcamp', icon: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 3h6"/>' }],
  actions: { 'postmortem-start': d => pmStart(d.id), 'postmortem-pick': d => pmChoose(d.id), 'postmortem-next': () => pmNext() },
  inputs: { 'postmortem-file': async (d, el) => {
    const f = el.files && el.files[0]; if (!f) return;
    try { const j = JSON.parse(await f.text()); const e = pmValidate(j); if (e.length) PM.msg = 'Not added: ' + e.slice(0, 3).join('; '); else { const c = pmData().custom; let n = 0; for (const s of j.scenarios) { if (PM_SEED.some(x => x.id === s.id)) continue; const i = c.findIndex(x => x.id === s.id); if (i >= 0) c[i] = s; else c.push(s); n++; } pmSave(); PM.msg = `Added ${n} scenario${n === 1 ? '' : 's'}.`; } }
    catch (err) { PM.msg = 'That file could not be read.'; } render(); } },
  onBoot() { const bad = PM_SEED.flatMap(s => pmValidate({ format: PM_FORMAT, scenarios: [s] })); if (bad.length) console.error('Post-mortem scenarios invalid:', bad); },
  mergeImport(ws) { const inc = ws && ws.postmortem; if (!inc || typeof inc !== 'object') return; const d = pmData(); for (const [id, r] of Object.entries(inc.runs || {})) { const c = d.runs[id]; if (r && typeof r === 'object' && (!c || (r.last?.t || 0) > (c.last?.t || 0))) d.runs[id] = r; } for (const s of inc.custom || []) if (s && s.id && !d.custom.some(x => x.id === s.id) && !pmValidate({ format: PM_FORMAT, scenarios: [s] }).length) d.custom.push(s); }
});
