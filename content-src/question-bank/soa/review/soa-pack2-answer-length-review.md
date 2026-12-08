# Answer-length re-authoring review — SOA-2

Pack file: `content-packs/aws-soa-c03-practice-2.json`  
Pack version: 2026.12.08  
Checksum: `c25ff8b0c254a81846aa6fa2a556449089b2dd5ebae44307bd9477759c23864c`

This batch fixes 80 questions whose correct answer was a length giveaway (correct option >1.25x the second-longest).

**Method (correct answers are never changed in substance):** the correct option is kept intact and the longest distractor is extended with that distractor own rationale plus a coherent tail, so length no longer signals the answer; for a small number the correct option was shortened to a concise but complete form. `correct_index`, supported facts and `docLinks` are preserved; answer-letter counts are unchanged.

> Draft packs for your review. Extended distractor wording (option + rationale tail) is functional but may want light copy polish; correct answers are unchanged.

---
### aws-soa-c03-201

- **Domain:** 1. Monitoring, Logging, Analysis, Remediation, and Performance Optimization (D1) — 1.1 Implement metrics, alarms, and filters by using AWS monitoring and logging services.
- **Type / difficulty:** concept / medium

**Stem:** A team wants to page on-call only when two independent CloudWatch alarms are both in ALARM state at the same time. Which feature provides this?

- [x] A CloudWatch composite alarm with a rule that ANDs both referenced alarms, and the alert action set on the composite.
- [ ] Two metric alarms sharing the same SNS topic.
- [ ] An EventBridge rule that forwards each alarm's state change — Forwarding state changes delivers both, with no AND condition.
- [ ] Increasing the evaluation periods on each alarm.

**Correct rationale:** A composite alarm evaluates the state of other alarms and can require all referenced alarms to be in ALARM before it enters ALARM and sends a single action.

**Docs:**
- [Create a composite alarm](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/Create_Composite_Alarm.html)

---
### aws-soa-c03-203

- **Domain:** 1. Monitoring, Logging, Analysis, Remediation, and Performance Optimization (D1) — 1.2 Identify and remediate issues by using monitoring and availability metrics.
- **Type / difficulty:** scenario / hard

**Stem:** An S3 bucket is occasionally made public by a misconfigured deployment. The team wants to automatically make it private again within minutes. Which approach meets this?

- [ ] Manual daily review of all buckets.
- [ ] A CloudTrail trail that records PutBucketPolicy calls — A trail records the API call but takes no remediation action.
- [x] An AWS Config rule (s3-bucket-public-read-prohibited) with automatic remediation through an SSM Automation runbook that removes public access.
- [ ] Disabling S3 in the account.

**Correct rationale:** A Config managed rule with auto-remediation invokes an SSM Automation runbook to restore the bucket to private automatically.

**Docs:**
- [AWS Config remediation](https://docs.aws.amazon.com/config/latest/developerguide/remediation.html)

---
### aws-soa-c03-206

- **Domain:** 2. Reliability and Business Continuity (D2) — 2.1 Implement scalability and elasticity.
- **Type / difficulty:** concept / hard

**Stem:** An Auto Scaling group's load varies gradually. The team wants scaling that keeps a CloudWatch metric near a target value and adds or removes capacity smoothly without manual thresholds. Which scaling policy type fits best?

- [ ] Simple scaling policies with fixed step sizes and cooldowns only — Simple scaling uses fixed steps and cooldowns and needs manual threshold tuning.
- [x] Target tracking scaling policies, which adjust capacity to keep a metric near a target value.
- [ ] Step scaling with large adjustment thresholds.
- [ ] Scheduled scaling for every load change.

**Correct rationale:** Target tracking automatically calculates adjustments to keep a metric (e.g., CPU 50%) at the target, smoothing scaling.

**Docs:**
- [Target tracking scaling policies](https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-scaling-target-tracking.html)

---
### aws-soa-c03-207

- **Domain:** 2. Reliability and Business Continuity (D2) — 2.1 Implement scalability and elasticity.
- **Type / difficulty:** scenario / hard

**Stem:** An SQS-backed worker Auto Scaling group scales on ApproximateNumberOfMessagesVisible, but workers are repeatedly stopped mid-processing and messages are redelivered. Which change fixes the scaling signal and worker safety?

- [ ] Use a short visibility timeout to detect failures faster — A short visibility timeout causes redelivery and double processing.
- [ ] Scale on NumberOfMessagesSent instead.
- [x] Set a visibility timeout longer than the maximum processing time, and ensure workers delete messages after success, before scaling on the visible backlog.
- [ ] Disable CloudWatch metrics for the queue.

**Correct rationale:** A visibility timeout longer than max processing time prevents redelivery; scaling on the visible backlog after that gives a correct signal.

**Docs:**
- [Amazon SQS visibility timeout](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-visibility-timeout.html)

---
### aws-soa-c03-209

- **Domain:** 2. Reliability and Business Continuity (D2) — 2.2 Implement highly available and resilient environments.
- **Type / difficulty:** scenario / hard

**Stem:** A team runs a primary site and a standby site. They want DNS to send traffic to the standby only when the primary is unhealthy. Which Route 53 routing policy should they use?

- [x] Failover routing with a health check on the primary record and the standby as the secondary.
- [ ] Weighted routing with equal weights — Weighted routing splits traffic by weight, it does not fail over on health.
- [ ] Latency-based routing.
- [ ] Simple routing.

**Correct rationale:** Failover routing routes to the primary when its health check passes and falls over to the secondary when it fails.

**Docs:**
- [Route 53 failover routing](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy-failover.html)

---
### aws-soa-c03-210

- **Domain:** 2. Reliability and Business Continuity (D2) — 2.3 Implement backup and restore strategies.
- **Type / difficulty:** scenario / hard

**Stem:** A team needs backups of an EBS-backed database with an RPO of 1 hour and the ability to restore in another Region after a regional event. Which AWS Backup configuration meets this?

- [ ] Daily EBS snapshots kept only in the source Region — Daily source-only snapshots exceed the 1-hour RPO and are not cross-Region.
- [x] A backup plan with a 1-hour schedule that copies backups to a backup vault in a second Region.
- [ ] Manual snapshots taken on demand.
- [ ] S3 Cross-Region Replication of the EBS volume.

**Correct rationale:** AWS Backup plans can back up on a schedule and copy to a vault in another Region, meeting the RPO and enabling cross-Region restore.

**Docs:**
- [AWS Backup](https://docs.aws.amazon.com/aws-backup/latest/devguide/whatisbackup.html)

---
### aws-soa-c03-212

- **Domain:** 3. Deployment, Provisioning, and Automation (D3) — 3.1 Provision and maintain cloud resources.
- **Type / difficulty:** concept / medium

**Stem:** A CloudFormation stack creates EC2 instances that run a long install via cfn-init. The stack should not mark the resource CREATE_COMPLETE until the install signals success. Which feature enforces this?

- [ ] A DependsOn on the instance — DependsOn orders creation but does not wait for an application-level signal.
- [ ] An UpdatePolicy only.
- [ ] A DeletionPolicy of Retain.
- [x] A CreationPolicy with a Count and Timeout, combined with cfn-signal from the instance.

**Correct rationale:** A CreationPolicy waits for cfn-signal from the required number of instances before marking the resource complete.

**Docs:**
- [CloudFormation CreationPolicy](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-attribute-creationpolicy.html)

---
### aws-soa-c03-213

- **Domain:** 3. Deployment, Provisioning, and Automation (D3) — 3.2 Automate the management of existing resources.
- **Type / difficulty:** concept / easy

**Stem:** A CloudOps engineer must run a script on 100 EC2 instances at once without SSH access. Which Systems Manager capability should they use?

- [x] Systems Manager Run Command.
- [ ] SSH to each instance.
- [ ] AWS Config rules.
- [ ] CloudWatch Logs Insights.

**Correct rationale:** Run Command executes documents across a fleet of managed instances without SSH.

**Docs:**
- [Systems Manager Run Command](https://docs.aws.amazon.com/systems-manager/latest/userguide/run-command.html)

---
### aws-soa-c03-214

- **Domain:** 3. Deployment, Provisioning, and Automation (D3) — 3.2 Automate the management of existing resources.
- **Type / difficulty:** scenario / hard

**Stem:** A team must ensure the latest monitoring agent is always installed on every EC2 instance, re-applying it if it drifts. Which Systems Manager capability maintains this desired state?

- [ ] Run Command as a one-time job — Run Command runs once and does not maintain state.
- [x] AWS Systems Manager State Manager with an association to an SSM document.
- [ ] Patch Manager.
- [ ] Inventory Manager only.

**Correct rationale:** State Manager associations apply and maintain a desired configuration, reapplying it on a schedule.

**Docs:**
- [Systems Manager State Manager](https://docs.aws.amazon.com/systems-manager/latest/userguide/systems-manager-state.html)

---
### aws-soa-c03-215

- **Domain:** 3. Deployment, Provisioning, and Automation (D3) — 3.2 Automate the management of existing resources.
- **Type / difficulty:** concept / medium

**Stem:** A team needs to run a Lambda function that rotates a configuration every night at 02:00 UTC. Which AWS service provides the schedule trigger without managing a server?

- [ ] A CloudWatch Logs metric filter — A metric filter emits metrics, it does not schedule.
- [ ] An EC2 user-data script.
- [x] An Amazon EventBridge scheduled rule with a cron expression.
- [ ] An S3 lifecycle rule.

**Correct rationale:** EventBridge scheduled rules invoke targets on a rate or cron schedule without a server.

**Docs:**
- [EventBridge scheduled rules](https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-scheduled-rules.html)

---
### aws-soa-c03-216

- **Domain:** 3. Deployment, Provisioning, and Automation (D3) — 3.1 Provision and maintain cloud resources.
- **Type / difficulty:** concept / hard

**Stem:** A CloudFormation stack update fails partway through replacing an EC2 instance. By default, what does CloudFormation do?

- [ ] It leaves the stack in a half-updated state and waits — CloudFormation does not leave the stack half-updated by default.
- [ ] It deletes the entire stack.
- [ ] It continues applying the rest of the changes.
- [x] It rolls back to the last known good state, attempting to undo the changes already made.

**Correct rationale:** On a stack update failure, CloudFormation rolls back changes to restore the previous state by default.

**Docs:**
- [Updating stacks that are running](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-updating-stacks.html)

---
### aws-soa-c03-217

- **Domain:** 4. Security and Compliance (D4) — 4.1 Implement and manage security and compliance tools and policies.
- **Type / difficulty:** concept / medium

**Stem:** A CloudOps team must apply a bundle of compliance rules across all accounts and report centrally. Which AWS Config feature should they use?

- [x] AWS Config conformance packs across the organization.
- [ ] Individual managed rules configured per account.
- [ ] A CloudTrail organization trail.
- [ ] A tag policy.

**Correct rationale:** Conformance packs bundle rules and deploy them across accounts and Regions with centralized reporting.

**Docs:**
- [Conformance packs](https://docs.aws.amazon.com/config/latest/developerguide/conformance-packs.html)

---
### aws-soa-c03-218

- **Domain:** 4. Security and Compliance (D4) — 4.1 Implement and manage security and compliance tools and policies.
- **Type / difficulty:** scenario / hard

**Stem:** A team must rotate an RDS database password every 30 days with minimal disruption. Which approach uses a managed rotation function?

- [ ] Store the password in Parameter Store and rotate it manually — Parameter Store stores the value but does not rotate it.
- [x] AWS Secrets Manager with the RDS rotation template and a 30-day rotation schedule.
- [ ] Rotate by deleting and recreating the database.
- [ ] Disable the database password.

**Correct rationale:** Secrets Manager provides managed rotation templates for RDS that update the secret and the database credential on a schedule.

**Docs:**
- [Rotating AWS Secrets Manager secrets](https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotating-secrets.html)

---
### aws-soa-c03-220

- **Domain:** 4. Security and Compliance (D4) — 4.2 Implement strategies to protect data and infrastructure.
- **Type / difficulty:** concept / hard

**Stem:** What is the difference between S3 Object Lock governance mode and compliance mode for retention?

- [ ] Both modes prevent all deletion identically.
- [ ] Governance mode is stricter than compliance mode — Governance is less strict than compliance, not more, so it does not meet the stated requirement.
- [ ] Compliance mode allows bypass by any admin.
- [x] In compliance mode no one, including root, can delete or shorten the retention; in governance mode privileged users with permission can bypass the lock.

**Correct rationale:** Compliance mode enforces retention unconditionally; governance mode lets special-permission users override after a lock confirmation.

**Docs:**
- [S3 Object Lock](https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lock.html)

---
### aws-soa-c03-221

- **Domain:** 5. Networking and Content Delivery (D5) — 5.1 Implement and optimize networking features and connectivity.
- **Type / difficulty:** concept / medium

**Stem:** An organization has 12 VPCs that must all intercommunicate. Which option scales better than full-mesh VPC peering?

- [x] AWS Transit Gateway connecting all VPCs to a central hub.
- [ ] Full-mesh VPC peering between every pair — Full-mesh peering needs 66 connections for 12 VPCs and does not scale.
- [ ] An internet gateway per VPC.
- [ ] A public subnet per VPC.

**Correct rationale:** Transit Gateway connects VPCs to a hub, avoiding the O(n^2) peering connections.

**Docs:**
- [AWS Transit Gateway](https://docs.aws.amazon.com/vpc/latest/tgw/what-is-transit-gateway.html)

---
### aws-soa-c03-223

- **Domain:** 5. Networking and Content Delivery (D5) — 5.2 Configure domains, DNS services, and content delivery.
- **Type / difficulty:** concept / easy

**Stem:** A team wants to send 10% of traffic to a new application version and 90% to the old version for a canary release. Which Route 53 routing policy should they use?

- [ ] Latency-based routing — Latency routing optimizes by network latency, not percentage.
- [ ] Failover routing.
- [x] Weighted routing with weights 10 and 90 on the two records.
- [ ] Geolocation routing.

**Correct rationale:** Weighted routing splits traffic between records by assigned weights.

**Docs:**
- [Route 53 weighted routing](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy-weighted.html)

---
### aws-soa-c03-224

- **Domain:** 5. Networking and Content Delivery (D5) — 5.2 Configure domains, DNS services, and content delivery.
- **Type / difficulty:** concept / easy

**Stem:** After deploying updated content behind CloudFront, users still see the old version. What should the team do to serve the new content immediately?

- [ ] Wait for the cache TTL to expire only — Waiting for TTL can take hours and is not immediate.
- [ ] Delete the CloudFront distribution.
- [ ] Disable caching globally.
- [x] Create a CloudFront cache invalidation for the updated paths.

**Correct rationale:** A cache invalidation removes cached objects so the next request fetches the new content.

**Docs:**
- [CloudFront invalidation](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Invalidation.html)

---
### aws-soa-c03-225

- **Domain:** 5. Networking and Content Delivery (D5) — 5.3 Troubleshoot network connectivity issues.
- **Type / difficulty:** scenario / hard

**Stem:** A network engineer must determine why an EC2 instance cannot reach an RDS endpoint across VPC peering. Which AWS tool analyzes the path without sending packets?

- [ ] VPC Flow Logs only.
- [ ] A ping from the instance — Ping confirms failure but does not pinpoint the cause, so it does not meet the stated requirement.
- [ ] AWS Trusted Advisor.
- [x] VPC Reachability Analyzer, which inspects route tables, NACLs, and security groups to find the blocking component.

**Correct rationale:** Reachability Analyzer models the network path and identifies the route, NACL, or security group blocking connectivity, without sending packets.

**Docs:**
- [VPC Reachability Analyzer](https://docs.aws.amazon.com/vpc/latest/reachability/what-is-reachability-analyzer.html)

---
### aws-soa-c03-226

- **Domain:** 1. Monitoring, Logging, Analysis, Remediation, and Performance Optimization (D1) — 1.1 Implement metrics, alarms, and filters by using AWS monitoring and logging services.
- **Type / difficulty:** concept / easy

**Stem:** A team must alarm on the ratio of errors to total requests for an API. Which CloudWatch feature combines two metrics into one alarm expression?

- [x] CloudWatch metric math, which divides one metric by another in a single alarm expression.
- [ ] A composite alarm referencing two alarms — A composite alarm combines alarm states, not metric values.
- [ ] Two separate alarms.
- [ ] A CloudWatch Logs metric filter.

**Correct rationale:** Metric math lets you combine metrics (e.g., errors / requests) in a single alarm expression.

**Docs:**
- [CloudWatch metric math](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/using-metric-math.html)

---
### aws-soa-c03-228

- **Domain:** 1. Monitoring, Logging, Analysis, Remediation, and Performance Optimization (D1) — 1.2 Identify and remediate issues by using monitoring and availability metrics.
- **Type / difficulty:** scenario / hard

**Stem:** A CloudOps team in a central account must receive CloudWatch alarms from 50 member accounts. Which setup shares the alarms and routes actions to the central account?

- [ ] Create an alarm in each account with no sharing — Per-account alarms with no sharing leave the central team blind.
- [ ] Use only local dashboards in each account.
- [x] Enable cross-account CloudWatch sharing and forward alarm actions via an EventBridge bus in the central account.
- [ ] Disable alarms in member accounts.

**Correct rationale:** Cross-account CloudWatch and EventBridge cross-account buses let the central account observe and act on member account alarms.

**Docs:**
- [Cross-account cross-Region CloudWatch](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/Cross-Account-Cross-Region.html)

---
### aws-soa-c03-229

- **Domain:** 1. Monitoring, Logging, Analysis, Remediation, and Performance Optimization (D1) — 1.2 Identify and remediate issues by using monitoring and availability metrics.
- **Type / difficulty:** concept / medium

**Stem:** A team wants to stream CloudWatch Logs to S3 for long-term retention via a delivery stream. Which feature connects the log group to Amazon Kinesis Data Firehose?

- [ ] A metric filter.
- [ ] An S3 lifecycle rule that transitions objects to cheaper storage classes.
- [ ] A CloudTrail trail.
- [x] A CloudWatch Logs subscription filter targeting the Firehose delivery stream.

**Correct rationale:** A subscription filter delivers log events from a log group to Firehose, Lambda, or Kinesis.

**Docs:**
- [CloudWatch Logs subscription filters](https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/SubscriptionFilters.html)

---
### aws-soa-c03-231

- **Domain:** 1. Monitoring, Logging, Analysis, Remediation, and Performance Optimization (D1) — 1.3 Implement performance optimization strategies for compute, storage, and database resources.
- **Type / difficulty:** scenario / hard

**Stem:** A database volume needs 64,000 IOPS with sub-millisecond latency and dedicated performance. Which EBS volume type and configuration meets this?

- [ ] A gp3 volume at its baseline throughput — gp3 baseline (3,000 IOPS) shares throughput and must be provisioned to scale.
- [x] An io2 Block Express volume provisioned to 64,000 IOPS, which provides dedicated performance and higher IOPS than gp3.
- [ ] A standard (magnetic) volume.
- [ ] A gp2 volume sized to reach 64,000 IOPS.

**Correct rationale:** io2 Block Express supports up to 256,000 IOPS with dedicated performance and high durability for demanding workloads.

**Docs:**
- [Amazon EBS volume types](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebs-volume-types.html)

---
### aws-soa-c03-233

- **Domain:** 2. Reliability and Business Continuity (D2) — 2.1 Implement scalability and elasticity.
- **Type / difficulty:** scenario / hard

**Stem:** An Auto Scaling group scales too aggressively, thrashing capacity. The team wants fewer, smoother adjustments with a pause between actions. Which settings reduce thrashing?

- [ ] Set the cooldown to zero for faster scaling.
- [ ] Remove the warm-up period.
- [ ] Scale only on a single fixed threshold with no cooldown — No cooldown with a single threshold oscillates capacity.
- [x] Increase the cooldown and use step scaling with appropriately sized steps and an instance warm-up period.

**Correct rationale:** A cooldown pauses further scaling so new instances can take load; warm-up lets instances register before being counted; sized steps avoid over-scaling.

**Docs:**
- [Scaling cooldowns](https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-scaling-cooldowns.html)

---
### aws-soa-c03-234

- **Domain:** 2. Reliability and Business Continuity (D2) — 2.2 Implement highly available and resilient environments.
- **Type / difficulty:** concept / hard

**Stem:** A company needs disaster recovery for an Aurora database with an RTO under 1 minute and low RPO across Regions. Which Aurora feature meets this?

- [x] Amazon Aurora Global Database, which replicates storage across Regions with typically subsecond latency and supports fast promotion.
- [ ] Aurora read replicas in the same Region only — Same-Region read replicas do not provide cross-Region DR, so it does not meet the stated requirement.
- [ ] Daily snapshots copied to another Region.
- [ ] RDS Multi-AZ within one Region.

**Correct rationale:** Aurora Global Database replicates the storage layer across Regions with subsecond latency and can promote a secondary Region quickly for low RTO/RPO.

**Docs:**
- [Aurora Global Database](https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-global-database.html)

---
### aws-soa-c03-237

- **Domain:** 2. Reliability and Business Continuity (D2) — 2.3 Implement backup and restore strategies.
- **Type / difficulty:** scenario / hard

**Stem:** A team must restore an RDS database to a specific point in time 2 hours ago after a bad migration. Which feature makes this possible, and what is required?

- [ ] Restore from a manual snapshot taken after the migration — A post-migration snapshot reflects the bad state.
- [ ] Delete and recreate the database.
- [ ] Reboot the instance.
- [x] Restore to point in time using automated backups, which must be enabled, creating a new DB instance; the original is unchanged.

**Correct rationale:** Point-in-time recovery uses automated backup logs to restore a new instance to a chosen time within the retention window.

**Docs:**
- [RDS point-in-time recovery](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PIT.html)

---
### aws-soa-c03-239

- **Domain:** 3. Deployment, Provisioning, and Automation (D3) — 3.1 Provision and maintain cloud resources.
- **Type / difficulty:** scenario / hard

**Stem:** A CloudFormation template must create a resource CloudFormation does not natively support, by calling a Lambda function during stack operations. Which feature enables this?

- [ ] A CreationPolicy only.
- [x] A CloudFormation custom resource backed by a Lambda function that handles Create, Update, and Delete.
- [ ] A DependsOn attribute.
- [ ] A DeletionPolicy of Snapshot, which only saves a snapshot when the resource is deleted.

**Correct rationale:** Custom resources let a template invoke Lambda (or SNS) to provision unsupported resources and return data to the stack.

**Docs:**
- [CloudFormation custom resources](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/template-custom-resources.html)

---
### aws-soa-c03-240

- **Domain:** 3. Deployment, Provisioning, and Automation (D3) — 3.2 Automate the management of existing resources.
- **Type / difficulty:** concept / easy

**Stem:** A team must apply approved OS patches to a fleet on a schedule, with a defined baseline of approved patches. Which Systems Manager capability should they use?

- [ ] Run Command as a one-time job — Run Command runs ad hoc, it does not enforce baselines on a schedule.
- [ ] Inventory Manager.
- [x] AWS Systems Manager Patch Manager with a patch baseline and a maintenance window.
- [ ] Session Manager.

**Correct rationale:** Patch Manager uses patch baselines to scan and install approved patches on a maintenance window schedule.

**Docs:**
- [Systems Manager Patch Manager](https://docs.aws.amazon.com/systems-manager/latest/userguide/systems-manager-patch.html)

---
### aws-soa-c03-241

- **Domain:** 3. Deployment, Provisioning, and Automation (D3) — 3.2 Automate the management of existing resources.
- **Type / difficulty:** concept / medium

**Stem:** A team must store a non-secret application configuration value that several EC2 instances read at startup. Which AWS service is the most cost-effective fit?

- [ ] AWS Secrets Manager.
- [ ] Amazon S3 with public access — A public S3 bucket exposes the value.
- [ ] AWS KMS.
- [x] AWS Systems Manager Parameter Store with a standard parameter.

**Correct rationale:** Parameter Store standard parameters are free and suitable for non-secret configuration with no rotation needs.

**Docs:**
- [Systems Manager Parameter Store](https://docs.aws.amazon.com/systems-manager/latest/userguide/systems-manager-parameter-store.html)

---
### aws-soa-c03-242

- **Domain:** 3. Deployment, Provisioning, and Automation (D3) — 3.2 Automate the management of existing resources.
- **Type / difficulty:** scenario / hard

**Stem:** A central security account must automatically patch noncompliant instances across 30 member accounts. Which architecture scales this without per-account manual setup?

- [x] EventBridge rules in each account forwarding compliance events to a central EventBridge bus, which invokes SSM Automation runbooks executed in the target accounts via an automation assume role.
- [ ] SSH to each instance from the central account.
- [ ] A single Lambda in the central account with an admin role in every account — A single central Lambda admin in every account is over-broad and unsafe, so it does not meet the stated requirement.
- [ ] Manual monthly patching.

**Correct rationale:** EventBridge cross-account buses route events centrally; SSM Automation with per-account service roles runs remediation in each target account securely.

**Docs:**
- [EventBridge cross-account events](https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-cross-account.html)

---
### aws-soa-c03-243

- **Domain:** 4. Security and Compliance (D4) — 4.1 Implement and manage security and compliance tools and policies.
- **Type / difficulty:** concept / hard

**Stem:** A security team must view Security Hub findings from all member accounts in one administrator account. Which configuration enables this?

- [ ] Enable Security Hub only in the administrator account — The administrator alone sees only its own findings, so it does not meet the stated requirement.
- [x] Designate the central account as the Security Hub administrator and invite member accounts, with the aggregator enabled across Regions.
- [ ] Use CloudTrail alone.
- [ ] Copy findings to an S3 bucket manually.

**Correct rationale:** Security Hub supports an administrator-account model that aggregates findings from invited members across Regions.

**Docs:**
- [Security Hub accounts](https://docs.aws.amazon.com/security-hub/latest/userguide/securityhub-accounts.html)

---
### aws-soa-c03-245

- **Domain:** 4. Security and Compliance (D4) — 4.2 Implement strategies to protect data and infrastructure.
- **Type / difficulty:** concept / medium

**Stem:** A customer-managed KMS key must rotate its backing material automatically. Which statement is correct?

- [ ] Customer-managed keys cannot be rotated.
- [ ] AWS managed keys cannot be rotated at all.
- [ ] Rotating a key re-encrypts all existing data.
- [x] Customer-managed keys support automatic key rotation.

**Correct rationale:** Customer-managed CMKs support automatic annual rotation that must be enabled; rotation changes backing key material but does not re-encrypt old data.

**Docs:**
- [Rotating KMS keys](https://docs.aws.amazon.com/kms/latest/developerguide/rotate-keys.html)

---
### aws-soa-c03-246

- **Domain:** 4. Security and Compliance (D4) — 4.2 Implement strategies to protect data and infrastructure.
- **Type / difficulty:** concept / hard

**Stem:** Account B must read S3 objects in account A that are encrypted with a customer-managed KMS key in account A. What must be configured for decryption to succeed?

- [x] The key policy grants B kms:Decrypt and the bucket s3:GetObject.
- [ ] Only the bucket policy; KMS is irrelevant.
- [ ] Only the key policy; the bucket can stay private to A.
- [ ] Share the key ARN but not the key policy.

**Correct rationale:** Cross-account S3 with SSE-KMS requires both the KMS key policy to permit the other account's principals and the bucket policy to permit object access.

**Docs:**
- [KMS key policies](https://docs.aws.amazon.com/kms/latest/developerguide/key-policies.html)

---
### aws-soa-c03-247

- **Domain:** 5. Networking and Content Delivery (D5) — 5.1 Implement and optimize networking features and connectivity.
- **Type / difficulty:** concept / medium

**Stem:** After creating a VPC peering connection, instances in one VPC cannot resolve the private DNS names of instances in the peer VPC. Which setting must be enabled?

- [ ] Enable a public hosted zone — A public hosted zone is for public names, not private peering DNS.
- [x] Enable DNS resolution for the peering connection on both VPCs, and accept the peering.
- [ ] Add an internet gateway.
- [ ] Disable route tables.

**Correct rationale:** Peering DNS resolution lets each VPC resolve the other's private DNS names; it must be enabled on both sides.

**Docs:**
- [VPC peering and DNS](https://docs.aws.amazon.com/vpc/latest/peering/vpc-peering-dns.html)

---
### aws-soa-c03-248

- **Domain:** 5. Networking and Content Delivery (D5) — 5.1 Implement and optimize networking features and connectivity.
- **Type / difficulty:** concept / easy

**Stem:** Instances in a private subnet must reach the internet for updates without exposing public IPs. What should the team use?

- [ ] An Elastic IP on each private instance.
- [ ] An internet gateway on the private subnet — An internet gateway on a private subnet contradicts the design.
- [x] A NAT Gateway in a public subnet with a route from the private subnet.
- [ ] A VPC peering connection.

**Correct rationale:** A NAT Gateway lets private subnets egress to the internet while keeping instances private.

**Docs:**
- [NAT Gateways](https://docs.aws.amazon.com/vpc/latest/userguide/vpc-nat-gateway.html)

---
### aws-soa-c03-250

- **Domain:** 5. Networking and Content Delivery (D5) — 5.3 Troubleshoot network connectivity issues.
- **Type / difficulty:** scenario / hard

**Stem:** An EC2 instance in VPC A cannot reach an instance in VPC B across an active peering connection. The instance's route table has no route for VPC B's CIDR. What is the cause and fix?

- [ ] The peering is inactive; recreate it.
- [ ] DNS resolution is disabled; it is unrelated to routing — DNS affects name resolution, not this routing failure.
- [ ] The security group is the only issue.
- [x] The route table is missing a route to VPC B's CIDR via the peering connection; add the peering route to the relevant route table.

**Correct rationale:** Without a route table entry pointing VPC B's CIDR to the peering connection, packets have no path, creating a black hole.

**Docs:**
- [VPC peering routing](https://docs.aws.amazon.com/vpc/latest/peering/vpc-peering-routing.html)

---
### aws-soa-c03-251

- **Domain:** 1. Monitoring, Logging, Analysis, Remediation, and Performance Optimization (D1) — 1.1 Implement metrics, alarms, and filters by using AWS monitoring and logging services.
- **Type / difficulty:** concept / easy

**Stem:** A team needs a single dashboard showing metrics from several accounts. Which CloudWatch feature enables this?

- [x] CloudWatch cross-account dashboards, enabled by sharing accounts with a monitoring account.
- [ ] A dashboard per account only — Per-account dashboards cannot show cross-account data.
- [ ] A CloudTrail trail.
- [ ] A metric filter.

**Correct rationale:** Cross-account dashboards let a monitoring account display metrics from shared accounts in one view.

**Docs:**
- [Cross-account dashboards](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/Cross-Account-Cross-Region.html)

---
### aws-soa-c03-252

- **Domain:** 1. Monitoring, Logging, Analysis, Remediation, and Performance Optimization (D1) — 1.1 Implement metrics, alarms, and filters by using AWS monitoring and logging services.
- **Type / difficulty:** concept / easy

**Stem:** A team must collect and view ECS and EKS cluster metrics, logs, and performance at the container level. Which CloudWatch feature provides this?

- [ ] CloudTrail only, which logs API calls not container metrics.
- [x] CloudWatch Container Insights.
- [ ] VPC Flow Logs.
- [ ] AWS Config.

**Correct rationale:** Container Insights collects metrics, logs, and performance for container workloads (ECS and EKS).

**Docs:**
- [CloudWatch Container Insights](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/ContainerInsights.html)

---
### aws-soa-c03-253

- **Domain:** 1. Monitoring, Logging, Analysis, Remediation, and Performance Optimization (D1) — 1.2 Identify and remediate issues by using monitoring and availability metrics.
- **Type / difficulty:** scenario / hard

**Stem:** The CloudWatch agent is installed on an EC2 instance but no custom metrics appear in CloudWatch. The instance has outbound access. What should the engineer verify first?

- [ ] That the instance has a public IP address, which is unrelated to the agent IAM role or its metric configuration.
- [ ] That CloudTrail is enabled.
- [x] That the agent's IAM role has cloudwatch:PutMetricData permission and the agent config defines the metrics to collect.
- [ ] That VPC Flow Logs are on.

**Correct rationale:** The agent needs an instance role with PutMetricData permission and a config that specifies the metrics to publish.

**Docs:**
- [CloudWatch agent](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/install-CloudWatch-Agent-on-EC2-Instance-fleet.html)

---
### aws-soa-c03-256

- **Domain:** 1. Monitoring, Logging, Analysis, Remediation, and Performance Optimization (D1) — 1.3 Implement performance optimization strategies for compute, storage, and database resources.
- **Type / difficulty:** scenario / easy

**Stem:** A read-heavy database is saturating the primary instance. Which approach scales read capacity without changing the primary?

- [ ] Increase the primary instance size only — Upsizing the primary is a one-time fix, not scaling.
- [x] Add Amazon RDS read replicas and route read traffic to them.
- [ ] Enable Multi-AZ.
- [ ] Take more snapshots.

**Correct rationale:** Read replicas offload read traffic to additional instances, scaling reads independently.

**Docs:**
- [RDS read replicas](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ReadRepl.html)

---
### aws-soa-c03-257

- **Domain:** 2. Reliability and Business Continuity (D2) — 2.1 Implement scalability and elasticity.
- **Type / difficulty:** concept / hard

**Stem:** An ECS service must scale Fargate tasks to keep average CPU near 60%. Which Application Auto Scaling configuration meets this?

- [ ] Manual scaling on a schedule.
- [ ] A step policy with no metric, which cannot track a target value automatically.
- [x] A target tracking scaling policy on the ECS service targeting Average CPUUtilization at 60%.
- [ ] An ALB connection limit.

**Correct rationale:** Application Auto Scaling supports target tracking on ECS services using CloudWatch metrics like Average CPUUtilization.

**Docs:**
- [ECS service auto scaling](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-autoscaling.html)

---
### aws-soa-c03-258

- **Domain:** 2. Reliability and Business Continuity (D2) — 2.1 Implement scalability and elasticity.
- **Type / difficulty:** scenario / hard

**Stem:** An SQS-backed worker fleet under-provisions because scaling triggers only after the queue is large. The team wants to scale earlier on the rate of growth. Which approach improves responsiveness?

- [ ] Increase the cooldown to 300 seconds, which only delays every scaling action.
- [ ] Disable scaling.
- [ ] Scale on CPU utilization only.
- [x] Use a target tracking policy on the BacklogPerInstance metric, with a lower target.

**Correct rationale:** BacklogPerInstance (a custom metric via metric math) lets target tracking scale in proportion to per-worker backlog, improving responsiveness.

**Docs:**
- [Scaling based on Amazon SQS](https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-using-sqs-queue.html)

---
### aws-soa-c03-259

- **Domain:** 2. Reliability and Business Continuity (D2) — 2.2 Implement highly available and resilient environments.
- **Type / difficulty:** concept / medium

**Stem:** Targets in an ALB target group keep flapping between healthy and unhealthy. Which setting should the engineer tune first?

- [x] The health check interval, threshold, and path, ensuring the target responds reliably within the timeout.
- [ ] The deregistration delay.
- [ ] The idle timeout of the ALB — The idle timeout is for connections, not health checks.
- [ ] The listener protocol.

**Correct rationale:** Health check interval, healthy and unhealthy thresholds, path, and timeout govern how quickly and reliably a target's health is judged.

**Docs:**
- [ALB health checks](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/target-group-health-checks.html)

---
### aws-soa-c03-260

- **Domain:** 2. Reliability and Business Continuity (D2) — 2.2 Implement highly available and resilient environments.
- **Type / difficulty:** scenario / hard

**Stem:** A team wants a regional failure to route users to a standby Region automatically, running an ALB in each Region fronting EC2. Which design meets this?

- [ ] An ALB in one Region spanning both.
- [x] Route 53 health checks on each ALB endpoint with a failover routing policy, primary to the main Region and secondary to the standby.
- [ ] A Network Load Balancer cross-Region — An NLB cannot span Regions either, so it does not meet the stated requirement.
- [ ] Simple routing with one record.

**Correct rationale:** Route 53 failover with health checks on each regional ALB moves traffic to the standby when the primary ALB fails its health check.

**Docs:**
- [Route 53 failover routing](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy-failover.html)

---
### aws-soa-c03-261

- **Domain:** 2. Reliability and Business Continuity (D2) — 2.3 Implement backup and restore strategies.
- **Type / difficulty:** concept / medium

**Stem:** A team must back up EC2, RDS, and EFS resources under one central policy with cross-account reporting. Which service centralizes this?

- [ ] Individual EBS snapshots per resource — Per-resource snapshots are manual and not centralized.
- [ ] AMIs only.
- [x] AWS Backup with backup plans and an organization backup policy.
- [ ] CloudTrail.

**Correct rationale:** AWS Backup centralizes backup plans across services and accounts with an organization policy.

**Docs:**
- [AWS Backup](https://docs.aws.amazon.com/aws-backup/latest/devguide/whatisbackup.html)

---
### aws-soa-c03-262

- **Domain:** 2. Reliability and Business Continuity (D2) — 2.3 Implement backup and restore strategies.
- **Type / difficulty:** concept / easy

**Stem:** An EFS file system stores infrequently accessed files that bloat cost. Which feature moves them to a lower-cost tier automatically?

- [ ] An EBS snapshot.
- [ ] An S3 lifecycle rule, which manages S3 objects not EFS files.
- [ ] EFS encryption.
- [x] EFS Infrequent Access lifecycle management with a policy.

**Correct rationale:** EFS lifecycle management moves files not accessed for the configured days to the Infrequent Access tier.

**Docs:**
- [EFS lifecycle management](https://docs.aws.amazon.com/efs/latest/ug/lifecycle-management-efs.html)

---
### aws-soa-c03-263

- **Domain:** 3. Deployment, Provisioning, and Automation (D3) — 3.1 Provision and maintain cloud resources.
- **Type / difficulty:** concept / medium

**Stem:** Before deploying a CloudFormation template, a team wants to catch policy violations such as public S3 buckets in CI. Which tool checks templates against rules?

- [x] cfn-lint or AWS CloudFormation Guard to validate templates against policy rules.
- [ ] CloudFormation drift detection — Drift detection runs after deployment.
- [ ] CloudTrail Insights.
- [ ] AWS Config snapshots.

**Correct rationale:** cfn-lint and Guard validate templates against rules before deployment, shifting security left.

**Docs:**
- [CloudFormation Guard](https://docs.aws.amazon.com/cfn-guard/latest/userguide/what-is-guard.html)

---
### aws-soa-c03-264

- **Domain:** 3. Deployment, Provisioning, and Automation (D3) — 3.1 Provision and maintain cloud resources.
- **Type / difficulty:** scenario / hard

**Stem:** A team must deploy stacks to accounts in an organization via CloudFormation StackSets, but the management account should not run the deployments. Which feature enables this securely?

- [ ] Run StackSets only from the management account with admin — Using the management account with admin is exactly what the team wants to avoid.
- [x] CloudFormation StackSets with delegated administration, granting a member account permission to manage stack set deployments.
- [ ] Use nested stacks.
- [ ] Disable StackSets.

**Correct rationale:** StackSets support delegated administration so a chosen member account can deploy to the organization without using the management account.

**Docs:**
- [StackSets delegated administration](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-orgs-delegated-admin.html)

---
### aws-soa-c03-265

- **Domain:** 3. Deployment, Provisioning, and Automation (D3) — 3.2 Automate the management of existing resources.
- **Type / difficulty:** concept / easy

**Stem:** An EC2 instance does not appear in Systems Manager Fleet Manager or Run Command targets. What must be true for SSM to manage it?

- [ ] The instance must have a public IP only.
- [ ] CloudTrail must be enabled.
- [x] The instance must run the SSM Agent and have an instance profile with the AmazonSSMManagedInstanceCore policy, plus network access to SSM endpoints.
- [ ] The instance must be in a VPC peered to the SSM account — No VPC peering to an SSM account is needed, so it does not meet the stated requirement.

**Correct rationale:** SSM management requires the SSM Agent, an IAM instance profile with SSM permissions, and connectivity to SSM endpoints, directly or via VPC endpoints.

**Docs:**
- [Systems Manager managed instances](https://docs.aws.amazon.com/systems-manager/latest/userguide/managed_instances.html)

---
### aws-soa-c03-266

- **Domain:** 3. Deployment, Provisioning, and Automation (D3) — 3.2 Automate the management of existing resources.
- **Type / difficulty:** concept / hard

**Stem:** A team needs a multi-step workflow that patches, restarts, and verifies instances across a fleet, with state between steps. Which Systems Manager capability fits?

- [ ] Run Command as a single command — Run Command runs a single document once with no multi-step state.
- [ ] Patch Manager alone.
- [ ] Session Manager.
- [x] AWS Systems Manager Automation runbooks, which run multi-step workflows with state and approvals.

**Correct rationale:** Automation runbooks run multi-step workflows with state, branching, and approvals across resources.

**Docs:**
- [Systems Manager Automation](https://docs.aws.amazon.com/systems-manager/latest/userguide/systems-manager-automation.html)

---
### aws-soa-c03-267

- **Domain:** 3. Deployment, Provisioning, and Automation (D3) — 3.2 Automate the management of existing resources.
- **Type / difficulty:** scenario / hard

**Stem:** A team deploys an EC2 application with a new version that must replace the old one gradually while shifting traffic and rolling back on failure. Which service supports this?

- [x] AWS CodeDeploy with a blue/green or in-place deployment for EC2, with deployment groups and rollback alarms.
- [ ] Manually terminating instances — Manual termination is not a controlled rollout, so it does not meet the stated requirement.
- [ ] An S3 lifecycle rule.
- [ ] CloudFormation drift detection.

**Correct rationale:** CodeDeploy orchestrates EC2 deployments with traffic shifting, health checks, and automatic rollback on alarm.

**Docs:**
- [CodeDeploy deployments](https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments.html)

---
### aws-soa-c03-268

- **Domain:** 3. Deployment, Provisioning, and Automation (D3) — 3.1 Provision and maintain cloud resources.
- **Type / difficulty:** concept / medium

**Stem:** Which AWS service can detect when a CloudFormation-managed resource is changed outside the stack and report it?

- [ ] Only CloudTrail, which logs API calls but does not compare the stack desired configuration against the live resource to find drift.
- [x] Both CloudFormation drift detection and AWS Config; drift detection reports stack vs resource, Config records configuration changes over time.
- [ ] Only CloudWatch Logs.
- [ ] Only IAM.

**Correct rationale:** CloudFormation drift detection reports template-vs-actual drift; AWS Config records configuration history and changes.

**Docs:**
- [CloudFormation drift](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift.html)

---
### aws-soa-c03-269

- **Domain:** 4. Security and Compliance (D4) — 4.1 Implement and manage security and compliance tools and policies.
- **Type / difficulty:** concept / medium

**Stem:** A team wants noncompliant resources remediated automatically when a Config rule finds a violation. Which feature should they enable?

- [ ] A CloudTrail trail.
- [ ] A CloudWatch dashboard, which only displays metrics and does not remediate.
- [x] AWS Config automatic remediation using SSM Automation documents on rule noncompliance.
- [ ] An IAM password policy.

**Correct rationale:** Config can trigger SSM Automation remediation automatically when a rule evaluates noncompliant.

**Docs:**
- [Config remediation](https://docs.aws.amazon.com/config/latest/developerguide/remediation.html)

---
### aws-soa-c03-270

- **Domain:** 4. Security and Compliance (D4) — 4.1 Implement and manage security and compliance tools and policies.
- **Type / difficulty:** concept / easy

**Stem:** An organization wants threat detection across all accounts with minimal setup. Which approach uses the management account to enable GuardDuty everywhere?

- [ ] Enable GuardDuty manually in each account — Manual enablement does not cover new accounts and is error-prone.
- [ ] Use CloudTrail only.
- [ ] Use AWS Config only.
- [x] Designate a delegated administrator and enable auto-enable for member accounts in AWS Organizations.

**Correct rationale:** A delegated GuardDuty administrator with auto-enable covers all member accounts, including new ones, centrally.

**Docs:**
- [GuardDuty organizations](https://docs.aws.amazon.com/guardduty/latest/ug/guardduty_organizations.html)

---
### aws-soa-c03-271

- **Domain:** 4. Security and Compliance (D4) — 4.2 Implement strategies to protect data and infrastructure.
- **Type / difficulty:** concept / hard

**Stem:** A team must protect an S3 bucket from accidental or malicious deletion of objects. Which two features together provide this?

- [x] S3 versioning to keep object versions and MFA delete to require a second factor for deleting versions or the bucket.
- [ ] Versioning alone without MFA delete — Versioning alone still allows deleting versions without MFA.
- [ ] A bucket policy only.
- [ ] S3 lifecycle rules.

**Correct rationale:** Versioning retains prior versions; MFA delete requires MFA to delete versions or the bucket, preventing accidental or malicious deletes.

**Docs:**
- [S3 versioning](https://docs.aws.amazon.com/AmazonS3/latest/userguide/Versioning.html)

---
### aws-soa-c03-272

- **Domain:** 4. Security and Compliance (D4) — 4.2 Implement strategies to protect data and infrastructure.
- **Type / difficulty:** concept / hard

**Stem:** Which IAM feature lets a service perform actions on your behalf without you manually managing the role's permissions, scoped to that service?

- [ ] An IAM user with admin access — An IAM user with admin access is over-broad and not service-scoped.
- [x] AWS service-linked roles, which are predefined and trusted by a specific service.
- [ ] A resource-based policy.
- [ ] An IAM group.

**Correct rationale:** Service-linked roles are predefined by a service and scoped to its needs, simplifying delegation and auditing.

**Docs:**
- [AWS service-linked roles](https://docs.aws.amazon.com/IAM/latest/UserGuide/using-service-linked-roles.html)

---
### aws-soa-c03-274

- **Domain:** 5. Networking and Content Delivery (D5) — 5.2 Configure domains, DNS services, and content delivery.
- **Type / difficulty:** concept / easy

**Stem:** A team serves content from two S3 origins and wants CloudFront to fail over to the secondary if the primary is unhealthy. Which feature configures this?

- [ ] A single origin.
- [ ] A Lambda@Edge function.
- [ ] A cache behavior with no origin group — A cache behavior needs an origin or group to fail over.
- [x] CloudFront origin groups with a primary and secondary origin and failover criteria.

**Correct rationale:** Origin groups pair origins and fail over to the secondary when the primary fails the configured criteria.

**Docs:**
- [CloudFront origin groups](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/high_availability_origin_failover.html)

---
### aws-soa-c03-275

- **Domain:** 5. Networking and Content Delivery (D5) — 5.3 Troubleshoot network connectivity issues.
- **Type / difficulty:** scenario / hard

**Stem:** A VPC has two NAT Gateways in different AZs and a transit gateway. Some return traffic arrives from a peered VPC via the transit gateway but egresses through the other AZ's NAT, causing sessions to drop. What causes this and how is it fixed?

- [ ] DNS misconfiguration.
- [ ] The NAT Gateway is down, which would drop all outbound traffic from the AZ rather than cause only specific return flows to fail asymmetrically.
- [x] Asymmetric routing through different egress paths; the fix is to make route tables send return traffic for those flows through the same path, or use a symmetric design.
- [ ] An IAM policy issue.

**Correct rationale:** Asymmetric routing occurs when outbound and return traffic take different paths, breaking stateful firewalls and sessions; symmetric routing resolves it.

**Docs:**
- [VPC route tables](https://docs.aws.amazon.com/vpc/latest/userguide/VPC_Route_Tables.html)

---
### aws-soa-c03-276

- **Domain:** 1. Monitoring, Logging, Analysis, Remediation, and Performance Optimization (D1) — 1.1 Implement metrics, alarms, and filters by using AWS monitoring and logging services.
- **Type / difficulty:** concept / medium

**Stem:** A team running EKS wants curated metrics and dashboards for pods and clusters. Which CloudWatch feature collects these automatically with an add-on?

- [x] CloudWatch Container Insights with the CloudWatch observability add-on for EKS.
- [ ] CloudTrail only, which logs API calls and does not collect pod or cluster metrics.
- [ ] VPC Flow Logs.
- [ ] AWS Config.

**Correct rationale:** Container Insights, via the CloudWatch observability add-on for EKS, collects curated pod and cluster metrics.

**Docs:**
- [Container Insights for EKS](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/Container-Insights-metrics-EKS.html)

---
### aws-soa-c03-277

- **Domain:** 1. Monitoring, Logging, Analysis, Remediation, and Performance Optimization (D1) — 1.1 Implement metrics, alarms, and filters by using AWS monitoring and logging services.
- **Type / difficulty:** concept / easy

**Stem:** A CloudWatch log group is growing without bound. Which setting controls how long logs are kept before deletion?

- [ ] A metric filter.
- [x] The log group's retention policy.
- [ ] A CloudTrail trail.
- [ ] An S3 lifecycle rule, which governs S3 objects not log groups.

**Correct rationale:** A log group retention policy deletes log events older than the configured period.

**Docs:**
- [CloudWatch Logs retention](https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/Working-with-log-groups.html)

---
### aws-soa-c03-279

- **Domain:** 1. Monitoring, Logging, Analysis, Remediation, and Performance Optimization (D1) — 1.2 Identify and remediate issues by using monitoring and availability metrics.
- **Type / difficulty:** scenario / hard

**Stem:** An auto-remediation Lambda stopped firing after a role was changed. The engineer must identify the cause using AWS logs. Which combination reveals the IAM change and the stopped invocations?

- [ ] Only CloudWatch CPU metrics — CPU metrics do not reveal IAM changes or Lambda invocations, so it does not meet the stated requirement.
- [ ] Only VPC Flow Logs.
- [ ] Only an S3 access log.
- [x] CloudTrail management events to find the role policy change, and CloudWatch Logs and EventBridge metrics to confirm the Lambda stopped being invoked.

**Correct rationale:** CloudTrail records the IAM policy change; CloudWatch Logs and EventBridge invocation metrics show when the Lambda stopped firing, pinpointing the root cause.

**Docs:**
- [CloudTrail concepts](https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-concepts.html)

---
### aws-soa-c03-280

- **Domain:** 1. Monitoring, Logging, Analysis, Remediation, and Performance Optimization (D1) — 1.3 Implement performance optimization strategies for compute, storage, and database resources.
- **Type / difficulty:** concept / easy

**Stem:** A database is overloaded by repetitive read queries. Which AWS service caches results to reduce DB load?

- [x] Amazon ElastiCache (Redis or Memcached).
- [ ] Amazon RDS Proxy only — RDS Proxy pools connections, it does not cache query results.
- [ ] AWS Config.
- [ ] CloudWatch Logs.

**Correct rationale:** ElastiCache caches frequent reads in memory, reducing load on the database.

**Docs:**
- [Amazon ElastiCache](https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/WhatIs.html)

---
### aws-soa-c03-281

- **Domain:** 2. Reliability and Business Continuity (D2) — 2.1 Implement scalability and elasticity.
- **Type / difficulty:** concept / hard

**Stem:** An Auto Scaling group needs the latest launch configuration features, including versioning and multiple instance type support. Which should the team use?

- [ ] Launch configurations, which are legacy and cannot be modified — Launch configurations are legacy and cannot be edited after creation.
- [x] Launch templates, which support versioning, multiple instance types, and mixed-instance fleets.
- [ ] User data only.
- [ ] An AMI only.

**Correct rationale:** Launch templates are the recommended replacement for launch configurations, supporting versioning, mixed fleets, and more.

**Docs:**
- [Launch templates](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-launch-templates.html)

---
### aws-soa-c03-282

- **Domain:** 2. Reliability and Business Continuity (D2) — 2.1 Implement scalability and elasticity.
- **Type / difficulty:** scenario / hard

**Stem:** An ECS cluster mixes on-demand and Spot capacity for cost savings and must rebalance when Spot is reclaimed. Which mechanism handles this automatically?

- [ ] Manual termination of Spot instances — Manual termination is not automatic rebalancing, so it does not meet the stated requirement.
- [ ] A single on-demand instance.
- [x] An ECS capacity provider with managed termination and instance warm-up, attached to an Auto Scaling group with Spot.
- [ ] A CloudWatch alarm only.

**Correct rationale:** Capacity providers manage scaling and rebalance tasks when Spot instances are reclaimed, preserving desired capacity.

**Docs:**
- [ECS capacity providers](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/cluster-capacity-providers.html)

---
### aws-soa-c03-284

- **Domain:** 2. Reliability and Business Continuity (D2) — 2.2 Implement highly available and resilient environments.
- **Type / difficulty:** concept / easy

**Stem:** A team must keep copies of S3 objects in another Region for disaster recovery. Which feature replicates objects automatically?

- [x] S3 Cross-Region Replication, enabled with versioning on both buckets.
- [ ] An EBS snapshot.
- [ ] A lifecycle rule, which transitions objects to other storage classes but does not copy them to another Region.
- [ ] An S3 access log.

**Correct rationale:** Cross-Region Replication automatically copies new objects to a destination bucket in another Region.

**Docs:**
- [S3 replication](https://docs.aws.amazon.com/AmazonS3/latest/userguide/replication.html)

---
### aws-soa-c03-285

- **Domain:** 2. Reliability and Business Continuity (D2) — 2.3 Implement backup and restore strategies.
- **Type / difficulty:** scenario / hard

**Stem:** A team uses Aurora and wants to undo a recent change to the database without restoring a snapshot, within seconds. Which feature supports this?

- [ ] Restoring from a manual snapshot — A snapshot restore is slower and creates a new cluster.
- [x] Aurora Backtrack, which rewinds the cluster to a prior point in time without a restore from snapshot.
- [ ] Rebooting the writer.
- [ ] Creating a read replica.

**Correct rationale:** Aurora Backtrack rewinds a cluster to a prior time quickly using the distributed storage log, without a snapshot restore.

**Docs:**
- [Aurora Backtrack](https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/AuroraMySQL.Managing.Backtrack.html)

---
### aws-soa-c03-286

- **Domain:** 3. Deployment, Provisioning, and Automation (D3) — 3.1 Provision and maintain cloud resources.
- **Type / difficulty:** concept / medium

**Stem:** Before applying a CloudFormation stack update, a team wants to preview the resources that will change. Which feature shows this?

- [ ] Drift detection.
- [ ] A custom resource, which extends CloudFormation but does not preview changes.
- [x] A CloudFormation change set.
- [ ] A deletion policy.

**Correct rationale:** A change set previews the changes CloudFormation will make before you execute them.

**Docs:**
- [CloudFormation change sets](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-updating-stacks-changesets.html)

---
### aws-soa-c03-287

- **Domain:** 3. Deployment, Provisioning, and Automation (D3) — 3.1 Provision and maintain cloud resources.
- **Type / difficulty:** scenario / hard

**Stem:** A CloudFormation stack creates a VPC in nested stack A and then subnets in nested stack B that depend on A's outputs. Stack B sometimes starts before A finishes. Which feature ensures the correct order?

- [ ] Removing the dependency.
- [ ] A DeletionPolicy of Retain, which keeps a resource on deletion but does not order stack creation.
- [ ] A CreationPolicy on A only.
- [x] A DependsOn on stack B referencing stack A, or Outputs from A passed as Parameters to B, so B waits for A.

**Correct rationale:** DependsOn or passing A's outputs as B's parameters makes CloudFormation wait for A to complete before B.

**Docs:**
- [CloudFormation DependsOn](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-attribute-dependson.html)

---
### aws-soa-c03-288

- **Domain:** 3. Deployment, Provisioning, and Automation (D3) — 3.2 Automate the management of existing resources.
- **Type / difficulty:** concept / easy

**Stem:** A team must grant engineers shell access to EC2 instances and log all sessions for audit. Which feature supports this without SSH?

- [x] AWS Systems Manager Session Manager with session logging to S3 or CloudWatch Logs.
- [ ] SSH with shared keys, which requires open ports and does not log sessions centrally.
- [ ] A bastion host.
- [ ] An internet gateway.

**Correct rationale:** Session Manager provides shell access through SSM with optional session logging to S3 or CloudWatch Logs.

**Docs:**
- [Session Manager logging](https://docs.aws.amazon.com/systems-manager/latest/userguide/session-manager-logging.html)

---
### aws-soa-c03-289

- **Domain:** 3. Deployment, Provisioning, and Automation (D3) — 3.2 Automate the management of existing resources.
- **Type / difficulty:** concept / medium

**Stem:** A team must patch on-premises servers and EC2 instances with the same approved baseline. Which Systems Manager capability supports hybrid fleets?

- [ ] Run Command only, which runs commands but does not apply a patch baseline to a hybrid fleet.
- [x] AWS Systems Manager Patch Manager, which manages both EC2 and on-premises managed instances.
- [ ] Inventory Manager only.
- [ ] AWS Config rules.

**Correct rationale:** Patch Manager applies patch baselines to hybrid fleets of managed instances, including on-premises servers.

**Docs:**
- [Systems Manager Patch Manager](https://docs.aws.amazon.com/systems-manager/latest/userguide/systems-manager-patch.html)

---
### aws-soa-c03-290

- **Domain:** 3. Deployment, Provisioning, and Automation (D3) — 3.2 Automate the management of existing resources.
- **Type / difficulty:** scenario / hard

**Stem:** A team must keep a hardened golden AMI updated monthly, scanning it and distributing it to all accounts. Which automated pipeline meets this?

- [ ] Manual AMI creation each month — Manual creation is error-prone and not scheduled, so it does not meet the stated requirement.
- [ ] A single CloudFormation stack.
- [x] An SSM Automation runbook that builds an instance from a base AMI, patches it, runs scans, creates a new AMI, and shares it to target accounts on a schedule.
- [ ] An S3 lifecycle rule.

**Correct rationale:** SSM Automation can orchestrate the full golden-AMI pipeline of build, patch, scan, create, and share on a schedule.

**Docs:**
- [Systems Manager Automation](https://docs.aws.amazon.com/systems-manager/latest/userguide/systems-manager-automation.html)

---
### aws-soa-c03-291

- **Domain:** 4. Security and Compliance (D4) — 4.1 Implement and manage security and compliance tools and policies.
- **Type / difficulty:** concept / hard

**Stem:** A CloudOps team wants to prevent any account in the organization from launching instances in unsupported Regions. Which mechanism enforces this org-wide?

- [ ] An IAM policy per user — IAM user policies are per-user and not org-wide, so it does not meet the stated requirement.
- [ ] A bucket policy.
- [ ] A CloudWatch alarm.
- [x] A service control policy (SCP) denying ec2:RunInstances in those Regions via the aws:RequestedRegion condition.

**Correct rationale:** An SCP with a Deny using aws:RequestedRegion prevents launches in specified Regions across all accounts.

**Docs:**
- [Service control policies](https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps.html)

---
### aws-soa-c03-292

- **Domain:** 4. Security and Compliance (D4) — 4.1 Implement and manage security and compliance tools and policies.
- **Type / difficulty:** concept / easy

**Stem:** A team must enforce minimum password length and rotation for IAM users. Where is this configured?

- [x] In the IAM password policy.
- [ ] In an S3 bucket policy.
- [ ] In a CloudTrail trail.
- [ ] In a Route 53 record.

**Correct rationale:** The account IAM password policy enforces password rules for IAM users.

**Docs:**
- [IAM password policy](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_passwords_account-policy.html)

---
### aws-soa-c03-293

- **Domain:** 4. Security and Compliance (D4) — 4.2 Implement strategies to protect data and infrastructure.
- **Type / difficulty:** concept / hard

**Stem:** An application in two Regions needs the same secret available in both for failover. Which Secrets Manager feature meets this?

- [ ] Copy the secret manually each rotation.
- [x] Secrets Manager multi-Region secrets with replica secrets in the secondary Region.
- [ ] Store it in Parameter Store in one Region only — A single-Region parameter is not available in the other Region.
- [ ] Use an S3 bucket.

**Correct rationale:** Secrets Manager supports multi-Region secrets that replicate to other Regions and stay in sync across rotations.

**Docs:**
- [Secrets Manager multi-Region](https://docs.aws.amazon.com/secretsmanager/latest/userguide/create-manage-multi-region-secrets.html)

---
### aws-soa-c03-294

- **Domain:** 4. Security and Compliance (D4) — 4.2 Implement strategies to protect data and infrastructure.
- **Type / difficulty:** scenario / hard

**Stem:** An application must encrypt large files locally before uploading. Which KMS operation generates a data key for envelope encryption without sending file contents to KMS?

- [ ] Encrypt, which encrypts small data directly — Encrypt is for small data, not large files via envelope encryption.
- [ ] Decrypt on the file.
- [x] GenerateDataKey, which returns a plaintext data key and a copy encrypted under a CMK.
- [ ] GenerateRandom only.

**Correct rationale:** GenerateDataKey returns a plaintext data key and its encrypted copy; the app encrypts the file with the data key and stores the encrypted key.

**Docs:**
- [KMS envelope encryption](https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html#enveloping)

---
### aws-soa-c03-295

- **Domain:** 5. Networking and Content Delivery (D5) — 5.1 Implement and optimize networking features and connectivity.
- **Type / difficulty:** concept / easy

**Stem:** A team wants to restrict which principals can use a VPC interface endpoint to access a service. Which feature controls access to the endpoint?

- [ ] A bucket policy on an S3 bucket — A bucket policy is for S3, not a VPC endpoint.
- [ ] An EC2 security group only.
- [ ] A Route 53 record.
- [x] A VPC endpoint policy attached to the endpoint.

**Correct rationale:** A VPC endpoint policy controls which principals and resources can use the endpoint to access the service.

**Docs:**
- [VPC endpoint policies](https://docs.aws.amazon.com/vpc/latest/privatelink/vpc-endpoint-policies.html)

---
### aws-soa-c03-296

- **Domain:** 5. Networking and Content Delivery (D5) — 5.1 Implement and optimize networking features and connectivity.
- **Type / difficulty:** concept / easy

**Stem:** A security group must allow inbound traffic from a peered VPC's CIDR. Which reference should the rule use?

- [x] The peered VPC's CIDR block, or a prefix list, as the source.
- [ ] The local VPC CIDR, which would allow the local VPC rather than the peered one.
- [ ] An internet gateway.
- [ ] 0.0.0.0/0.

**Correct rationale:** Security group rules can reference a peered VPC's CIDR or a managed prefix list as the source.

**Docs:**
- [VPC security groups](https://docs.aws.amazon.com/vpc/latest/userguide/vpc-security-groups.html)

---
### aws-soa-c03-297

- **Domain:** 5. Networking and Content Delivery (D5) — 5.2 Configure domains, DNS services, and content delivery.
- **Type / difficulty:** concept / medium

**Stem:** On-premises servers must resolve AWS private hosted zone names, and VPC instances must resolve on-premises names. Which feature enables bidirectional DNS resolution?

- [ ] A public hosted zone only — A public hosted zone is for public names, not private hybrid DNS.
- [x] Route 53 Resolver inbound and outbound endpoints with forwarding rules.
- [ ] An internet gateway.
- [ ] A VPC peering connection.

**Correct rationale:** Resolver inbound endpoints let on-premises forward to AWS, and outbound endpoints with rules forward AWS queries to on-premises DNS.

**Docs:**
- [Route 53 Resolver](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver.html)

---
### aws-soa-c03-298

- **Domain:** 5. Networking and Content Delivery (D5) — 5.2 Configure domains, DNS services, and content delivery.
- **Type / difficulty:** concept / easy

**Stem:** A team must restrict access to premium video content so only paying customers can stream it through CloudFront. Which feature should they use?

- [x] CloudFront signed URLs or signed cookies with a trusted key group.
- [ ] A public S3 bucket, which lets anyone download the content with no payment check.
- [ ] An ALB security group.
- [ ] A Route 53 simple record.

**Correct rationale:** Signed URLs or cookies grant time-limited access to CloudFront content for authorized users.

**Docs:**
- [CloudFront private content](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PrivateContent.html)

---
### aws-soa-c03-299

- **Domain:** 5. Networking and Content Delivery (D5) — 5.3 Troubleshoot network connectivity issues.
- **Type / difficulty:** concept / medium

**Stem:** A security engineer must determine which security group rule is blocking traffic between two instances. Which data source shows accepted and rejected packets?

- [ ] CloudTrail only.
- [x] VPC Flow Logs, which record accepted and rejected traffic.
- [ ] AWS Config snapshots — Config snapshots record configuration, not traffic.
- [ ] IAM policies.

**Correct rationale:** VPC Flow Logs capture whether traffic was accepted or rejected, helping identify the blocking rule.

**Docs:**
- [VPC Flow Logs](https://docs.aws.amazon.com/vpc/latest/flow-logs/flow-logs.html)

---
### aws-soa-c03-300

- **Domain:** 5. Networking and Content Delivery (D5) — 5.3 Troubleshoot network connectivity issues.
- **Type / difficulty:** scenario / hard

**Stem:** Instances behind a NAT Gateway see intermittent connection failures to external services during traffic spikes, despite sufficient bandwidth. What is the likely cause and mitigation?

- [ ] Insufficient bandwidth only, but the scenario says bandwidth is sufficient, so this does not explain the intermittent failures during spikes.
- [ ] A DNS issue.
- [x] SNAT port exhaustion on the NAT Gateway; mitigate by distributing outbound traffic across multiple NAT Gateways or using connection pooling.
- [ ] An IAM policy.

**Correct rationale:** Each NAT Gateway has limited concurrent connections to a single destination; high spikes cause SNAT port exhaustion, fixed by spreading traffic or pooling.

**Docs:**
- [NAT Gateways](https://docs.aws.amazon.com/vpc/latest/userguide/vpc-nat-gateway.html)
