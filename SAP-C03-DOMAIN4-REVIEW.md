# SAP-C03 Domain 4 batch review — ids 266–280 (Resilience, Migration, and Business Continuity)

- Pack: https://github.com/poonshone-Cloudwalker/CloudWalker-App/blob/sap-c03-batch1-review/content-packs/aws-sap-c03-practice-2.json
- Now contains 201–280: D1 201–225 + D2 226–250 + D3 251–265 + D4 266–280
- Domain 4: +15 → 45/45 ✓ (existing 001–200 had 30 D4)
- New mix: concept 5 / scenario 10; easy 2 / medium 8 / hard 5; answers A4 B4 C4 D3
- Unique ids (no collision with 001–265) ✓
- Answer-length check FLAGS [{"id":"aws-sap-c03-277","cl":54,"sl":43}]
- Stem similarity (Sørensen-Dice trigram, >0.6): clean ✓
- Doc links: all docs.aws.amazon.com, resolved live (no index redirects) ✓
- Checksum verified (computed === stored) ✓

## Coverage notes
New Domain 4 topics: AWS Mainframe Modernization, Migration Evaluator, Migration Hub, replatform to ECS Fargate, strangler fig pattern, DR strategy trade-offs (warm standby vs pilot light vs multi-site), SSM Automation runbooks for DR, Global Accelerator multi-Region failover, EKS multi-cluster DR, Organizations backup policies, S3 Object Lock WORM, Backup Vault Lock immutability, multi-AZ Auto Scaling self-healing, FIS steady-state hypothesis, Resilience Hub RTO/RPO verification. Existing 001–200 already covers 30 D4 questions; these 15 add distinct topics/skills.

## aws-sap-c03-266 — 4.1 · scenario · medium · A
A bank wants to migrate a COBOL mainframe batch application to AWS with minimal code changes, running the mainframe workload as a managed service. Which AWS service should the solutions architect use?
- A. AWS Mainframe Modernization service to run the mainframe workload  ✅
- B. AWS Transform MGN to rehost the mainframe as EC2 instances
- C. AWS Database Migration Service to convert the COBOL
- D. AWS Application Discovery Service to assess the mainframe
Rationale: AWS Mainframe Modernization runs mainframe workloads as a managed service with minimal refactoring.
Takeaway: Mainframe Modernization runs mainframe workloads as a service.
Links: What is AWS Mainframe Modernization? - AWS Mainframe Modernization — https://docs.aws.amazon.com/m2/latest/userguide/what-is-m2.html

## aws-sap-c03-267 — 4.1 · scenario · medium · B
A company planning its on-premises migration needs a cost and migration plan based on its actual VMware and server utilization data, with right-sizing and TCO analysis, before committing. Which AWS service should they use?
- A. AWS Migration Hub to track migration progress
- B. AWS Migration Evaluator for a data-driven cost and migration plan  ✅
- C. AWS Application Migration Service to rehost servers
- D. AWS Systems Manager Inventory for on-premises servers
Rationale: AWS Migration Evaluator analyzes on-premises utilization data and produces a right-sized migration and cost plan.
Takeaway: Migration Evaluator plans right-sized migration cost.
Links: AWS Migration Evaluator — https://docs.aws.amazon.com/migration-evaluator/latest/userguide/what-is-migration-evaluator.html

## aws-sap-c03-268 — 4.1 · concept · medium · C
A migration program uses multiple AWS migration tools across servers, databases, and data. The team wants a single place to track the status and progress of all migrations from one dashboard. Which AWS service should they use?
- A. AWS Application Discovery Service for inventory
- B. AWS Migration Evaluator for cost planning
- C. AWS Migration Hub to track migration status across tools  ✅
- D. AWS Service Catalog for approved products
Rationale: AWS Migration Hub provides a single location to track the progress of migrations across multiple AWS and partner migration tools.
Takeaway: Migration Hub tracks migration progress across tools.
Links: AWS Migration Hub — https://docs.aws.amazon.com/migrationhub/latest/ug/WhatIsMigrationHub.html

## aws-sap-c03-269 — 4.1 · scenario · medium · D
A company runs containerized microservices on self-managed EC2 instances and wants to reduce operational overhead by moving the containers to a managed service without managing servers. Which AWS service should they use?
- A. Amazon EKS on self-managed EC2 nodes
- B. Amazon EC2 Auto Scaling with container AMIs
- C. AWS Lambda for each microservice as functions
- D. Amazon ECS with AWS Fargate for serverless containers  ✅
Rationale: Amazon ECS with AWS Fargate runs containers without managing servers or EC2 instances, reducing operational overhead.
Takeaway: ECS with Fargate runs containers without server management.
Links: What is Amazon Elastic Container Service? - Amazon Elastic Container Service — https://docs.aws.amazon.com/AmazonECS/latest/developerguide/Welcome.html

## aws-sap-c03-270 — 4.1 · concept · medium · A
A team must modernize a large monolith incrementally without a risky big-bang rewrite, gradually routing features to new microservices and retiring the monolith over time. Which modernization pattern should they use?
- A. The strangler fig pattern for incremental modernization  ✅
- B. A full rehost of the monolith onto EC2
- C. A complete rewrite in a single migration wave
- D. Replatforming the monolith to a single container
Rationale: The strangler fig pattern incrementally replaces monolith functionality with new services, routing traffic over time and retiring the monolith piece by piece.
Takeaway: Strangler fig modernizes a monolith incrementally.
Links: Strangler fig pattern - AWS Prescriptive Guidance — https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/strangler-fig.html

## aws-sap-c03-271 — 4.2 · concept · hard · B
A company needs a disaster recovery strategy. The business can tolerate minutes of downtime but near-zero data loss, and has a moderate budget that rules out a full duplicate active-active site. Which DR strategy best balances these requirements?
- A. Backup and restore from S3 for the lowest cost
- B. Warm standby with near-real-time replication  ✅
- C. Pilot light with the smallest running core
- D. Multi-site active-active across two Regions
Rationale: Warm standby runs a scaled-down, fully provisioned replica that takes traffic on failover, offering low RTO and near-zero RPO at moderate cost between pilot light and multi-site.
Takeaway: Warm standby balances low RTO/RPO with moderate cost.
Links: Reliability Pillar — https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/disaster-recovery.html

## aws-sap-c03-272 — 4.2 · scenario · medium · C
A team wants their disaster recovery procedures to run as automated, version-controlled runbooks rather than manual wiki steps, so recovery is repeatable and consistent. Which AWS service should they use to author and run these runbooks?
- A. AWS CloudFormation for infrastructure only
- B. Amazon EventBridge scheduled rules
- C. AWS Systems Manager Automation runbooks  ✅
- D. AWS Lambda functions written per recovery step
Rationale: AWS Systems Manager Automation runbooks let teams author, version, and run multi-step operational and DR procedures as automated workflows.
Takeaway: SSM Automation runbooks automate DR procedures.
Links: AWS Systems Manager Automation - AWS Systems Manager — https://docs.aws.amazon.com/systems-manager/latest/userguide/systems-manager-automation.html

## aws-sap-c03-273 — 4.2 · scenario · hard · D
A global app runs in two Regions behind Network Load Balancers and must fail over client traffic to the healthy Region quickly when one Region is impaired, while keeping static, anycast IP addresses that clients allow-list. Which AWS service should they use?
- A. Amazon CloudFront with origin failover
- B. Route 53 latency routing with health checks
- C. An Application Load Balancer in each Region
- D. AWS Global Accelerator for health-checked failover  ✅
Rationale: AWS Global Accelerator provides static anycast IPs and routes traffic to healthy Regional endpoints, failing over automatically when an endpoint is unhealthy.
Takeaway: Global Accelerator gives static IPs and Regional failover.
Links: What is AWS Global Accelerator? - AWS Global Accelerator — https://docs.aws.amazon.com/global-accelerator/latest/dg/what-is-global-accelerator.html

## aws-sap-c03-274 — 4.2 · scenario · hard · A
A company runs Amazon EKS in one Region and must provide disaster recovery by running a standby EKS cluster in a second Region, with traffic failing over between clusters. Which approach should the solutions architect recommend?
- A. A standby EKS cluster in a second Region with failover  ✅
- B. Use a single EKS cluster with additional node groups
- C. Run Amazon EKS Anywhere on-premises only
- D. Use EKS Fargate profiles in one Region
Rationale: For EKS DR, run a standby EKS cluster in a second Region and route traffic to it on failover using Route 53 or Global Accelerator.
Takeaway: A standby EKS cluster in a second Region provides DR.
Links: What is Amazon EKS? - Amazon EKS — https://docs.aws.amazon.com/eks/latest/userguide/what-is-eks.html

## aws-sap-c03-275 — 4.3 · scenario · medium · B
An organization with many member accounts wants to centrally enforce backup policies across all accounts so that every account backs up its tagged resources on schedule, without each account defining its own plan. Which AWS service should they use?
- A. AWS Backup per account with manual copy
- B. AWS Backup with AWS Organizations backup policies  ✅
- C. AWS Systems Manager Automation per account
- D. Amazon Data Lifecycle Manager for EBS only
Rationale: AWS Backup integrates with AWS Organizations to let you centrally define and apply backup policies across member accounts.
Takeaway: Organizations backup policies centralize backup governance.
Links: AWS Backup — https://docs.aws.amazon.com/aws-backup/latest/devguide/backup-policies.html

## aws-sap-c03-276 — 4.3 · scenario · easy · C
A financial services firm must store regulatory records in Amazon S3 so that no one, including root, can delete or overwrite them for a fixed retention period. Which S3 feature should they use?
- A. S3 Versioning alone
- B. An S3 lifecycle policy to Glacier
- C. S3 Object Lock in compliance mode  ✅
- D. S3 bucket policies denying deletes
Rationale: S3 Object Lock in compliance mode prevents deletion or overwrite of object versions by anyone for the retention period, meeting WORM requirements.
Takeaway: S3 Object Lock compliance mode enforces WORM.
Links: Locking objects with Object Lock - Amazon Simple Storage Service — https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lock.html

## aws-sap-c03-277 — 4.3 · scenario · hard · D
A company must make its AWS Backup vault immutable so that backups cannot be deleted by anyone, including a compromised administrator, for the retention period. Which AWS Backup feature should they use?
- A. A standard backup vault with KMS encryption
- B. Cross-Region copy of backups
- C. AWS Backup restore testing
- D. AWS Backup Vault Lock in governance or compliance mode  ✅
Rationale: AWS Backup Vault Lock enforces immutability, preventing deletion of backups by anyone for the retention period, even a compromised admin.
Takeaway: Backup Vault Lock makes backups immutable.
Links: AWS Backup Vault Lock - AWS Backup — https://docs.aws.amazon.com/aws-backup/latest/devguide/vault-lock.html

## aws-sap-c03-278 — 4.3 · concept · easy · A
A team wants a compute tier that automatically replaces failed instances, spreads across multiple Availability Zones, and adjusts capacity to demand. Which AWS capability provides this self-healing design?
- A. A multi-AZ Auto Scaling group with health checks  ✅
- B. A single EC2 instance with an Elastic IP
- C. An ECS task with no auto scaling
- D. A Lambda function with no concurrency
Rationale: A multi-AZ Auto Scaling group with health checks replaces unhealthy instances and adjusts capacity, providing self-healing and fault tolerance.
Takeaway: A multi-AZ Auto Scaling group self-heals and scales.
Links: Auto Scaling groups - Amazon EC2 Auto Scaling — https://docs.aws.amazon.com/autoscaling/ec2/userguide/auto-scaling-groups.html

## aws-sap-c03-279 — 4.3 · concept · medium · B
In an AWS Fault Injection Service experiment, which element defines the normal behavior the experiment compares against to decide whether the system stayed resilient?
- A. The experiment template's action only
- B. The steady-state hypothesis with metrics  ✅
- C. The CloudTrail log of the experiment
- D. The SNS alert topic
Rationale: A steady-state hypothesis defines the expected normal behavior (metrics and thresholds) that FIS monitors during an experiment to determine if the system stayed resilient.
Takeaway: The steady-state hypothesis defines expected behavior.
Links: AWS Fault Injection Service — https://docs.aws.amazon.com/fis/latest/userguide/what-is-fis.html

## aws-sap-c03-280 — 4.3 · scenario · hard · C
A team must prove their application can recover within its 15-minute RTO target and measure the actual recovery time during a controlled failover test. Which AWS service should they use to assess and verify the resiliency policy against RTO/RPO targets?
- A. AWS Trusted Advisor reliability checks
- B. Amazon CloudWatch alarms only
- C. AWS Resilience Hub to verify RTO/RPO targets  ✅
- D. AWS Systems Manager Patch Manager
Rationale: AWS Resilience Hub assesses an application against set RTO/RPO resiliency policies and provides a resiliency score to verify the targets are met.
Takeaway: Resilience Hub verifies RTO/RPO resiliency policies.
Links: What is AWS Resilience Hub? - AWS Resilience Hub — https://docs.aws.amazon.com/resilience-hub/latest/userguide/what-is.html

