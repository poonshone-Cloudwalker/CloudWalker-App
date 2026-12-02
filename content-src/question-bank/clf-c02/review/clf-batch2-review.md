# CLF-C02 batch 2 review (Domain 2, 30 questions)

All drafts (`origin: generated-practice`, `reviewStatus: draft`). Bold = correct answer.

## aws-clf-c02-237 · Skill 2.1.3 · concept · easy
For abstracted services such as Amazon S3 and Amazon DynamoDB, which layers does AWS operate on the customer's behalf?

- **A. The infrastructure, operating system and platform**
- B. The customer's data classification and encryption choices  
  _Why not:_ Data classification and encryption choices stay with the customer.
- C. The IAM permissions on the customer's buckets and tables  
  _Why not:_ Customers apply permissions with IAM.
- D. The customer's decisions about who may read each object  
  _Why not:_ Access decisions about the customer's data are the customer's.

**Why:** For abstracted services such as S3 and DynamoDB, AWS operates the infrastructure layer, the operating system and platforms. Customers manage their data, including encryption options, classify their assets and use IAM to apply permissions.

Docs: [Shared Responsibility Model - Amazon Web Services (AWS)](https://aws.amazon.com/compliance/shared-responsibility-model/)

## aws-clf-c02-238 · Skill 2.1.2 · concept · medium
A company runs its application on Amazon EC2. Which tasks are the company's responsibility?

- A. Replacing failed disks in the host servers  
  _Why not:_ Host hardware is AWS's responsibility.
- **B. Patching the guest OS and configuring security groups**
- C. Maintaining the hypervisor that runs the instances  
  _Why not:_ The virtualisation layer is AWS's responsibility.
- D. Securing the network cables between data centres  
  _Why not:_ Physical networking is AWS's responsibility.

**Why:** EC2 is infrastructure as a service. The customer manages the guest operating system, including updates and security patches, the software it installs, and the security groups on each instance.

Docs: [Shared Responsibility Model - Amazon Web Services (AWS)](https://aws.amazon.com/compliance/shared-responsibility-model/)

## aws-clf-c02-239 · Skill 2.1.4 · concept · medium
Patch management is a shared control. What does that mean?

- A. AWS patches everything, including customer applications  
  _Why not:_ AWS doesn't patch customers' own applications.
- B. Customers patch everything, including AWS hardware  
  _Why not:_ Customers have no access to AWS hardware.
- **C. AWS patches its infrastructure; customers patch guest OS and apps**
- D. Neither party patches, because cloud resources never need it  
  _Why not:_ All software needs patching.

**Why:** Shared controls apply to both layers. For patch management, AWS fixes flaws in the infrastructure, and customers patch their guest operating systems and applications.

Docs: [Shared Responsibility Model - Amazon Web Services (AWS)](https://aws.amazon.com/compliance/shared-responsibility-model/)

## aws-clf-c02-240 · Skill 2.1.5 · scenario · hard
A team is comparing where to run parts of a web app: Amazon EC2, AWS Lambda, AWS Fargate and Amazon S3. With which option does the team remain responsible for patching the operating system?

- A. AWS Lambda functions  
  _Why not:_ AWS manages the operating system for Lambda.
- B. AWS Fargate tasks  
  _Why not:_ Fargate runs containers without customers managing servers or their OS.
- C. Amazon S3 static hosting  
  _Why not:_ S3 is an abstracted service, and it can't run the API's server code.
- **D. Amazon EC2 instances**

**Why:** EC2 is infrastructure as a service, so the customer manages the guest operating system, including security patches. With Lambda and Fargate, AWS manages the underlying servers and operating system.

Docs: [Shared Responsibility Model - Amazon Web Services (AWS)](https://aws.amazon.com/compliance/shared-responsibility-model/), [Security in AWS Lambda - AWS Lambda](https://docs.aws.amazon.com/lambda/latest/dg/lambda-security.html)

## aws-clf-c02-241 · Skill 2.1.5 · concept · medium
Compared with running code on Amazon EC2, what does the customer no longer manage when using AWS Lambda?

- **A. The operating system and servers that run the code**
- B. The function code and its dependencies  
  _Why not:_ Customers still own and secure their code.
- C. The IAM permissions granted to the function  
  _Why not:_ Customers still define the function's permissions.
- D. The data the function reads and writes  
  _Why not:_ Customers still protect their data.

**Why:** With Lambda, AWS manages the infrastructure, operating system and runtime environment. The customer remains responsible for the function code, its permissions and its data.

Docs: [Security in AWS Lambda - AWS Lambda](https://docs.aws.amazon.com/lambda/latest/dg/lambda-security.html)

## aws-clf-c02-242 · Skill 2.1.1 · concept · easy
Which type of control does a customer fully inherit from AWS?

- A. Configuring encryption for its own data  
  _Why not:_ Encryption choices for customer data are the customer's.
- **B. Physical and environmental controls**
- C. Training its own employees on security  
  _Why not:_ Training is shared: each party trains its own staff.
- D. Managing passwords for its own users  
  _Why not:_ User passwords are managed by the customer.

**Why:** Inherited controls are those a customer fully inherits from AWS, such as physical and environmental controls in AWS facilities.

Docs: [Shared Responsibility Model - Amazon Web Services (AWS)](https://aws.amazon.com/compliance/shared-responsibility-model/)

## aws-clf-c02-243 · Skill 2.2.1 · scenario · easy
A healthcare company needs to review and accept an agreement with AWS that covers all the accounts in its organization. Where can it do this?

- A. AWS Trusted Advisor  
  _Why not:_ Trusted Advisor gives best-practice recommendations.
- B. AWS Config  
  _Why not:_ Config records resource configurations.
- **C. AWS Artifact**
- D. Amazon Inspector  
  _Why not:_ Inspector scans for vulnerabilities.

**Why:** Besides compliance reports, AWS Artifact lets customers review, accept and track agreements with AWS, for one account or for multiple accounts in an organization.

Docs: [What is AWS Artifact? - AWS Artifact](https://docs.aws.amazon.com/artifact/latest/ug/what-is-aws-artifact.html)

## aws-clf-c02-244 · Skill 2.2.6 · concept · medium
Before using a service to process regulated data, a team wants to know whether that service is included in a specific compliance programme's assessment. Where should it look?

- **A. AWS Services in Scope by Compliance Program**
- B. The AWS Pricing Calculator estimate page  
  _Why not:_ Pricing Calculator estimates costs.
- C. The AWS Health Dashboard event list  
  _Why not:_ The Health Dashboard reports service events.
- D. The Amazon EC2 instance types reference  
  _Why not:_ Instance types don't show compliance scope.

**Why:** Compliance scope varies by service. The AWS Services in Scope by Compliance Program page lists which services are included in each programme's assessment.

Docs: [AWS Services in Scope by Compliance Program](https://aws.amazon.com/compliance/services-in-scope/)

## aws-clf-c02-245 · Skill 2.2.2 · scenario · medium
A German bank must keep customer data stored in Germany. How does AWS help it meet this requirement?

- A. AWS copies all data to every Region automatically  
  _Why not:_ AWS doesn't replicate customer data across Regions unless the customer sets it up.
- **B. The customer chooses the Region where data is stored**
- C. AWS stores all data in the United States by default  
  _Why not:_ Data stays in the Region the customer chooses.
- D. Data residency can't be controlled in the cloud  
  _Why not:_ Region choice gives control over where data is stored.

**Why:** Customers choose the AWS Region where their content is stored, so they can keep data in a Region in a particular country to meet residency requirements.

Docs: [Global infrastructure - Overview of Amazon Web Services](https://docs.aws.amazon.com/whitepapers/latest/aws-overview/global-infrastructure.html)

## aws-clf-c02-246 · Skill 2.2.3 · concept · medium
Which service continuously analyses AWS logs and data sources, using threat intelligence and machine learning, to detect suspicious activity such as compromised credentials?

- A. AWS Artifact  
  _Why not:_ Artifact provides compliance documents.
- B. AWS Budgets  
  _Why not:_ Budgets tracks spending.
- **C. Amazon GuardDuty**
- D. AWS Pricing Calculator  
  _Why not:_ Pricing Calculator estimates costs.

**Why:** Amazon GuardDuty is a threat detection service that continuously monitors AWS data sources and logs, using threat intelligence feeds and ML models to identify suspicious and potentially malicious activity.

Docs: [What is Amazon GuardDuty? - Amazon GuardDuty](https://docs.aws.amazon.com/guardduty/latest/ug/what-is-guardduty.html)

## aws-clf-c02-247 · Skill 2.2.3 · scenario · medium
A company wants automated, continual scanning of its EC2 instances and container images for software vulnerabilities and unintended network exposure. Which service fits?

- A. AWS Artifact  
  _Why not:_ Artifact provides compliance documents.
- B. AWS Budgets  
  _Why not:_ Budgets tracks spending.
- C. Amazon CloudFront  
  _Why not:_ CloudFront delivers content.
- **D. Amazon Inspector**

**Why:** Amazon Inspector automatically discovers workloads such as EC2 instances and container images and continually scans them for software vulnerabilities and unintended network exposure.

Docs: [What is Amazon Inspector? - Amazon Inspector](https://docs.aws.amazon.com/inspector/latest/user/what-is-inspector.html)

## aws-clf-c02-248 · Skill 2.2.4 · concept · easy
Which option protects data in transit between users' browsers and a website on AWS?

- **A. TLS with a certificate from AWS Certificate Manager**
- B. Encrypting the website's EBS volumes with KMS  
  _Why not:_ EBS encryption protects data at rest, not in transit.
- C. Turning on S3 versioning for the site's static files  
  _Why not:_ Versioning keeps object versions; it doesn't encrypt traffic.
- D. Moving the website to a larger compute instance  
  _Why not:_ Instance size doesn't encrypt anything.

**Why:** Encryption in transit uses protocols such as TLS. AWS Certificate Manager provisions and manages the TLS certificates that websites use for HTTPS.

Docs: [What is AWS Certificate Manager? - AWS Certificate Manager](https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html)

## aws-clf-c02-249 · Skill 2.2.4 · scenario · hard
A company must encrypt data at rest with keys it controls, rotate those keys, and keep an audit record of every time a key is used. Which approach fits?

- A. Encrypt data with TLS certificates only  
  _Why not:_ TLS protects data in transit, not at rest.
- **B. Use AWS KMS keys, with key use logged in AWS CloudTrail**
- C. Store the keys in a text file on each server  
  _Why not:_ Keys in text files are insecure and unaudited.
- D. Rely on security groups to protect the stored data  
  _Why not:_ Security groups filter traffic; they don't encrypt data.

**Why:** AWS KMS lets customers create and control encryption keys used by AWS services. KMS supports key rotation, and use of keys is recorded in AWS CloudTrail for auditing.

Docs: [AWS Key Management Service - AWS Key Management Service](https://docs.aws.amazon.com/kms/latest/developerguide/overview.html), [What Is AWS CloudTrail? - AWS CloudTrail](https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-user-guide.html)

## aws-clf-c02-250 · Skill 2.2.5 · concept · medium
Which IAM feature shows when identities last used each service, so administrators can remove permissions nobody uses?

- A. AWS Pricing Calculator estimates  
  _Why not:_ Pricing Calculator estimates costs.
- B. Amazon CloudWatch dashboards  
  _Why not:_ CloudWatch dashboards show metrics, not unused permissions.
- **C. IAM last accessed information**
- D. AWS Artifact reports  
  _Why not:_ Artifact provides AWS compliance documents.

**Why:** IAM provides last accessed information for identities and policies. It helps identify unused permissions so they can be removed, supporting least privilege.

Docs: [Refine permissions in AWS using last accessed information - AWS Identity and Access Management](https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_last-accessed.html)

## aws-clf-c02-251 · Skill 2.2.5 · scenario · hard
An auditor asks what a security group's inbound rules looked like last Tuesday and when they changed. Which service answers this most directly?

- A. Amazon CloudWatch metrics  
  _Why not:_ CloudWatch metrics measure performance, not configuration history.
- B. AWS Pricing Calculator  
  _Why not:_ Pricing Calculator estimates costs.
- C. AWS Trusted Advisor checks  
  _Why not:_ Trusted Advisor checks current best practices, not history.
- **D. AWS Config resource history**

**Why:** AWS Config records configuration changes to resources over time, so you can see a resource's configuration at a past point and its change history. CloudTrail shows the API call that made a change; CloudWatch shows metrics.

Docs: [What Is AWS Config? - AWS Config](https://docs.aws.amazon.com/config/latest/developerguide/WhatIsConfig.html)

## aws-clf-c02-252 · Skill 2.3.4 · concept · easy
Which task can be performed only by signing in as the AWS account root user?

- **A. Closing the AWS account**
- B. Launching an EC2 instance  
  _Why not:_ IAM identities with permission can launch instances.
- C. Creating an S3 bucket  
  _Why not:_ IAM identities with permission can create buckets.
- D. Viewing CloudWatch metrics  
  _Why not:_ IAM identities with permission can view metrics.

**Why:** Some tasks require root user credentials, including closing the AWS account, restoring IAM user permissions and activating IAM access to the Billing and Cost Management console.

Docs: [Tasks that require root user credentials - AWS Identity and Access Management](https://docs.aws.amazon.com/IAM/latest/UserGuide/root-user-tasks.html)

## aws-clf-c02-253 · Skill 2.3.5 · scenario · medium
A new company has just created its AWS account. Which practice best protects the root user?

- A. Share the root password with each administrator  
  _Why not:_ Sharing the root password increases risk.
- **B. Turn on MFA and use other identities for daily work**
- C. Create root access keys for scripts to use  
  _Why not:_ Root access keys give unrestricted programmatic access and should be avoided.
- D. Sign in as root each day to check activity  
  _Why not:_ Daily root use increases exposure.

**Why:** Best practice is to protect the root user with MFA, avoid creating root access keys, and use IAM Identity Center or IAM identities for everyday tasks.

Docs: [Root user best practices for your AWS account - AWS Identity and Access Management](https://docs.aws.amazon.com/IAM/latest/UserGuide/root-user-best-practices.html)

## aws-clf-c02-254 · Skill 2.3.1 · concept · medium
Which service stores database credentials securely and can rotate them automatically?

- A. Amazon S3 Glacier  
  _Why not:_ Glacier is archive storage, not a secrets store.
- B. AWS Artifact  
  _Why not:_ Artifact provides compliance documents.
- **C. AWS Secrets Manager**
- D. Amazon CloudFront  
  _Why not:_ CloudFront delivers content.

**Why:** AWS Secrets Manager stores secrets such as database credentials and API keys, and it can rotate them automatically, so applications retrieve them at run time instead of hard-coding them.

Docs: [What is AWS Secrets Manager? - AWS Secrets Manager](https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html)

## aws-clf-c02-255 · Skill 2.3.1 · concept · easy
How can an administrator require all IAM users to have passwords of at least 14 characters with mixed character types?

- A. Add an inbound security group rule  
  _Why not:_ Security groups filter network traffic.
- B. Create an AWS Budgets threshold alert  
  _Why not:_ Budgets tracks spending.
- C. Enable AWS Shield Advanced protection  
  _Why not:_ Shield Advanced protects against DDoS.
- **D. Set an IAM account password policy**

**Why:** An IAM account password policy sets requirements, such as minimum length and character types, for IAM users' passwords.

Docs: [Set an account password policy for IAM users - AWS Identity and Access Management](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_passwords_account-policy.html)

## aws-clf-c02-256 · Skill 2.3.2 · scenario · hard
Auditors who work in account B need read-only access to resources in account A. The company doesn't want to create IAM users for them in account A. Which approach fits?

- **A. An IAM role in account A that account B's auditors can assume**
- B. Sharing account A's root password with the auditors  
  _Why not:_ Sharing root credentials breaks every best practice.
- C. Copying account A's data into account B every night  
  _Why not:_ Copying data creates new risks and doesn't give controlled access.
- D. Creating root access keys in account A for the auditors  
  _Why not:_ Root access keys grant full, permanent access.

**Why:** A cross-account IAM role in account A, trusted by account B, lets authorised identities in B assume it and receive temporary credentials with only the permissions the role grants.

Docs: [IAM tutorial: Delegate access across AWS accounts using IAM roles](https://docs.aws.amazon.com/IAM/latest/UserGuide/tutorial_cross-account-with-roles.html)

## aws-clf-c02-257 · Skill 2.3.6 · scenario · medium
Employees already sign in to company systems with a corporate identity provider. The company wants them to reach AWS with those same identities, without separate AWS passwords. What is this called?

- A. Root user delegation  
  _Why not:_ The root user isn't delegated to employees.
- **B. Federated identity**
- C. Network address translation  
  _Why not:_ NAT is a networking feature.
- D. Inherited controls  
  _Why not:_ Inherited controls describe the shared responsibility model.

**Why:** Identity federation lets users from an external identity provider access AWS without separate IAM users. IAM Identity Center can connect to an existing identity provider for this.

Docs: [Identity providers and federation into AWS - AWS Identity and Access Management](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_providers.html), [What is IAM Identity Center? - AWS IAM Identity Center](https://docs.aws.amazon.com/singlesignon/latest/userguide/what-is.html)

## aws-clf-c02-258 · Skill 2.3.3 · concept · hard
Forty analysts need the same read-only access to one S3 bucket. Which approach follows least privilege and is easiest to manage?

- A. Attach AdministratorAccess to each analyst  
  _Why not:_ Administrator access far exceeds what's needed.
- B. Give every analyst the root user credentials  
  _Why not:_ Root credentials give unrestricted access.
- **C. Put them in a group with a bucket-specific read-only policy**
- D. Create one shared IAM user for all forty analysts  
  _Why not:_ A shared user removes individual accountability.

**Why:** Grant only the permissions needed, and attach them to a user group so that every member gets the same access. Changes to the group's policy then apply to everyone at once.

Docs: [IAM user groups - AWS Identity and Access Management](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_groups.html), [Security best practices in IAM - AWS Identity and Access Management](https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html)

## aws-clf-c02-259 · Skill 2.3.2 · concept · easy
What does multi-factor authentication (MFA) add to an AWS sign-in?

- A. A longer, more complex password for the user  
  _Why not:_ A longer password is still a single factor.
- B. A second AWS Region for storing backups  
  _Why not:_ Backup Regions are unrelated to sign-in.
- C. A larger instance type for the sign-in page  
  _Why not:_ Instance size is unrelated to authentication.
- **D. A second proof of identity, such as a code or key**

**Why:** MFA requires a second factor in addition to the password, such as a code from an authenticator app or a security key, making stolen passwords much less useful.

Docs: [AWS Multi-factor authentication in IAM - AWS Identity and Access Management](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_mfa.html)

## aws-clf-c02-260 · Skill 2.4.1 · concept · easy
Which service filters web requests to block attacks such as SQL injection and cross-site scripting?

- **A. AWS WAF**
- B. AWS Backup  
  _Why not:_ Backup protects data copies, not web traffic.
- C. Amazon Inspector  
  _Why not:_ Inspector scans workloads for vulnerabilities.
- D. AWS Artifact  
  _Why not:_ Artifact provides compliance documents.

**Why:** AWS WAF is a web application firewall that inspects HTTP(S) requests and blocks common web exploits, such as SQL injection and cross-site scripting.

Docs: [AWS WAF - AWS WAF, AWS Firewall Manager, AWS Shield Advanced, and AWS Shield network security director](https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html)

## aws-clf-c02-261 · Skill 2.4.1 · scenario · medium
A company with 60 accounts wants the same AWS WAF rules applied everywhere, including to new accounts as they are created. Which service fits?

- A. AWS Shield Standard  
  _Why not:_ Shield Standard gives automatic DDoS protection; it doesn't manage WAF rules.
- **B. AWS Firewall Manager**
- C. Amazon GuardDuty  
  _Why not:_ GuardDuty detects threats; it doesn't deploy firewall rules.
- D. AWS Secrets Manager  
  _Why not:_ Secrets Manager stores credentials.

**Why:** AWS Firewall Manager sets up protections such as AWS WAF rules once and applies them automatically across accounts and resources, even as new ones are added.

Docs: [AWS Firewall Manager - AWS WAF, AWS Firewall Manager, AWS Shield Advanced, and AWS Shield network security director](https://docs.aws.amazon.com/waf/latest/developerguide/fms-chapter.html)

## aws-clf-c02-262 · Skill 2.4.1 · concept · medium
What DDoS protection do customers get automatically when they build on AWS?

- A. Shield Advanced features, with no setup or extra charge  
  _Why not:_ Shield Advanced is an additional paid service.
- B. None, unless they buy a third-party product  
  _Why not:_ Baseline protection is included automatically.
- **C. Protection from common volumetric attacks, at no cost**
- D. Protection only for applications in one Region  
  _Why not:_ The automatic protection isn't limited to one Region.

**Why:** Customers automatically receive protection from AWS against common volumetric DDoS attacks at no additional cost. AWS Shield Advanced adds more detection, mitigation and response capabilities as a paid service.

Docs: [AWS Shield - AWS WAF, AWS Firewall Manager, AWS Shield Advanced, and AWS Shield network security director](https://docs.aws.amazon.com/waf/latest/developerguide/shield-chapter.html)

## aws-clf-c02-263 · Skill 2.4.2 · scenario · medium
A security team wants to use the same third-party firewall product on AWS that it uses on premises, bought and billed through AWS. Where should it look?

- A. AWS Artifact  
  _Why not:_ Artifact provides compliance documents.
- B. The AWS Health Dashboard  
  _Why not:_ The Health Dashboard reports service events.
- C. AWS Pricing Calculator  
  _Why not:_ Pricing Calculator estimates AWS costs.
- **D. AWS Marketplace**

**Why:** AWS Marketplace is a curated catalogue of third-party software, including security products, that customers can find, buy and deploy on AWS.

Docs: [What is AWS Marketplace? - AWS Marketplace](https://docs.aws.amazon.com/marketplace/latest/buyerguide/what-is-marketplace.html)

## aws-clf-c02-264 · Skill 2.4.3 · concept · medium
Where can a team find AWS's official articles about new security features and best practices?

- **A. The AWS Security Blog**
- B. The AWS Pricing Calculator  
  _Why not:_ Pricing Calculator estimates costs.
- C. The Amazon EC2 console  
  _Why not:_ The EC2 console manages instances.
- D. The AWS Budgets dashboard  
  _Why not:_ Budgets tracks spending.

**Why:** The AWS Security Blog, alongside AWS's security pages and the Knowledge Center, publishes official guidance on security features and best practices.

Docs: [AWS Security Blog](https://aws.amazon.com/blogs/security/), [AWS Cloud Security](https://aws.amazon.com/security/)

## aws-clf-c02-265 · Skill 2.4.4 · scenario · hard
A small company wants quick, automated checks that flag issues such as security groups open to the whole internet. Which service offers security checks like these?

- A. AWS Artifact  
  _Why not:_ Artifact provides compliance documents.
- **B. AWS Trusted Advisor**
- C. Amazon Polly  
  _Why not:_ Polly converts text to speech.
- D. AWS Pricing Calculator  
  _Why not:_ Pricing Calculator estimates costs.

**Why:** AWS Trusted Advisor inspects your environment and makes recommendations, including a security category with checks such as overly permissive security groups.

Docs: [Security checks - AWS Trusted Advisor](https://docs.aws.amazon.com/awssupport/latest/user/security-checks.html)

## aws-clf-c02-266 · Skill 2.4.1 · concept · hard
Which pairing of security service and purpose is correct?

- A. Amazon GuardDuty: blocking SQL injection in web requests  
  _Why not:_ GuardDuty detects threats; WAF blocks SQL injection.
- B. AWS Shield: scanning container images for vulnerabilities  
  _Why not:_ Shield protects against DDoS; Inspector scans images.
- C. AWS WAF: detecting compromised IAM credentials from logs  
  _Why not:_ WAF filters web requests; GuardDuty detects compromised credentials.
- **D. Amazon Inspector: scanning workloads for software vulnerabilities**

**Why:** Amazon Inspector scans workloads, such as EC2 instances and container images, for software vulnerabilities. GuardDuty detects threats, Shield protects against DDoS, and WAF filters web requests.

Docs: [What is Amazon Inspector? - Amazon Inspector](https://docs.aws.amazon.com/inspector/latest/user/what-is-inspector.html), [What is Amazon GuardDuty? - Amazon GuardDuty](https://docs.aws.amazon.com/guardduty/latest/ug/what-is-guardduty.html)
