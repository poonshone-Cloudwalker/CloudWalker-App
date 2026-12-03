# DVA-C03 (AWS Certified Developer - Associate): plan for 100 new questions

## Source (re-read 2026-12-03)

- **Exam guide:** https://docs.aws.amazon.com/aws-certification/latest/developer-associate-03/developer-associate-03.html. The page shows no version number. DVA-C03 registration opened October 27, 2026; the last day for DVA-C02 was November 30, 2026, and DVA-C03 is in use from December 1, 2026.
- **Comparison page:** https://docs.aws.amazon.com/aws-certification/latest/developer-associate-03/dva-03-comparison.html
- **Certification page:** https://aws.amazon.com/certification/certified-developer-associate/
- **Exam facts:**
  - 130 minutes; 65 questions (50 scored, 15 unscored); multiple choice or multiple response.
  - 150 USD.
  - Scaled score 100–1,000, 720 to pass.
- **The app's packs hold single-answer questions only.**
- **Domains and weights:** 30 / 26 / 22 / 22. These match the app's `domain_weights`.
- **Structure:** the guide's 12 task statements match the app's 12 subsections word for word, so no structural decision is needed.

## Targets

| Domain | Existing | Target | New |
|---|---|---|---|
| 1. Development with AWS Services | 60 | 90 | **+30** |
| 2. Security | 52 | 78 | **+26** |
| 3. Testing and Deployment | 44 | 66 | **+22** |
| 4. Troubleshooting and Optimization | 44 | 66 | **+22** |
| **Total** | **200** | **300** | **100** |

The existing 200 live in the published pack `aws-dva-c03-practice.json`, which stays unchanged. The new 100 go in a new pack, as for AIF-C01, CLF-C02 and DEA-C01.

## Per task statement (gaps first)

Guide skills that the existing 200 don't mention at all:
- Kiro and spec-driven development; prompt injection protection; securing AI agents (AgentCore, tool authorization, human-in-the-loop).
- CloudFront signed URLs; AWS Certificate Manager; attribute-based access control.
- Serialization; graceful degradation; connection pooling and thread pools.
- Liveness and readiness probes; CloudWatch Application Signals; AI tools for tests, CI/CD and troubleshooting (CloudWatch investigations).

| Task | Focus | New |
|---|---|---|
| 1.1 Develop code for applications hosted on AWS | AI-assisted development (Kiro), managed AI services, serialization, graceful degradation and circuit breaking, sync vs async, API request validation and transformation, streaming, event-driven patterns, SDK use | 14 |
| 1.2 Develop code for AWS Lambda | VPC access, environment variables, layers and extensions, destinations vs DLQs, event source mappings | 8 |
| 1.3 Use data stores | DynamoDB keys, consistency, query vs scan and indexes; caching choice; data store choice; TTL | 8 |
| 2.1 Authentication and authorization | federation, ABAC, S3 presigned URLs, CloudFront signed URLs, AssumeRole, credential provider chain, MFA conditions, resource-based policies, SigV4 | 10 |
| 2.2 Encryption and sensitive data | ACM, AWS Private CA, client vs server-side encryption, envelope encryption, EC2 key pairs, PII detection, Secrets Manager rotation, TLS | 8 |
| 2.3 Security risks of AI services | model access, VPC endpoints for Bedrock, data not used for training, guardrail content filters, PII redaction, prompt attack filters, agent tool authorization and human approval, masking sensitive data in logs | 8 |
| 3.1 Prepare artifacts | ECR lifecycle policies and immutable tags, AppConfig feature flags, Parameter Store per environment, API Gateway stage variables and stages | 7 |
| 3.2 Testing | SAM local testing, CDK assertions, API Gateway mock integrations, shareable test events, Lambda aliases and Amplify branches, AI-generated tests | 7 |
| 3.3 CI/CD deployment | layers vs container images, ECS rolling updates and circuit breaker, CodeDeploy hooks, canary traffic shifting, CloudFormation rollback, CodePipeline approvals, Git tags | 8 |
| 4.1 Root cause analysis | API Gateway integration errors, X-Ray traces, Logs Insights, CloudFormation stack events, CodeDeploy logs, CloudWatch investigations | 7 |
| 4.2 Logging, monitoring, observability | structured logging, embedded metric format, PutMetricData, quota and deployment alerts, tracing with ADOT/X-Ray, Application Signals, health checks and probes | 8 |
| 4.3 Optimization | provisioned concurrency, RDS Proxy pooling, memory and compute tuning, SQS long polling and batching, SNS filter policies, DAX vs ElastiCache, CloudFront caching | 7 |
| **Total** | | **100** |

**Exception to "at least 3 per task":** none.

## Mix (forced to target: reachable, as for DEA-C01)

The existing 200 are:
- 197 scenario / 3 concept
- 40 easy / 110 medium / 50 hard
- answers 50 each

| | New questions | Exam at 300 |
|---|---|---|
| Concept / scenario | 72 / 28 | 75 / 225 (25/75) |
| Easy / medium / hard | 35 / 40 / 25 | 75 / 150 / 75 (25/50/25) |
| Correct answers (A/B/C/D) | 25 each | 75 each |

Reaching 25/75 means the new questions are mostly concept questions, because the existing bank has almost none.

## Notes from the AWS docs (2026-12-03)

- The in-scope list names Kiro, Amazon Bedrock AgentCore, AWS AppConfig, ACM, AWS Private CA and CloudWatch investigations.
- Amazon Q Developer IDE plugins reach end of support on April 30, 2027, and AWS points to Kiro instead. Amazon Q Developer isn't on the in-scope list, so questions on AI tools use Kiro and CloudWatch investigations.
- AWS Copilot isn't on the in-scope list, and its site isn't reachable from here, so no question depends on it.
- kiro.dev is blocked from this environment. Kiro questions link to AWS pages that mention it, such as the exam guide.

## docLinks

Confirmed official AWS pages only (docs.aws.amazon.com, aws.amazon.com), each fetched before use.

## Pack and batches

- **New pack:** `content-packs/aws-dva-c03-practice-2.json`, packId `aws-dva-c03-practice-2`, with a copy of the DVA-C03 exam profile.
- **New ids:** `aws-dva-c03-201` to `aws-dva-c03-300`.
- **Every new item:** `origin: "generated-practice"`, `reviewStatus: "draft"`.
- **Tags:** a `skill-<task>-<n>` tag matching the guide's skill numbers.
- **Batch 1 (30):** Domain 1.
- **Batch 2 (26):** Domain 2.
- **Batch 3 (44):** Domains 3 + 4.
