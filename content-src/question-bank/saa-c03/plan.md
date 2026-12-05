# SAA-C03 (AWS Certified Solutions Architect - Associate): plan for 100 new questions

## Source (read 2026-12-05)

- **Exam guide:** https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03.html, with its four domain pages. The page shows no version number.
- **Certification page:** https://aws.amazon.com/certification/certified-solutions-architect-associate/
- **Exam facts:**
  - 130 minutes; 65 questions (50 scored, 15 unscored); multiple choice or multiple response.
  - 150 USD.
  - Scaled score 100–1,000, 720 to pass.
  - The certification page says the Italian-language exam is retired after December 31, 2026. No successor exam code is announced on either page.
- **The app's questions are single-answer only.**
- **Domains and weights:** 30 / 26 / 24 / 20. These match the app's `domain_weights`.

## Structure

- The 200 existing questions are built into the app; there is no SAA-C03 pack yet.
- The app's 16 subdomain labels don't all match the guide's 14 task statements:
  - `3.1 Compute` maps to guide Task 3.2, and `3.2 Storage` maps to guide Task 3.1. The app's own `bankMap` in `src/content/aws/aws-objectives.json` already records this.
  - `1.4 Security detection and incident response` (15) and `2.3 Disaster recovery strategies` (12) aren't guide tasks. The guide covers their topics under 1.2 and 2.2.
- **New questions use the app's existing labels**, so in-app stats stay intact. Each one's `skill-` tag uses the guide's task number. Nothing goes under 1.4 or 2.3.

## Targets

| Domain | Existing | Target | New |
|---|---|---|---|
| 1. Design Secure Architectures | 60 | 90 | **+30** |
| 2. Design Resilient Architectures | 52 | 78 | **+26** |
| 3. Design High-Performing Architectures | 48 | 72 | **+24** |
| 4. Design Cost-Optimized Architectures | 40 | 60 | **+20** |
| **Total** | **200** | **300** | **100** |

## Per guide task (gaps first)

Guide topics that the existing 200 don't mention at all:
- the shared responsibility model; AWS Certificate Manager; multi-Region KMS keys.
- service quotas in a standby environment; Amazon Comprehend and Amazon Polly; AWS X-Ray; immutable infrastructure.
- AWS Storage Gateway; Gateway Load Balancer; EC2 hibernation; AWS Outposts; AWS DMS and schema conversion; Amazon Quick (the guide's name for the visualization service).

| Guide task (app label) | Focus | New |
|---|---|---|
| 1.1 Secure access (1.1) | shared responsibility, root user and MFA, IAM roles vs users, STS and cross-account roles, SCPs and Control Tower, resource policies, IAM Identity Center, directory federation | 10 |
| 1.2 Secure workloads (1.2) | security groups vs NACLs, public and private subnets, NAT, VPC endpoints, Cognito, GuardDuty, Macie, Shield, WAF against SQL injection, Secrets Manager, VPN and Direct Connect | 10 |
| 1.3 Data security (1.3) | KMS key policies, multi-Region keys, ACM and TLS, key rotation and certificate renewal, S3 Object Lock and retention, AWS Backup, replication, compliance | 10 |
| 2.1 Loose coupling (2.1) | SQS vs SNS fan-out, EventBridge, Step Functions, API Gateway, stateless design, read replicas, containers vs serverless, Transfer Family, caching at the edge | 14 |
| 2.2 HA and fault tolerance (2.2) | DR strategies and RPO/RTO, Route 53 failover, Multi-AZ, RDS Proxy, service quotas in standby, immutable infrastructure, X-Ray, Comprehend and Polly as managed services, legacy apps | 12 |
| 3.1 Storage (3.2 Storage) | S3 vs EFS vs EBS, Storage Gateway, EBS types, FSx | 5 |
| 3.2 Compute (3.1 Compute) | AWS Batch vs EMR vs Fargate, scaling metrics, instance types, Lambda memory | 5 |
| 3.3 Databases (3.3) | Aurora vs DynamoDB, capacity modes, read replicas, ElastiCache, engine choice | 5 |
| 3.4 Networking (3.4) | CloudFront vs Global Accelerator, PrivateLink, subnet and IP planning, load balancer choice | 5 |
| 3.5 Ingestion (3.5) | Kinesis, Glue format conversion, Lake Formation, DataSync, Amazon Quick | 4 |
| 4.1 Storage cost (4.1) | lifecycle rules, Intelligent-Tiering, Requester Pays, EBS sizing, Budgets and cost allocation tags | 5 |
| 4.2 Compute cost (4.2) | Savings Plans vs Spot, hibernation, Outposts, Gateway Load Balancer, right-sizing | 5 |
| 4.3 Database cost (4.3) | DynamoDB on-demand vs provisioned, Aurora Serverless, DMS and schema conversion, snapshot retention, purpose-built types | 5 |
| 4.4 Network cost (4.4) | NAT gateway per AZ vs shared, cross-AZ data transfer, VPC endpoints vs NAT, Transit Gateway vs peering, Direct Connect vs VPN | 5 |
| **Total** | | **100** |

## Mix

The existing 200 are all scenario and all medium, with 50 answers at each letter.

| | New questions | Exam at 300 |
|---|---|---|
| Concept / scenario | 75 / 25 | 75 / 225 (25/75, exact) |
| Easy / medium / hard | 45 / 10 / 45 | 45 / 210 / 45 (closest reachable; 25/50/25 is not reachable) |
| Correct answers (A/B/C/D) | 25 each | 75 each |

Concept questions still test applied understanding ("which service fits", "what does X guarantee"), not bare definitions alone.

## docLinks

Confirmed official AWS pages only (docs.aws.amazon.com, aws.amazon.com), each fetched before use.

## Pack and batches

- **New pack:** `content-packs/aws-saa-c03-practice.json`, packId `aws-saa-c03-practice`, with no exam profile (the exam is built into the app, as for SY0-701).
- **New ids:** `aws-saa-c03-201` to `aws-saa-c03-300`.
- **Every new item:** `origin: "generated-practice"`, `reviewStatus: "draft"`.
- **Batch 1 (30):** Domain 1.
- **Batch 2 (26):** Domain 2.
- **Batch 3 (44):** Domains 3 + 4.
