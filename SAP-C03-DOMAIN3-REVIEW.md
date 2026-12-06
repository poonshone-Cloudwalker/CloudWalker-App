# SAP-C03 Domain 3 batch review — ids 251–265 (Cost-Optimized Architecture Design)

- Pack: https://github.com/poonshone-Cloudwalker/CloudWalker-App/blob/sap-c03-batch1-review/content-packs/aws-sap-c03-practice-2.json
- Now contains 201–265: D1 201–225 + D2 226–250 + D3 251–265
- Domain 3: +15 → 45/45 ✓ (existing 001–200 had 30 D3)
- New mix: concept 5 / scenario 10; easy 3 / medium 7 / hard 5; answers A4 B4 C4 D3
- Unique ids (no collision with 001–250) ✓
- Answer-length check FLAGS [{"id":"aws-sap-c03-261","cl":52,"sl":39},{"id":"aws-sap-c03-264","cl":66,"sl":50},{"id":"aws-sap-c03-265","cl":70,"sl":54}]
- Stem similarity (Sørensen-Dice trigram, >0.6): clean ✓
- Doc links: all docs.aws.amazon.com, resolved live (no index redirects) ✓
- Checksum verified (computed === stored) ✓

## Coverage notes
New Domain 3 topics across tasks 3.1–3.4: Graviton price-performance, Step Functions Express vs Standard, Compute Optimizer rightsizing, Bedrock prompt caching, CloudFront Price Class, AZ-aware cross-AZ transfer, S3 Cross-Region Replication cost drivers, Transit Gateway vs peering data-processing charge, Cost and Usage Report with Athena, Organizations tag policy enforcement, Bedrock split cost allocation for tokens, Budgets forecasted spend alerts, Aurora I/O-Optimized, AWS Backup cold storage, CloudWatch Logs retention + filtering. Existing 001–200 already covers 30 D3 questions; these 15 add distinct topics/skills.

## aws-sap-c03-251 — 3.1 · scenario · medium · A
A company runs a memory- and CPU-intensive analytics workload on x86 EC2 instances and wants to lower compute cost without reducing throughput. The application is already ARM-compatible. Which change should the solutions architect recommend for the lowest-cost compute?
- A. Migrate to AWS Graviton-based EC2 instances for a lower price  ✅
- B. Move the workload to AWS Lambda with Provisioned Concurrency
- C. Switch to Spot Instances with the lowest-price allocation strategy
- D. Purchase Compute Savings Plans for the existing x86 instances
Rationale: AWS Graviton-based instances deliver a lower price-performance ratio for compatible workloads, reducing compute cost without reducing throughput.
Takeaway: Graviton instances lower compute cost for compatible workloads.
Links: Amazon Elastic Compute Cloud — https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/processor_architectures.html

## aws-sap-c03-252 — 3.1 · concept · medium · B
A team runs a high-volume event processing workflow with millions of short, non-critical executions per day and wants the lowest-cost Step Functions option. Which workflow type should they use?
- A. Standard Workflows for exactly-once execution history
- B. Express Workflows for high-volume, short executions  ✅
- C. A single long-running Standard Workflow with a Wait
- D. Standard Workflows with retry on every state
Rationale: Express Workflows are designed for high-volume, short-duration, event-processing workloads at lower cost; Standard Workflows suit long-running, auditable workflows.
Takeaway: Express Workflows cut cost for millions of short runs.
Links: Choosing workflow type in Step Functions - AWS Step Functions — https://docs.aws.amazon.com/step-functions/latest/dg/concepts-standard-vs-express.html

## aws-sap-c03-253 — 3.1 · scenario · easy · C
A finance team wants automated recommendations on which EC2 instances, Auto Scaling groups, and Lambda functions are oversized or undersized, based on utilization metrics, to rightsize and cut cost. Which AWS service should they use?
- A. AWS Trusted Advisor cost checks
- B. AWS Cost Explorer recommendations
- C. AWS Compute Optimizer for rightsizing  ✅
- D. AWS Systems Manager Patch Manager
Rationale: AWS Compute Optimizer analyzes utilization and recommends right-sized compute resources to reduce cost while meeting performance.
Takeaway: Compute Optimizer recommends right-sized compute.
Links: What is AWS Compute Optimizer? - AWS Compute Optimizer — https://docs.aws.amazon.com/compute-optimizer/latest/ug/what-is.html

## aws-sap-c03-254 — 3.1 · scenario · medium · D
A generative AI chat app on Amazon Bedrock sends many requests that repeat long, identical context such as system prompts and documents, and the team wants to reduce inference cost and latency. Which Bedrock feature should they use?
- A. Bedrock Guardrails to filter repeated content
- B. Bedrock inference profiles to route requests
- C. Bedrock Knowledge Bases to cache documents
- D. Bedrock prompt caching to reuse cached context  ✅
Rationale: Amazon Bedrock prompt caching caches repeated context to lower input token cost and latency for subsequent requests.
Takeaway: Prompt caching reuses repeated context to cut cost.
Links: Prompt caching for faster model inference - Amazon Bedrock — https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-caching.html

## aws-sap-c03-255 — 3.2 · scenario · easy · A
A company's CloudFront distribution serves users mostly in North America and Europe, but pays for edge locations worldwide. The team wants to reduce CloudFront cost by limiting distribution to cheaper edge locations without affecting these users. What should they configure?
- A. A Price Class that excludes expensive edge locations  ✅
- B. A higher origin cache TTL on all objects
- C. A Lambda@Edge function to block non-target regions
- D. Origin Shield in every edge location
Rationale: CloudFront Price Classes control which edge locations serve content; a lower Price Class excludes the most expensive locations to cut cost for target geographies.
Takeaway: A lower Price Class excludes costly edge locations.
Links: CDN Pricing, Plans &amp; Free Tier - Amazon CloudFront - AWS — https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PriceClass.html

## aws-sap-c03-256 — 3.2 · scenario · hard · B
A batch processing app consumes data from an SQS queue and writes results to S3. The queue and the processing EC2 instances are in different Availability Zones, and cross-AZ data transfer costs are growing. Which change should the solutions architect make to reduce these charges?
- A. Replace SQS with a FIFO queue in the same AZ
- B. Run consumers in the same AZ as the queue  ✅
- C. Add a NAT gateway in each Availability Zone
- D. Move the queue to a second Region
Rationale: Keeping producers and consumers in the same Availability Zone avoids cross-AZ data transfer charges, which apply to traffic between AZs.
Takeaway: Run consumers in the same AZ as the queue.
Links: Amazon Virtual Private Cloud — https://docs.aws.amazon.com/vpc/latest/userguide/vpc-data-transfer.html

## aws-sap-c03-257 — 3.2 · concept · hard · C
A company replicates a large S3 bucket to a second Region for disaster recovery, and the replication produces significant monthly cost. Which two factors most directly drive the cost of S3 Cross-Region Replication?
- A. The bucket name and Region of the source only
- B. The storage class of the destination and number of tags
- C. The data transferred and the request count for replication  ✅
- D. The number of objects and the bucket versioning setting
Rationale: S3 Cross-Region Replication costs include the data transferred to the destination Region and the per-request PUT or Copy operations for each replicated object.
Takeaway: CRR cost is data transferred plus per-request operations.
Links: Replicating objects within and across Regions - Amazon Simple Storage Service — https://docs.aws.amazon.com/AmazonS3/latest/userguide/replication.html

## aws-sap-c03-258 — 3.2 · scenario · hard · D
A company connects many VPCs with VPC peering and is evaluating Transit Gateway, but is concerned about the data processing charge per GB that Transit Gateway adds. Which statement is correct about this trade-off?
- A. VPC peering has a per-GB data processing charge like Transit Gateway
- B. Transit Gateway has no data processing charge, so it is always cheaper
- C. VPC peering and Transit Gateway both charge the same flat monthly fee
- D. VPC peering has no data processing charge; Transit Gateway charges per GB  ✅
Rationale: VPC peering has no per-GB data processing fee, while Transit Gateway charges a data processing fee per GB processed, traded for centralized, scalable routing.
Takeaway: TGW adds per-GB processing; peering does not.
Links: What is a transit gateway? - Amazon VPC — https://docs.aws.amazon.com/vpc/latest/tgw/what-is-transit-gateway.html

## aws-sap-c03-259 — 3.3 · concept · medium · A
A company needs detailed, custom cost analytics beyond what Cost Explorer shows, including joins with business data, using the hourly granularity of the AWS Cost and Usage Report. Which AWS service should they use to query the report?
- A. Amazon Athena to run SQL on the Cost and Usage Report  ✅
- B. Amazon QuickSight on the Cost Explorer API only
- C. Amazon RDS to import the monthly invoice
- D. AWS Budgets reports emailed to finance
Rationale: The AWS Cost and Usage Report can be delivered to S3 and queried with Amazon Athena for detailed, custom cost analytics.
Takeaway: Query the CUR in S3 with Athena.
Links: Querying Cost and Usage Reports using Amazon Athena - AWS Data Exports — https://docs.aws.amazon.com/cur/latest/userguide/cur-query-athena.html

## aws-sap-c03-260 — 3.3 · scenario · medium · B
An organization requires every new resource to carry a CostCenter tag and wants to block the creation of untagged resources automatically without writing custom Lambda. Which AWS mechanism should they use?
- A. AWS Config rules that detect missing tags after creation
- B. A tag policy in AWS Organizations that blocks untagged resources  ✅
- C. Amazon CloudWatch Logs alerts on missing tags
- D. Cost Explorer filtering by tag after the fact
Rationale: Organizations tag policies, with SCPs, can enforce tag compliance and block the creation of resources that violate tag requirements.
Takeaway: Tag policies block untagged resource creation.
Links: Tag policies - AWS Organizations — https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_tag-policies.html

## aws-sap-c03-261 — 3.3 · concept · medium · C
A company wants to charge each internal team for the Amazon Bedrock tokens their applications consume, using AWS billing data. Which capability should they use to allocate Bedrock token usage to teams?
- A. Bedrock Guardrails tagged per team
- B. Bedrock inference profiles without tags
- C. Split cost allocation for Bedrock token usage by tag  ✅
- D. AWS Cost Explorer without any tagging
Rationale: AWS split cost allocation supports Amazon Bedrock, allowing token usage to be allocated to teams by tag for chargeback.
Takeaway: Split cost allocation splits Bedrock token spend by tag.
Links: Amazon Bedrock — https://docs.aws.amazon.com/bedrock/latest/userguide/token-monitoring.html

## aws-sap-c03-262 — 3.3 · scenario · easy · D
A team wants to be alerted before this month's spend is likely to exceed a target, based on the spend trend so far, so they can act before month-end. Which AWS Budget type should they create?
- A. A Cost budget with only actual spend alerts
- B. A Usage budget for EC2 running hours
- C. A Reservation utilization budget
- D. A Cost budget with a forecasted spend alert  ✅
Rationale: A Cost budget can trigger alerts on forecasted spend, predicting whether the budget will be exceeded based on the trend, so teams can act before month-end.
Takeaway: Forecasted spend alerts warn before month-end.
Links: Managing your costs with AWS Budgets - AWS Cost Management — https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-managing-costs.html

## aws-sap-c03-263 — 3.4 · scenario · hard · A
An Aurora PostgreSQL cluster runs an analytics workload with very high read I/O, and I/O charges now exceed the compute cost. The team wants to reduce the I/O portion of the bill while keeping the same cluster. Which Aurora configuration should they use?
- A. Aurora I/O-Optimized, which includes I/O in the storage price  ✅
- B. Aurora Serverless v2 with a lower minimum capacity
- C. A standard Aurora cluster with larger instances
- D. Aurora Global Database for read replicas
Rationale: Aurora I/O-Optimized is a cluster configuration that includes I/O in the storage price, lowering cost for I/O-intensive workloads.
Takeaway: Aurora I/O-Optimized prices I/O into storage.
Links: Amazon Aurora — https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-io-optimized.html

## aws-sap-c03-264 — 3.4 · scenario · medium · B
A company backs up large databases daily with AWS Backup and keeps backups for years, but rarely restores backups older than 30 days. Backup storage cost is high. Which AWS Backup feature should they use to reduce cost for old backups?
- A. Delete all backups after 30 days with no retention
- B. Move backups to cold storage after a set period via a backup vault  ✅
- C. Store backups in S3 Standard instead of AWS Backup
- D. Increase the backup frequency to reduce storage
Rationale: AWS Backup supports cold storage tiers; backups can transition to cold storage after a defined period to reduce cost for long-term retention.
Takeaway: Transition old backups to cold storage.
Links: What is AWS Backup? - AWS Backup — https://docs.aws.amazon.com/aws-backup/latest/devguide/whatisbackup.html

## aws-sap-c03-265 — 3.4 · concept · medium · C
A team ingests many application logs into CloudWatch Logs and storage cost grows because logs are kept indefinitely. Which two actions should they take to reduce log storage cost while keeping recent logs queryable?
- A. Keep logs forever and export them to S3 each month
- B. Disable CloudWatch Logs entirely and use only S3
- C. Set a log group retention period and filter to ingest only needed logs  ✅
- D. Increase the log group storage with no retention limit
Rationale: Setting a retention period on log groups deletes old logs after a set time, and log filtering reduces ingested volume, lowering storage cost.
Takeaway: Retention plus filtering lowers log storage cost.
Links: Amazon CloudWatch Logs — https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/working-with-log-groups.html

