# SAP-C03 Batch 1 review — Domain 2 (ids 226–250)

- Pack: https://github.com/poonshone-Cloudwalker/CloudWalker-App/blob/sap-c03-batch1-review/content-packs/aws-sap-c03-practice-2.json
- Domain 2: +25 → 75/75 ✓
- New mix: concept 18 / scenario 7; easy 11 / medium 14 / hard 0; answers A6 B6 C7 D6
- Unique ids (no collision with 001–225) ✓
- Answer-length check ✓
- Stem similarity (Sørensen-Dice character trigram, >0.6 = near-duplicate): clean ✓
- Checksum algorithm verified against existing pack ✓

## Coverage notes
New-coverage topics added (not in existing D2): SCIM provisioning (226), EKS Pod Identity (227), session policies (228), IAM Access Analyzer external access (229), Cognito user pools (230), KMS automatic rotation (232), hybrid post-quantum TLS / ML-KEM (233), ML-DSA signing (234), Security Lake (241), Amazon Inspector (237), AWS Audit Manager (246), data sovereignty (243), threat modeling (244), Bedrock AgentCore Identity (248).
Questions on services the existing bank already has, with a different angle/stem (passes the <60% stem rule): 235 Private CA (vs 068), 238 SCP (vs 018), 239 Security Hub CSPM (vs 072), 240 Control Tower landing zone (vs 020/070/120), 245 AWS Config (vs 022/023), 247 & 250 Bedrock Guardrails (vs 024/174). Say the word and I will swap any of these for other missing topics.

## aws-sap-c03-226 — 2.1 · concept · easy · A
An identity provider must keep user and group records in sync with IAM Identity Center automatically. Which standard does IAM Identity Center use to receive those updates from the IdP?
- A. SCIM v2.0, the System for Cross-domain Identity Management  ✅
- B. SAML 2.0, used for federation and single sign-on
- C. OAuth 2.0, used to authorize API access
- D. LDAP, used for directory bind operations
Rationale: IAM Identity Center supports automatic provisioning of users and groups from an IdP using the SCIM v2.0 protocol.
Takeaway: SCIM v2.0 syncs users and groups from the IdP.
Links: Provision users and groups from an external identity provider using SCIM - AWS IAM Identity Center — https://docs.aws.amazon.com/singlesignon/latest/userguide/provision-automatically.html

## aws-sap-c03-227 — 2.1 · concept · medium · B
A team wants an EKS pod to use AWS credentials without managing an OIDC provider or its thumbprints. Which EKS feature grants pods short-lived IAM permissions natively, and what principal must the target role trust?
- A. IRSA, with the cluster OIDC provider as the principal
- B. EKS Pod Identity, trusting the service pods.eks.amazonaws.com  ✅
- C. A node instance profile shared by every pod on the node
- D. Long-lived access keys injected from Secrets Manager
Rationale: EKS Pod Identity is the native way to give pods IAM permissions; the target role's trust policy grants sts:AssumeRole and sts:TagSession to the principal pods.eks.amazonaws.com.
Takeaway: EKS Pod Identity trusts pods.eks.amazonaws.com.
Links: Learn how EKS Pod Identity grants pods access to AWS services - Amazon EKS — https://docs.aws.amazon.com/eks/latest/userguide/pod-identities.html

## aws-sap-c03-228 — 2.1 · concept · medium · C
A security tool assumes an IAM role to inspect resources. The team wants to scope that one session to read-only S3 in a single bucket, without changing the role's standing permissions. Which mechanism does this, and what is its effect?
- A. A permissions boundary attached to the role for every session
- B. An SCP on the account denying S3 actions outside the bucket
- C. A session policy passed in AssumeRole, intersected with the role policies  ✅
- D. A bucket policy granting the role access for that session only
Rationale: Session policies are passed when assuming a role; they limit a session's permissions but never grant them, so the effective permissions are the intersection of the identity-based policies and the session policy.
Takeaway: Session policies narrow one session; they do not grant.
Links: Policies and permissions in AWS Identity and Access Management - AWS Identity and Access Management — https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies.html

## aws-sap-c03-229 — 2.1 · concept · easy · D
A security team must find resources, such as S3 buckets or KMS keys, whose resource-based policies allow principals outside the organization. Which IAM Access Analyzer capability should the solutions architect enable?
- A. Unused access analysis to find idle IAM permissions
- B. A network analyzer for VPC reachability
- C. Automated Lambda remediation for every finding
- D. External access analysis to find resources shared outside the zone of trust  ✅
Rationale: IAM Access Analyzer external access analysis reviews resource-based policies to find resources shared with external principals outside the organization's zone of trust.
Takeaway: Access Analyzer external access finds cross-organization grants.
Links: Using AWS Identity and Access Management Access Analyzer - AWS Identity and Access Management — https://docs.aws.amazon.com/IAM/latest/UserGuide/what-is-access-analyzer.html

## aws-sap-c03-230 — 2.1 · concept · medium · A
A web application needs a managed user directory with sign-up, sign-in, and multi-factor authentication for its end users, plus OAuth 2.0 token issuance. Which Amazon Cognito component provides this?
- A. Amazon Cognito user pools, for the directory and authentication  ✅
- B. Amazon Cognito identity pools, for AWS credential federation
- C. AWS IAM Identity Center, for workforce single sign-on
- D. Amazon Verified Permissions, for policy authorization
Rationale: Amazon Cognito user pools provide a managed user directory with sign-up, sign-in, MFA, and OAuth 2.0/OIDC token issuance for application end users.
Takeaway: Cognito user pools handle app-user directory, sign-in, and tokens.
Links: Authenticating users with Amazon Cognito user pools - Amazon Cognito — https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-identity-pools.html

## aws-sap-c03-231 — 2.1 · concept · easy · B
Which protocols does IAM Identity Center support for federating workforce identities from an external identity provider?
- A. OAuth 2.0 as the only federation protocol
- B. SAML 2.0 for federation, plus SCIM for provisioning  ✅
- C. Kerberos as the only constrained delegation option
- D. RADIUS and TACACS+ for network access
Rationale: IAM Identity Center provides one point of federation using SAML 2.0 and supports SCIM v2.0 to automatically provision users and groups from an IdP.
Takeaway: Identity Center federates with SAML 2.0 and provisions with SCIM.
Links: What is IAM Identity Center? - AWS IAM Identity Center — https://docs.aws.amazon.com/singlesignon/latest/userguide/what-is.html

## aws-sap-c03-232 — 2.2 · concept · easy · C
A team must rotate the customer managed KMS key that protects application data with minimal effort and no application changes. Which AWS KMS capability meets this?
- A. Delete the key yearly and re-encrypt all objects by hand
- B. Switch to AWS managed keys that the app re-references
- C. Enable automatic key rotation on the customer managed key  ✅
- D. Create a grant that changes the key ARN each quarter
Rationale: AWS KMS supports automatic rotation of key material for customer managed keys, rotating on a schedule without changing the key ARN or application configuration.
Takeaway: Enable automatic rotation; the ARN stays the same.
Links: Rotate AWS KMS keys - AWS Key Management Service — https://docs.aws.amazon.com/kms/latest/developerguide/rotate-keys.html

## aws-sap-c03-233 — 2.2 · scenario · medium · D
A long-lived confidentiality workload calls AWS KMS and wants to protect API traffic against future harvest-now, decrypt-later attacks by quantum computers. Which option should the solutions architect recommend for the TLS connection to KMS?
- A. Use only RSA-4096 KMS keys for the encryption
- B. Pin the strongest classic cipher and disable forward secrecy
- C. Wrap KMS calls in a VPN tunnel using AES-256
- D. Enable the hybrid post-quantum TLS key exchange with ML-KEM  ✅
Rationale: AWS KMS supports a hybrid post-quantum key exchange for TLS that combines ECDH with ML-KEM (FIPS 203), helping protect data in transit against future quantum attacks.
Takeaway: Use KMS hybrid post-quantum TLS (ECDH + ML-KEM).
Links: Using hybrid post-quantum TLS with AWS KMS - AWS Key Management Service — https://docs.aws.amazon.com/kms/latest/developerguide/pqtls.html

## aws-sap-c03-234 — 2.2 · concept · medium · C
An organization needs quantum-resistant digital signatures for long-term integrity of signed artifacts and wants to use AWS KMS. Which post-quantum algorithm and standard does AWS KMS support for signing?
- A. RSA-PSS signatures with 4096-bit keys
- B. ECDSA signatures on the NIST P-521 curve
- C. ML-DSA, following NIST FIPS 204 key specs  ✅
- D. SHA-256 HMAC with a symmetric KMS key
Rationale: AWS KMS supports Module-Lattice Digital Signature Algorithm (ML-DSA) for post-quantum signatures, following FIPS 204, with the ML_DSA_44, ML_DSA_65, and ML_DSA_87 key specs.
Takeaway: ML-DSA (FIPS 204) gives post-quantum signatures in KMS.
Links: Post-quantum keys in AWS KMS - AWS Key Management Service — https://docs.aws.amazon.com/kms/latest/developerguide/pqkeys.html

## aws-sap-c03-235 — 2.2 · scenario · medium · B
A company runs internal microservices that must use private TLS certificates issued from the company's own PKI, with centralized management and renewal. Which AWS service should the solutions architect use?
- A. ACM public certificates for public domain names
- B. AWS Private CA to issue private internal certificates  ✅
- C. Self-signed certificates generated on each instance
- D. Third-party public certificates imported into ACM yearly
Rationale: AWS Private CA is a managed private certificate authority for issuing and managing private TLS certificates for internal workloads, with ACM handling renewal for issued certificates.
Takeaway: Private CA issues internal TLS certificates.
Links: What is AWS Private CA? - AWS Private Certificate Authority — https://docs.aws.amazon.com/privateca/latest/userguide/PcaWelcome.html

## aws-sap-c03-236 — 2.2 · concept · easy · C
A regulated workload requires keys generated and used in a single-tenant HSM that the customer manages, with FIPS-validated hardware. Which AWS service provides this?
- A. AWS KMS with a customer managed key
- B. AWS Secrets Manager for secret storage
- C. AWS CloudHSM as a managed single-tenant HSM  ✅
- D. AWS Certificate Manager Private CA for certs
Rationale: AWS CloudHSM provides a managed hardware security module in single-tenant form that the customer manages, for keys that must live in dedicated FIPS-validated hardware.
Takeaway: CloudHSM = dedicated, customer-managed HSM.
Links: What is AWS CloudHSM? - AWS CloudHSM — https://docs.aws.amazon.com/cloudhsm/latest/userguide/introduction.html

## aws-sap-c03-237 — 2.3 · scenario · medium · A
A company needs automated vulnerability scanning of its EC2 instances and Amazon ECR images, with findings routed for remediation. Which AWS service meets this need?
- A. Amazon Inspector, which scans EC2 hosts and ECR images automatically  ✅
- B. AWS Shield Advanced for network-layer DDoS protection
- C. AWS WAF with managed rule groups on each application
- D. Manual open-source scanners run on each host on a schedule
Rationale: Amazon Inspector is an automated vulnerability management service that scans Amazon EC2 instances and container images in Amazon ECR for software vulnerabilities and network exposure.
Takeaway: Inspector scans EC2 and ECR automatically.
Links: What is Amazon Inspector? - Amazon Inspector — https://docs.aws.amazon.com/inspector/latest/user/what-is-inspector.html

## aws-sap-c03-238 — 2.3 · concept · medium · B
A security team wants to ensure that no IAM user or role in any member account can disable encryption on new S3 buckets. Which AWS Organizations policy should they attach at the root, and what is its effect?
- A. An RCP on the root that denies the action for resources
- B. An SCP on the root that denies the action for member principals  ✅
- C. A tag policy that requires an encryption tag on buckets
- D. A permissions boundary applied to every role in the org
Rationale: SCPs limit the permissions of IAM users and roles in member accounts, acting as guardrails; an SCP denying the action at the root enforces it across accounts.
Takeaway: SCPs set internal guardrails on member-account principals.
Links: Service control policies (SCPs) - AWS Organizations — https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps.html

## aws-sap-c03-239 — 2.3 · scenario · medium · C
A security team manages many AWS accounts and wants one console that continuously evaluates resources against best practices and aggregates findings from services such as Inspector and Config, scored by severity. Which AWS service should they use?
- A. AWS CloudTrail for API activity logging only
- B. Amazon CloudWatch Logs with cross-account subscriptions
- C. AWS Security Hub for continuous security posture checks  ✅
- D. AWS Trusted Advisor for cost and best-practice checks
Rationale: AWS Security Hub provides a comprehensive view of security alerts and security posture across accounts, aggregating findings and running automated compliance checks scored by severity.
Takeaway: Security Hub aggregates security findings and posture checks.
Links: What is AWS Security Hub? - AWS Security Hub — https://docs.aws.amazon.com/securityhub/latest/userguide/what-is-securityhub.html

## aws-sap-c03-240 — 2.3 · concept · easy · D
Which AWS service provides a landing zone with guardrails and automated account provisioning for a multi-account environment?
- A. AWS Organizations alone, with hand-built SCPs
- B. AWS Config aggregation deployed across accounts
- C. AWS CloudFormation StackSets to deploy VPCs
- D. AWS Control Tower for landing zone and guardrails  ✅
Rationale: AWS Control Tower provides a landing zone that manages multiple accounts with guardrails and automated account provisioning (Account Factory).
Takeaway: Control Tower = landing zone + guardrails.
Links: What Is AWS Control Tower? - AWS Control Tower — https://docs.aws.amazon.com/controltower/latest/userguide/what-is-control-tower.html

## aws-sap-c03-241 — 2.3 · concept · medium · A
A company must collect security telemetry and logs from across its AWS accounts and Regions into a single data lake, normalized for analysis. Which AWS service is designed to aggregate this data in a standard format?
- A. Amazon Security Lake, normalizing data to the OCSF format  ✅
- B. Amazon CloudWatch Logs with cross-account subscriptions
- C. AWS CloudTrail organization trails written to one S3 bucket
- D. Amazon S3 access logs copied nightly between accounts
Rationale: Amazon Security Lake automatically centralizes security data from AWS services and sources across accounts and Regions into a data lake, normalized to the OCSF format.
Takeaway: Security Lake centralizes security data (OCSF).
Links: What is Amazon Security Lake? - Amazon Security Lake — https://docs.aws.amazon.com/security-lake/latest/userguide/what-is-security-lake.html

## aws-sap-c03-242 — 2.4 · concept · easy · D
An auditor asks for AWS third-party compliance reports such as SOC, ISO, and PCI to support the company's own compliance evidence. Where can the company download these reports?
- A. AWS Artifact Public, open to anyone without an account
- B. AWS Marketplace in its compliance catalog
- C. AWS Support, by opening a business case
- D. AWS Artifact in the console for eligible accounts  ✅
Rationale: AWS Artifact is a service that provides on-demand access to AWS security and compliance reports such as SOC, ISO, and PCI reports.
Takeaway: Download SOC, ISO, and PCI reports from AWS Artifact.
Links: What is AWS Artifact? - AWS Artifact — https://docs.aws.amazon.com/artifact/latest/ug/what-is-aws-artifact.html

## aws-sap-c03-243 — 2.4 · scenario · medium · C
A regulated EU customer must keep certain data within a chosen AWS Region and prevent it from being replicated or accessed from outside that Region. Which approach should the solutions architect take?
- A. Mirror the data with S3 Cross-Region Replication
- B. Rely on IAM policies alone to restrict cross-Region access
- C. Pin to one Region and block cross-Region with RCPs and SCPs  ✅
- D. Store the data in DynamoDB global tables for local reads
Rationale: For data sovereignty, deploy to a specific Region and use guardrails (RCPs and SCPs) plus service configuration to prevent cross-Region replication or access, aligning with the AWS Digital Sovereignty Lens guidance.
Takeaway: Pin to one Region; block cross-Region with guardrails.
Links: Digital Sovereignty Lens — https://docs.aws.amazon.com/wellarchitected/latest/digital-sovereignty-lens/welcome.html

## aws-sap-c03-244 — 2.4 · concept · medium · D
A solutions architect is designing a new workload and must identify and prioritize potential threats and mitigations early in the design. Which practice does the AWS Well-Architected Security pillar recommend for this?
- A. Wait for penetration testing once in production
- B. Review threats only after the workload is deployed
- C. Rely on the shared responsibility model alone
- D. Threat model during design to find and prioritize risks  ✅
Rationale: The AWS Well-Architected Security pillar recommends identifying and prioritizing risks, including through threat modeling early in design, to choose appropriate mitigations.
Takeaway: Threat model early in design.
Links: Security - AWS Well-Architected Framework — https://docs.aws.amazon.com/wellarchitected/latest/framework/security.html

## aws-sap-c03-245 — 2.4 · concept · easy · A
A team needs a continuous audit trail of how AWS resources are configured and the ability to detect configuration changes over time across accounts. Which AWS service provides this?
- A. AWS Config, recording configurations and changes  ✅
- B. AWS CloudTrail, recording API calls only
- C. Amazon CloudWatch Logs, storing application logs
- D. AWS Trusted Advisor, showing cost checks
Rationale: AWS Config records the configuration of AWS resources and lets you assess, audit, and evaluate configurations and changes for compliance.
Takeaway: Config records configuration changes for audit.
Links: What Is AWS Config? - AWS Config — https://docs.aws.amazon.com/config/latest/developerguide/WhatIsConfig.html

## aws-sap-c03-246 — 2.4 · scenario · medium · B
A company must collect evidence of its AWS control compliance on a recurring schedule for an upcoming audit, mapping AWS usage to compliance frameworks. Which AWS service should the solutions architect use?
- A. AWS Artifact, to download AWS third-party audit reports
- B. AWS Audit Manager, to continuously collect compliance evidence  ✅
- C. AWS Trusted Advisor, to show best-practice and cost checks
- D. AWS CloudTrail, to record API activity only
Rationale: AWS Audit Manager continuously assesses and collects evidence of AWS usage and maps it to compliance controls and frameworks on a schedule to support audits.
Takeaway: Audit Manager collects and maps compliance evidence on a schedule.
Links: What is AWS Audit Manager? - AWS Audit Manager — https://docs.aws.amazon.com/audit-manager/latest/userguide/what-is.html

## aws-sap-c03-247 — 2.5 · concept · easy · C
Which Amazon Bedrock feature lets a team block harmful content and define topics that the model must refuse in a generative AI application?
- A. Amazon Bedrock Knowledge Bases for grounding
- B. Amazon Bedrock Agents for tool orchestration
- C. Amazon Bedrock Guardrails for content policies  ✅
- D. Amazon Bedrock Provisioned Throughput for capacity
Rationale: Amazon Bedrock Guardrails lets you detect and filter harmful content and deny specific topics in generative AI applications.
Takeaway: Guardrails detect and filter harmful content.
Links: Detect and filter harmful content by using Amazon Bedrock Guardrails - Amazon Bedrock — https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html

## aws-sap-c03-248 — 2.5 · scenario · medium · D
An agentic AI application on Amazon Bedrock must call third-party APIs on behalf of users without embedding long-lived OAuth tokens in the agent. Which Amazon Bedrock AgentCore capability should the solutions architect use?
- A. Store tokens in an S3 bucket the agent reads at runtime
- B. Embed each user's refresh token in the agent prompt
- C. Hard-code service API keys in the Lambda function layer
- D. AgentCore Identity with a workload identity and token vault  ✅
Rationale: Amazon Bedrock AgentCore Identity gives agents a workload identity and manages OAuth tokens in a token vault, so the agent can access external services on behalf of users without embedded long-lived credentials.
Takeaway: AgentCore Identity holds agent OAuth tokens in a vault.
Links: Using the AgentCore Identity console - Amazon Bedrock AgentCore — https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/identity-how-to.html

## aws-sap-c03-249 — 2.5 · concept · easy · A
A generative AI workflow must pause for a human to approve an action before the workflow proceeds. Which AWS service should the solutions architect use to orchestrate this approval step?
- A. AWS Step Functions, pausing for an approval callback  ✅
- B. Amazon EventBridge scheduled rules polling for approval
- C. An AWS Lambda function that sleeps until a reviewer responds
- D. An Amazon SQS visibility timeout to hold the action
Rationale: AWS Step Functions can pause a workflow and wait for an external callback, such as a human approval, before continuing, supporting human-in-the-loop oversight.
Takeaway: Step Functions can pause for a human approval callback.
Links: What is Step Functions? - AWS Step Functions — https://docs.aws.amazon.com/step-functions/latest/dg/welcome.html

## aws-sap-c03-250 — 2.5 · concept · easy · B
Amazon Bedrock Guardrails can apply its content policies to which parts of a generative AI conversation?
- A. Only the user's prompt before it reaches the model
- B. Only the model's final response after generation  ✅
- C. Only the knowledge base retrieval results
- D. Both the user prompt and the model response
Rationale: Amazon Bedrock Guardrails evaluate both user prompts and model responses, applying content filters, denied topics, and other policies to each side of the interaction.
Takeaway: Guardrails filter both prompts and responses.
Links: Detect and filter harmful content by using Amazon Bedrock Guardrails - Amazon Bedrock — https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html

