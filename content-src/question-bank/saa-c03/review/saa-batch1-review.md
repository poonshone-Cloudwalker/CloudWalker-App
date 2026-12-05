# SAA-C03 batch 1 review (Domain 1)

All drafts (`origin: generated-practice`, `reviewStatus: draft`). Bold = correct answer.

## aws-saa-c03-201 · Skill 1.1.1 · concept · easy
Under the AWS shared responsibility model, who patches the guest operating system on an Amazon EC2 instance?

- **A. The customer, who manages the guest OS and its applications**
- B. AWS, which patches every operating system that runs on its hosts  
  _Why not:_ AWS manages the host OS and virtualization layer, not the guest OS.
- C. AWS for Linux instances and the customer for Windows instances  
  _Why not:_ The split doesn't depend on the OS family.
- D. Nobody, because EC2 instances receive no operating system patches  
  _Why not:_ Guest operating systems do need patching.

**Why:** AWS patches the infrastructure; customers patch their guest OS and applications. EC2 is infrastructure as a service.

Docs: [Shared Responsibility Model - Amazon Web Services (AWS)](https://aws.amazon.com/compliance/shared-responsibility-model/)

## aws-saa-c03-202 · Skill 1.1.1 · concept · hard
A team moves a database from EC2 to Amazon RDS. Which task stays with the team under the shared responsibility model?

- A. Patching the database host's operating system each month  
  _Why not:_ AWS manages the OS for RDS.
- **B. Controlling which sources can connect, through security groups**
- C. Replacing failed disks in the hardware that runs the database  
  _Why not:_ Hardware is always AWS's job.
- D. Installing database engine minor versions on the host by hand  
  _Why not:_ RDS applies engine versions; the customer only chooses when.

**Why:** With RDS, AWS manages the host and the engine software, but the customer still controls network access with security groups and manages database users.

Docs: [Shared Responsibility Model - Amazon Web Services (AWS)](https://aws.amazon.com/compliance/shared-responsibility-model/), [Security in Amazon RDS - Amazon Relational Database Service](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/UsingWithRDS.html)

## aws-saa-c03-203 · Skill 1.1.1 · concept · hard
A company keeps its AWS account's root user locked away. Which task can only be done by signing in as the root user of a standalone account?

- A. Creating a new IAM user with administrator permissions  
  _Why not:_ An IAM administrator can create users.
- B. Launching an EC2 instance in a Region not used before  
  _Why not:_ Any principal with EC2 permissions can do this.
- **C. Closing the standalone AWS account for good**
- D. Creating an IAM role that a Lambda function can assume  
  _Why not:_ An IAM principal with IAM permissions can create roles.

**Why:** Closing a standalone account (one not in AWS Organizations) needs root user credentials. The other tasks can be done by IAM principals with permissions.

Docs: [Tasks that require root user credentials - AWS Identity and Access Management](https://docs.aws.amazon.com/IAM/latest/UserGuide/root-user-tasks.html)

## aws-saa-c03-204 · Skill 1.1.2 · concept · hard
An admin wants an S3 bucket policy that grants access to an IAM group named Analysts. Why won't this work as written?

- A. Bucket policies can only name AWS services as principals  
  _Why not:_ Bucket policies can name users, roles and accounts too.
- B. Groups can only be named in policies inside AWS Organizations  
  _Why not:_ Organizations doesn't change this rule.
- C. Bucket policies can only grant access to the bucket's own account  
  _Why not:_ Bucket policies can grant cross-account access.
- **D. A user group can't be the principal in a resource-based policy**

**Why:** A user group can't be a principal in a policy because groups relate to permissions, not authentication. Grant access through a role or the group's own identity policy instead.

Docs: [IAM JSON policy elements: Principal - AWS Identity and Access Management](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_principal.html)

## aws-saa-c03-205 · Skill 1.1.2 · concept · easy
A user's identity policy allows s3:DeleteObject, but the bucket policy explicitly denies it for that user. What happens when the user tries to delete an object?

- **A. The request is denied, because an explicit deny overrides an allow**
- B. The request is allowed, because identity policies take precedence  
  _Why not:_ Identity policies don't override a deny.
- C. The request is allowed only if the user signed in with MFA  
  _Why not:_ MFA doesn't override an explicit deny.
- D. The request waits until an administrator approves it by hand  
  _Why not:_ IAM has no manual approval step.

**Why:** In IAM policy evaluation, an explicit deny in any applicable policy overrides any allow.

Docs: [Policy evaluation logic - AWS Identity and Access Management](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html)

## aws-saa-c03-206 · Skill 1.1.3 · scenario · medium
Users in Account A must assume an audit role in Account B. Their IAM policies allow sts:AssumeRole on the role, but the call fails. What is most likely missing?

- A. An SCP in Account A that allows every STS action for its users  
  _Why not:_ SCPs can't grant permissions; they only limit them.
- **B. A trust policy on the role in Account B that trusts Account A**
- C. A VPC peering connection between the two accounts' VPCs  
  _Why not:_ Assuming a role is an API call; no network link is needed.
- D. An access key for the role created in Account B for Account A  
  _Why not:_ Roles don't have long-term access keys.

**Why:** A role's trust policy defines who may assume it. Account B's role must trust Account A (or its principals), as well as Account A's users being allowed to call AssumeRole.

Docs: [IAM roles - AWS Identity and Access Management](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html), [Switch from a user to an IAM role (console) - AWS Identity and Access Management](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_use_switch-role-console.html)

## aws-saa-c03-207 · Skill 1.1.3 · concept · easy
A console user with read-only permissions switches to an admin role. Which permissions apply while the role is active?

- A. Both sets combined, the user's and the role's together  
  _Why not:_ The two sets are never combined.
- B. The user's permissions only, since the user signed in  
  _Why not:_ The user gives up their own permissions while in the role.
- **C. Only the role's permissions, until the user switches back**
- D. Whichever set is smaller, to follow least privilege  
  _Why not:_ There is no smaller-set rule.

**Why:** Permissions aren't cumulative: while the user acts in the role, only the role's permissions apply.

Docs: [Switch from a user to an IAM role (console) - AWS Identity and Access Management](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_use_switch-role-console.html)

## aws-saa-c03-208 · Skill 1.1.5 · scenario · easy
An S3 bucket must invoke a Lambda function when objects are uploaded. What gives Amazon S3 permission to call the function?

- A. An IAM user with lambda:InvokeFunction whose keys are given to S3  
  _Why not:_ S3 doesn't use IAM user keys to invoke functions.
- B. A security group rule that allows inbound traffic from S3  
  _Why not:_ Lambda invocation isn't controlled by security groups.
- C. A bucket ACL that grants the function full control of the bucket  
  _Why not:_ ACLs grant bucket access, not invoke permission.
- **D. A statement in the function's resource-based policy allowing S3**

**Why:** Lambda resource-based policies grant other AWS services, such as S3, permission to invoke the function.

Docs: [Viewing resource-based IAM policies in Lambda - AWS Lambda](https://docs.aws.amazon.com/lambda/latest/dg/access-control-resource-based.html)

## aws-saa-c03-209 · Skill 1.1.2 · concept · easy
In AWS IAM Identity Center, what defines the access a workforce user gets in each assigned AWS account?

- **A. A permission set assigned to the user or group for that account**
- B. An IAM user created in every account with the same password  
  _Why not:_ Identity Center avoids per-account IAM users.
- C. A security group that lists the user's corporate IP address  
  _Why not:_ Security groups control network traffic.
- D. An access key pair stored in the user's home directory  
  _Why not:_ Identity Center uses temporary credentials.

**Why:** A permission set is a template of policies. Assigning it for an account gives users or groups that access there.

Docs: [Permission sets - AWS IAM Identity Center](https://docs.aws.amazon.com/singlesignon/latest/userguide/permissionsetsconcept.html)

## aws-saa-c03-210 · Skill 1.1.6 · scenario · hard
A company wants AWS directory-aware services to use its on-premises Active Directory users. Security forbids copying or caching any directory data in AWS. What should it use?

- A. AWS Managed Microsoft AD, kept in sync with a one-way trust  
  _Why not:_ Managed Microsoft AD is a separate directory hosted in AWS.
- **B. AD Connector, which forwards requests to the on-premises directory**
- C. Simple AD, loaded each night with an export of the user list  
  _Why not:_ Simple AD holds its own copy of users.
- D. IAM users created by a script for each employee in the directory  
  _Why not:_ Copying users into IAM breaks the rule and adds work.

**Why:** AD Connector is a directory gateway that redirects requests to the on-premises Active Directory without caching any information in the cloud.

Docs: [AD Connector - AWS Directory Service](https://docs.aws.amazon.com/directoryservice/latest/admin-guide/directory_ad_connector.html)

## aws-saa-c03-211 · Skill 1.2.1 · concept · hard
A subnet's custom network ACL allows inbound HTTPS. Web requests reach the instances, but responses never get back to clients. Why?

- A. Security groups block all outbound traffic from instances by default  
  _Why not:_ Security groups allow all outbound by default and are stateful.
- B. Network ACLs only apply to traffic between two of the VPC's subnets  
  _Why not:_ NACLs apply to all traffic entering or leaving the subnet.
- **C. NACLs are stateless, so outbound rules must allow ephemeral ports**
- D. HTTPS needs a NAT gateway to send its responses back to clients  
  _Why not:_ Responses don't need a NAT gateway.

**Why:** Network ACLs are stateless: return traffic must be allowed explicitly, usually on ephemeral ports. Security groups are stateful.

Docs: [Control subnet traffic with network access control lists - Amazon Virtual Private Cloud](https://docs.aws.amazon.com/vpc/latest/userguide/vpc-network-acls.html), [Control traffic to your AWS resources using security groups - Amazon Virtual Private Cloud](https://docs.aws.amazon.com/vpc/latest/userguide/vpc-security-groups.html)

## aws-saa-c03-212 · Skill 1.2.1 · concept · hard
What do a VPC's default network ACL and a newly created custom network ACL allow before any rules are added?

- A. Both deny all traffic until rules are added  
  _Why not:_ The default NACL allows all traffic.
- B. Both allow all traffic until rules are added  
  _Why not:_ A new custom NACL denies all traffic.
- C. The default denies all; the custom allows all  
  _Why not:_ It's the other way around.
- **D. The default allows all; the custom denies all**

**Why:** The default network ACL allows all inbound and outbound IPv4 traffic. A custom network ACL denies all traffic until you add rules.

Docs: [Default network ACL for a VPC - Amazon Virtual Private Cloud](https://docs.aws.amazon.com/vpc/latest/userguide/default-network-acl.html), [Custom network ACLs for your VPC - Amazon Virtual Private Cloud](https://docs.aws.amazon.com/vpc/latest/userguide/custom-network-acl.html)

## aws-saa-c03-213 · Skill 1.2.2 · concept · easy
What makes a subnet in a VPC a public subnet?

- **A. Its route table has a route to an internet gateway**
- B. Its instances all use the largest available instance types  
  _Why not:_ Instance size has nothing to do with it.
- C. Its network ACL has no rules defined for inbound traffic  
  _Why not:_ An empty custom NACL denies traffic.
- D. It is the first subnet that was created in the VPC  
  _Why not:_ Creation order doesn't matter.

**Why:** A public subnet has a route to an internet gateway, so its resources can reach the public internet.

Docs: [Subnets for your VPC - Amazon Virtual Private Cloud](https://docs.aws.amazon.com/vpc/latest/userguide/configure-subnets.html)

## aws-saa-c03-214 · Skill 1.2.2 · scenario · easy
Instances in a private subnet need outbound internet access for updates. An architect adds a public NAT gateway. Where must it be placed?

- A. In the same private subnet as the instances that use it  
  _Why not:_ A private subnet has no route to the internet gateway.
- **B. In a public subnet, with an Elastic IP address attached**
- C. In a separate VPC that is peered with the instances' VPC  
  _Why not:_ Peered VPCs can't share a NAT gateway this way.
- D. In the default VPC of the account, whatever VPC is used  
  _Why not:_ It must be in the same VPC as the instances.

**Why:** A public NAT gateway is created in a public subnet and gets an Elastic IP address at creation.

Docs: [NAT gateways - Amazon Virtual Private Cloud](https://docs.aws.amazon.com/vpc/latest/userguide/vpc-nat-gateway.html)

## aws-saa-c03-215 · Skill 1.2.1 · concept · easy
Which AWS services can be reached through gateway VPC endpoints?

- A. Amazon SQS and Amazon SNS  
  _Why not:_ SQS and SNS use interface endpoints.
- B. AWS KMS and AWS Secrets Manager  
  _Why not:_ KMS and Secrets Manager use interface endpoints.
- **C. Amazon S3 and Amazon DynamoDB**
- D. Amazon EC2 and AWS Lambda  
  _Why not:_ EC2 and Lambda use interface endpoints.

**Why:** Gateway endpoints support only Amazon S3 and DynamoDB. Other services use interface endpoints.

Docs: [Gateway endpoints - Amazon Virtual Private Cloud](https://docs.aws.amazon.com/vpc/latest/privatelink/gateway-endpoints.html)

## aws-saa-c03-216 · Skill 1.2.3 · concept · easy
Which service analyzes CloudTrail events, VPC Flow Logs and DNS logs to find signs of threats in an account?

- A. Amazon Macie  
  _Why not:_ Macie finds sensitive data in S3.
- B. AWS Config  
  _Why not:_ Config records resource settings.
- C. Amazon Inspector  
  _Why not:_ Inspector scans for vulnerabilities.
- **D. Amazon GuardDuty**

**Why:** GuardDuty analyzes data sources such as CloudTrail management events, VPC Flow Logs and DNS logs to detect threats.

Docs: [What is Amazon GuardDuty? - Amazon GuardDuty](https://docs.aws.amazon.com/guardduty/latest/ug/what-is-guardduty.html)

## aws-saa-c03-217 · Skill 1.2.3 · scenario · medium
A mobile app signs users in through a social provider. Each user then needs short-lived AWS credentials to read their own files in S3. Which feature provides those credentials?

- **A. A Cognito identity pool, which exchanges tokens for AWS credentials**
- B. A Cognito user pool app client with a long-lived client secret  
  _Why not:_ A user pool signs users in but doesn't issue AWS credentials itself.
- C. An IAM user for each person, with keys stored in the mobile app  
  _Why not:_ Storing keys in apps is insecure.
- D. An S3 bucket policy that allows public reads on each user's prefix  
  _Why not:_ Public reads expose everyone's files.

**Why:** Identity pools generate temporary AWS credentials for users, including those signed in through social providers.

Docs: [Amazon Cognito identity pools - Amazon Cognito](https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-identity.html)

## aws-saa-c03-218 · Skill 1.2.3 · concept · easy
What protection does a new AWS customer get against common network-layer DDoS attacks without signing up for anything?

- A. AWS WAF managed rules applied to every web application  
  _Why not:_ WAF rules must be set up and are charged.
- **B. AWS Shield Standard, applied automatically at no extra cost**
- C. AWS Shield Advanced, with access to the shield response team  
  _Why not:_ Shield Advanced is a paid subscription.
- D. Amazon GuardDuty, enabled in every Region by default  
  _Why not:_ GuardDuty must be enabled and is charged.

**Why:** All AWS customers get Shield Standard automatically at no additional charge.

Docs: [AWS Shield Standard overview - AWS WAF, AWS Firewall Manager, and AWS Shield Advanced](https://docs.aws.amazon.com/waf/latest/developerguide/ddos-standard-summary.html)

## aws-saa-c03-219 · Skill 1.2.4 · scenario · hard
A company links its data center to AWS with Direct Connect. Auditors require all traffic over that link to be encrypted. What should the architect know?

- A. Direct Connect encrypts all traffic with IPsec by default  
  _Why not:_ It isn't encrypted by default.
- B. Direct Connect traffic can't be encrypted, so the link must go  
  _Why not:_ Encryption options exist.
- **C. Direct Connect isn't encrypted by default; add an option such as VPN**
- D. Direct Connect is encrypted only when it uses a public virtual interface  
  _Why not:_ The interface type doesn't encrypt traffic.

**Why:** Direct Connect doesn't encrypt traffic by default. Encryption needs an added option, such as a VPN over the connection or MACsec where supported.

Docs: [Encryption in AWS Direct Connect - AWS Direct Connect](https://docs.aws.amazon.com/directconnect/latest/UserGuide/encryption-in-transit.html)

## aws-saa-c03-220 · Skill 1.2.3 · concept · hard
Why can't security groups protect a web application from SQL injection?

- A. They only work for databases, not for web servers  
  _Why not:_ Security groups apply to many resource types.
- B. They inspect HTTPS bodies but can't decrypt them  
  _Why not:_ They don't inspect request bodies at all.
- C. They are stateless and can't follow a session  
  _Why not:_ Security groups are stateful.
- **D. They filter by protocol, port and source, not request content**

**Why:** Security groups allow traffic by protocol, port and source. SQL injection is in the request content, which AWS WAF can inspect with a SQL injection rule.

Docs: [SQL injection attack rule statement - AWS WAF](https://docs.aws.amazon.com/waf/latest/developerguide/waf-rule-statement-type-sqli-match.html), [Control traffic to your AWS resources using security groups - Amazon Virtual Private Cloud](https://docs.aws.amazon.com/vpc/latest/userguide/vpc-security-groups.html)

## aws-saa-c03-221 · Skill 1.3.4 · concept · hard
An IAM policy allows kms:Decrypt on a customer managed key, but the key's policy doesn't allow IAM policies to grant access. What happens?

- **A. Decrypt is denied, because access needs the key policy's permission**
- B. Decrypt is allowed, because IAM policies apply to every KMS key  
  _Why not:_ IAM policies only work if the key policy allows them.
- C. Decrypt is allowed only for data encrypted in the last 24 hours  
  _Why not:_ There is no time-based rule.
- D. Decrypt is allowed after the request is approved in AWS KMS  
  _Why not:_ KMS has no approval step.

**Why:** Key policies are the primary way to control access to KMS keys. Without permission from the key policy, IAM policies alone don't give access.

Docs: [Key policies in AWS KMS - AWS Key Management Service](https://docs.aws.amazon.com/kms/latest/developerguide/key-policies.html)

## aws-saa-c03-222 · Skill 1.3.2 · concept · hard
Data is encrypted in one Region and replicated to a second Region. The app there must decrypt it without calling back to the first Region or re-encrypting. What helps?

- A. A single-Region key, with its ID shared with the second Region  
  _Why not:_ A single-Region key can't be used from another Region.
- **B. Multi-Region keys, which share key ID and key material across Regions**
- C. An AWS managed key, which is valid in every Region automatically  
  _Why not:_ AWS managed keys are Regional.
- D. A key with automatic rotation turned on in each Region it is used  
  _Why not:_ Rotation doesn't make a key usable in other Regions.

**Why:** Multi-Region keys share the same key ID and key material, so data encrypted in one Region can be decrypted in another without re-encrypting or a cross-Region call.

Docs: [Multi-Region keys in AWS KMS - AWS Key Management Service](https://docs.aws.amazon.com/kms/latest/developerguide/multi-region-keys-overview.html)

## aws-saa-c03-223 · Skill 1.3.7 · concept · hard
Automatic rotation is turned on for a customer managed KMS key with the default period. What happens to data encrypted before a rotation?

- A. It must be re-encrypted by the owner within 30 days of the rotation  
  _Why not:_ No re-encryption is needed.
- B. It can no longer be decrypted, so it needs a backup copy  
  _Why not:_ Old material is kept for decryption.
- **C. It still decrypts, because KMS keeps older key material**
- D. It is re-encrypted by KMS with the new material straight away  
  _Why not:_ KMS doesn't re-encrypt stored data.

**Why:** The default rotation period is 365 days. KMS keeps all earlier key material, so older data still decrypts.

Docs: [Rotate AWS KMS keys - AWS Key Management Service](https://docs.aws.amazon.com/kms/latest/developerguide/rotate-keys.html)

## aws-saa-c03-224 · Skill 1.3.7 · concept · easy
Which certificates in AWS Certificate Manager does ACM not renew for you?

- A. Public certificates validated by DNS and used by a load balancer  
  _Why not:_ ACM renews DNS-validated certificates in use.
- B. Public certificates validated by DNS and used by CloudFront  
  _Why not:_ ACM renews these too.
- C. Public certificates that are in use with an AWS integrated service  
  _Why not:_ In-use ACM-issued certificates are eligible.
- **D. Certificates that were issued elsewhere and then imported**

**Why:** ACM provides managed renewal for certificates it issues. Imported certificates must be renewed by the owner and imported again.

Docs: [Managed certificate renewal in AWS Certificate Manager - AWS Certificate Manager](https://docs.aws.amazon.com/acm/latest/userguide/managed-renewal.html), [Import certificates into AWS Certificate Manager - AWS Certificate Manager](https://docs.aws.amazon.com/acm/latest/userguide/import-certificate.html)

## aws-saa-c03-225 · Skill 1.3.6 · concept · hard
What is the difference between S3 Object Lock governance mode and compliance mode?

- **A. Users with a special permission can bypass governance mode**
- B. Governance mode protects objects; compliance only logs access  
  _Why not:_ Both modes stop deletes and overwrites.
- C. Compliance mode can be shortened by the account's root user  
  _Why not:_ Compliance mode can't be shortened by anyone.
- D. Governance mode works only on buckets with versioning turned off  
  _Why not:_ Object Lock needs versioning.

**Why:** In governance mode, users with permissions such as s3:BypassGovernanceRetention can override it. In compliance mode, no one, including the root user, can.

Docs: [Locking objects with Object Lock - Amazon Simple Storage Service](https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lock.html)

## aws-saa-c03-226 · Skill 1.3.5 · scenario · easy
A company uses AWS Backup and needs a copy of every nightly backup in a second Region for disaster recovery. What is the simplest approach?

- A. Write a script that downloads each backup and uploads it again  
  _Why not:_ Manual scripts add work and risk.
- **B. Add a cross-Region copy action to the backup plan's rule**
- C. Turn on S3 Cross-Region Replication for each backup vault  
  _Why not:_ Backup vaults aren't S3 buckets.
- D. Take a second backup in the other Region at the same time  
  _Why not:_ A second backup can't reach resources in the first Region.

**Why:** AWS Backup can copy backups to other Regions automatically as part of a scheduled backup plan.

Docs: [Creating backup copies across AWS Regions - AWS Backup](https://docs.aws.amazon.com/aws-backup/latest/devguide/cross-region-backup.html)

## aws-saa-c03-227 · Skill 1.3.5 · concept · hard
A team adds a replication rule to a bucket that already holds millions of objects. Which statement is true?

- A. Every existing object is copied to the destination within 15 minutes  
  _Why not:_ Live replication doesn't copy existing objects.
- B. Existing objects are copied only when they are next read by a client  
  _Why not:_ Reads don't trigger replication.
- **C. Existing objects need S3 Batch Replication to be copied over**
- D. Existing objects are deleted after the rule finishes its first run  
  _Why not:_ Replication never deletes source objects.

**Why:** Replication rules apply to new objects. S3 Batch Replication copies objects that existed before the rule.

Docs: [Replicating existing objects with Batch Replication - Amazon Simple Storage Service](https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-batch-replication-batch.html)

## aws-saa-c03-228 · Skill 1.3.6 · concept · easy
A policy says log files in S3 must be deleted 400 days after they are created. What is the simplest way to do this?

- A. A Lambda function that lists and deletes old objects each night  
  _Why not:_ Custom code adds work for a built-in feature.
- B. An S3 Object Lock retention period of 400 days on each object  
  _Why not:_ Object Lock stops deletion; it doesn't delete.
- C. A bucket policy that denies reads to objects older than 400 days  
  _Why not:_ Denying reads leaves the data in place.
- **D. An S3 Lifecycle rule with an expiration action set at 400 days**

**Why:** S3 Lifecycle expiration actions delete objects for you once they reach the set age.

Docs: [Managing the lifecycle of objects - Amazon Simple Storage Service](https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lifecycle-mgmt.html)

## aws-saa-c03-229 · Skill 1.3.1 · concept · easy
An auditor asks for AWS's SOC and ISO compliance reports. Where can the company download them?

- **A. AWS Artifact**
- B. AWS Config  
  _Why not:_ Config records resource settings.
- C. AWS Audit Manager  
  _Why not:_ Audit Manager collects the customer's own evidence.
- D. AWS Trusted Advisor  
  _Why not:_ Trusted Advisor gives best-practice checks.

**Why:** AWS Artifact provides on-demand access to AWS compliance reports such as SOC, ISO and PCI.

Docs: [What is AWS Artifact? - AWS Artifact](https://docs.aws.amazon.com/artifact/latest/ug/what-is-aws-artifact.html)

## aws-saa-c03-230 · Skill 1.3.3 · scenario · medium
A public web app behind an Application Load Balancer must encrypt traffic from browsers with TLS. The team wants the certificate managed for it. What should it do?

- A. Turn on encryption at rest for the EBS volumes behind the ALB  
  _Why not:_ EBS encryption covers data at rest, not traffic.
- **B. Add an HTTPS listener to the ALB with a certificate from ACM**
- C. Put the ALB in a private subnet so its traffic stays inside AWS  
  _Why not:_ A private ALB can't serve public browsers.
- D. Use an HTTP listener and a security group that allows port 443  
  _Why not:_ An HTTP listener doesn't encrypt anything.

**Why:** An HTTPS listener terminates TLS at the load balancer using a server certificate, which ACM can issue and renew.

Docs: [Create an HTTPS listener for your Application Load Balancer - Elastic Load Balancing](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/create-https-listener.html), [Managed certificate renewal in AWS Certificate Manager - AWS Certificate Manager](https://docs.aws.amazon.com/acm/latest/userguide/managed-renewal.html)
