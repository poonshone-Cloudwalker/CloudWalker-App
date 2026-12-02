# ACE (Google Cloud Associate Cloud Engineer): plan for 100 new questions

## Source (re-read 2026-12-02)

- **Exam guide:** the official PDF, https://services.google.com/fh/files/misc/associate_cloud_engineer_exam_guide_english.pdf, and the renewal guide.
- **Certification page:** https://cloud.google.com/learn/certification/cloud-engineer
- **Exam facts from the certification page:**
  - 2 hours, 50–60 multiple-choice and multiple-select questions.
  - $125 (plus tax where applicable).
  - English, Japanese, Spanish and Portuguese; valid for 3 years; 6+ months of hands-on experience recommended.
  - The app's packs hold single-answer questions only, so all new questions are multiple choice.
- **Sections and weights (current guide):**
  1. Setting up a cloud solution environment (~20%)
  2. Planning and implementing a cloud solution (~30%)
  3. Ensuring the successful operation of a cloud solution (~30%)
  4. Configuring access and security (~20%)

## Structure mismatch found

The app and its 200 existing ACE questions use an older 5-domain layout (20 / 17.5 / 25 / 20 / 17.5). The current guide merges the old "Planning and configuring" and "Deploying and implementing" domains into one Section 2. Existing questions are not changed.

**Decided 2026-12-02:**
- The exam is counted against the official weights at 300: **60 / 90 / 90 / 60**.
- New items reuse the app's existing domain names, so in-app stats stay intact.

How the app's old domains map to the official sections:

| App domain (label kept) | Existing | Official section | Section target | New |
|---|---|---|---|---|
| 1. Setting Up a Cloud Solution Environment | 40 | 1 | 60 | **+20** |
| 2. Planning and Configuring + 3. Deploying and Implementing | 35 + 50 | 2 | 90 | **+5** |
| 4. Ensuring Successful Operation of a Cloud Solution | 40 | 3 | 90 | **+50** |
| 5. Configuring Access and Security | 35 | 4 | 60 | **+25** |
| **Total** | **200** | | **300** | **100** |

The app's ACE `domain_weights` still hold the old 5-domain values. Updating them to the new guide is a separate change, made only with your approval.

**One new subsection label:** the guide's Section 3 now includes operating AI and developer environments: Agent Runtime, Workbench notebooks and Cloud Workstations. No existing label fits these, so they use a new label, "4.7 AI workloads and developer environments", under the app's Domain 4.

## Per subsection (every subsection gets new questions; new guide bullets prioritized)

| Label used | Guide bullets covered | New |
|---|---|---|
| 1.1 Setting up cloud projects and accounts | resource hierarchy, org policies, IAM roles in a project, Cloud Identity users and groups (incl. automated), enabling APIs, Observability setup, quotas, standalone organizations, cloud networking setup, product availability by location, Cloud Asset Inventory + Gemini Cloud Assist, Workforce Identity Federation | 15 |
| 1.2 Managing billing configuration | multiple billing accounts, linking projects, budgets and alerts, billing exports | 5 |
| 2.1 / 2.2 / 2.3 (old Domain 2) | Agent Runtime as a compute choice; GPUs vs TPUs; Managed Service for Apache Kafka / Managed Lustre; secure Tags in Cloud NGFW rules | 4 |
| 3.6 Implementing resources via infrastructure as code | AI-assisted planning (Gemini CLI, Gemini Cloud Assist, Application Design Center) | 1 |
| 4.1 Compute Engine | remote connection, viewing instances, snapshots and images, snapshot schedules, attaching GPUs | 8 |
| 4.2 GKE | cluster inventory, Artifact Registry access, node pools, HPA and VPA, Autopilot Pod requests, StatefulSets, traffic splitting | 9 |
| 4.3 Cloud Run | new revisions, traffic splitting, autoscaling | 5 |
| 4.7 AI workloads and developer environments | deploying an agent to Agent Runtime, Workbench and BigQuery notebooks, Cloud Workstations | 4 |
| 4.4 Storage and databases | securing objects, lifecycle policies, queries, cost estimates, backup and restore, job status, Database Center, CMEK | 8 |
| 4.5 Networking | subnet expansion, static IPs, custom routes, Cloud DNS and Cloud NAT, NGFW policies | 5 |
| 4.6 Monitoring and logging | alerts, custom metrics, audit and flow logs, log export and routers, log buckets and analytics, diagnostics (Trace, Profiler, Query Insights, index advisor), Personalized Service Health, Ops Agent, Managed Service for Prometheus, Gemini Cloud Assist, Active Assist, Cloud Hub | 11 |
| 5.1 Managing Identity and Access Management | viewing and creating policies, inheritance in the hierarchy, role types and custom roles | 10 |
| 5.2 Managing service accounts | Google-managed service accounts, least privilege, attaching to resources, permissions on a service account, impersonation, short-lived credentials, Workload Identity for GKE, Workload Identity Federation | 15 |
| **Total** | | **100** |

Section 2 needs only +5 in total, so those five questions each cover one guide bullet that is new or thin in the bank, rather than three per subsection.

## Mix (decided: lean on the gaps)

The existing 200 are 197 scenario / 3 concept and 3 easy / 197 medium, so the whole exam can't reach 25/50/25.

- **New questions:** 40 concept / 60 scenario; 45 easy / 10 medium / 45 hard.
- **Exam at 300:** 43 concept (14%), and 48 / 207 / 45 easy / medium / hard (16 / 69 / 15).
- **Correct answers:** new A23 B26 C26 D25, so the exam ends at 75 per position.

## docLinks

Confirmed official Google Cloud pages only, each fetched before use.

## Pack and batches

- **New pack:** `content-packs/gcp-ace-practice.json`, packId `gcp-ace-practice`.
- **New ids:** `gcp-ace-201` to `gcp-ace-300`.
- **Every new item:** `origin: "generated-practice"`, `reviewStatus: "draft"`.
- **Batch 1 (25):** official Section 1 (20) + Section 2 (5).
- **Batch 2 (26):** Section 3 compute: 4.1, 4.2, 4.3, 4.7.
- **Batch 3 (24):** Section 3 data, networking, monitoring: 4.4, 4.5, 4.6.
- **Batch 4 (25):** Section 4: 5.1, 5.2.
