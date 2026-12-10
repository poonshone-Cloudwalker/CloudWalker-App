# DEA-C01 (AWS Certified Data Engineer - Associate): plan for 100 new questions

## Source (re-read 2026-12-02)

- **Exam guide:** https://docs.aws.amazon.com/aws-certification/latest/data-engineer-associate-01/data-engineer-associate-01.html. Current version 1.1, published December 12, 2025.
- **Certification page:** https://aws.amazon.com/certification/certified-data-engineer-associate/
- **Exam facts:**
  - 130 minutes; 65 questions (50 scored, 15 unscored); multiple choice or multiple response.
  - 150 USD.
  - Scaled score 100–1,000, 720 to pass.
- **The app's packs hold single-answer questions only.**
- **Domains and weights:** 34 / 26 / 22 / 18. These match the app's `domain_weights`.
- **Structure:** the guide's 17 task statements match the app's 17 subsections word for word, so no structural decision is needed.

## Targets

| Domain | Existing | Target | New |
|---|---|---|---|
| 1. Data Ingestion and Transformation | 68 | 102 | **+34** |
| 2. Data Store Management | 52 | 78 | **+26** |
| 3. Data Operations and Support | 44 | 66 | **+22** |
| 4. Data Security and Governance | 36 | 54 | **+18** |
| **Total** | **200** | **300** | **100** |

The existing 200 live in the published pack `aws-dea-c01-practice.json`, which stays unchanged. The new 100 go in a new pack, as for AIF-C01 and CLF-C02.

## Per task statement (gaps first)

Guide v1.1 skills that the existing 200 don't mention at all:
- Vector index types (HNSW, IVF); HNSW with Aurora PostgreSQL (pgvector); vectorization with Bedrock knowledge bases.
- Amazon SageMaker Catalog (business catalog, projects); SageMaker Unified Studio domains and domain units; data lineage.
- LLMs for data processing; data skew; sampling; pivoting.
- Stateful vs stateless transactions; CI/CD; tree and graph data structures; distributed computing.
- Tag-based access control; data sovereignty; AWS Data Exchange; Amazon ECS for processing.

| Task | Focus | New |
|---|---|---|
| 1.1 Perform data ingestion | stateful vs stateless, replayability, IP allowlists, throttling and rate limits, fan-in/fan-out, Lambda from Kinesis, batch options | 9 |
| 1.2 Transform and process data | LLMs for data processing (Bedrock), ECS vs EKS containers, JDBC/ODBC, data APIs, volume/velocity/variety, format conversion, cost | 9 |
| 1.3 Orchestrate data pipelines | Step Functions vs MWAA vs Glue workflows, resiliency and retries, SNS/SQS alerts | 6 |
| 1.4 Apply programming concepts | CI/CD for pipelines, AWS SAM, CDK, mounting EFS in Lambda, distributed computing, tree and graph structures, Lambda concurrency | 10 |
| 2.1 Choose a data store | Apache Iceberg tables, S3 Tables, vector index types (HNSW vs IVF), Aurora PostgreSQL pgvector, MemoryDB, Redshift federated queries, locks | 8 |
| 2.2 Data cataloging | SageMaker Catalog (business catalog) vs Glue Data Catalog (technical), partition sync, crawlers | 6 |
| 2.3 Lifecycle of data | Redshift UNLOAD, S3 Lifecycle, versioning and DynamoDB TTL, legal deletion | 5 |
| 2.4 Data models and schema evolution | vectorization and Bedrock knowledge bases, lineage (SageMaker Catalog), DMS Schema Conversion, partitioning and compression | 7 |
| 3.1 Automate data processing | DataBrew vs SageMaker Unified Studio prep, SDK calls, MWAA troubleshooting, EventBridge | 6 |
| 3.2 Analyze data | aggregation, rolling averages, grouping, pivoting; provisioned vs serverless trade-offs; Redshift views | 6 |
| 3.3 Maintain and monitor pipelines | CloudWatch Logs configuration, Logs Insights, CloudTrail, troubleshooting Glue/EMR | 4 |
| 3.4 Ensure data quality | data skew mitigation, sampling techniques, DataBrew rules, consistency checks | 6 |
| 4.1 Authentication | SageMaker Unified Studio domains, domain units and projects; managed vs unmanaged services; VPC endpoints | 4 |
| 4.2 Authorization | tag-based (ABAC) access, Lake Formation LF-Tags, Redshift roles and grants, least privilege | 4 |
| 4.3 Encryption and masking | Redshift dynamic data masking, cross-account KMS, client-side encryption | 3 |
| 4.4 Logs for audit | CloudTrail Lake queries, EMR for large log volumes | 2 |
| 4.5 Privacy and governance | data sovereignty, Region restrictions (SCPs), SageMaker Catalog projects, data sharing patterns (Redshift data sharing, Data Exchange) | 5 |
| **Total** | | **100** |

**Exception to "at least 3 per task":** 4.4 gets 2. The existing bank already holds 7 on it and its v1.1 skills are well covered; the extra slot goes to 4.5, which has three new skills.

## Mix (forced to target: the gaps make it reachable)

The existing 200 are:
- 187 scenario / 13 concept
- 31 easy / 108 medium / 61 hard
- answers 50 each

| | New questions | Exam at 300 |
|---|---|---|
| Concept / scenario | 62 / 38 | 75 / 225 (25/75) |
| Easy / medium / hard | 44 / 42 / 14 | 75 / 150 / 75 (25/50/25) |
| Correct answers (A/B/C/D) | 25 each | 75 each |

The new questions lean concept and easy, which fits the many new "describe" and "define" skills in v1.1.

## docLinks

Confirmed official AWS pages only (docs.aws.amazon.com, aws.amazon.com), each fetched before use.

## Pack and batches

- **New pack:** `content-packs/aws-dea-c01-practice-2.json`, packId `aws-dea-c01-practice-2`, with a copy of the DEA-C01 exam profile.
- **New ids:** `aws-dea-c01-201` to `aws-dea-c01-300`.
- **Every new item:** `origin: "generated-practice"`, `reviewStatus: "draft"`.
- **Tags:** a `skill-<task>-<n>` tag matching the guide's skill numbers.
- **Batch 1 (34):** Domain 1.
- **Batch 2 (26):** Domain 2.
- **Batch 3 (40):** Domains 3 + 4.
