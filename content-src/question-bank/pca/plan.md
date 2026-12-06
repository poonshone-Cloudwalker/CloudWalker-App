# PCA (Google Cloud Professional Cloud Architect): plan for 100 new questions

## Source (re-read 2026-12-02)

- **Exam guide:** the official PDF, https://services.google.com/fh/files/misc/professional_cloud_architect_exam_guide_english.pdf
- **Certification page:** https://cloud.google.com/learn/certification/cloud-architect
- **Exam facts:**
  - 2 hours, 50–60 multiple-choice and multiple-select questions.
  - $200 (plus tax where applicable); English and Japanese.
  - Each exam includes 2 case studies. Case study questions make up 20–30% of the exam.
  - The guide lists four case studies: Altostrat Media, Cymbal Retail, EHR Healthcare, KnightMotives Automotive.
  - The new questions don't reproduce those case studies. They use original scenarios.
  - The app's packs hold single-answer questions only.
- **Well-Architected Framework:** the guide stresses it throughout: operational excellence, security, reliability, performance optimization, cost optimization and sustainability.
- **Section weights in the current guide:** 25 / 17.5 / 17.5 / 15 / 12.5 / 12.5. The app uses 24 / 15 / 18 / 18 / 11 / 14.

## Decisions (2026-12-02)

- **Targets:** the exam is counted against the official weights at 300: **75 / 53 / 52 / 45 / 37 / 38**.
- **Domain names:** new items keep the app's 6 domain names, which line up 1:1 with the guide's sections.
- **Subsection labels:** new items use the current guide's subsection wording, so new topics such as Agent Platform ML workflows and chaos testing get correct labels. Some numbers now appear with two names, for example the bank's "5.2 Ensuring solution readiness" and the guide's "5.2 Interacting with Google Cloud programmatically".
- **Existing questions:** they aren't changed.
- **App metadata:** the app's PCA `domain_weights` still hold the old values. Updating them is a separate change, made only with your approval.

## Targets

| Domain (app name) | Existing | Target | New |
|---|---|---|---|
| 1. Designing and Planning a Cloud Solution Architecture | 48 | 75 | **+27** |
| 2. Managing and Provisioning a Solution Infrastructure | 30 | 53 | **+23** |
| 3. Designing for Security and Compliance | 36 | 52 | **+16** |
| 4. Analyzing and Optimizing Technical and Business Processes | 36 | 45 | **+9** |
| 5. Managing Implementation | 22 | 37 | **+15** |
| 6. Ensuring Solution and Operations Reliability | 28 | 38 | **+10** |
| **Total** | **200** | **300** | **100** |

## Per subsection (guide wording)

| Subsection | Focus (new or thin in the bank first) | New |
|---|---|---|
| 1.1 Meeting business requirements | workload disposition (build/buy/modify/deprecate), success measurements, integration patterns, data movement, observability | 6 |
| 1.2 Meeting technical requirements | Well-Architected pillars, Gemini Cloud Assist, scalability, performance and latency, backup and recovery | 5 |
| 1.3 Network, storage, and compute | AI/ML solution choice (Gemini, Model Garden, AI Hypercomputer), Private Service Connect, storage types, compute mapping, specialized compute | 7 |
| 1.4 Creating a migration plan | Migration Center, dependency and network planning, license and financial impact | 5 |
| 1.5 Envisioning future solution improvements | evolving needs, cloud-first design, adopting new services | 4 |
| 2.1 Configuring network topologies | hybrid, multicloud and Google-to-Google connectivity, intrusion protection, cloud-adjacent access | 4 |
| 2.2 Configuring individual storage systems | allocation, transfer and latency, lifecycle and retention, growth, protection | 4 |
| 2.3 Configuring compute systems | Spot vs standard, VMware Engine networking, patch management, serverless networking | 4 |
| 2.4 Agent Platform for end-to-end ML workflows | Pipelines, data integration, AI Hypercomputer and GPU/TPU choices, consumption models | 6 |
| 2.5 Prebuilt solutions and APIs with Agent Platform | choosing Google AI APIs, Gemini Enterprise agents and NotebookLM, Model Garden integration | 5 |
| 3.1 Designing for security | separation of duties, context-aware access, Chrome Enterprise Premium, software supply chain, securing AI (Model Armor, Sensitive Data Protection), Cloud KMS CMEK, Secret Manager | 10 |
| 3.2 Designing for compliance | health and children's privacy, data sovereignty, payment card data, SOC 2, audit logs | 6 |
| 4.1 Analyzing and defining technical processes | SDLC, root cause analysis, service catalog, testing infrastructure | 5 |
| 4.2 Analyzing and defining business processes | stakeholder influence, skills readiness, customer success, CapEx/OpEx | 4 |
| 5.1 Advising development and operations teams | deployment strategies, Apigee practices, load/unit/integration tests, migration tooling, Gemini Cloud Assist | 7 |
| 5.2 Interacting with Google Cloud programmatically | Cloud Shell Editor and Cloud Code, SDK tools, emulators (Bigtable, Spanner, Pub/Sub, Firestore), Terraform, API best practices, client libraries | 8 |
| 6.1 Operational excellence pillar | principles and recommendations | 3 |
| 6.2 Google Cloud Observability | profiling and benchmarking, alerting strategy | 2 |
| 6.3 / 6.4 / 6.5 Release, support, quality | one each where the bank is thin | 2 |
| 6.6 Reliability in production | chaos engineering, penetration testing, load testing | 3 |
| **Total** | | **100** |

**Exception to "at least 3 per subsection":** in Section 6 (+10 across 6 subsections), the new questions go first to the subsections that are new in this guide, 6.1 and 6.6. The bank's existing questions already cover monitoring, release management, support and quality control.

## Mix (decided: lean on the gaps)

The existing 200 are 197 scenario / 3 concept and 197 hard / 3 medium.

- **New questions:** 40 concept / 60 scenario; 40 easy / 55 medium / 5 hard.
- **Exam at 300:** 43 concept (14%), and 40 / 58 / 202 easy / medium / hard (13 / 19 / 68).
- **Correct answers:** new A26 B24 C26 D24, so the exam ends at 75 per position.

## docLinks

Confirmed official Google Cloud pages only, each fetched before use.

## Pack and batches

- **New pack:** `content-packs/gcp-pca-practice.json`, packId `gcp-pca-practice`.
- **New ids:** `gcp-pca-201` to `gcp-pca-300`.
- **Every new item:** `origin: "generated-practice"`, `reviewStatus: "draft"`.
- **Batch 1 (27):** Domain 1.
- **Batch 2 (23):** Domain 2.
- **Batch 3 (25):** Domains 3 + 4.
- **Batch 4 (25):** Domains 5 + 6.
