# CLF-C02 (AWS Certified Cloud Practitioner): plan for 100 new questions

## Source (re-read 2026-12-02)

- **Exam guide:** https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02.html. Current version 1.3, published October 29, 2026 (earlier: 1.0 June 24, 1.1 August 28, 1.2 September 24, 2026).
- **Certification page:** https://aws.amazon.com/certification/certified-cloud-practitioner/
- **Exam facts:**
  - 90 minutes; 65 questions (50 scored, 15 unscored); multiple choice or multiple response.
  - 100 USD.
  - Scaled score 100–1,000, 700 to pass.
  - The Italian and German versions retire after December 31, 2026.
- **The app's packs hold single-answer questions only.**
- **Domains and weights:** 24 / 30 / 34 / 12. These match the app's `domain_weights`.
- **Structure:** the guide's 19 task statements match the app's 19 subsections word for word, so no structural decision is needed.

## Targets

| Domain | Existing | Target | New |
|---|---|---|---|
| 1. Cloud Concepts | 48 | 72 | **+24** |
| 2. Security and Compliance | 60 | 90 | **+30** |
| 3. Cloud Technology and Services | 68 | 102 | **+34** |
| 4. Billing, Pricing, and Support | 24 | 36 | **+12** |
| **Total** | **200** | **300** | **100** |

The existing 200 live in the published pack `aws-clf-c02-practice.json`, which stays unchanged. The new 100 go in a new pack, as for AIF-C01.

## Per task statement (new or thin in the bank first)

Guide skills that the existing 200 don't mention at all:
- Support plans: AWS Business Support+, AWS Unified Operations.
- Amazon Quick; Amazon WorkSpaces Secure Browser; AppStream 2.0; Amazon SES; AWS X-Ray.
- Data transfer costs; the Cost and Usage Report; access reports.
- AWS CAF ESG outcomes; instance store; EC2 instance families; hybrid deployment.
- Federated identity; the AWS Trust and Safety team; the AWS Health API; AWS Security Center; SageMaker AI.

| Task | Focus | New |
|---|---|---|
| 1.1 Benefits of the AWS Cloud | speed of deployment, global reach, high availability vs elasticity vs agility | 5 |
| 1.2 Design principles | each Well-Architected pillar, telling the pillars apart | 6 |
| 1.3 Migration | AWS CAF outcomes (including ESG), migration strategies, database replication, migration resources | 6 |
| 1.4 Cloud economics | fixed vs variable costs, on-premises costs, BYOL vs included licences, rightsizing, automation, economies of scale | 7 |
| 2.1 Shared responsibility | customer vs AWS vs shared duties, how duties shift across EC2, RDS and Lambda | 6 |
| 2.2 Security, governance, compliance | Artifact, regional and industry compliance, Security Hub and GuardDuty, encryption in transit and at rest, CloudWatch / CloudTrail / Config, access reports | 9 |
| 2.3 Access management | root user tasks and protection, least privilege, IAM Identity Center, federation, cross-account roles, Secrets Manager, password policies | 8 |
| 2.4 Security components | WAF, Firewall Manager, Shield, GuardDuty, Marketplace security products, Knowledge Center and Security Center, Trusted Advisor | 7 |
| 3.1 Deploying and operating | console vs CLI/SDK vs IaC, one-time vs repeatable, cloud / hybrid / on-premises | 4 |
| 3.2 Global infrastructure | Regions, AZs, edge locations; reasons for multiple Regions | 3 |
| 3.3 Compute | instance families, ECS vs EKS, Fargate vs Lambda, Auto Scaling, load balancers | 5 |
| 3.4 Databases | EC2-hosted vs managed, ElastiCache, DMS and SCT | 4 |
| 3.5 Networking | subnets and gateways, NACLs vs security groups, Route 53, VPN vs Direct Connect | 4 |
| 3.6 Storage | S3 storage classes, instance store vs EBS, EFS vs FSx, Storage Gateway, AWS Backup | 5 |
| 3.7 AI/ML and analytics | SageMaker AI, Lex, Athena, Kinesis, Glue, Amazon Quick | 4 |
| 3.8 Other services | EventBridge / SNS / SQS, Connect and SES, X-Ray, WorkSpaces / AppStream / Secure Browser, Amplify, IoT Core | 5 |
| 4.1 Pricing models | Spot, Capacity Reservations, Dedicated Hosts, regional vs zonal RIs and sharing in Organizations, data transfer costs | 6 |
| 4.2 Billing and cost management | Budgets, Pricing Calculator, cost allocation tags and the Cost and Usage Report | 3 |
| 4.3 Technical resources and Support | current Support plans (designated TAM), Health API, Trust and Safety | 3 |
| **Total** | | **100** |

**Exception to "at least 3 per task":** none. Every task gets 3 or more. Batch 1 shifted Domain 4 from 4/4/4 to 6/3/3 to cover the new pricing skills (RI scope and sharing, data transfer); Partners, Marketplace and Professional Services are already covered in the bank.

## Mix (forced to target, as for AIF-C01 and the other foundational exams)

The existing 200 are:
- 184 scenario / 16 concept
- 50 easy / 98 medium / 52 hard
- answers 50 each

| | New questions | Exam at 300 |
|---|---|---|
| Concept / scenario | 59 / 41 | 75 / 225 (25/75) |
| Easy / medium / hard | 25 / 52 / 23 | 75 / 150 / 75 (25/50/25) |
| Correct answers (A/B/C/D) | 25 each | 75 each |

## docLinks

Confirmed official AWS pages only (docs.aws.amazon.com, aws.amazon.com, d1.awsstatic.com), each fetched before use.

## Pack and batches

- **New pack:** `content-packs/aws-clf-c02-practice-2.json`, packId `aws-clf-c02-practice-2`. It carries a copy of the CLF-C02 exam profile, as the AIF-C01 and PMLE second packs do.
- **New ids:** `aws-clf-c02-201` to `aws-clf-c02-300`.
- **Every new item:** `origin: "generated-practice"`, `reviewStatus: "draft"`.
- **Tags:** a `skill-<task>-<n>` tag, where n is the skill's position in the guide's "Skills in" list for that task.
- **Batch 1 (36):** Domains 1 + 4.
- **Batch 2 (30):** Domain 2.
- **Batch 3 (34):** Domain 3.
