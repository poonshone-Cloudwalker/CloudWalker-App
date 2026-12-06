# SAP-C03 Domain 5 batch review — ids 281–300 (Operational Excellence and Automation)

- Pack: https://github.com/poonshone-Cloudwalker/CloudWalker-App/blob/sap-c03-batch1-review/content-packs/aws-sap-c03-practice-2.json
- Pack now contains 201–300 (100 questions). Combined with 001–200 on main, the bank reaches 300.
- Domain 5: +20 → 60/60 ✓ (existing 001–200 had 40 D5)
- New mix: concept 8 / scenario 12; easy 3 / medium 11 / hard 6; answers A5 B5 C5 D5
- Unique ids (no collision with 001–280) ✓
- Answer-length check ✓
- Stem similarity (Sørensen-Dice trigram, >0.6): clean ✓
- Doc links: all docs.aws.amazon.com, resolved live (no index redirects) ✓
- Checksum verified (computed === stored) ✓

## Coverage notes
New Domain 5 topics: AWS SAM, CDK aspects (policy as code), Parameter Store SecureString, CloudFormation StackSets multi-Region, CloudFormation Modules, AWS Signer, CodeDeploy blue/green for EC2, multi-Region CodePipeline, Bedrock Evaluations, CodePipeline manual approval, AWS Distro for OpenTelemetry, CloudWatch Container Insights for EKS, CloudWatch Logs cross-account subscriptions, CloudWatch RUM, CloudWatch Application Signals SLOs, AWS Service Quotas, circuit breaker with exponential backoff, target tracking scaling, Lambda DLQ for async, Systems Manager Incident Manager. Existing 001–200 already covers 40 D5 questions; these 20 add distinct topics/skills.

## aws-sap-c03-281 — 5.1 · scenario · medium · A
A team builds serverless APIs with API Gateway and Lambda and wants to define them in a single template with simplified syntax for serverless resources, deployable through CloudFormation. Which AWS service should they use?
- A. AWS SAM (Serverless Application Model)  ✅
- B. AWS CloudFormation raw templates only
- C. AWS CDK in Python
- D. AWS Elastic Beanstalk for web apps
Rationale: AWS SAM extends CloudFormation with simplified syntax for serverless resources like API Gateway and Lambda, deployed as CloudFormation stacks.
Takeaway: AWS SAM simplifies serverless CloudFormation.
Links: What is the AWS Serverless Application Model (AWS SAM)? - AWS Serverless Application Model — https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/what-is-sam.html

## aws-sap-c03-282 — 5.1 · concept · medium · B
An AWS CDK team wants to enforce that every S3 bucket in their app has versioning enabled, by inspecting and modifying the construct tree automatically during synthesis. Which CDK feature should they use?
- A. CDK context variables for runtime values
- B. CDK aspects to modify the construct tree  ✅
- C. CDK tags applied to constructs
- D. CDK bootstrapping of the environment
Rationale: CDK aspects visit every construct in the tree during synthesis and can modify resources, enabling policy enforcement like requiring bucket versioning.
Takeaway: CDK aspects enforce policy across the construct tree.
Links: Aspects and the AWS CDK - AWS Cloud Development Kit (AWS CDK) v2 — https://docs.aws.amazon.com/cdk/v2/guide/aspects.html

## aws-sap-c03-283 — 5.1 · scenario · easy · C
An application needs a configuration value that changes per environment and must be encrypted at rest, retrieved at runtime without hardcoding it in the template. Which AWS service should they use to store it?
- A. Amazon S3 for a config file
- B. AWS Secrets Manager for credentials
- C. Parameter Store SecureString for config  ✅
- D. An environment variable in the AMI
Rationale: AWS Systems Manager Parameter Store SecureString stores encrypted configuration values retrieved at runtime, with KMS encryption.
Takeaway: Parameter Store SecureString encrypts runtime config.
Links: AWS Systems Manager Parameter Store - AWS Systems Manager — https://docs.aws.amazon.com/systems-manager/latest/userguide/systems-manager-parameter-store.html

## aws-sap-c03-284 — 5.1 · scenario · hard · D
A company must deploy the same CloudFormation stack to selected accounts across multiple Regions from a central administrator account, applying the same template everywhere with a single operation. Which CloudFormation feature should they use?
- A. CloudFormation nested stacks in each account
- B. CloudFormation change sets per Region
- C. CloudFormation drift detection
- D. CloudFormation StackSets cross-account and multi-Region  ✅
Rationale: CloudFormation StackSets deploy a single template to multiple accounts and Regions from one administrator account in a single operation.
Takeaway: StackSets deploy one template across accounts and Regions.
Links: Managing stacks across accounts and Regions with StackSets - AWS CloudFormation — https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/what-is-cfnstacksets.html

## aws-sap-c03-285 — 5.1 · concept · medium · A
A team wants to package a reusable, versioned set of CloudFormation resources that other teams can include in their templates with controlled inputs and outputs. Which CloudFormation feature should they use?
- A. CloudFormation Modules for reusable resources  ✅
- B. CloudFormation custom resources with Lambda
- C. CloudFormation macros for transforms
- D. CloudFormation StackSets for accounts
Rationale: CloudFormation Modules let you package reusable, versioned resource collections with defined inputs and outputs for inclusion in templates.
Takeaway: CloudFormation Modules package reusable resource sets.
Links: Create reusable resource configurations that can be included across templates with CloudFo — https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/modules.html

## aws-sap-c03-286 — 5.2 · scenario · medium · B
A company must digitally sign its code artifacts so that deployments can verify they were not tampered with after the build. Which AWS service should they use to sign and verify artifacts?
- A. AWS Certificate Manager for TLS
- B. AWS Signer to sign code artifacts  ✅
- C. AWS KMS to encrypt artifacts at rest
- D. AWS Secrets Manager for build keys
Rationale: AWS Signer digitally signs code artifacts and lets deployments verify their integrity and origin before running them.
Takeaway: AWS Signer signs artifacts for tamper verification.
Links: What is AWS Signer? - AWS Signer — https://docs.aws.amazon.com/signer/latest/developerguide/Welcome.html

## aws-sap-c03-287 — 5.2 · scenario · hard · C
A company deploys a new application version to an EC2 Auto Scaling group and wants to replace instances gradually with the new version, keeping the old version running until the new one is healthy, with rollback on failure. Which AWS service and strategy should they use?
- A. AWS CodeDeploy with an all-at-once deployment
- B. AWS CodePipeline with no strategy
- C. AWS CodeDeploy with a blue/green deployment  ✅
- D. EC2 Auto Scaling replacing instances manually
Rationale: AWS CodeDeploy supports blue/green deployments for EC2, provisioning the new environment and shifting traffic with rollback on failure.
Takeaway: CodeDeploy blue/green deploys with rollback.
Links: Working with deployment configurations in CodeDeploy - AWS CodeDeploy — https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-configurations.html

## aws-sap-c03-288 — 5.2 · scenario · hard · D
A company's CodePipeline builds in one Region but must deploy the same release to production stacks in several Regions, with a stage per Region. Which CodePipeline capability should they use?
- A. A single deploy stage to one Region
- B. Manual deployments per Region
- C. CloudFormation drift detection per Region
- D. CodePipeline with a deploy stage per Region  ✅
Rationale: CodePipeline can include multiple deployment stages, each targeting a different Region, to release to several Regions from one pipeline.
Takeaway: CodePipeline deploys to multiple Regions in stages.
Links: What is AWS CodePipeline? - AWS CodePipeline — https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome.html

## aws-sap-c03-289 — 5.2 · concept · easy · A
A team must compare several foundation models on quality, accuracy, and safety before choosing one for production. Which Amazon Bedrock feature should they use?
- A. Amazon Bedrock Evaluations to compare models  ✅
- B. Amazon Bedrock Guardrails for content
- C. Amazon Bedrock Knowledge Bases
- D. Amazon Bedrock Agents
Rationale: Amazon Bedrock Evaluations let you compare foundation models on quality, accuracy, and safety before production use.
Takeaway: Bedrock Evaluations compare models before production.
Links: Amazon Bedrock — https://docs.aws.amazon.com/bedrock/latest/userguide/evaluations.html

## aws-sap-c03-290 — 5.2 · scenario · medium · B
Before a release reaches production, a release manager must review and approve it in the pipeline, and the pipeline must not deploy until approval is given. Which CodePipeline feature should they use?
- A. A source stage that only pulls code
- B. A manual approval action before deploy  ✅
- C. A build stage with no test gates
- D. An SNS notification to the team
Rationale: CodePipeline manual approval actions pause the pipeline until an approver approves, gating production deployment.
Takeaway: Manual approval gates the production deploy.
Links: Add a manual approval action to a stage - AWS CodePipeline — https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html

## aws-sap-c03-291 — 5.3 · concept · medium · C
A team wants to collect metrics, logs, and traces from their applications using open standards and send them to CloudWatch and X-Ray. Which AWS service should they use?
- A. Amazon CloudWatch Logs for logs only
- B. AWS X-Ray daemon for traces only
- C. AWS Distro for OpenTelemetry (ADOT)  ✅
- D. Amazon EventBridge for event routing
Rationale: AWS Distro for OpenTelemetry provides a standards-based way to collect metrics, logs, and traces and send them to CloudWatch and X-Ray.
Takeaway: ADOT collects metrics, logs, and traces.
Links: AWS Distro for OpenTelemetry — https://docs.aws.amazon.com/otel/latest/what-is-opentelemetry.html

## aws-sap-c03-292 — 5.3 · scenario · medium · D
A team runs Amazon EKS and wants to collect metrics and logs from their containers, including cluster and pod-level metrics, surfaced in CloudWatch dashboards. Which CloudWatch feature should they enable?
- A. CloudWatch Logs Insights for text only
- B. CloudWatch RUM for end users
- C. CloudWatch anomaly detection
- D. CloudWatch Container Insights for EKS  ✅
Rationale: CloudWatch Container Insights collects metrics and logs from EKS and ECS clusters, pods, and tasks, surfacing them in dashboards.
Takeaway: Container Insights surfaces EKS cluster and pod metrics.
Links: Container Insights for Amazon EKS - Amazon CloudWatch — https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/ContainerInsights.html

## aws-sap-c03-293 — 5.3 · scenario · hard · A
A company wants to forward all CloudWatch Logs from many accounts to a central security account in near real time for aggregation, without each account managing its own copy. Which CloudWatch Logs feature should they use?
- A. CloudWatch Logs subscriptions to a central account  ✅
- B. Downloading logs to S3 each night
- C. Running CloudTrail in each account
- D. CloudWatch Logs Insights queries per account
Rationale: CloudWatch Logs cross-account subscriptions forward log events in near real time to a central destination account for aggregation.
Takeaway: Cross-account subscriptions forward logs centrally.
Links: Real-time processing of log data with subscriptions - Amazon CloudWatch Logs — https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/Subscriptions.html

## aws-sap-c03-294 — 5.3 · concept · medium · B
A team wants to monitor the real user experience of their web application, including page load times and client-side errors, from actual user sessions. Which CloudWatch feature should they use?
- A. CloudWatch Synthetics canaries
- B. CloudWatch RUM for real user data  ✅
- C. CloudWatch Container Insights
- D. CloudWatch anomaly detection
Rationale: CloudWatch RUM collects real user performance and error data from actual browser sessions to monitor user experience.
Takeaway: CloudWatch RUM monitors real user sessions.
Links: CloudWatch RUM - Amazon CloudWatch — https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-RUM.html

## aws-sap-c03-295 — 5.3 · concept · hard · C
A team wants to define service-level objectives for their application, such as 99.9% availability, with CloudWatch automatically tracking burn rate and alerting before the budget is exceeded. Which CloudWatch feature should they use?
- A. CloudWatch Logs Insights for log queries
- B. CloudWatch Container Insights metrics
- C. CloudWatch Application Signals for SLOs  ✅
- D. CloudWatch RUM for UX
Rationale: CloudWatch Application Signals lets you define SLOs with measurable indicators and burn-rate-based alerting for application services.
Takeaway: Application Signals tracks SLOs and burn rate.
Links: Amazon CloudWatch — https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-Application-Signals.html

## aws-sap-c03-296 — 5.4 · scenario · easy · D
A team is preparing to scale a service and wants to know whether they will hit AWS service limits, and to request increases automatically before they run out. Which AWS service should they use?
- A. AWS Trusted Advisor limit checks
- B. AWS Cost Explorer for cost
- C. AWS Budgets for spend
- D. AWS Service Quotas to manage limits  ✅
Rationale: AWS Service Quotas lists service limits, monitors usage, and lets you request increases (including via CloudWatch alarms) before hitting limits.
Takeaway: Service Quotas tracks and raises service limits.
Links: What is Service Quotas? - Service Quotas — https://docs.aws.amazon.com/servicequotas/latest/userguide/intro.html

## aws-sap-c03-297 — 5.4 · concept · medium · A
A service calls a third-party API that sometimes fails for short periods. The team wants to stop sending requests when failures persist, and to retry with increasing wait times when they do. Which two patterns should they apply?
- A. A circuit breaker with retry and backoff  ✅
- B. A single retry with no delay or backoff
- C. Increasing the request timeout only
- D. Disabling retries and failing fast
Rationale: A circuit breaker stops calls when failures persist, and retry with exponential backoff applies increasing delays between retries to avoid overwhelming the service.
Takeaway: Circuit breaker plus exponential backoff.
Links: Reliability - AWS Well-Architected Framework — https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/welcome.html

## aws-sap-c03-298 — 5.4 · concept · medium · B
An Auto Scaling group needs to scale based on a target metric value (like 50% CPU) rather than specific threshold breaches. Which scaling policy should they use?
- A. A step scaling policy
- B. A target tracking scaling policy  ✅
- C. A predictive scaling policy
- D. A scheduled scaling policy
Rationale: A target tracking scaling policy maintains a target metric value (e.g., 50% CPU) by adjusting capacity automatically as the metric changes.
Takeaway: Target tracking holds a target metric value.
Links: Target tracking scaling policies for Amazon EC2 Auto Scaling - Amazon EC2 Auto Scaling — https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-scaling-target-tracking.html

## aws-sap-c03-299 — 5.4 · scenario · medium · C
A Lambda function processes asynchronous events, and a few events fail after all retries. The team wants to keep those failed events for later inspection rather than losing them. What should they configure?
- A. A longer function timeout setting
- B. More provisioned concurrency for cold starts
- C. A dead-letter queue for failed events  ✅
- D. A higher memory allocation
Rationale: For async invocations, Lambda retries twice; an on-failure destination or dead-letter queue sends events that exhaust retries for later inspection.
Takeaway: A DLQ or on-failure destination keeps failed events.
Links: Invoking a Lambda Event Function asynchronously - AWS Lambda — https://docs.aws.amazon.com/lambda/latest/dg/invocation-async.html

## aws-sap-c03-300 — 5.4 · scenario · hard · D
A company wants a centralized service to run incidents, with chat channels, escalation plans, and automated runbooks that engage on-call responders when a critical alarm fires. Which AWS service should they use?
- A. AWS Systems Manager Patch Manager
- B. AWS Systems Manager Parameter Store
- C. Amazon CloudWatch Logs
- D. AWS Systems Manager Incident Manager  ✅
Rationale: Systems Manager Incident Manager provides incident management with chat, escalation plans, engagement, and automated runbook engagement on alarms.
Takeaway: Incident Manager runs incidents with runbooks.
Links: What Is AWS Systems Manager Incident Manager? - Incident Manager — https://docs.aws.amazon.com/incident-manager/latest/userguide/what-is-incident-manager.html

