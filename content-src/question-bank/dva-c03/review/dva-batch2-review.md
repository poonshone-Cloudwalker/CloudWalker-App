# DVA-C03 batch 2 (Domain 2)

All drafts (`origin: generated-practice`, `reviewStatus: draft`). Bold = correct answer.

## aws-dva-c03-231 · Skill 2.1.4 · concept · medium
A video site serves paid downloads through a CloudFront distribution in front of a private origin. How can it give one buyer time-limited access to one file?

- **A. Generate a CloudFront signed URL for that file with an expiry time**
- B. Make the origin bucket public and keep the file name secret  
  _Why not:_ A public bucket exposes the content to anyone who finds the name.
- C. Add the buyer's IP address to the bucket's ACL permanently  
  _Why not:_ A permanent IP grant isn't time-limited and bypasses CloudFront.
- D. Turn off caching for that file in the distribution  
  _Why not:_ Caching settings don't restrict access.

**Why:** CloudFront signed URLs and signed cookies control who can access private content and for how long. A signed URL suits access to an individual file.

Docs: [Serve private content with signed URLs and signed cookies - Amazon CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PrivateContent.html), [Decide to use signed URLs or signed cookies - Amazon CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-choosing-signed-urls-cookies.html)

## aws-dva-c03-232 · Skill 2.1.4 · scenario · hard
Subscribers stream HLS videos made of hundreds of segment files through CloudFront. Access must be restricted, and the team doesn't want to change the existing URLs. What should it use?

- A. One signed URL generated for every segment file  
  _Why not:_ Signing every segment URL changes every URL and is hard to manage.
- **B. CloudFront signed cookies**
- C. S3 presigned URLs for each segment  
  _Why not:_ S3 presigned URLs bypass CloudFront and change URLs too.
- D. A public distribution with obscure file names  
  _Why not:_ Obscure names aren't access control.

**Why:** Signed cookies suit access to many restricted files, such as all the files of an HLS video, and they don't require changing existing URLs. Signed URLs suit individual files.

Docs: [Decide to use signed URLs or signed cookies - Amazon CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-choosing-signed-urls-cookies.html)

## aws-dva-c03-233 · Skill 2.1.4 · scenario · hard
A Lambda function creates S3 presigned URLs with a 24-hour expiry, but users report the links stop working after a few hours. What is the cause?

- A. Presigned URLs can never last longer than 15 minutes  
  _Why not:_ Presigned URLs can be valid for longer, up to 7 days with suitable credentials.
- B. The bucket has versioning turned on  
  _Why not:_ Versioning doesn't affect presigned URL validity.
- **C. The URL expires when the role session that signed it expires**
- D. The objects were moved to S3 Glacier  
  _Why not:_ A storage class change would affect every link at once, not after a few hours.

**Why:** A presigned URL uses the credentials of the session that signed it. A URL signed with temporary role credentials stops working when those credentials expire, even if a longer expiry was requested.

Docs: [Download and upload objects with presigned URLs - Amazon Simple Storage Service](https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-presigned-url.html)

## aws-dva-c03-234 · Skill 2.1.2 · concept · easy
How does attribute-based access control (ABAC) grant permissions in AWS?

- A. By listing each user's name in every resource policy  
  _Why not:_ Listing names is the approach ABAC replaces.
- B. By assigning permissions only to the root user  
  _Why not:_ The root user shouldn't be used for daily access.
- C. By creating a separate IAM user for every resource  
  _Why not:_ One user per resource doesn't scale.
- **D. By comparing tags on the principal with tags on the resource**

**Why:** ABAC defines permissions from attributes, which in AWS are tags. A policy can allow access when a principal's tag matches the resource's tag, so new resources don't need policy changes.

Docs: [Define permissions based on attributes with ABAC authorization - AWS Identity and Access Management](https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction_attribute-based-access-control.html)

## aws-dva-c03-235 · Skill 2.1.5 · concept · easy
How do the AWS SDKs authenticate API requests to AWS services?

- **A. They sign each request with Signature Version 4 (SigV4)**
- B. They send the account's root password with each request  
  _Why not:_ Passwords aren't sent with API calls, and the root user shouldn't be used.
- C. They rely only on the caller's source IP address  
  _Why not:_ IP addresses alone don't authenticate API calls.
- D. They attach a CAPTCHA response to each API call  
  _Why not:_ CAPTCHAs aren't part of AWS API authentication.

**Why:** AWS API requests are signed with Signature Version 4 (SigV4), which uses the caller's access key and secret key to create a signature. The SDKs and CLI do this automatically.

Docs: [AWS Signature Version 4 for API requests - AWS Identity and Access Management](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_sigv.html)

## aws-dva-c03-236 · Skill 2.1.3 · concept · medium
An application on Amazon ECS uses the AWS SDK without any credentials in its code. How does the SDK get credentials?

- A. It prompts an engineer to type keys in at startup  
  _Why not:_ SDKs don't prompt for credentials at runtime.
- **B. It checks a series of sources, including the task role**
- C. It downloads keys from a shared public S3 bucket  
  _Why not:_ Credentials must never be stored publicly.
- D. It needs access keys hard-coded in the source  
  _Why not:_ Hard-coded keys are unnecessary and insecure.

**Why:** The SDKs check a standard series of credential sources in order. On ECS or EKS, the container credential provider fetches temporary credentials for the task's or pod's role.

Docs: [Understand the credential provider chain - AWS SDKs and Tools](https://docs.aws.amazon.com/sdkref/latest/guide/standardized-credentials.html)

## aws-dva-c03-237 · Skill 2.1.7 · concept · easy
What does a successful call to AWS STS AssumeRole return?

- A. A new permanent IAM user with its own long-term access key  
  _Why not:_ AssumeRole doesn't create IAM users.
- B. The role's trust policy and permissions policies in JSON  
  _Why not:_ It doesn't return policy documents.
- **C. Temporary credentials: an access key ID, secret key and session token**
- D. A password for signing in to the AWS Management Console  
  _Why not:_ It returns API credentials, not a console password.

**Why:** AssumeRole returns temporary security credentials made of an access key ID, a secret access key and a session token, which expire after the session duration.

Docs: [AssumeRole - AWS Security Token Service API Reference](https://docs.aws.amazon.com/STS/latest/APIReference/API_AssumeRole.html)

## aws-dva-c03-238 · Skill 2.1.6 · concept · easy
How does a resource-based policy, such as an S3 bucket policy, differ from an identity-based policy?

- A. It can only deny access to a resource, never allow it  
  _Why not:_ Resource-based policies can allow and deny.
- B. It is always attached to an IAM user, group or role  
  _Why not:_ That describes identity-based policies.
- C. It replaces the need for IAM roles in the account  
  _Why not:_ Roles are still used alongside resource policies.
- **D. It is attached to the resource and names who may access it**

**Why:** Resource-based policies are attached to a resource and include a Principal element that says who can access it, which also allows cross-account access. Identity-based policies are attached to users, groups or roles.

Docs: [Identity-based policies and resource-based policies - AWS Identity and Access Management](https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_identity-vs-resource.html)

## aws-dva-c03-239 · Skill 2.1.1 · concept · easy
What does identity federation let an application's users do?

- **A. Use an external identity provider to get temporary AWS credentials**
- B. Share one IAM user's long-term access keys among all users  
  _Why not:_ Shared long-term keys are insecure.
- C. Have an IAM user created for every customer automatically  
  _Why not:_ Federation avoids creating IAM users.
- D. Skip authentication when they connect from trusted networks  
  _Why not:_ Federation still authenticates users.

**Why:** With federation, users authenticate with an external identity provider, such as a SAML or OIDC provider, and receive temporary credentials through a role, so no IAM users are needed for them.

Docs: [Identity providers and federation into AWS - AWS Identity and Access Management](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_providers.html)

## aws-dva-c03-240 · Skill 2.1.2 · concept · medium
A Cognito user pool issues ID, access and refresh tokens. Which token is meant to authorize API operations based on OAuth scopes?

- A. The ID token  
  _Why not:_ ID tokens carry identity claims about the user.
- **B. The access token**
- C. The refresh token  
  _Why not:_ Refresh tokens are used to get new ID and access tokens.
- D. The session cookie of the hosted UI  
  _Why not:_ Hosted UI cookies aren't sent to your APIs for authorization.

**Why:** The access token's purpose is to authorize API operations. It carries the user's groups and scopes, including custom scopes defined in the user pool.

Docs: [Understanding the access token - Amazon Cognito](https://docs.aws.amazon.com/cognito/latest/developerguide/amazon-cognito-user-pools-using-the-access-token.html)

## aws-dva-c03-241 · Skill 2.2.2 · concept · medium
Why do teams usually choose DNS validation for public certificates in AWS Certificate Manager?

- A. It makes the certificate free, while email validation costs extra  
  _Why not:_ Validation method doesn't change the price.
- B. It lets the certificate be exported with its private key  
  _Why not:_ Validation method doesn't control exporting.
- **C. ACM can renew automatically while the CNAME record stays in DNS**
- D. It removes the need to own the domain name  
  _Why not:_ Validation proves that you control the domain.

**Why:** With DNS validation, ACM gives CNAME records to add to DNS. As long as the records remain, ACM can validate and renew the certificate automatically.

Docs: [AWS Certificate Manager DNS validation - AWS Certificate Manager](https://docs.aws.amazon.com/acm/latest/userguide/dns-validation.html), [Managed certificate renewal in AWS Certificate Manager - AWS Certificate Manager](https://docs.aws.amazon.com/acm/latest/userguide/managed-renewal.html)

## aws-dva-c03-242 · Skill 2.2.5 · concept · easy
When a developer creates an EC2 key pair for SSH access to a Linux instance, which part does AWS keep?

- A. The private key, stored in the instance metadata  
  _Why not:_ The private key stays with the user.
- B. Both keys, stored in AWS Secrets Manager  
  _Why not:_ Key pairs aren't stored in Secrets Manager by default.
- C. Neither key, because SSH doesn't use keys  
  _Why not:_ SSH key-based login uses the key pair.
- **D. The public key, placed on the instance**

**Why:** A key pair is a public key and a private key. Amazon EC2 stores the public key on the instance, and the user keeps the private key and uses it to connect with SSH.

Docs: [Amazon EC2 key pairs and Amazon EC2 instances - Amazon Elastic Compute Cloud](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-key-pairs.html)

## aws-dva-c03-243 · Skill 2.2.1 · scenario · medium
A bucket holds health records, and policy says every request must use HTTPS. Which control enforces this?

- **A. A bucket policy that denies requests where aws:SecureTransport is false**
- B. Turn on default SSE-S3 encryption for every object in the bucket  
  _Why not:_ SSE-S3 encrypts data at rest, not in transit.
- C. Enable S3 Versioning with MFA Delete on the records bucket  
  _Why not:_ Versioning and MFA Delete protect against deletion.
- D. Add an S3 Lifecycle rule that expires objects after one year  
  _Why not:_ Lifecycle rules manage storage, not connections.

**Why:** A bucket policy can deny any request that doesn't use TLS by checking the aws:SecureTransport condition key, which enforces encryption in transit.

Docs: [Security best practices for Amazon S3 - Amazon Simple Storage Service](https://docs.aws.amazon.com/AmazonS3/latest/userguide/security-best-practices.html)

## aws-dva-c03-244 · Skill 2.2.3 · concept · easy
What is server-side encryption in Amazon S3?

- A. The application encrypts data before uploading it  
  _Why not:_ That's client-side encryption.
- **B. S3 encrypts objects when it stores them and decrypts them on access**
- C. Data is encrypted only while it travels over the network  
  _Why not:_ That's encryption in transit.
- D. The user encrypts files on their laptop's disk  
  _Why not:_ Local disk encryption isn't an S3 feature.

**Why:** With server-side encryption, Amazon S3 encrypts objects as it writes them and decrypts them when authorized users access them. S3 applies SSE-S3 to all new uploads by default.

Docs: [Protecting data with server-side encryption - Amazon Simple Storage Service](https://docs.aws.amazon.com/AmazonS3/latest/userguide/serv-side-encryption.html), [Protecting data by using client-side encryption - Amazon Simple Storage Service](https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingClientSideEncryption.html)

## aws-dva-c03-245 · Skill 2.2.4 · concept · hard
A developer calls the KMS Encrypt API to encrypt a 2 MB file and the call fails. What is the correct approach?

- A. Split the file into 4 KB pieces and call Encrypt on each one  
  _Why not:_ Thousands of Encrypt calls are slow, costly and unnecessary.
- B. Increase the KMS request quota for the account  
  _Why not:_ Quotas limit call rates, not plaintext size.
- **C. Generate a data key with KMS and encrypt the file locally with it**
- D. Use an asymmetric KMS key, which has no size limit  
  _Why not:_ Asymmetric keys also have small plaintext limits.

**Why:** The Encrypt API accepts up to 4,096 bytes of plaintext. Larger data uses envelope encryption: GenerateDataKey returns a data key that encrypts the data locally, and its encrypted copy is stored with the data.

Docs: [Encrypt - AWS Key Management Service API Reference](https://docs.aws.amazon.com/kms/latest/APIReference/API_Encrypt.html), [AWS KMS cryptography essentials - AWS Key Management Service](https://docs.aws.amazon.com/kms/latest/developerguide/kms-cryptography.html)

## aws-dva-c03-246 · Skill 2.2.4 · concept · medium
Why might a team choose SSE-KMS with a customer managed key instead of SSE-S3?

- A. SSE-KMS is the only option that encrypts objects at rest  
  _Why not:_ SSE-S3 also encrypts at rest.
- B. SSE-KMS removes the need for any IAM permissions  
  _Why not:_ Callers still need permissions, including for the key.
- C. SSE-KMS makes uploads faster for large objects  
  _Why not:_ KMS adds calls; it doesn't speed uploads.
- **D. It adds key policies on who may use the key, and auditing of key use**

**Why:** With SSE-KMS and a customer managed key, the team defines key policies that control who can use the key, and key usage can be audited, for example with CloudTrail.

Docs: [Using server-side encryption with AWS KMS keys (SSE-KMS) - Amazon Simple Storage Service](https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingKMSEncryption.html)

## aws-dva-c03-247 · Skill 2.2.6 · concept · easy
Which AWS service discovers sensitive data, such as personally identifiable information, in Amazon S3 buckets?

- **A. Amazon Macie**
- B. Amazon Inspector  
  _Why not:_ Inspector scans workloads for vulnerabilities.
- C. AWS X-Ray  
  _Why not:_ X-Ray traces requests.
- D. Amazon CloudFront  
  _Why not:_ CloudFront delivers content.

**Why:** Amazon Macie uses machine learning and pattern matching to discover sensitive data, such as PII, in Amazon S3.

Docs: [What is Amazon Macie? - Amazon Macie](https://docs.aws.amazon.com/macie/latest/user/what-is-macie.html)

## aws-dva-c03-248 · Skill 2.2.7 · scenario · medium
A code review finds a database password written directly in an application's source code. What should the team do?

- A. Move the password into a comment at the top of the file  
  _Why not:_ A comment is still in the source code.
- **B. Store it in Secrets Manager and have the code retrieve it at runtime**
- C. Encode the password in Base64 inside the code  
  _Why not:_ Base64 is encoding, not encryption.
- D. Email the password to each developer who needs it  
  _Why not:_ Email spreads the secret further.

**Why:** Hard-coded secrets can leak through source control. Secrets Manager stores the secret securely, and the application retrieves it at runtime, which also enables rotation.

Docs: [Move hardcoded secrets to AWS Secrets Manager - AWS Secrets Manager](https://docs.aws.amazon.com/secretsmanager/latest/userguide/hardcoded.html)

## aws-dva-c03-249 · Skill 2.3.1 · scenario · hard
A Lambda function gets AccessDeniedException when invoking a Bedrock model that's available in the account. Its role allows bedrock:InvokeModel, but only on a different model's ARN. What should the developer do?

- A. Turn on an AWS CloudTrail trail for the function's Region  
  _Why not:_ CloudTrail records calls; it doesn't grant access.
- B. Increase the function's timeout and memory settings  
  _Why not:_ Timeouts don't cause AccessDenied errors.
- **C. Add the target model's ARN to the role's InvokeModel permission**
- D. Create a new Bedrock guardrail and attach it to the model  
  _Why not:_ Guardrails filter content; they don't grant permissions.

**Why:** IAM controls which models a principal can invoke. Access to many Bedrock models is enabled by default, but the caller still needs bedrock:InvokeModel on the model's ARN.

Docs: [Identity and access management for Amazon Bedrock - Amazon Bedrock](https://docs.aws.amazon.com/bedrock/latest/userguide/security-iam.html), [Access Amazon Bedrock foundation models - Amazon Bedrock](https://docs.aws.amazon.com/bedrock/latest/userguide/model-access.html)

## aws-dva-c03-250 · Skill 2.3.2 · concept · easy
What happens to the prompts and outputs a company sends through Amazon Bedrock?

- A. They are used to retrain the providers' base models  
  _Why not:_ Bedrock content isn't used to improve the base models.
- B. They are shared with the model provider for quality review  
  _Why not:_ Inputs and outputs aren't shared with model providers.
- C. They are published to a public model registry  
  _Why not:_ Customer content isn't published.
- **D. They aren't used to improve base models or shared with providers**

**Why:** AWS states that content in Amazon Bedrock isn't used to improve the base models and isn't shared with any model providers. Model providers can't access Bedrock logs or customer prompts and completions.

Docs: [Amazon Bedrock FAQs](https://aws.amazon.com/bedrock/faqs/), [Data protection - Amazon Bedrock](https://docs.aws.amazon.com/bedrock/latest/userguide/data-protection.html)

## aws-dva-c03-251 · Skill 2.3.5 · scenario · medium
Bedrock model invocation logging sends prompts and responses to a CloudWatch Logs log group. Some prompts contain customer email addresses. What helps protect this data in the logs?

- **A. A data protection policy on the log group that masks the email addresses**
- B. Turning off encryption on the log group to speed up queries  
  _Why not:_ Removing encryption weakens protection.
- C. Making the log group readable by every developer  
  _Why not:_ Broad read access exposes the data.
- D. Copying the logs to a public S3 bucket for backup  
  _Why not:_ A public bucket exposes the data to everyone.

**Why:** Invocation logging can capture model input and output data. A CloudWatch Logs data protection policy detects sensitive data, such as email addresses, and masks it for anyone without permission to unmask.

Docs: [Monitor model invocation using CloudWatch Logs and Amazon S3 - Amazon Bedrock](https://docs.aws.amazon.com/bedrock/latest/userguide/model-invocation-logging.html), [Help protect sensitive log data with masking - Amazon CloudWatch Logs](https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/mask-sensitive-log-data.html)

## aws-dva-c03-252 · Skill 2.3.3 · concept · hard
A guardrail's sensitive information filter detects a phone number in a model response. Which actions can the filter take?

- A. Only log the detection without changing anything  
  _Why not:_ Filters can act on the content, not only log it.
- **B. Block the response, or mask the PII in it**
- C. Encrypt the phone number with a KMS key  
  _Why not:_ Filters don't encrypt values.
- D. Forward the response to a human reviewer automatically  
  _Why not:_ Filters don't route content to human reviewers.

**Why:** Sensitive information filters can block requests or responses that contain sensitive information, or mask the detected PII. They work with predefined PII types and custom regular expressions.

Docs: [Remove PII from conversations by using sensitive information filters - Amazon Bedrock](https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-sensitive-filters.html)

## aws-dva-c03-253 · Skill 2.3.3 · concept · medium
What is a prompt injection attack against an AI application?

- A. A network flood that overloads the model's inference endpoint  
  _Why not:_ A flood is a denial-of-service attack.
- B. A database query that returns far more rows than expected  
  _Why not:_ Large query results aren't a prompt attack.
- **C. Input written to override the app's instructions or safety rules**
- D. A model update that changes the format of its outputs  
  _Why not:_ A model update isn't an attack.

**Why:** Prompt attacks, such as jailbreaks and prompt injection, are user inputs intended to bypass safety and moderation or to override the developer's instructions. Bedrock Guardrails can detect them.

Docs: [Detect prompt attacks with Amazon Bedrock Guardrails - Amazon Bedrock](https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-prompt-attack.html)

## aws-dva-c03-254 · Skill 2.3.3 · concept · hard
A team wants Bedrock Guardrails checks on text from a model hosted outside Amazon Bedrock. How can it do this?

- A. It can't, because guardrails work only inside InvokeModel calls  
  _Why not:_ ApplyGuardrail works independently of model invocation.
- B. Copy the external model into a guardrail  
  _Why not:_ Guardrails don't contain models.
- C. Train a new model that includes the guardrail  
  _Why not:_ Training isn't needed to apply a guardrail.
- **D. Call the ApplyGuardrail API on the text, without invoking a Bedrock model**

**Why:** The ApplyGuardrail API evaluates text against a configured guardrail without invoking a foundation model, so the same checks can apply to inputs and outputs from any model.

Docs: [Use the ApplyGuardrail API in your application - Amazon Bedrock](https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-use-independent-api.html), [How Amazon Bedrock Guardrails works - Amazon Bedrock](https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-how.html)

## aws-dva-c03-255 · Skill 2.3.4 · concept · hard
How does Amazon Bedrock AgentCore Runtime keep one user's agent session from reading another user's data?

- A. All sessions share one container, separated by folder names  
  _Why not:_ A shared container doesn't isolate sessions.
- B. Sessions are isolated only by a user ID field in the prompt  
  _Why not:_ A field in the prompt doesn't isolate execution.
- **C. Each session gets a dedicated microVM that is wiped when the session ends**
- D. Users must run agents on their own laptops  
  _Why not:_ AgentCore Runtime runs agents in AWS.

**Why:** In AgentCore Runtime, each session gets its own dedicated microVM with isolated compute, memory and file system. When the session ends, the microVM is terminated and its memory sanitized.

Docs: [Use isolated sessions for agents - Amazon Bedrock AgentCore](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/runtime-sessions.html)

## aws-dva-c03-256 · Skill 2.3.4 · scenario · medium
A Bedrock agent has an action group that can issue refunds. The business wants the end user to approve each refund before the function runs. What should the developer configure?

- A. A larger and more capable model for the agent  
  _Why not:_ Model size doesn't add approvals.
- B. A longer idle session timeout for the agent  
  _Why not:_ Session length doesn't add approvals.
- C. A denied topic for refunds in a guardrail  
  _Why not:_ A denied topic blocks the subject entirely.
- **D. User confirmation for that action in the action group**

**Why:** Bedrock Agents can request confirmation from the application's user before invoking an action group function. This adds a human-in-the-loop check for sensitive actions.

Docs: [Get user confirmation before invoking action group function - Amazon Bedrock](https://docs.aws.amazon.com/bedrock/latest/userguide/agents-userconfirmation.html)
