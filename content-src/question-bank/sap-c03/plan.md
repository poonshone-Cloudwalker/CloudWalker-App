# SAP-C03 (AWS Certified Solutions Architect - Professional): plan for 100 new questions

## Source (read 2026-12-06)

- **Exam guide:** https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-professional-03/solutions-architect-professional-03.html, with its five domain pages. The page shows no version number.
- **Certification page:** https://aws.amazon.com/certification/certified-solutions-architect-professional/
- **Exam facts:**
  - 180 minutes; 75 questions (65 scored, 10 unscored); multiple choice or multiple response.
  - 300 USD.
  - Scaled score 100–1,000, 750 to pass.
- **The app's packs hold single-answer questions only.**
- **Domains and weights:** 25 / 25 / 15 / 15 / 20. These match the app's `domain_weights`.
- **Structure:** the guide's 21 task statements match the app's 21 subsections word for word, so no structural decision is needed.

## Targets

| Domain | Existing | Target | New |
|---|---|---|---|
| 1. Architecture Design and Implementation Built for the Cloud | 50 | 75 | **+25** |
| 2. Security, Compliance, and Governance | 50 | 75 | **+25** |
| 3. Cost-Optimized Architecture Design | 30 | 45 | **+15** |
| 4. Resilience, Migration, and Business Continuity | 30 | 45 | **+15** |
| 5. Operational Excellence and Automation | 40 | 60 | **+20** |
| **Total** | **200** | **300** | **100** |

The existing 200 live in the published pack `aws-sap-c03-practice.json`, which stays unchanged. The new 100 go in a new pack, as for DVA-C03.

## Per task statement (gaps first)

Guide skills that the existing 200 don't mention at all:
- durable execution (Step Functions, durable Lambda functions); cross-Region event routing; ECS Service Connect; Kubernetes pod and cluster autoscaling; AWS Load Balancer Controller; CloudFront Functions; API Gateway WebSocket APIs.
- Amazon Bedrock AgentCore; Storage Gateway; Amazon MQ; split-horizon DNS; IPv6 and dual-stack; Apache Iceberg and lakehouses; Amazon MSK; Amazon AppFlow; AWS Clean Rooms.
- SCIM and OpenID Connect federation; EKS Pod Identity; session policies; post-quantum cryptography (ML-KEM, ML-DSA); data sovereignty and residency; threat modeling; Bedrock AgentCore Identity.
- Bedrock batch inference and prompt caching; Transit Gateway data processing charges; Data Lifecycle Manager; log filtering for cost.
- Strangler fig pattern; mainframe modernization; EBS snapshot lock.
- Bedrock Evaluations; ADOT and OpenTelemetry; CloudWatch Application Signals; bulkheads.

| Task | Focus | New |
|---|---|---|
| 1.1 Cloud-native architectures | idempotency and ordering, durable execution, cross-Region event buses, Service Connect, pod and cluster autoscaling, Load Balancer Controller, CloudFront Functions, WebSocket APIs, tenant isolation | 7 |
| 1.2 AI and ML integration | AgentCore, knowledge bases and vector stores, SageMaker AI endpoint types, multi-account Bedrock | 4 |
| 1.3 Hybrid integration | redundant Direct Connect and VPN, Storage Gateway, Amazon MQ for legacy, split-horizon DNS and Resolver, Local Zones | 5 |
| 1.4 Network architectures | PrivateLink vs peering, IPAM, inspection with Network Firewall, IPv6 and dual-stack, Route 53 routing | 5 |
| 1.5 Data, storage, databases | Iceberg lakehouse, MSK and AppFlow, Aurora Global Database vs DynamoDB global tables, FSx choice, Clean Rooms | 4 |
| 2.1 Identity | SCIM and OIDC federation, EKS Pod Identity, session policies and external IDs, Verified Access, Roles Anywhere | 6 |
| 2.2 Encryption | KMS rotation, Private CA, CloudHSM, post-quantum (ML-KEM, ML-DSA), TLS 1.3 | 5 |
| 2.3 Multi-account governance | Control Tower, organization trails, AWS RAM, SCPs vs RCPs, Security Hub CSPM, Patch Manager | 5 |
| 2.4 Compliance | data sovereignty, Region restriction, audit trails for AI, AWS Artifact, threat modeling | 5 |
| 2.5 Responsible AI controls | Guardrails filters, AgentCore Identity, human approval with Step Functions | 4 |
| 3.1 Pricing models | Savings Plans vs RIs vs capacity reservations, Graviton, Express vs Standard workflows, Bedrock batch inference and prompt caching | 4 |
| 3.2 Data transfer cost | Origin Shield, VPC endpoints vs NAT, Transit Gateway data processing, cross-Region inference | 4 |
| 3.3 Cost allocation | tag policies, CUR and Cost Explorer, cost categories and split cost allocation, Cost Anomaly Detection | 4 |
| 3.4 Storage and database cost | gp2 to gp3, Data Lifecycle Manager, DynamoDB Standard-IA table class, log filtering and retention | 3 |
| 4.1 Migration | portfolio discovery and waves, AWS Transform MGN, strangler fig, mainframe modernization, DMS | 5 |
| 4.2 Disaster recovery | Elastic Disaster Recovery, Resilience Hub, Route 53 failover, multi-cluster EKS | 5 |
| 4.3 Business continuity | Backup policies, snapshot lock, Backup Vault Lock, FIS experiments and stop conditions | 5 |
| 5.1 Infrastructure as code | CDK vs CloudFormation, Hooks and CDK aspects, dynamic references to secrets, StackSets | 5 |
| 5.2 CI/CD and DevSecOps | cross-account CodePipeline, image signing and scanning, Bedrock Evaluations, blue/green rollback | 5 |
| 5.3 Observability | ADOT, Container Insights, cross-account log subscriptions, Synthetics vs RUM, Application Signals SLOs | 5 |
| 5.4 Operational automation | bulkheads, exponential backoff with jitter, predictive scaling, Service Quotas alarms, Systems Manager Automation runbooks | 5 |
| **Total** | | **100** |

## Mix

The existing 200 are:
- 200 scenario / 0 concept
- 20 easy / 80 medium / 100 hard
- answers 49 / 51 / 49 / 51

| | New questions | Exam at 300 |
|---|---|---|
| Concept / scenario | 75 / 25 | 75 / 225 (25/75, exact) |
| Easy / medium / hard | 45 / 55 / 0 | 65 / 135 / 100 |
| Correct answers (A/B/C/D) | 26 / 24 / 26 / 24 | 75 each |

The existing bank already has 100 hard questions, more than the 75 a 25/50/25 split allows, so the target isn't reachable. Adding no new hard questions gets closest. Any split from 30 to 55 easy is equally close; 45/55 is proposed.

Concept questions still test applied, professional-level understanding ("which design meets X", "what does Y guarantee"), not bare definitions alone.

## docLinks

Confirmed official AWS pages only (docs.aws.amazon.com, aws.amazon.com), each fetched before use.

## Pack and batches

- **New pack:** `content-packs/aws-sap-c03-practice-2.json`, packId `aws-sap-c03-practice-2`, with a copy of the SAP-C03 exam profile.
- **New ids:** `aws-sap-c03-201` to `aws-sap-c03-300`.
- **Every new item:** `origin: "generated-practice"`, `reviewStatus: "draft"`.
- **Tags:** a `skill-<task>-<n>` tag matching the guide's skill numbers.
- **Batch 1 (25):** Domain 1.
- **Batch 2 (25):** Domain 2.
- **Batch 3 (30):** Domains 3 + 4.
- **Batch 4 (20):** Domain 5.
