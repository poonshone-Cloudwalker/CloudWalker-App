#!/usr/bin/env node
/* tools/build-flashcard-decks.js
 * Builds src/content/flashcard-decks.json from the question bank + content packs.
 *
 * Terms come from the "services" field of approved questions (built-in bank tuples +
 * content-pack objects). AIB-C01 is a strategy exam with few services, so a curated
 * set of concept terms is added for it. Terms are canonicalized within a deck so
 * spelling variants ("S3" / "Amazon S3", "AWS IAM" / "AWS Identity and Access
 * Management") collapse to one card. Cards are ranked most-tested-first, capped per
 * deck, and every card is marked "draft".
 *
 * Definitions are authored by a person (not generated) in src/content/flashcard-definitions.json,
 * keyed by the canonical term. The generator merges them in. A term with no authored
 * definition is still emitted with an empty definition so nothing is silently dropped,
 * but every shipped term SHOULD have a definition — run `node tools/build-flashcard-decks.js
 * --check` to list gaps.
 *
 * Usage:
 *   node tools/build-flashcard-decks.js --extract   # print canonicalized union terms to author
 *   node tools/build-flashcard-decks.js --check     # list terms missing a definition
 *   node tools/build-flashcard-decks.js             # write src/content/flashcard-decks.json
 */
'use strict';
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..');

const EXAMS = ['CLF-C02','AIF-C01','AIB-C01','DEA-C01','DVA-C03','SAA-C03','SOA-C03','SCS-C03','SAP-C03','AZ-305','SY0-701','CDL','ACE','PCA','PCNE','PAA','PMLE'];
const VENDOR = { 'CLF-C02':'aws','AIF-C01':'aws','AIB-C01':'aws','DEA-C01':'aws','DVA-C03':'aws','SAA-C03':'aws','SOA-C03':'aws','SCS-C03':'aws','SAP-C03':'aws','AZ-305':'azure','SY0-701':'sec','CDL':'gcp','ACE':'gcp','PCA':'gcp','PCNE':'gcp','PAA':'gcp','PMLE':'gcp' };
const CAP = { 'SAA-C03':110, 'AZ-305':110, 'PCA':100, 'SAP-C03':90, 'DEA-C01':90, 'CLF-C02':90, 'SCS-C03':80, 'AIF-C01':80, 'DVA-C03':70, 'SOA-C03':65, 'PCNE':65, 'ACE':65, 'CDL':65, 'PMLE':60, 'PAA':60, 'SY0-701':60, 'AIB-C01':40 };
const THIN = new Set(['AIB-C01','PAA','PMLE','SY0-701']);

// Curated concept terms for the AIB-C01 strategy exam (services alone are too few).
const AIB_CONCEPTS = [
  ['Responsible AI','1. AI Fundamentals','Practices that keep AI systems fair, transparent, safe, and accountable throughout their lifecycle.'],
  ['AI strategy','2. AI Strategy and Business Value Creation','A plan for where and how an organization uses AI to create business value.'],
  ['Generative AI','1. AI Fundamentals','AI that produces new content—text, images, audio, or code—by learning patterns from training data.'],
  ['RAG (Retrieval-Augmented Generation)','1. AI Fundamentals','A pattern that grounds a model\u2019s answer in retrieved documents so responses cite real sources.'],
  ['Hallucination','1. AI Fundamentals','A confident but wrong or fabricated model output not supported by the input or facts.'],
  ['Prompt engineering','1. AI Fundamentals','Crafting and refining the input given to a model to steer the quality and format of its output.'],
  ['Foundation model','1. AI Fundamentals','A large model pre-trained on broad data that can be adapted to many downstream tasks.'],
  ['Fine-tuning','1. AI Fundamentals','Further training of a foundation model on task-specific data to specialize its behavior.'],
  ['Inference','1. AI Fundamentals','Running a trained model to produce a prediction or output for new input.'],
  ['Model evaluation','3. Applications of Foundation Models','Measuring a model against metrics and test sets to judge quality before and after deployment.'],
  ['Guardrails','5. Security, Compliance, and Governance for AI Solutions','Safeguards that block, filter, or steer model inputs and outputs to stay within policy.'],
  ['AI governance','5. Security, Compliance, and Governance for AI Solutions','The policies, roles, and controls that make AI use accountable and compliant.'],
  ['Data readiness','2. AI Strategy and Business Value Creation','Whether an organization\u2019s data is clean, accessible, and governed enough to support AI use cases.'],
  ['TCO (Total Cost of Ownership)','2. AI Strategy and Business Value Creation','The full cost of a solution over its life—build, run, maintain, and exit—used to compare options.'],
  ['ROI (Return on Investment)','2. AI Strategy and Business Value Creation','The financial return of an initiative relative to its cost, used to prioritize AI investments.'],
  ['Build vs. buy vs. partner','2. AI Strategy and Business Value Creation','The decision to build a capability in-house, buy it, or partner with a vendor.'],
  ['Shadow AI','5. Security, Compliance, and Governance for AI Solutions','Unsanctioned use of AI tools by employees outside official policy and oversight.'],
  ['Human-in-the-loop','5. Security, Compliance, and Governance for AI Solutions','A person reviews or approves an AI decision before it takes effect.'],
  ['Bias','4. Guidelines for Responsible AI','Systematic error in a model that unfairly favors or disadvantages a group.'],
  ['Explainability','4. Guidelines for Responsible AI','How clearly a model\u2019s reasons for a decision can be understood by people.'],
  ['Data flywheel','2. AI Strategy and Business Value Creation','A loop where more usage yields more data, which improves the model, which draws more usage.'],
  ['Center of Excellence','4. Scaling AI Initiatives','A central team that sets standards and helps the rest of the organization adopt AI well.'],
  ['ISO 42001','5. Security, Compliance, and Governance for AI Solutions','An international standard for AI management systems.'],
  ['Pilot to production','4. Scaling AI Initiatives','Moving an AI prototype from a limited trial into a live, supported system.'],
  ['AI literacy','4. Scaling AI Initiatives','Ensuring the workforce understands AI enough to use and govern it responsibly.'],
  ['Sustainability','4. Guidelines for Responsible AI','Considering the energy and resource impact of training and running AI.'],
  ['Accountability','5. Security, Compliance, and Governance for AI Solutions','Identifying who is responsible for an AI system\u2019s outcomes and decisions.'],
  ['Tokens','1. AI Fundamentals','The chunks of text a model reads and writes; usage and cost are counted in tokens.'],
  ['Context window','1. AI Fundamentals','The maximum amount of input (in tokens) a model can consider at once.'],
  ['Grounding','1. AI Fundamentals','Tying a model\u2019s output to verified information so answers are factual.'],
];

// Explicit alias map (lowercase) → canonical term, for verbose/parenthetical variants.
const ALIASES = {
  'aws identity and access management':'AWS IAM',
  'aws identity and access management (iam)':'AWS IAM',
  'aws key management service':'AWS KMS',
  'aws key management service (aws kms)':'AWS KMS',
  'amazon ec2 reserved instances':'Amazon EC2 Reserved Instances',
  'amazon ec2 dedicated hosts':'Amazon EC2 Dedicated Hosts',
  'amazon s3 object lock':'Amazon S3 Object Lock',
  'amazon bedrock agentcore gateway':'Amazon Bedrock AgentCore Gateway',
  'amazon bedrock agentcore identity':'Amazon Bedrock AgentCore Identity',
  'amazon bedrock agentcore runtime':'Amazon Bedrock AgentCore Runtime',
  'aws managed microsoft ad?':'AWS Directory Service',
  'amazon data lifecycle manager':'Amazon Data Lifecycle Manager',
  'amazon route 53 resolver':'Amazon Route 53 Resolver',
  'amazon redshift spectrum':'Amazon Redshift Spectrum',
};

// AWS bare acronyms → full canonical name (GCP "VPC" stays "VPC"; only AWS bare forms remap).
const AWS_BARE = {
  's3':'Amazon S3','ec2':'Amazon EC2','vpc':'Amazon VPC','lambda':'AWS Lambda','rds':'Amazon RDS',
  'dynamodb':'Amazon DynamoDB','kms':'AWS KMS','iam':'AWS IAM','sns':'Amazon SNS','sqs':'Amazon SQS',
  'aurora':'Amazon Aurora','athena':'Amazon Athena','cloudfront':'Amazon CloudFront','cloudwatch':'Amazon CloudWatch',
  'cognito':'Amazon Cognito','guardduty':'Amazon GuardDuty','inspector':'Amazon Inspector','macie':'Amazon Macie',
  'redshift':'Amazon Redshift','route 53':'Amazon Route 53','elasticache':'Amazon ElastiCache','ebs':'Amazon EBS',
  'efs':'Amazon EFS','ecs':'Amazon ECS','eks':'Amazon EKS','eventbridge':'Amazon EventBridge','api gateway':'Amazon API Gateway',
  'glacier':'Amazon S3 Glacier','waf':'AWS WAF','shield':'AWS Shield','sts':'AWS STS','config':'AWS Config',
  'cloudtrail':'AWS CloudTrail','transit gateway':'AWS Transit Gateway','global accelerator':'AWS Global Accelerator',
  'direct connect':'AWS Direct Connect','secrets manager':'AWS Secrets Manager','parameter store':'AWS Systems Manager Parameter Store',
  'fargate':'AWS Fargate','step functions':'AWS Step Functions','systems manager':'AWS Systems Manager',
  'detective':'Amazon Detective','cost explorer':'AWS Cost Explorer','control tower':'AWS Control Tower',
  'elastic beanstalk':'AWS Elastic Beanstalk','firewall manager':'AWS Firewall Manager',
  'iam access analyzer':'AWS IAM Access Analyzer','iam identity center':'AWS IAM Identity Center',
  'trusted advisor':'AWS Trusted Advisor','security hub':'AWS Security Hub','shield advanced':'AWS Shield Advanced',
  'privatelink':'AWS PrivateLink','rds proxy':'Amazon RDS Proxy','site-to-site vpn':'AWS Site-to-Site VPN',
  'route 53 resolver':'Amazon Route 53 Resolver','datasync':'AWS DataSync','transfer family':'AWS Transfer Family',
  'cloudformation':'AWS CloudFormation','msk':'Amazon MSK','kinesis data streams':'Amazon Kinesis Data Streams',
  'data firehose':'Amazon Data Firehose','object lock':'Amazon S3 Object Lock','auto scaling':'Amazon EC2 Auto Scaling',
  'reserved instances':'Amazon EC2 Reserved Instances','dax':'DynamoDB Accelerator (DAX)',
  'dynamodb accelerator (dax)':'DynamoDB Accelerator (DAX)','global tables':'DynamoDB global tables',
  'eventbridge scheduler':'Amazon EventBridge Scheduler','ec2 image builder':'EC2 Image Builder',
  'elastic disaster recovery':'AWS Elastic Disaster Recovery','snowball edge':'AWS Snowball Edge',
  'application load balancer':'Application Load Balancer','network load balancer':'Network Load Balancer',
  'provisioned concurrency':'AWS Lambda Provisioned Concurrency','nat gateway':'NAT gateway',
  'vpc endpoint':'VPC endpoint','vpc peering':'VPC peering','vpc flow logs':'VPC Flow Logs',
  'spot instances':'Spot Instances','savings plans':'Savings Plans','elastic load balancing':'Elastic Load Balancing',
  'fsx for lustre':'FSx for Lustre','fsx for windows file server':'FSx for Windows File Server',
  'kiro':'Amazon Q Developer','github':'GitHub',
};
// verbose/parenthetical forms → short canonical
const ALIASES_VERBOSE = {
  'aws certificate manager (acm)':'AWS Certificate Manager',
  'aws database migration service (aws dms)':'AWS DMS','aws database migration service':'AWS DMS',
  'dynamodb accelerator (dax)':'DynamoDB Accelerator (DAX)',
  'amazon dynamodb accelerator (dax)':'DynamoDB Accelerator (DAX)',
  'amazon ec2 auto scaling':'Amazon EC2 Auto Scaling',
};
function core(term, vendor) {
  let t = term.trim();
  // strip parentheticals
  t = t.replace(/\s*\([^)]*\)\s*/g, ' ').trim();
  // strip vendor/brand prefixes for a merge key
  t = t.replace(/^(Amazon|AWS|Google|Azure|Cloud)\s+/i, '');
  return t.toLowerCase().trim();
}

function canonical(term, vendor) {
  const low = term.trim().toLowerCase();
  if (ALIASES[low]) return ALIASES[low];
  const noParen = low.replace(/\s*\([^)]*\)\s*/g, ' ').trim();
  if (ALIASES[noParen]) return ALIASES[noParen];
  if (ALIASES_VERBOSE[low] || ALIASES_VERBOSE[noParen]) return ALIASES_VERBOSE[low] || ALIASES_VERBOSE[noParen];
  if (vendor === 'aws' && AWS_BARE[noParen]) return AWS_BARE[noParen];
  return term.trim();
}

function loadBank() {
  const dir = path.join(ROOT, 'src/content/bank');
  return fs.readdirSync(dir).filter(f => /^chunk-\d+\.json$/.test(f)).sort().flatMap(f => {
    const a = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
    return a.map(q => ({ exam: q[2], domain: q[3], services: q[7] || [], status: 'approved' }));
  });
}

function loadPacks() {
  const dir = path.join(ROOT, 'content-packs');
  return fs.readdirSync(dir).filter(f => /practice.*\.json$/.test(f) || /^gcp-paa-pmle-labs\.json$/.test(f)).flatMap(f => {
    const o = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
    const c = o.content || o;
    const qs = Array.isArray(c) ? c : (c.questions || []);
    return qs.filter(q => q.reviewStatus === 'approved').map(q => ({ exam: q.exam_code, domain: q.domain, services: q.services || [], status: q.reviewStatus }));
  });
}

function buildDecks() {
  const all = [...loadBank(), ...loadPacks()];
  const decks = {};
  for (const exam of EXAMS) {
    const qs = all.filter(q => q.exam === exam);
    const m = new Map(); // coreKey -> {term, count, domain}
    for (const q of qs) {
      for (const raw of (q.services || [])) {
        if (!raw || raw.length < 2) continue;
        const term = canonical(raw, VENDOR[exam]);
        const key = core(term, VENDOR[exam]);
        const e = m.get(key) || { term, count: 0, domain: q.domain || '' };
        e.count++;
        if (!e.domain && q.domain) e.domain = q.domain;
        // keep the most frequent spelling as canonical
        m.set(key, e);
      }
    }
    let r = [...m.values()].sort((a, b) => b.count - a.count || a.term.localeCompare(b.term));
    if (!THIN.has(exam)) r = r.filter(x => x.count >= 2);
    r = r.slice(0, CAP[exam]);
    decks[exam] = r;
  }
  // AIB-C01: add curated concepts
  if (decks['AIB-C01']) {
    const existing = new Set(decks['AIB-C01'].map(x => x.term.toLowerCase()));
    for (const [term, domain] of AIB_CONCEPTS) {
      if (!existing.has(term.toLowerCase())) decks['AIB-C01'].push({ term, count: 0, domain });
    }
  }
  return decks;
}

function slug(s) { return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }

function main() {
  const decks = buildDecks();
  const defsDir = path.join(ROOT, 'src/content/flashcard-defs');
  const defs = {};
  const defsByVendor = {};
  if (fs.existsSync(defsDir)) for (const f of fs.readdirSync(defsDir).filter(f => f.endsWith('.json')).sort()) {
    const parsed = JSON.parse(fs.readFileSync(path.join(defsDir, f), 'utf8'));
    defsByVendor[f.replace(/\.json$/, '')] = parsed;
    Object.assign(defs, parsed);
  }

  if (process.argv.includes('--extract')) {
    const union = new Map();
    for (const exam of EXAMS) for (const x of decks[exam]) union.set(x.term.toLowerCase(), x.term);
    console.log(JSON.stringify([...union.values()].sort(), null, 1));
    return;
  }

  // Per-deck domain corrections and the decks a person has reviewed ({ exam: 'YYYY-MM-DD' }).
  const readJson = f => { try { return JSON.parse(fs.readFileSync(path.join(ROOT, 'src/content', f), 'utf8')); } catch (e) { return {}; } };
  const domainOverrides = readJson('flashcard-domain-overrides.json');
  const reviewed = readJson('flashcard-reviewed.json');
  const excluded = new Set((readJson('flashcard-exclude.json').terms) || []);
  const gaps = [];
  const cards = [];
  for (const exam of EXAMS) {
    for (const x of decks[exam]) {
      if (excluded.has(x.term)) continue; // junk or too-thin terms listed in flashcard-exclude.json
      // Prefer the definition written for this exam's vendor; fall back to the shared pool.
      const d = (defsByVendor[VENDOR[exam]] || {})[x.term] || defs[x.term] || {};
      const domain = (domainOverrides[exam] || {})[x.term] || x.domain || '';
      if (!d.definition) gaps.push(x.term);
      cards.push({
        id: slug(exam) + '-' + slug(x.term),
        exam_code: exam,
        domain,
        term: x.term,
        definition: d.definition || '',
        useWhen: d.useWhen || '',
        dontConfuseWith: d.dontConfuseWith || '',
        status: reviewed[exam] ? 'approved' : 'draft',
        ...(reviewed[exam] ? { lastReviewed: reviewed[exam] } : {}),
      });
    }
  }

  if (process.argv.includes('--check')) {
    console.log('Terms without a definition (' + gaps.length + '):');
    console.log(gaps.sort().join('\n'));
    return;
  }

  const out = { format: 'cloudwalker-flashcard-decks', generated: new Date().toISOString().slice(0, 10), decks: cards };
  fs.writeFileSync(path.join(ROOT, 'src/content/flashcard-decks.json'), JSON.stringify(out, null, 2) + '\n');
  let total = 0;
  for (const exam of EXAMS) { const n = cards.filter(c => c.exam_code === exam).length; total += n; console.error(`${exam}: ${n} cards`); }
  console.error(`Total: ${total} cards, ${gaps.length} missing definitions`);
  console.error('Wrote src/content/flashcard-decks.json');
}

main();
