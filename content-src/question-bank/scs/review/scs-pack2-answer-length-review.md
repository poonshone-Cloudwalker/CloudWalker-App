# Answer-length re-authoring review — SCS-2

Pack file: `content-packs/aws-scs-c03-practice-2.json`  
Pack version: 2026.12.08  
Checksum: `ee780f4ee96914bdba231789e7827eaa6ce3de4f6b5754b4d0bde257790cb234`

This batch fixes 65 questions whose correct answer was a length giveaway (correct option >1.25x the second-longest).

**Method (correct answers are never changed in substance):** the correct option is kept intact and the longest distractor is extended with that distractor own rationale plus a coherent tail, so length no longer signals the answer; for a small number the correct option was shortened to a concise but complete form. `correct_index`, supported facts and `docLinks` are preserved; answer-letter counts are unchanged.

> Draft packs for your review. Extended distractor wording (option + rationale tail) is functional but may want light copy polish; correct answers are unchanged.

---
### aws-scs-c03-201

- **Domain:** 1. Detection (D1) — 1.1 Design and implement monitoring and alerting solutions for an AWS account or organization
- **Type / difficulty:** concept / easy

**Stem:** A security team wants a single view of security posture and best-practice control status across many AWS accounts. Which AWS service provides this consolidated view?

- [x] AWS Security Hub, which aggregates findings and control compliance.
- [ ] AWS CloudTrail, reviewed manually each day.
- [ ] Amazon GuardDuty, which detects threats only — GuardDuty detects threats but does not aggregate best-practice compliance.
- [ ] AWS Config, which records configuration only.

**Correct rationale:** Security Hub aggregates security findings and control compliance across accounts into a single view.

**Docs:**
- [What is AWS Security Hub](https://docs.aws.amazon.com/security-hub/latest/userguide/what-is-security-hub.html)

---
### aws-scs-c03-203

- **Domain:** 1. Detection (D1) — 1.3 Troubleshoot security monitoring, logging, and alerting solutions
- **Type / difficulty:** scenario / hard

**Stem:** GuardDuty is enabled in an account, but it produces no findings for S3 object-level API activity. CloudTrail management events are logged. What is the most likely cause?

- [ ] GuardDuty must run in the management account only.
- [ ] The account has no VPC, so GuardDuty cannot see S3 — The lack of a VPC is irrelevant to S3 protection.
- [x] GuardDuty S3 protection requires S3 data events in CloudTrail, which are not enabled.
- [ ] S3 findings require AWS Config rules instead.

**Correct rationale:** GuardDuty S3 protection analyzes CloudTrail S3 data events; without data events enabled, it has no source data for S3 findings.

**Docs:**
- [Amazon GuardDuty S3 protection](https://docs.aws.amazon.com/guardduty/latest/ug/guardduty_s3.html)

---
### aws-scs-c03-204

- **Domain:** 2. Incident Response (D2) — 2.1 Design and test an incident response plan
- **Type / difficulty:** scenario / hard

**Stem:** A team wants to automatically isolate an Amazon EC2 instance when GuardDuty raises a finding for it. Which approach meets this with the least operational overhead?

- [ ] Manually move the instance to a quarantine security group after reading the finding — Manual response is slow and not automated.
- [ ] An hourly AWS Config rule that quarantines flagged instances.
- [ ] A CloudWatch alarm on CPU that stops the instance.
- [x] An EventBridge rule on the GuardDuty finding that invokes a Lambda function to swap the instance security group.

**Correct rationale:** An EventBridge rule on GuardDuty findings can invoke Lambda to move the instance to an isolation security group automatically.

**Docs:**
- [Remediating GuardDuty findings](https://docs.aws.amazon.com/guardduty/latest/ug/guardduty-remediation.html)

---
### aws-scs-c03-205

- **Domain:** 2. Incident Response (D2) — 2.2 Respond to security events
- **Type / difficulty:** scenario / hard

**Stem:** CloudTrail shows an IAM access key used from an unfamiliar IP address. What should the security team do first?

- [ ] Wait a day to confirm the IP is still unfamiliar — Waiting lets abuse continue.
- [x] Deactivate the compromised access key and investigate the associated principal.
- [ ] Delete the IAM user immediately.
- [ ] Rotate the KMS key the user can access.

**Correct rationale:** Deactivating the compromised key stops the abuse immediately while the team investigates the principal.

**Docs:**
- [Managing access keys for IAM users](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_access-keys.html)

---
### aws-scs-c03-207

- **Domain:** 3. Infrastructure Security (D3) — 3.1 Design, implement, and troubleshoot security controls for network edge services
- **Type / difficulty:** scenario / hard

**Stem:** A public web application behind CloudFront must block SQL injection attempts. What should the team configure?

- [ ] A network ACL on the CloudFront edge.
- [ ] A CloudFront origin access control for SQL.
- [x] An AWS WAF web ACL attached to the CloudFront distribution with the managed SQLi rule group.
- [ ] An Application Load Balancer listener rule that drops long queries — ALB listener rules cannot match SQLi reliably.

**Correct rationale:** An AWS WAF web ACL on the CloudFront distribution with the managed SQLi rule group blocks SQL injection at the edge.

**Docs:**
- [AWS WAF](https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html)

---
### aws-scs-c03-208

- **Domain:** 3. Infrastructure Security (D3) — 3.2 Design, implement, and troubleshoot security controls for compute workloads
- **Type / difficulty:** concept / easy

**Stem:** To protect EC2 instance credentials from SSRF attacks that steal IAM role credentials, what should be required on the instances?

- [ ] Allow all IMDSv1 traffic.
- [ ] Store credentials in user data — Storing credentials in user data is insecure.
- [ ] Disable the instance role.
- [x] Require the use of IMDSv2 and disable IMDSv1.

**Correct rationale:** Requiring IMDSv2 (and disabling IMDSv1) makes the metadata endpoint require a session token, blocking SSRF credential theft.

**Docs:**
- [Configuring the instance metadata service](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/configuring-instance-metadata-service.html)

---
### aws-scs-c03-209

- **Domain:** 3. Infrastructure Security (D3) — 3.3 Design and troubleshoot network security controls
- **Type / difficulty:** scenario / hard

**Stem:** Private workloads in a VPC must call AWS services such as Systems Manager without traversing the public internet. What should the team use?

- [x] An interface VPC endpoint (AWS PrivateLink) for the service.
- [ ] A NAT gateway to the internet.
- [ ] An internet gateway for the service — An internet gateway exposes the VPC to the internet.
- [ ] A VPN to AWS.

**Correct rationale:** Interface VPC endpoints (PrivateLink) keep traffic to supported AWS services on the AWS network, off the public internet.

**Docs:**
- [AWS PrivateLink](https://docs.aws.amazon.com/vpc/latest/privatelink/concepts.html)

---
### aws-scs-c03-212

- **Domain:** 4. Identity and Access Management (D4) — 4.1 Design, implement, and troubleshoot authentication strategies
- **Type / difficulty:** scenario / hard

**Stem:** Employees federated through a corporate SAML 2.0 IdP need AWS console access without IAM users. What should the team set up?

- [ ] An IAM user for each employee with a long-lived password — IAM users with passwords are exactly what federation avoids.
- [ ] A Cognito user pool for employees.
- [ ] An access key for each employee.
- [x] An IAM SAML identity provider and roles that trust the IdP, used with AssumeRoleWithSAML.

**Correct rationale:** A SAML identity provider in IAM with roles trusting the IdP lets federated users assume roles via AssumeRoleWithSAML, with no IAM users.

**Docs:**
- [SAML 2.0 federation](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_providers_saml.html)

---
### aws-scs-c03-216

- **Domain:** 4. Identity and Access Management (D4) — 4.2 Design, implement, and troubleshoot authorization strategies
- **Type / difficulty:** scenario / hard

**Stem:** A company wants to scale access so that a principal can access resources that share the same project tag, without writing a policy per project. Which strategy should they use?

- [ ] Role-based access control with one role per project — RBAC with one role per project scales poorly as projects grow.
- [ ] A wildcard admin policy.
- [ ] SCPs per project.
- [x] Attribute-based access control (ABAC) using matching tags on principals and resources.

**Correct rationale:** ABAC uses tags on principals and resources so access is granted when tags match, scaling without per-project policies.

**Docs:**
- [Attribute-based access control](https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction_attribute-based-access-control.html)

---
### aws-scs-c03-218

- **Domain:** 5. Data Protection (D5) — 5.2 Design and implement controls for data at rest
- **Type / difficulty:** scenario / hard

**Stem:** Objects in an S3 bucket must be encrypted with a customer-managed KMS key so the team controls the key policy and rotation. What should they set on the bucket?

- [ ] SSE-S3 with Amazon S3 managed keys.
- [x] SSE-KMS with a customer-managed CMK and enable the bucket default encryption.
- [ ] No default encryption; encrypt on the client — Client-side encryption shifts the burden to applications and does not enforce bucket-level encryption.
- [ ] SSE-C with a key provided on each request.

**Correct rationale:** SSE-KMS with a customer-managed CMK lets the team control the key policy, grant use through IAM, and enable automatic key rotation.

**Docs:**
- [Protecting data with server-side encryption using KMS keys](https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingKMSEncryption.html)

---
### aws-scs-c03-225

- **Domain:** 6. Security Foundations and Governance (D6) — 6.3 Evaluate the compliance of AWS resources
- **Type / difficulty:** scenario / hard

**Stem:** A team must check all accounts for noncompliant S3 buckets and report compliance centrally. What should they deploy across the Organization?

- [ ] Manual reviews each quarter.
- [x] AWS Config conformance packs.
- [ ] A CloudTrail trail only.
- [ ] A security group change.

**Correct rationale:** AWS Config conformance packs run a bundle of rules across accounts and report compliance centrally.

**Docs:**
- [Conformance packs](https://docs.aws.amazon.com/config/latest/developerguide/conformance-packs.html)

---
### aws-scs-c03-229

- **Domain:** 1. Detection (D1) — 1.3 Troubleshoot security monitoring, logging, and alerting solutions
- **Type / difficulty:** scenario / hard

**Stem:** An AWS Config rule is not evaluating new resources in a Region, although the rule exists and the delivery channel is configured. What should the team confirm first?

- [ ] That CloudTrail is enabled for data events.
- [ ] That the S3 bucket has Requester Pays enabled — Requester Pays on the bucket is unrelated.
- [ ] That IAM Access Analyzer is enabled.
- [x] That the AWS Config recorder is enabled and recording the relevant resource types in that Region.

**Correct rationale:** Config only evaluates resources the recorder is configured to record in that Region; if recording is off, rules do not evaluate.

**Docs:**
- [Managing the configuration recorder](https://docs.aws.amazon.com/config/latest/developerguide/manage-config-recorder.html)

---
### aws-scs-c03-230

- **Domain:** 2. Incident Response (D2) — 2.1 Design and test an incident response plan
- **Type / difficulty:** concept / easy

**Stem:** What is the purpose of a tabletop exercise in an incident response program?

- [ ] To deploy production changes that fix a real vulnerability — Tabletop exercises do not deploy production fixes.
- [x] To walk through the incident response plan with stakeholders and validate roles and steps without touching live systems.
- [ ] To delete all logs after an incident.
- [ ] To perform a penetration test against the account.

**Correct rationale:** A tabletop exercise is a discussion-based rehearsal that validates the IR plan, roles, and procedures without affecting live systems.

**Docs:**
- [Tabletop exercises in AWS IR](https://docs.aws.amazon.com/whitepapers/latest/aws-incident-response/run-tabletop-exercises.html)

---
### aws-scs-c03-231

- **Domain:** 2. Incident Response (D2) — 2.2 Respond to security events
- **Type / difficulty:** scenario / hard

**Stem:** A team wants to automatically deactivate an IAM access key when GuardDuty reports it was used by an unauthorized EC2 instance. Which pattern meets this?

- [x] An EventBridge rule on the GuardDuty finding that invokes a Lambda function which calls iam:UpdateAccessKey to deactivate the key.
- [ ] An AWS Config rule that changes the key state.
- [ ] A CloudWatch CPU alarm that deactivates the key — CPU alarms do not indicate unauthorized key use, so it does not meet the stated requirement.
- [ ] Manually reviewing findings each day.

**Correct rationale:** EventBridge on the GuardDuty finding can trigger Lambda to call iam:UpdateAccessKey and deactivate the key automatically.

**Docs:**
- [Automate incident response in AWS](https://docs.aws.amazon.com/whitepapers/latest/aws-incident-response/automate-incident-response.html)

---
### aws-scs-c03-233

- **Domain:** 2. Incident Response (D2) — 2.2 Respond to security events
- **Type / difficulty:** scenario / hard

**Stem:** A compromised EC2 instance must be isolated and snapshotted automatically. Which AWS Systems Manager capability should the team use?

- [ ] Systems Manager Patch Manager.
- [ ] Systems Manager Session Manager.
- [ ] Systems Manager Inventory Manager — Inventory Manager collects metadata, it does not remediate.
- [x] A Systems Manager Automation runbook that changes the instance security group and creates an EBS snapshot.

**Correct rationale:** SSM Automation runbooks run multi-step remediation such as isolating an instance and taking a snapshot.

**Docs:**
- [AWS Systems Manager Automation](https://docs.aws.amazon.com/systems-manager/latest/userguide/systems-manager-automation.html)

---
### aws-scs-c03-234

- **Domain:** 3. Infrastructure Security (D3) — 3.1 Design, implement, and troubleshoot security controls for network edge services
- **Type / difficulty:** scenario / hard

**Stem:** A CloudFront distribution serves an S3 bucket. The team must ensure the bucket content is only reachable through CloudFront, not directly from S3. What should they configure?

- [x] CloudFront origin access control (OAC) with a bucket policy that grants the distribution access, and block public access on the bucket.
- [ ] An S3 bucket policy that allows Principal '*' with a referer condition — A referer condition is easily spoofed and not a security control.
- [ ] A signed URL for every object distributed to end users.
- [ ] An Application Load Balancer in front of the bucket.

**Correct rationale:** OAC signs S3 requests with the distribution's service principal, and a bucket policy grants only the distribution, so direct S3 access is blocked.

**Docs:**
- [Restricting access to Amazon S3 content](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html)

---
### aws-scs-c03-235

- **Domain:** 3. Infrastructure Security (D3) — 3.2 Design, implement, and troubleshoot security controls for compute workloads
- **Type / difficulty:** scenario / hard

**Stem:** A team must scan container images for vulnerabilities when they are pushed to Amazon ECR. Which feature should they enable?

- [ ] A Lambda function that pulls images and runs a manual scanner — A custom Lambda scanner is not native and adds operational overhead.
- [x] Amazon ECR image scanning with enhanced scanning powered by Inspector, on the repository.
- [ ] AWS Config rules for the ECR repository.
- [ ] VPC Flow Logs on the repository.

**Correct rationale:** ECR image scanning with enhanced scanning uses Inspector to scan images on push and on schedule.

**Docs:**
- [Amazon ECR image scanning](https://docs.aws.amazon.com/AmazonECR/latest/userguide/image-scanning.html)

---
### aws-scs-c03-236

- **Domain:** 3. Infrastructure Security (D3) — 3.3 Design and troubleshoot network security controls
- **Type / difficulty:** concept / easy

**Stem:** What is a key difference between a security group and a network ACL?

- [ ] Security groups are stateless; network ACLs are stateful.
- [ ] Both are stateful and apply to a subnet.
- [x] Security groups are stateful and apply to an ENI; network ACLs are stateless and apply to a subnet.
- [ ] Network ACLs apply to an ENI and security groups apply to a subnet — This reverses what each attaches to.

**Correct rationale:** Security groups are stateful (return traffic allowed automatically) and attach to ENIs; NACLs are stateless and apply to subnets.

**Docs:**
- [VPC security](https://docs.aws.amazon.com/vpc/latest/userguide/vpc-security-best-practices.html)

---
### aws-scs-c03-237

- **Domain:** 3. Infrastructure Security (D3) — 3.3 Design and troubleshoot network security controls
- **Type / difficulty:** scenario / hard

**Stem:** A company routes traffic between VPCs through a transit gateway and wants all east-west traffic inspected centrally. Where should they deploy AWS Network Firewall?

- [ ] In every spoke VPC independently, with no central routing — Independent per-VPC firewalls cannot inspect inter-VPC east-west traffic centrally.
- [ ] On the internet gateway of each spoke VPC only.
- [ ] On the CloudFront distribution.
- [x] In a central inspection VPC attached to the transit gateway, with VPC routes directing traffic through the firewall.

**Correct rationale:** A central inspection VPC on the transit gateway lets all inter-VPC traffic pass through Network Firewall for inspection.

**Docs:**
- [AWS Network Firewall architectures](https://docs.aws.amazon.com/network-firewall/latest/developerguide/architectures.html)

---
### aws-scs-c03-238

- **Domain:** 4. Identity and Access Management (D4) — 4.1 Design, implement, and troubleshoot authentication strategies
- **Type / difficulty:** scenario / hard

**Stem:** A mobile app authenticates users with Google and grants them temporary AWS credentials to read objects in S3. Which IAM mechanism should they use?

- [ ] Long-lived IAM access keys embedded in the app.
- [x] AssumeRoleWithWebIdentity with an IAM role that trusts a web identity (OIDC) provider for Google.
- [ ] An IAM user created per app user with a password — IAM users per app user is unmanageable and unsafe.
- [ ] An S3 bucket policy that allows Principal '*'.

**Correct rationale:** AssumeRoleWithWebIdentity exchanges a Google OIDC token for temporary STS credentials scoped to the role.

**Docs:**
- [Web identity federation](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_providers_oidc.html)

---
### aws-scs-c03-239

- **Domain:** 4. Identity and Access Management (D4) — 4.1 Design, implement, and troubleshoot authentication strategies
- **Type / difficulty:** scenario / hard

**Stem:** A company grants a third party cross-account access to an S3 bucket through a role. To prevent the third party from passing that role to an unintended account, what should they require?

- [x] An external ID condition in the trust policy.
- [ ] A wildcard Principal '*' in the trust policy.
- [ ] An inline admin policy on the role.
- [ ] Disabling CloudTrail in the third party's account.

**Correct rationale:** An external ID in the role trust policy ensures the third party must present it, mitigating the confused-deputy problem in cross-account access.

**Docs:**
- [The confused deputy problem](https://docs.aws.amazon.com/IAM/latest/UserGuide/confused-deputy.html)

---
### aws-scs-c03-240

- **Domain:** 4. Identity and Access Management (D4) — 4.2 Design, implement, and troubleshoot authorization strategies
- **Type / difficulty:** concept / easy

**Stem:** Which IAM condition key enforces that an API call was made with multi-factor authentication?

- [ ] aws:SourceIp.
- [ ] aws:RequestedRegion, which limits the AWS Region of the call.
- [x] aws:MultiFactorAuthPresent set to true in the policy condition.
- [ ] s3:prefix.

**Correct rationale:** aws:MultiFactorAuthPresent checks whether MFA was used for the request.

**Docs:**
- [IAM condition keys](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_condition-keys.html)

---
### aws-scs-c03-241

- **Domain:** 4. Identity and Access Management (D4) — 4.2 Design, implement, and troubleshoot authorization strategies
- **Type / difficulty:** scenario / hard

**Stem:** A team wants a starting policy that grants only the permissions a service role actually used. Which IAM Access Analyzer feature generates this?

- [ ] IAM Access Analyzer unused access analysis, which finds unused permissions only — Unused access analysis finds permissions to remove, it does not generate a full policy.
- [ ] AWS Config rules, which evaluate configuration compliance.
- [ ] AWS Trusted Advisor cost checks.
- [x] IAM Access Analyzer policy generation, which analyzes CloudTrail logs to build a fine-grained policy based on actual actions used.

**Correct rationale:** Policy generation analyzes CloudTrail to produce a least-privilege policy reflecting actual usage.

**Docs:**
- [IAM Access Analyzer policy generation](https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-policy-generation.html)

---
### aws-scs-c03-242

- **Domain:** 4. Identity and Access Management (D4) — 4.2 Design, implement, and troubleshoot authorization strategies
- **Type / difficulty:** concept / easy

**Stem:** Which IAM condition key prevents a role from being passed to an unintended downstream service, mitigating the confused-deputy problem?

- [x] iam:PassedToService, used in a role or resource policy condition.
- [ ] aws:MultiFactorAuthPresent — MFA condition checks authentication, not pass-to-service.
- [ ] aws:SourceIp.
- [ ] s3:x-amz-acl.

**Correct rationale:** iam:PassedToService limits which service a role may be passed to, mitigating confused deputy.

**Docs:**
- [Confused deputy prevention](https://docs.aws.amazon.com/IAM/latest/UserGuide/confused-deputy.html)

---
### aws-scs-c03-243

- **Domain:** 5. Data Protection (D5) — 5.1 Design and implement controls for data in transit
- **Type / difficulty:** scenario / hard

**Stem:** An S3 bucket must refuse any request that is not over HTTPS. Which bucket policy condition enforces this?

- [ ] A bucket policy that allows Principal '*' over HTTP — Allowing '*' over HTTP is the opposite of enforcement.
- [x] A deny statement with condition aws:SecureTransport set to false (Bool false).
- [ ] Enabling S3 Transfer Acceleration.
- [ ] A CloudFront cache behavior that allows HTTP.

**Correct rationale:** aws:SecureTransport false in a Deny rejects non-HTTPS (HTTP) requests to the bucket.

**Docs:**
- [Restricting access with bucket policies](https://docs.aws.amazon.com/AmazonS3/latest/userguide/add-bucket-policy-restrict-secure-transport.html)

---
### aws-scs-c03-244

- **Domain:** 5. Data Protection (D5) — 5.2 Design and implement controls for data at rest
- **Type / difficulty:** scenario / medium

**Stem:** A company wants to enable encryption at rest on an existing Amazon RDS DB instance that was created unencrypted. What must they do?

- [ ] Modify the running instance to enable encryption in place.
- [ ] Enable EBS encryption by default and restart the instance.
- [x] Take a snapshot, copy the snapshot with encryption enabled, and restore a new encrypted instance from it, then cut over.
- [ ] Add a KMS key policy and the running instance will encrypt automatically — A key policy does not retroactively encrypt a running instance.

**Correct rationale:** RDS cannot enable encryption on an existing unencrypted instance; you snapshot, copy-with-encryption, and restore.

**Docs:**
- [Encrypting Amazon RDS resources](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Overview.Encryption.html)

---
### aws-scs-c03-245

- **Domain:** 5. Data Protection (D5) — 5.3 Design and implement controls to protect confidential data, credentials, secrets, and cryptographic key materials
- **Type / difficulty:** concept / easy

**Stem:** A customer-managed KMS key must rotate its backing material automatically each year. Which option enables automatic key rotation?

- [ ] Create a new alias each year manually.
- [ ] Delete and recreate the key each year.
- [ ] Store the key material in Secrets Manager.
- [x] Enable automatic key rotation on the CMK.

**Correct rationale:** Customer-managed keys support automatic annual rotation; AWS managed keys rotate on an AWS schedule the customer cannot control.

**Docs:**
- [Rotating KMS keys](https://docs.aws.amazon.com/kms/latest/developerguide/rotate-keys.html)

---
### aws-scs-c03-247

- **Domain:** 6. Security Foundations and Governance (D6) — 6.1 Develop a strategy to centrally deploy and manage AWS accounts
- **Type / difficulty:** scenario / medium

**Stem:** A security team wants to prevent any account in the Organization from leaving the organization or disabling CloudTrail. Which mechanism should they apply at the org level?

- [x] A service control policy (SCP) with Deny on organizations:LeaveOrganization and cloudtrail:StopLogging/DeleteTrail.
- [ ] An IAM user policy in each member account.
- [ ] A bucket policy on the CloudTrail bucket only — A bucket policy only affects the bucket, not leave-org or trail deletion.
- [ ] A CloudWatch alarm.

**Correct rationale:** An SCP enforced at the org root or OU denies these actions even for account administrators.

**Docs:**
- [Service control policies](https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps.html)

---
### aws-scs-c03-248

- **Domain:** 6. Security Foundations and Governance (D6) — 6.2 Implement a secure and consistent deployment strategy for cloud resources
- **Type / difficulty:** concept / easy

**Stem:** Which AWS CloudFormation feature detects configuration drift between a stack and its actual deployed resources?

- [ ] CloudFormation StackSets, which deploy across accounts — StackSets deploy, they do not detect drift.
- [ ] CloudTrail log file integrity validation.
- [x] CloudFormation drift detection, which compares the stack template to live resources and reports drift.
- [ ] AWS Config conformance packs.

**Correct rationale:** Drift detection compares the stack's expected configuration with the actual resources and reports differences.

**Docs:**
- [Detecting unmanaged configuration changes](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift.html)

---
### aws-scs-c03-250

- **Domain:** 6. Security Foundations and Governance (D6) — 6.3 Evaluate the compliance of AWS resources
- **Type / difficulty:** scenario / medium

**Stem:** A team wants to continuously check all accounts against the CIS AWS Foundations Benchmark and see results in one place. What should they enable?

- [ ] AWS Artifact reports downloaded monthly.
- [x] AWS Security Hub with the CIS Benchmark standard.
- [ ] A CloudTrail trail with SNS notifications.
- [ ] Amazon Inspector network reachability only.

**Correct rationale:** Security Hub runs the CIS AWS Foundations Benchmark as a standard and aggregates compliance across accounts.

**Docs:**
- [Security Hub CIS standard](https://docs.aws.amazon.com/security-hub/latest/userguide/securityhub-standards-cis.html)

---
### aws-scs-c03-251

- **Domain:** 1. Detection (D1) — 1.1 Design and implement monitoring and alerting solutions for an AWS account or organization
- **Type / difficulty:** scenario / medium

**Stem:** A team must be alerted whenever an S3 bucket becomes publicly readable. Which approach detects this continuously?

- [x] An AWS Config managed rule (s3-bucket-public-read-prohibited) that reports noncompliance and can drive a Security Hub or EventBridge alert.
- [ ] A one-time CLI check of bucket ACLs.
- [ ] A CloudTrail trail that records PutBucketPolicy calls — CloudTrail records the API call but does not evaluate the resulting public state.
- [ ] An IAM policy attached to the bucket owner.

**Correct rationale:** A Config managed rule continuously evaluates bucket public-read state and reports noncompliance that can drive alerts.

**Docs:**
- [AWS Config managed rules](https://docs.aws.amazon.com/config/latest/developerguide/managed-rules-by-aws-config.html)

---
### aws-scs-c03-254

- **Domain:** 1. Detection (D1) — 1.2 Design and implement logging solutions
- **Type / difficulty:** scenario / medium

**Stem:** A company wants all member accounts to stream application logs to a central logging account. Which CloudWatch Logs feature enables cross-account delivery?

- [ ] A single CloudTrail organization trail.
- [ ] An S3 bucket with a bucket policy.
- [ ] Amazon Kinesis Data Firehose with no destination configured — Firehose needs a configured destination, not a bare stream.
- [x] CloudWatch Logs destinations with a subscription filter in each member account that delivers to the central account.

**Correct rationale:** A CloudWatch Logs destination in the central account, with subscription filters in member accounts, streams logs cross-account.

**Docs:**
- [Cross-account log data sharing](https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CrossAccountSubscriptions.html)

---
### aws-scs-c03-255

- **Domain:** 1. Detection (D1) — 1.3 Troubleshoot security monitoring, logging, and alerting solutions
- **Type / difficulty:** scenario / easy

**Stem:** GuardDuty findings are missing for a workload in a Region the team recently adopted; no detector is listed there. What is the cause?

- [x] GuardDuty is not enabled in that Region; a detector must be created there.
- [ ] GuardDuty is global and needs no per-Region setup — GuardDuty is regional, not global.
- [ ] The CloudTrail trail is in the wrong bucket.
- [ ] IAM is denying GuardDuty.

**Correct rationale:** GuardDuty is regional; each Region used needs its own detector enabled.

**Docs:**
- [Setting up GuardDuty](https://docs.aws.amazon.com/guardduty/latest/ug/guardduty-setting-up.html)

---
### aws-scs-c03-256

- **Domain:** 1. Detection (D1) — 1.3 Troubleshoot security monitoring, logging, and alerting solutions
- **Type / difficulty:** scenario / medium

**Stem:** A CloudWatch Logs metric filter was added but the alarm never fires, even when the pattern appears in logs. What should the team check?

- [ ] That the S3 bucket has versioning enabled.
- [x] That the metric filter pattern matches the log format.
- [ ] That the EC2 instance has an Elastic IP.
- [ ] That Route 53 is using a private hosted zone.

**Correct rationale:** Metric filters must match the exact log event structure, and the alarm must reference the same metric namespace and name.

**Docs:**
- [Creating metric filters](https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/MonitoringLogData.html)

---
### aws-scs-c03-257

- **Domain:** 1. Detection (D1) — 1.1 Design and implement monitoring and alerting solutions for an AWS account or organization
- **Type / difficulty:** concept / easy

**Stem:** Which AWS service provides prebuilt rules to continuously evaluate resource configuration against best practices?

- [ ] AWS CloudTrail, which logs API calls.
- [ ] Amazon Macie.
- [x] AWS Config managed rules.
- [ ] AWS Shield.

**Correct rationale:** AWS Config managed rules evaluate resource configuration continuously for compliance.

**Docs:**
- [AWS Config managed rules](https://docs.aws.amazon.com/config/latest/developerguide/managed-rules-by-aws-config.html)

---
### aws-scs-c03-258

- **Domain:** 1. Detection (D1) — 1.2 Design and implement logging solutions
- **Type / difficulty:** concept / easy

**Stem:** A team must encrypt CloudTrail log files at rest with a customer-managed key. Where should they configure this?

- [ ] Only on the S3 bucket default encryption.
- [ ] Re-encrypt each log object after delivery manually — Re-encrypting after delivery is impractical and not the trail setting.
- [ ] On the IAM user that writes logs.
- [x] On the CloudTrail trail, by specifying an SSE-KMS customer-managed key.

**Correct rationale:** CloudTrail supports specifying an SSE-KMS key on the trail to encrypt log files at rest.

**Docs:**
- [Encrypting CloudTrail log files with KMS](https://docs.aws.amazon.com/awscloudtrail/latest/userguide/encrypting-cloudtrail-log-files-with-aws-kms.html)

---
### aws-scs-c03-259

- **Domain:** 1. Detection (D1) — 1.3 Troubleshoot security monitoring, logging, and alerting solutions
- **Type / difficulty:** scenario / medium

**Stem:** Security Hub findings from member accounts are not appearing in the central administrator account's view. What is the most likely cause?

- [x] The member accounts are not Security Hub members.
- [ ] CloudTrail is disabled in the members.
- [ ] The management account is not the billing payer.
- [ ] GuardDuty is not enabled.

**Correct rationale:** Security Hub requires member accounts to be invited and linked, and the service enabled in each Region of interest.

**Docs:**
- [Managing Security Hub members](https://docs.aws.amazon.com/security-hub/latest/userguide/securityhub-manage-members.html)

---
### aws-scs-c03-260

- **Domain:** 2. Incident Response (D2) — 2.1 Design and test an incident response plan
- **Type / difficulty:** scenario / medium

**Stem:** Which sequence of incident response phases is correct?

- [ ] Recovery, eradication, containment, detection — Recovery before containment is out of order.
- [x] Preparation, detection and analysis, containment, eradication, recovery, post-incident activity.
- [ ] Containment, preparation, recovery, detection.
- [ ] Detection, recovery, eradication, preparation.

**Correct rationale:** The NIST/AWS IR lifecycle proceeds from preparation through detection, containment, eradication, recovery, and post-incident.

**Docs:**
- [AWS incident response process](https://docs.aws.amazon.com/whitepapers/latest/aws-incident-response/incident-response-process.html)

---
### aws-scs-c03-262

- **Domain:** 2. Incident Response (D2) — 2.2 Respond to security events
- **Type / difficulty:** scenario / medium

**Stem:** GuardDuty reports UnauthorizedAccess:IAM/InstanceCredentialExfiltration, with the instance role credentials used from an external IP. What should the team do first?

- [ ] Delete the VPC.
- [ ] Restart the instance to rotate the role — Restarting the instance does not revoke active STS credentials immediately.
- [ ] Add more S3 buckets.
- [x] Block the external IP at the egress (security group or Network Firewall) and revoke the instance role credentials.

**Correct rationale:** Containment blocks the exfiltration path and revokes the credentials being abused externally.

**Docs:**
- [GuardDuty IAM finding types](https://docs.aws.amazon.com/guardduty/latest/ug/guardduty_finding-types-iam.html)

---
### aws-scs-c03-263

- **Domain:** 2. Incident Response (D2) — 2.2 Respond to security events
- **Type / difficulty:** scenario / medium

**Stem:** Amazon Inspector finds a vulnerable package on several EC2 instances. Which remediation applies patches at scale?

- [x] AWS Systems Manager Patch Manager.
- [ ] Manually SSH to each instance.
- [ ] Delete the instances.
- [ ] Disable Inspector.

**Correct rationale:** Patch Manager applies patches across many instances on a maintenance window schedule.

**Docs:**
- [AWS Systems Manager Patch Manager](https://docs.aws.amazon.com/systems-manager/latest/userguide/systems-manager-patch.html)

---
### aws-scs-c03-265

- **Domain:** 2. Incident Response (D2) — 2.2 Respond to security events
- **Type / difficulty:** scenario / medium

**Stem:** A compromised EC2 instance must be preserved for forensic analysis. What should the team do before isolating it?

- [ ] Terminate the instance immediately.
- [ ] Reboot the instance to clear memory.
- [x] Create EBS snapshots of all attached volumes (and memory capture if needed), tag them for forensics, then isolate the instance.
- [ ] Detach all EBS volumes and delete the instance — Detaching and deleting destroys evidence, so it does not meet the stated requirement.

**Correct rationale:** Snapshotting volumes preserves disk evidence before isolation; memory capture may also be needed.

**Docs:**
- [Forensic investigation environment](https://docs.aws.amazon.com/whitepapers/latest/aws-incident-response/forensic-investigation-environment.html)

---
### aws-scs-c03-267

- **Domain:** 3. Infrastructure Security (D3) — 3.1 Design, implement, and troubleshoot security controls for network edge services
- **Type / difficulty:** concept / easy

**Stem:** Which statement about AWS Shield Standard is correct?

- [x] Shield Standard is enabled by default at no extra cost and protects against most common L3/L4 DDoS attacks.
- [ ] Shield Standard requires a subscription fee.
- [ ] Shield Standard includes the DDoS Response Team.
- [ ] Shield Standard inspects application-layer requests — Application-layer inspection is WAF, not Shield Standard.

**Correct rationale:** Shield Standard is automatic and free, protecting against most network and transport layer DDoS.

**Docs:**
- [AWS Shield](https://docs.aws.amazon.com/waf/latest/developerguide/ddos-overview.html)

---
### aws-scs-c03-269

- **Domain:** 3. Infrastructure Security (D3) — 3.1 Design, implement, and troubleshoot security controls for network edge services
- **Type / difficulty:** scenario / medium

**Stem:** A public REST API in API Gateway is being abused by high request rates. Which built-in feature limits request rates per client?

- [ ] An EC2 security group.
- [ ] A network ACL on the API — NACLs apply to subnets, not API Gateway.
- [x] API Gateway usage plans with API keys and throttling rate limits.
- [ ] S3 bucket versioning.

**Correct rationale:** Usage plans with API keys enforce throttling and quota limits per client on API Gateway.

**Docs:**
- [API Gateway throttling](https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-request-throttling.html)

---
### aws-scs-c03-270

- **Domain:** 3. Infrastructure Security (D3) — 3.2 Design, implement, and troubleshoot security controls for compute workloads
- **Type / difficulty:** scenario / medium

**Stem:** An application running on EC2 needs to read from an S3 bucket. Which secure approach avoids long-lived credentials?

- [ ] Embed an IAM access key in the application config — Embedding access keys in config is risky if compromised.
- [ ] Share the root account access key.
- [ ] Use HTTP basic auth.
- [x] Attach an IAM instance profile (role) to the EC2 instance and grant the role access to the bucket.

**Correct rationale:** An instance profile provides temporary STS credentials to the instance metadata, with no long-lived keys.

**Docs:**
- [IAM roles for Amazon EC2](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/iam-roles-for-amazon-ec2.html)

---
### aws-scs-c03-271

- **Domain:** 3. Infrastructure Security (D3) — 3.2 Design, implement, and troubleshoot security controls for compute workloads
- **Type / difficulty:** concept / easy

**Stem:** How can a pod in Amazon EKS get AWS permissions scoped to just that service account, without the node role?

- [x] IAM Roles for Service Accounts (IRSA), which associates an IAM role with a Kubernetes service account.
- [ ] Attach the EKS node IAM role to the pod — The node role is shared by all pods on the node, not scoped.
- [ ] Use an access key in a ConfigMap.
- [ ] Disable IRSA and share the node role.

**Correct rationale:** IRSA binds an IAM role to a service account via OIDC, scoping permissions per pod.

**Docs:**
- [IAM roles for service accounts](https://docs.aws.amazon.com/eks/latest/userguide/iam-roles-for-service-accounts.html)

---
### aws-scs-c03-272

- **Domain:** 3. Infrastructure Security (D3) — 3.2 Design, implement, and troubleshoot security controls for compute workloads
- **Type / difficulty:** scenario / medium

**Stem:** A Lambda function must be invokable only by a specific API Gateway REST API. What should the team use?

- [ ] An IAM user with admin access.
- [x] A Lambda resource-based policy that grants lambda:InvokeFunction to the API Gateway service principal for that API.
- [ ] A bucket policy on the Lambda package — Lambda has no bucket policy, so it does not meet the stated requirement.
- [ ] Disabling the function URL.

**Correct rationale:** A Lambda resource-based policy can restrict invocation to the API Gateway invoking it.

**Docs:**
- [Lambda resource-based policies](https://docs.aws.amazon.com/lambda/latest/dg/access-control-resource-based.html)

---
### aws-scs-c03-274

- **Domain:** 3. Infrastructure Security (D3) — 3.3 Design and troubleshoot network security controls
- **Type / difficulty:** scenario / medium

**Stem:** A team must block a known list of malicious source IP ranges at the subnet boundary. Which control applies?

- [ ] A security group, which is stateful and allow-only — Security groups are allow-only and cannot specify deny rules.
- [ ] An IAM policy.
- [ ] A CloudWatch alarm.
- [x] A network ACL with deny rules for those CIDR ranges, evaluated by rule number lowest first.

**Correct rationale:** NACLs are stateless and support explicit deny rules by CIDR at the subnet boundary.

**Docs:**
- [Network ACLs](https://docs.aws.amazon.com/vpc/latest/userguide/vpc-network-acls.html)

---
### aws-scs-c03-276

- **Domain:** 4. Identity and Access Management (D4) — 4.1 Design, implement, and troubleshoot authentication strategies
- **Type / difficulty:** concept / easy

**Stem:** Why are IAM roles preferred over IAM users for workloads needing AWS access?

- [ ] Roles cannot be assumed across accounts.
- [x] Roles provide short-lived credentials via STS.
- [ ] Users are stateless.
- [ ] Roles require a password.

**Correct rationale:** Roles use STS to issue temporary credentials, which rotate automatically and reduce key exposure.

**Docs:**
- [IAM roles](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html)

---
### aws-scs-c03-278

- **Domain:** 4. Identity and Access Management (D4) — 4.1 Design, implement, and troubleshoot authentication strategies
- **Type / difficulty:** concept / easy

**Stem:** Which best practice reduces the risk of compromised credentials for IAM users and the root account?

- [ ] Share root access keys among admins — Sharing root keys is unsafe, so it does not meet the stated requirement.
- [ ] Use one IAM user for the whole team.
- [ ] Disable CloudTrail to hide activity.
- [x] Enable MFA on the root account and all IAM users with console or privileged access.

**Correct rationale:** MFA adds a second factor, blocking most credential-only compromises.

**Docs:**
- [Using MFA in AWS](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_mfa.html)

---
### aws-scs-c03-279

- **Domain:** 4. Identity and Access Management (D4) — 4.1 Design, implement, and troubleshoot authentication strategies
- **Type / difficulty:** scenario / medium

**Stem:** An administrator assumes a role but needs to further restrict the session to read-only for a specific task. How can they scope the session?

- [x] Pass a session policy and a permissions boundary when calling AssumeRole, which intersect with the role's policies.
- [ ] Add an inline admin policy to the role permanently — Permanently editing the role changes it for everyone.
- [ ] Delete the role's existing policies.
- [ ] Disable STS.

**Correct rationale:** Session policies and session boundaries further restrict the temporary credentials for that session only.

**Docs:**
- [IAM policies](https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies.html)

---
### aws-scs-c03-280

- **Domain:** 4. Identity and Access Management (D4) — 4.2 Design, implement, and troubleshoot authorization strategies
- **Type / difficulty:** scenario / medium

**Stem:** An OU has the AWS managed FullAWSAccess SCP removed. What is the effect on member accounts in that OU?

- [ ] Nothing changes; FullAWSAccess is decorative.
- [x] All permissions are denied unless an SCP allows them.
- [ ] Members gain more permissions.
- [ ] Only the management account is affected.

**Correct rationale:** Removing the default allow SCP leaves no allow at that OU, so member account permissions are filtered to none unless another SCP permits them.

**Docs:**
- [SCP inheritance](https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps.html)

---
### aws-scs-c03-281

- **Domain:** 4. Identity and Access Management (D4) — 4.2 Design, implement, and troubleshoot authorization strategies
- **Type / difficulty:** concept / easy

**Stem:** What distinguishes a resource-based policy from an identity-based policy?

- [ ] Both are attached to users.
- [ ] Resource policies grant API access to EC2 — Resource policies do not grant EC2 API access, so it does not meet the stated requirement.
- [x] A resource-based policy is attached to the resource (such as an S3 bucket) and specifies who can access it; an identity-based policy is attached to a principal.
- [ ] Identity policies are attached to buckets.

**Correct rationale:** Resource-based policies are evaluated on the resource and can grant cross-account access; identity policies are attached to IAM principals.

**Docs:**
- [Identity-based vs resource-based policies](https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_identity-vs-resource.html)

---
### aws-scs-c03-282

- **Domain:** 4. Identity and Access Management (D4) — 4.2 Design, implement, and troubleshoot authorization strategies
- **Type / difficulty:** scenario / medium

**Stem:** Account A's IAM role must read objects in account B's S3 bucket. What is required for this to work?

- [ ] Only the role's identity policy; the bucket policy is irrelevant — The identity policy alone cannot grant cross-account access to another account's bucket.
- [ ] Only the bucket policy; the role needs no permission.
- [ ] An SCP denying S3 in account B.
- [x] Account B's bucket policy must allow the role in account A, and the role's identity policy must allow s3:GetObject on the bucket.

**Correct rationale:** Cross-account access needs both the resource policy (bucket) to grant the role and the identity policy to grant the role access.

**Docs:**
- [Cross-account access](https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies-account.html)

---
### aws-scs-c03-283

- **Domain:** 4. Identity and Access Management (D4) — 4.2 Design, implement, and troubleshoot authorization strategies
- **Type / difficulty:** concept / easy

**Stem:** A team must preview the effective permissions of an IAM principal by evaluating all its attached policies before applying changes. Which AWS tool does this?

- [ ] AWS Config, which records configuration changes.
- [ ] CloudTrail, which logs API calls after they happen.
- [ ] AWS Trusted Advisor, which gives best-practice checks.
- [x] The IAM Policy Simulator, which evaluates policies on a principal.

**Correct rationale:** The IAM Policy Simulator evaluates the combined effect of policies on a principal before changes are applied.

**Docs:**
- [Testing IAM policies](https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_testing.html)

---
### aws-scs-c03-284

- **Domain:** 4. Identity and Access Management (D4) — 4.2 Design, implement, and troubleshoot authorization strategies
- **Type / difficulty:** scenario / medium

**Stem:** A parent OU has an SCP that denies a set of services. A child OU under it has an SCP that permits one of those services. What is the effective result in a member account under the child OU?

- [ ] The child OU's allow overrides the parent's deny — A child allow cannot override a parent deny in SCPs.
- [x] The denied service remains denied, because a Deny at a parent OU cannot be overridden by an Allow SCP at a child OU.
- [ ] The parent SCP is ignored.
- [ ] Both SCPs merge additively as plain allows.

**Correct rationale:** SCPs are a maximum-permissions filter; a Deny at any level in the hierarchy cannot be overridden by an Allow lower down.

**Docs:**
- [SCP inheritance](https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps.html)

---
### aws-scs-c03-287

- **Domain:** 5. Data Protection (D5) — 5.1 Design and implement controls for data in transit
- **Type / difficulty:** scenario / medium

**Stem:** A B2B partner must present a client certificate to call an API Gateway endpoint. Which feature enforces mutual TLS?

- [x] API Gateway mutual TLS.
- [ ] An API key only.
- [ ] A usage plan with throttling.
- [ ] An IAM policy on the API.

**Correct rationale:** API Gateway mTLS validates client certificates against a truststore uploaded to a custom domain.

**Docs:**
- [API Gateway mutual TLS](https://docs.aws.amazon.com/apigateway/latest/developerguide/set-up-mutual-tls.html)

---
### aws-scs-c03-289

- **Domain:** 5. Data Protection (D5) — 5.2 Design and implement controls for data at rest
- **Type / difficulty:** scenario / medium

**Stem:** A regulated workload requires immutable, write-once-read-many retention of audit logs in S3. Which feature enforces this?

- [ ] S3 versioning with MFA delete only.
- [ ] A bucket policy denying s3:DeleteObject — A bucket policy can be changed by an admin, so it is not immutable.
- [x] S3 Object Lock with compliance mode for the retention period.
- [ ] S3 lifecycle transition to Glacier.

**Correct rationale:** Object Lock in compliance mode prevents deletion (even by the root account) for the retention period, providing WORM.

**Docs:**
- [S3 Object Lock](https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lock.html)

---
### aws-scs-c03-290

- **Domain:** 5. Data Protection (D5) — 5.3 Design and implement controls to protect confidential data, credentials, secrets, and cryptographic key materials
- **Type / difficulty:** scenario / medium

**Stem:** Account B must decrypt objects encrypted with a KMS key in account A. What must account A do?

- [ ] Share the key material with account B over email — Sharing key material over email is unsafe and impossible with KMS.
- [ ] Only grant B's IAM role s3:GetObject.
- [ ] Disable the key policy.
- [x] Add account B to the KMS key policy allowing kms:Decrypt, and ensure the bucket policy allows B's principals.

**Correct rationale:** Cross-account KMS use requires the key policy to permit account B, plus the S3 bucket policy to allow B's principals.

**Docs:**
- [KMS key policies](https://docs.aws.amazon.com/kms/latest/developerguide/key-policies.html)

---
### aws-scs-c03-292

- **Domain:** 5. Data Protection (D5) — 5.2 Design and implement controls for data at rest
- **Type / difficulty:** concept / easy

**Stem:** Which S3 feature automatically encrypts every new object uploaded to a bucket without changing application code?

- [ ] Client-side encryption per upload — Client-side encryption requires application changes per upload.
- [x] S3 bucket default encryption (SSE-S3 or SSE-KMS).
- [ ] S3 Transfer Acceleration.
- [ ] S3 lifecycle rules.

**Correct rationale:** Bucket default encryption applies server-side encryption to all new objects automatically.

**Docs:**
- [S3 default encryption](https://docs.aws.amazon.com/AmazonS3/latest/userguide/ServerSideEncryption.html)

---
### aws-scs-c03-293

- **Domain:** 5. Data Protection (D5) — 5.3 Design and implement controls to protect confidential data, credentials, secrets, and cryptographic key materials
- **Type / difficulty:** scenario / medium

**Stem:** A team must let a specific application decrypt with a KMS key without adding it to the key policy permanently. Which KMS feature grants temporary, revocable access?

- [ ] Editing the key policy to allow Principal '*' — Allowing '*' in the key policy is over-broad and permanent.
- [ ] Deleting the key policy.
- [x] A KMS grant to the application's IAM role for the Decrypt operation.
- [ ] Rotating the key material.

**Correct rationale:** A grant delegates a subset of permissions to a grantee principal and can be retired or revoked.

**Docs:**
- [KMS grants](https://docs.aws.amazon.com/kms/latest/developerguide/grants.html)

---
### aws-scs-c03-294

- **Domain:** 5. Data Protection (D5) — 5.2 Design and implement controls for data at rest
- **Type / difficulty:** scenario / medium

**Stem:** A team has an unencrypted EBS snapshot and needs an encrypted copy. What should they do?

- [ ] Modify the snapshot in place to enable encryption — Snapshots cannot be encrypted in place.
- [ ] Delete and recreate the volume.
- [ ] Attach the snapshot encrypted.
- [x] Copy the snapshot with encryption enabled, specifying a KMS key.

**Correct rationale:** Copying a snapshot with encryption enabled creates a new encrypted snapshot; the original stays unencrypted.

**Docs:**
- [Amazon EBS encryption](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EBSEncryption.html)

---
### aws-scs-c03-296

- **Domain:** 6. Security Foundations and Governance (D6) — 6.1 Develop a strategy to centrally deploy and manage AWS accounts
- **Type / difficulty:** concept / easy

**Stem:** For a secure multi-account design, where should security and log data be separated?

- [ ] All in the management account.
- [ ] All in one shared workload account, which mixes detective services and immutable logs in one place.
- [ ] Only in the payer account.
- [x] In dedicated accounts: a log archive account for immutable logs and a security tooling account for detective services.

**Correct rationale:** Best practice separates logs and security tooling into dedicated accounts to limit access and blast radius.

**Docs:**
- [Organizing your AWS environment](https://docs.aws.amazon.com/whitepapers/latest/organizing-your-aws-environment/organizing-your-aws-environment.html)

---
### aws-scs-c03-297

- **Domain:** 6. Security Foundations and Governance (D6) — 6.2 Implement a secure and consistent deployment strategy for cloud resources
- **Type / difficulty:** scenario / medium

**Stem:** A CI/CD pipeline creates IAM roles for new services. To cap the maximum permissions the pipeline can grant, what should they enforce?

- [ ] Give the pipeline an admin role with no limits — An admin pipeline role has no cap, so it does not meet the stated requirement.
- [x] Attach a permissions boundary to every role the pipeline creates and grant the pipeline a scoped IAM role.
- [ ] Let developers set policies freely.
- [ ] Disable IAM in the pipeline account.

**Correct rationale:** Permissions boundaries cap the effective permissions of created roles regardless of their identity policies.

**Docs:**
- [Permissions boundaries](https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html)

---
### aws-scs-c03-299

- **Domain:** 6. Security Foundations and Governance (D6) — 6.3 Evaluate the compliance of AWS resources
- **Type / difficulty:** scenario / medium

**Stem:** A compliance officer must collect evidence that controls in a framework are being met across AWS accounts. Which AWS service automates this?

- [ ] AWS Artifact reports, which are static documents about AWS — Artifact provides AWS-side compliance reports, not your control evidence.
- [ ] Amazon Macie.
- [ ] AWS Shield.
- [x] AWS Audit Manager, by running an assessment against a selected framework that maps controls to evidence sources.

**Correct rationale:** Audit Manager assessments collect evidence for controls mapped to AWS services over a period.

**Docs:**
- [AWS Audit Manager assessments](https://docs.aws.amazon.com/auditmanager/latest/userguide/assessments.html)

---
### aws-scs-c03-300

- **Domain:** 6. Security Foundations and Governance (D6) — 6.3 Evaluate the compliance of AWS resources
- **Type / difficulty:** concept / easy

**Stem:** Which AWS tool helps a team review their workload against security best practices across pillars?

- [ ] AWS Budgets.
- [ ] Amazon Inspector only.
- [ ] AWS Pricing Calculator.
- [x] The Well-Architected Tool.

**Correct rationale:** The Well-Architected Tool lets teams review workloads against the six pillars including security.

**Docs:**
- [AWS Well-Architected Tool](https://docs.aws.amazon.com/wellarchitected/latest/userguide/wellarchitected-tool.html)
