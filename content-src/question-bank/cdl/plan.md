# CDL (Google Cloud Digital Leader): plan for 175 new questions

## Source (re-read 2026-12-01)

- **Exam guide:** the official PDF, https://services.google.com/fh/files/misc/cloud_digital_leader_exam_guide_english.pdf, "launched on August 12, 2026". It covers both the standard and renewal exams.
- **Certification page:** https://cloud.google.com/learn/certification/cloud-digital-leader
- **Weights:** Sections 1–5 are ~18% each and Section 6 is ~10%, matching the app's `domain_weights` (18 ×5, 10).
- **Exam facts from the certification page:**
  - 90 minutes, 50–60 multiple-choice and multiple-select questions.
  - $99 (plus tax where applicable).
  - English, Japanese, Spanish, Portuguese and French; no prerequisites.
  - The app's packs hold single-answer questions only, so all new questions are multiple choice.
- **Labels:** the guide's 14 subsections carry the same numbers as the bank's existing labels, and the bank labels are shortened forms of the guide wording. New questions reuse the existing labels exactly so in-app stats don't split; each new question also carries a tag naming its guide bullet, for example `obj-2-2c`.

## New in this guide version (thin or missing in the bank)

- Agentic AI (1.1, 3.1).
- AI Hypercomputer (1.1, 3.2).
- Gemini Enterprise Agent Platform, Agent Studio and AutoML on Agent Platform (3.2).
- Securing every layer of the AI stack, AI Protection and Model Armor (5.2).
- Google Threat Intelligence, with its sources: Google, Mandiant and VirusTotal (5.2).
- Managed Service for Apache Spark (2.3).
- Dynamic Workload Scheduler (6.1).
- The four golden signals (6.2).

## Targets

- **Bank today:** 125 questions (`gcp-cdl-001` to `125`). Domains 21 / 22 / 23 / 21 / 23 / 15. Correct answers A31 B32 C31 D31.
- **At 300:** 54 / 54 / 54 / 54 / 54 / 30, so **+33 / +32 / +31 / +33 / +31 / +15 = 175**.
- **New ids:** `gcp-cdl-126` to `gcp-cdl-300`.
- **New pack:** `content-packs/gcp-cdl-practice.json`, packId `gcp-cdl-practice`.
- **Every new item:** `origin: "generated-practice"`, `reviewStatus: "draft"`.

## Per subsection (at least 3 each, every guide bullet covered at least once)

| Subsection | Bullets | Now | New |
|---|---|---|---|
| 1.1 Why and how the cloud is revolutionizing businesses | a terms (cloud, agentic AI, infrastructure, digital transformation, open source, open standard); b benefits; c drivers, hurdles, risk of not adopting; d differentiators | 12 | 16 |
| 1.2 Fundamental cloud concepts | a private, hybrid and multicloud; b networking (IP, DNS, latency, bandwidth); c regions, zones, edge; d IaaS/PaaS/SaaS tradeoffs | 9 | 17 |
| **D1** | | 21 | **33** |
| 2.1 Role of data | a why data is valuable; b database vs warehouse vs lake; c first/second/third party, structured to unstructured; d data supply chain; e governance; f openness vs silos and lock-in | 8 | 12 |
| 2.2 Data management products | a Cloud Storage, Spanner, Cloud SQL, AlloyDB, Bigtable, BigQuery, Firestore; b relational, NoSQL, object, SQL; c storage classes and Autoclass; d database migration and modernization | 9 | 10 |
| 2.3 Analytics, BI, streaming | a Looker democratizes data; b BigQuery + Looker; c real-time streaming; d Pub/Sub, Dataflow, Managed Service for Apache Spark | 5 | 10 |
| **D2** | | 22 | **32** |
| 3.1 AI and ML concepts and value | a definitions; b agentic AI by industry; c Google Cloud AI benefits; d ML use cases; e data quality dimensions; f explainable and responsible AI | 10 | 15 |
| 3.2 Google Cloud AI offerings | a selection considerations; b Gemini Enterprise Agent Platform; c pre-trained APIs and Gemini; d custom models (Agent Studio, AutoML); e AI Hypercomputer; f BigQuery ML | 13 | 16 |
| **D3** | | 23 | **31** |
| 4.1 Transition to the cloud | a migration terms (retire, retain, rehost, replatform, refactor, reimagine); b compute terms | 6 | 10 |
| 4.2 Infrastructure offerings | a Compute Engine; b modern app development; c GKE; d Cloud Run and Cloud Run functions; e hybrid and multicloud products | 10 | 15 |
| 4.3 APIs | a API definition; b public APIs and monetization; c Apigee | 5 | 8 |
| **D4** | | 21 | **33** |
| 5.1 Cloud security concepts | a threats incl. LLM attacks; b cloud vs on-premises security; c control, compliance, CIA; d key terms; e encryption by data state; f authentication, authorization, auditing; g SecOps terms | 10 | 15 |
| 5.2 Google's multilayered security | a securing the AI stack; b Google Threat Intelligence; c Security Command Center; d Google Security Operations; e secure-by-design infrastructure; f Gemini in SecOps, AI Protection, Model Armor; g network and data security products; h trust (transparency, audits, sovereignty, residency) | 13 | 16 |
| **D5** | | 23 | **31** |
| 6.1 Controlling cloud costs | a CapEx to OpEx and TCO; b financial governance; c people, process, technology; d resource hierarchy; e quotas, budgets, billing reports, Dynamic Workload Scheduler, Spot VMs | 10 | 7 |
| 6.2 Modern operations and reliability | a Observability tools; b operational excellence terms; c resilience design; d golden signals; e SLIs, SLOs, SLAs | 5 | 8 |
| **D6** | | 15 | **15** |
| **Total** | | **125** | **175** |

## Mix (same rule as SY0-701 and AIB-C01: the whole exam lands on target)

The existing 125 are 12 concept / 113 scenario, and 41 easy / 59 medium / 25 hard. To end at 75 / 225 and 75 / 150 / 75:

- **New questions:** 63 concept / 112 scenario; 34 easy / 91 medium / 50 hard.
- **Correct answers:** new A44 B43 C44 D44, so the exam ends at 75 per position.

## docLinks

Confirmed official Google Cloud pages only (cloud.google.com, docs.cloud.google.com). Each URL is fetched before use.

## Batches

- **Batch 1 (33):** D1.
- **Batch 2 (32):** D2.
- **Batch 3 (31):** D3.
- **Batch 4 (33):** D4.
- **Batch 5 (31):** D5.
- **Batch 6 (15):** D6.
