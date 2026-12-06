# Prompt for Base44: finish the CloudWalker question bank

Copy everything below the line into Base44.

---

## Your task

You are finishing the practice question bank for the CloudWalker certification-study app. Each exam needs **exactly 300 questions**, split across its domains by the official exam weights. Twelve exams are done. Write the **new** questions for the four exams that remain:

1. **SAP-C03**: 75 questions left (Domains 2–5; Domain 1 is done).
2. **SCS-C03**: 100 questions.
3. **SOA-C03**: 100 questions.
4. **AZ-305**: 100 questions.

Work one exam at a time, in that order. For each exam, show a short plan and wait for my approval before writing any questions.

## Rules (non-negotiable)

1. **Don't publish, merge or change the live app.** Produce files and send them to me for review. I import them myself.
2. **Don't invent facts.** Exam facts (domain weights, question counts, durations, prices, passing scores) must come from the official exam guide or certification page, which you read before planning. Every technical claim in a question must be supported by an official documentation page you actually opened. If you can't confirm a fact, leave it out and tell me.
3. **Every new question is a draft:** `"origin": "generated-practice"` and `"reviewStatus": "draft"`. Never set anything to `approved`.
4. **Write original questions only.** Never copy or paraphrase questions from exam dumps, forums, braindumps or paid question banks. Write your own scenarios from the exam guide's objectives.
5. **Add only.** Never edit, renumber or delete existing questions or packs.
6. **Links:** `docLinks` may only point to official pages that you opened and confirmed are live (no redirect to a home or index page). Use docs.aws.amazon.com or aws.amazon.com for AWS, and learn.microsoft.com for Azure. Use the page's real title.
7. Keep reports short.

## Per-exam plan (show me before drafting)

For each exam, before you write questions:
- Re-read the official exam guide. Confirm the domain weights, question count, duration, price and passing score. If the weights differ from the targets below, stop and tell me.
- List the guide's task statements and skills, and how many new questions each task gets. Cover topics the existing questions miss first (I can give you the existing stems if you need them).
- Confirm the mix targets below.

## What's left

### 1. SAP-C03: AWS Certified Solutions Architect - Professional

- **Guide:** https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-professional-03/solutions-architect-professional-03.html
- **Output file:** add to the pack `aws-sap-c03-practice-2.json`, which already holds ids `aws-sap-c03-201` to `225`. New ids are `aws-sap-c03-226` to `300`.
- `"exam": "AWS Certified Solutions Architect - Professional"`, `"exam_code": "SAP-C03"`.
- `examGuideVersion`: `"AWS Certified Solutions Architect - Professional (SAP-C03) exam guide, docs.aws.amazon.com (read <date you read it>)"`.

| Domain | Now | Target | New |
|---|---|---|---|
| 2. Security, Compliance, and Governance | 50 | 75 | 25 |
| 3. Cost-Optimized Architecture Design | 30 | 45 | 15 |
| 4. Resilience, Migration, and Business Continuity | 30 | 45 | 15 |
| 5. Operational Excellence and Automation | 40 | 60 | 20 |

- **Mix of these 75:**
  - 56 concept / 19 scenario.
  - 34 easy / 41 medium / **0 hard**. The bank already has more hard questions than the target allows.
  - Correct answers: A 19, B 18, C 20, D 18.
- **Suggested batches:** Domain 2 (25), Domains 3 + 4 (30), Domain 5 (20).
- **Subdomain labels.** Use these exactly:
  - 2.1 Design identity security architectures
  - 2.2 Design solutions to implement encryption and key management strategies
  - 2.3 Design multi-account governance and compliance solutions
  - 2.4 Design architectures to meet compliance requirements
  - 2.5 Design security and responsible AI controls
  - 3.1 Design architectures based on AWS pricing models
  - 3.2 Optimize data transfer and network costs
  - 3.3 Design cost allocation and visibility solutions
  - 3.4 Optimize storage and database costs
  - 4.1 Design migration strategies by using AWS frameworks
  - 4.2 Design disaster recovery architectures
  - 4.3 Design solutions to meet business continuity and resiliency requirements
  - 5.1 Design infrastructure as code
  - 5.2 Design CI/CD and DevSecOps pipelines
  - 5.3 Design observability and monitoring solutions
  - 5.4 Design operational automation and resilient systems
- **Topics the existing bank never covers, to prioritize:**
  - SCIM and OIDC federation; EKS Pod Identity; session policies.
  - Post-quantum cryptography (ML-KEM, ML-DSA in AWS KMS); data sovereignty and residency; threat modeling; Bedrock AgentCore Identity.
  - Bedrock batch inference and prompt caching; Transit Gateway data processing charges; Amazon Data Lifecycle Manager; log filtering for cost.
  - Strangler fig pattern; mainframe modernization; EBS snapshot lock.
  - Bedrock Evaluations; AWS Distro for OpenTelemetry; CloudWatch Application Signals; bulkhead pattern.

### 2. SCS-C03: AWS Certified Security - Specialty

- **Guide:** find the SCS-C03 guide on docs.aws.amazon.com/aws-certification, which lists all AWS exam guides.
- **Output file:** a new pack `aws-scs-c03-practice-2.json`, packId `aws-scs-c03-practice-2`. Copy its `exams` array unchanged from the existing `aws-scs-c03-practice.json`.
- New ids are `aws-scs-c03-201` to `300`. Use `"exam": "AWS Certified Security - Specialty"` and `"exam_code": "SCS-C03"`.

| Domain | Now | Target | New |
|---|---|---|---|
| 1. Detection | 32 | 48 | 16 |
| 2. Incident Response | 28 | 42 | 14 |
| 3. Infrastructure Security | 36 | 54 | 18 |
| 4. Identity and Access Management | 40 | 60 | 20 |
| 5. Data Protection | 36 | 54 | 18 |
| 6. Security Foundations and Governance | 28 | 42 | 14 |

- **Mix of the 100 new questions:**
  - 44 concept / 56 scenario, which brings the exam to 75 / 225.
  - 45 easy / 55 medium / **0 hard**. The bank already has 100 hard questions.
  - Correct answers: A 23, B 27, C 23, D 27, which brings each letter to 75.
- **Subdomain labels.** Use these exactly:
  - 1.1 Design and implement monitoring and alerting solutions for an AWS account or organization
  - 1.2 Design and implement logging solutions
  - 1.3 Troubleshoot security monitoring, logging, and alerting solutions
  - 2.1 Design and test an incident response plan
  - 2.2 Respond to security events
  - 3.1 Design, implement, and troubleshoot security controls for network edge services
  - 3.2 Design, implement, and troubleshoot security controls for compute workloads
  - 3.3 Design and troubleshoot network security controls
  - 4.1 Design, implement, and troubleshoot authentication strategies
  - 4.2 Design, implement, and troubleshoot authorization strategies
  - 5.1 Design and implement controls for data in transit
  - 5.2 Design and implement controls for data at rest
  - 5.3 Design and implement controls to protect confidential data, credentials, secrets, and cryptographic key materials
  - 6.1 Develop a strategy to centrally deploy and manage AWS accounts
  - 6.2 Implement a secure and consistent deployment strategy for cloud resources
  - 6.3 Evaluate the compliance of AWS resources

### 3. SOA-C03: AWS Certified CloudOps Engineer - Associate

- **Guide:** find the SOA-C03 guide on docs.aws.amazon.com/aws-certification.
- **Output file:** a new pack `aws-soa-c03-practice-2.json`, packId `aws-soa-c03-practice-2`. Copy its `exams` array unchanged from `aws-soa-c03-practice.json`.
- New ids are `aws-soa-c03-201` to `300`. Use `"exam": "AWS Certified CloudOps Engineer - Associate"` and `"exam_code": "SOA-C03"`.

| Domain | Now | Target | New |
|---|---|---|---|
| 1. Monitoring, Logging, Analysis, Remediation, and Performance Optimization | 44 | 66 | 22 |
| 2. Reliability and Business Continuity | 44 | 66 | 22 |
| 3. Deployment, Provisioning, and Automation | 44 | 66 | 22 |
| 4. Security and Compliance | 32 | 48 | 16 |
| 5. Networking and Content Delivery | 36 | 54 | 18 |

- **Mix of the 100 new questions:**
  - 72 concept / 28 scenario, which brings the exam to 75 / 225.
  - 35 easy / 40 medium / 25 hard, which brings the exam to 75 / 150 / 75.
  - Correct answers: 25 at each letter.
- **Subdomain labels.** Use these exactly, including the trailing periods:
  - 1.1 Implement metrics, alarms, and filters by using AWS monitoring and logging services.
  - 1.2 Identify and remediate issues by using monitoring and availability metrics.
  - 1.3 Implement performance optimization strategies for compute, storage, and database resources.
  - 2.1 Implement scalability and elasticity.
  - 2.2 Implement highly available and resilient environments.
  - 2.3 Implement backup and restore strategies.
  - 3.1 Provision and maintain cloud resources.
  - 3.2 Automate the management of existing resources.
  - 4.1 Implement and manage security and compliance tools and policies.
  - 4.2 Implement strategies to protect data and infrastructure.
  - 5.1 Implement and optimize networking features and connectivity.
  - 5.2 Configure domains, DNS services, and content delivery.
  - 5.3 Troubleshoot network connectivity issues.

### 4. AZ-305: Microsoft Azure Solutions Architect Expert

- **Sources:** the official AZ-305 study guide and exam page on learn.microsoft.com. Microsoft publishes its weights as ranges; check that they still match.
- **Output file:** a new pack `azure-az305-practice.json`, packId `azure-az305-practice`, with `"exams": []` because this exam is built into the app.
- New ids are `azure-az305-201` to `300`. Use `"exam": "Microsoft Azure Solutions Architect Expert (AZ-305)"` and `"exam_code": "AZ-305"`.
- **docLinks:** learn.microsoft.com pages only.

| Domain | Now | Target | New |
|---|---|---|---|
| 1. Design Identity, Governance, and Monitoring Solutions | 55 | 83 | 28 |
| 2. Design Data Storage Solutions | 45 | 68 | 23 |
| 3. Design Business Continuity Solutions | 35 | 52 | 17 |
| 4. Design Infrastructure Solutions | 65 | 97 | 32 |

- **Mix of the 100 new questions:**
  - 73 concept / 27 scenario, which brings the exam to 75 / 225.
  - Proposed difficulty: 50 easy / 50 medium / **0 hard**. 198 of the existing 200 are hard, so 25/50/25 can't be reached; confirm this split with me.
  - Correct answers: A 26, B 25, C 25, D 24, which brings each letter to 75.
- **Subdomain labels.** Use these exactly:
  - 1.1 Design solutions for logging and monitoring
  - 1.2 Design authentication and authorization solutions
  - 1.3 Design governance
  - 2.1 Relational data
  - 2.2 Semi-structured and unstructured data
  - 2.3 Data integration
  - 3.1 Backup and recovery
  - 3.2 Disaster recovery
  - 3.3 High availability
  - 4.1 Design compute solutions
  - 4.2 Design an application architecture
  - 4.3 Design network solutions
  - 4.4 Design migrations

## Question format

Every question is one JSON object with exactly these fields. Here is a real example from the bank:

```json
{
 "id": "aws-sap-c03-202",
 "exam": "AWS Certified Solutions Architect - Professional",
 "exam_code": "SAP-C03",
 "domain": "1. Architecture Design and Implementation Built for the Cloud",
 "domain_number": 1,
 "subdomain": "1.1 Design architectures built for the cloud",
 "question_type": "concept",
 "difficulty": "easy",
 "services": ["Amazon EventBridge"],
 "tags": ["cross-region", "event-routing", "skill-1-1-5"],
 "question": "A company wants events from an event bus in one Region delivered to a central event bus in another Region. What can it configure?",
 "options": [
  "An SQS queue in each Region that a script copies between them",
  "A rule whose target is the event bus in the other Region",
  "An S3 bucket with replication that stores every event file",
  "A VPC peering connection between the two Regions' VPCs"
 ],
 "correct_index": 1,
 "correct_rationale": "EventBridge can send events between Regions by targeting an event bus in another Region, and can allow or deny events by Region.",
 "distractor_rationales": [
  "Copy scripts add code and delay.",
  "",
  "S3 replication isn't an event route.",
  "EventBridge doesn't use VPC peering for this."
 ],
 "distractor_summary": "Cross-Region events: target the other bus.",
 "docLinks": [
  {"title": "Sending and receiving events between AWS Regions in Amazon EventBridge - Amazon EventBridge",
   "url": "https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-cross-region.html"}
 ],
 "examGuideVersion": "AWS Certified Solutions Architect - Professional (SAP-C03) exam guide, docs.aws.amazon.com (read 2026-12-06)",
 "origin": "generated-practice",
 "reviewStatus": "draft",
 "qtype": "single"
}
```

Field rules:
- **`domain` and `subdomain`:** the exact strings listed above. `domain_number` is the domain's leading number.
- **`question_type`:** `"concept"` (tests understanding of what a service or feature does or guarantees) or `"scenario"` (a situation with requirements, asking for the best design or action).
- **`difficulty`:** `"easy"`, `"medium"` or `"hard"`.
- **`tags`:** a few short kebab-case topic tags, plus one `skill-<task>-<n>` tag naming the guide skill tested (for example, `skill-2-3-4` for Skill 2.3.4). For AZ-305, use the study guide's section numbering.
- **`options`:** exactly 4, single answer. Never "all of the above" or "none of the above".
- **`correct_index`:** 0–3.
- **`distractor_rationales`:** 4 strings in option order. The string at `correct_index` is `""`; each of the others says briefly why that option is wrong.
- **`distractor_summary`:** a one-line takeaway.
- **`docLinks`:** one or two confirmed official pages that back up the answer.
- **`qtype`:** always `"single"`.

## Quality checks (run on every batch)

- **Domain counts:** the exam lands on exactly the targets above, ±0.
- **Mix:** the concept/scenario, difficulty and answer-letter counts hit the targets above.
- **Answer length:** the correct option must not be a giveaway.
  - It must not be the longest option by more than 1.25× the second-longest.
  - It must not be the shortest by being under 0.6× the second-shortest.
- **No near-duplicates:** no new stem may be more than 60% similar (difflib-style ratio on lowercase text) to any existing stem in that exam or to another new stem.
- **Unique ids:** each id is unused anywhere in the app.
- **Every fact checked:** each answer and rationale is supported by the linked page. Where AWS or Microsoft has renamed or retired something, use the current name and tell me.

## Pack file format

Each output pack is one JSON file:

```json
{
 "format": "cloudwalker-content-pack",
 "packId": "<packId>",
 "packVersion": "<YYYY.MM.DD>",
 "title": "<Exam short name> practice pack 2",
 "publishedAt": "<YYYY-MM-DD>",
 "minAppSchema": 1,
 "checksum": {"alg": "SHA-256", "value": "<hex>"},
 "content": {"exams": [ ... ], "questions": [ ... ]}
}
```

`checksum.value` is the SHA-256 hex digest of `content` serialized as JSON with sorted keys, no whitespace (separators `","` and `":"`) and non-ASCII characters left as-is (UTF-8). In Python:
`hashlib.sha256(json.dumps(content, sort_keys=True, separators=(",", ":"), ensure_ascii=False).encode("utf-8")).hexdigest()`.
Recompute it whenever the questions change.

## What to send me after each batch

1. The updated pack JSON file.
2. A short review file (Markdown) listing each new question: its id, domain and subdomain, type and difficulty, the stem, the four options with the correct one marked, the rationale and the links.
3. A 3–5 line report: the counts per domain against target, the mix so far, the check results, any fact you couldn't confirm, and any renamed or retired service you found.

Then wait for my go-ahead before the next batch.
