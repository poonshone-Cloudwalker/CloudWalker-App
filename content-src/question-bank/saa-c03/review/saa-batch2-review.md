# SAA-C03 batch 2 review (Domain 2)

All drafts (`origin: generated-practice`, `reviewStatus: draft`). Bold = correct answer.

## aws-saa-c03-231 · Skill 2.1.2 · concept · easy
A web tier handles more load by adding more EC2 instances behind a load balancer. What kind of scaling is this?

- A. Vertical scaling, which moves to a larger instance type  
  _Why not:_ Vertical scaling changes instance size, not count.
- B. Diagonal scaling, which changes the instance family  
  _Why not:_ Diagonal scaling isn't the term for adding instances.
- **C. Horizontal scaling, which adds more instances**
- D. Static scaling, which keeps a fixed instance count  
  _Why not:_ A fixed count doesn't scale at all.

**Why:** Adding or removing instances is horizontal scaling (scaling out and in). Moving to a bigger instance is vertical scaling.

Docs: [What is Amazon EC2 Auto Scaling? - Amazon EC2 Auto Scaling](https://docs.aws.amazon.com/autoscaling/ec2/userguide/what-is-amazon-ec2-auto-scaling.html), [REL05-BP06 Make systems stateless where possible - Reliability Pillar](https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/rel_mitigate_interaction_failure_stateless.html)

## aws-saa-c03-232 · Skill 2.1.3 · concept · easy
Consumers poll an SQS queue that is often empty, and the team pays for many empty responses. Which setting reduces them?

- A. A shorter message retention period on the queue  
  _Why not:_ Retention controls how long messages are kept.
- B. A longer visibility timeout for received messages  
  _Why not:_ Visibility timeout affects messages already received.
- C. A dead-letter queue for messages that fail often  
  _Why not:_ A DLQ holds failed messages.
- **D. Long polling, with a receive wait time of up to 20 s**

**Why:** Long polling waits for messages to arrive, up to 20 seconds, which cuts empty responses and cost.

Docs: [Amazon SQS short and long polling - Amazon Simple Queue Service](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-short-and-long-polling.html)

## aws-saa-c03-233 · Skill 2.1.3 · concept · easy
What is the main delivery difference between Amazon SNS and Amazon SQS?

- **A. SNS pushes each message to subscribers; SQS consumers poll for them**
- B. SNS stores messages for 14 days; SQS deletes them as they arrive  
  _Why not:_ SNS doesn't store messages for consumers to pull.
- C. SNS works only inside a VPC; SQS works only over the internet  
  _Why not:_ Neither has that network rule.
- D. SNS needs consumers to poll; SQS pushes messages to endpoints  
  _Why not:_ That reverses the two models.

**Why:** SNS is publish/subscribe: it pushes messages to subscribers. SQS is a queue that consumers poll.

Docs: [What is Amazon SNS? - Amazon Simple Notification Service](https://docs.aws.amazon.com/sns/latest/dg/welcome.html), [What is Amazon Simple Queue Service? - Amazon Simple Queue Service](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/welcome.html)

## aws-saa-c03-234 · Skill 2.1.6 · concept · easy
An app stores images and reads them through HTTP API calls rather than a mounted file system. Which storage type does this describe?

- A. Block storage, such as an Amazon EBS volume  
  _Why not:_ EBS volumes are attached as block devices.
- **B. Object storage, such as Amazon S3**
- C. File storage, such as Amazon EFS  
  _Why not:_ EFS is mounted as a file system.
- D. Instance store, attached to the host  
  _Why not:_ Instance store is a local block device.

**Why:** Amazon S3 is object storage: objects are stored and read through API calls, not mounted as a disk or file share.

Docs: [What is Amazon S3? - Amazon Simple Storage Service](https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html)

## aws-saa-c03-235 · Skill 2.1.7 · scenario · easy
Partners send daily files to a company over SFTP. The company wants the files in S3 and doesn't want to run its own SFTP servers. What should it use?

- A. An EC2 instance running an SFTP server that copies files to S3  
  _Why not:_ That means running servers, which the company wants to avoid.
- B. Amazon S3 Transfer Acceleration turned on for the target bucket  
  _Why not:_ Transfer Acceleration doesn't provide SFTP.
- **C. AWS Transfer Family with an SFTP endpoint that stores in S3**
- D. AWS DataSync agents installed at each of the partner sites  
  _Why not:_ DataSync isn't an SFTP endpoint for outside partners.

**Why:** Transfer Family is a managed service for SFTP and other protocols, with S3 as storage.

Docs: [What is AWS Transfer Family? - AWS Transfer Family](https://docs.aws.amazon.com/transfer/latest/userguide/what-is-aws-transfer-family.html)

## aws-saa-c03-236 · Skill 2.1.1 · concept · hard
An order workflow in Step Functions must pause until a manager approves the order in a separate system, which can take days. Which pattern fits?

- A. A Wait state set to 24 hours, repeated in a loop until approval  
  _Why not:_ Looping Wait states guess at timing and waste transitions.
- B. A Lambda function that polls the approval system every minute  
  _Why not:_ Polling adds cost and code.
- C. A Parallel state that runs the approval and the order at once  
  _Why not:_ Running both at once doesn't wait for approval.
- **D. The wait-for-callback pattern with a task token sent for approval**

**Why:** With .waitForTaskToken, Step Functions pauses until the token is returned, such as when a person approves.

Docs: [Discover service integration patterns in Step Functions - AWS Step Functions](https://docs.aws.amazon.com/step-functions/latest/dg/connect-to-resource.html)

## aws-saa-c03-237 · Skill 2.1.2 · concept · medium
A REST API returns the same product data to many callers, and the backend is overloaded. Which API Gateway feature reduces the calls that reach it?

- **A. Stage caching, which serves responses for a TTL**
- B. A usage plan that raises each client's quota  
  _Why not:_ Raising quotas sends more calls, not fewer.
- C. A custom domain name for the API's stages  
  _Why not:_ A domain name doesn't reduce calls.
- D. Request validation for the API's methods  
  _Why not:_ Validation rejects bad requests, not repeats.

**Why:** API caching stores responses for a TTL (300 seconds by default), which reduces calls to the endpoint.

Docs: [Cache settings for REST APIs in API Gateway - Amazon API Gateway](https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-caching.html)

## aws-saa-c03-238 · Skill 2.1.6 · concept · easy
How does Amazon CloudFront speed up delivery of static content to users around the world?

- A. It copies the origin server into every AWS Region  
  _Why not:_ CloudFront doesn't copy servers into Regions.
- **B. It caches content at edge locations near the users**
- C. It compresses every object to under one kilobyte  
  _Why not:_ It can compress, but not to a fixed size.
- D. It moves users' traffic onto a dedicated network line  
  _Why not:_ That describes Direct Connect, not CloudFront.

**Why:** CloudFront routes requests to the nearest edge location and serves cached content from there.

Docs: [What is Amazon CloudFront? - Amazon CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Introduction.html)

## aws-saa-c03-239 · Skill 2.1.4 · concept · easy
When moving an application into containers on Amazon ECS, what describes the container images, CPU, memory and ports to run?

- A. An Auto Scaling launch template for the cluster  
  _Why not:_ Launch templates describe EC2 instances.
- B. An AppSpec file in the application repository  
  _Why not:_ AppSpec files are for CodeDeploy.
- **C. A task definition, written as a JSON blueprint**
- D. A CloudFront behavior for the application path  
  _Why not:_ CloudFront behaviors route web requests.

**Why:** A task definition is a JSON blueprint that describes one or more containers and their settings.

Docs: [Amazon ECS task definitions - Amazon Elastic Container Service](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task_definitions.html)

## aws-saa-c03-240 · Skill 2.1.5 · scenario · hard
A nightly batch job runs for about two hours in one process. The team wants no servers to manage. Why is AWS Lambda a poor fit, and what fits better?

- A. Lambda can't run on a schedule; use Amazon EC2 Spot Instances  
  _Why not:_ Lambda can run on a schedule.
- B. Lambda can't read from S3; use an Amazon EMR cluster instead  
  _Why not:_ Lambda can read from S3.
- C. Lambda costs more per hour of use; use an EC2 Reserved Instance  
  _Why not:_ Cost isn't the blocker; EC2 also adds servers.
- **D. One invocation can't run that long; use a task on AWS Fargate**

**Why:** A Lambda invocation can run for at most 30 minutes. A container task on Fargate runs as long as needed with no servers to manage.

Docs: [Lambda quotas - AWS Lambda](https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html), [AWS Fargate for Amazon ECS - Amazon Elastic Container Service](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/AWS_Fargate.html)

## aws-saa-c03-241 · Skill 2.1.6 · concept · hard
A team sends report queries to an RDS read replica. Why might a report miss a row that was written to the primary a moment ago?

- **A. Replication to read replicas is asynchronous, so they can lag**
- B. Read replicas only receive changes once a day at midnight  
  _Why not:_ Replication is continuous, not daily.
- C. Read replicas copy only tables that have a primary key  
  _Why not:_ There's no primary-key rule like that.
- D. Reads on a replica are served from a weekly snapshot  
  _Why not:_ Replicas don't serve reads from snapshots.

**Why:** RDS copies changes to read replicas asynchronously, so a replica can lag behind the primary.

Docs: [Working with DB instance read replicas - Amazon Relational Database Service](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ReadRepl.html)

## aws-saa-c03-242 · Skill 2.1.5 · concept · hard
An Application Load Balancer routes /api/* to containers. The team wants /webhook to be served by a Lambda function behind the same ALB. Is this possible?

- A. No, an ALB can only route to EC2 instances and IP addresses  
  _Why not:_ ALBs also support Lambda targets.
- **B. Yes, Lambda functions can be registered as ALB targets**
- C. No, Lambda functions can only be called through API Gateway  
  _Why not:_ ALBs can invoke Lambda directly.
- D. Yes, but only through a Network Load Balancer placed in front  
  _Why not:_ No NLB is needed.

**Why:** Lambda functions can be registered as targets of an ALB, and a listener rule can route requests to them.

Docs: [Use Lambda functions as targets of an Application Load Balancer - Elastic Load Balancing](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/lambda-functions.html)

## aws-saa-c03-243 · Skill 2.1.3 · scenario · medium
An order service writes to an SQS queue. The processing service may be down for up to a week during a migration. How should the queue be set so no orders are lost?

- A. Keep the default retention, which holds messages for 30 days  
  _Why not:_ The default is 4 days, not 30.
- B. Turn on long polling so messages wait for the consumer  
  _Why not:_ Long polling doesn't change retention.
- **C. Raise message retention, which can be set up to 14 days**
- D. Raise the visibility timeout to seven days on the queue  
  _Why not:_ Visibility timeout applies to received messages.

**Why:** SQS keeps messages for 4 days by default; retention can be raised to a maximum of 14 days.

Docs: [Amazon SQS message quotas - Amazon Simple Queue Service](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/quotas-messages.html), [What is Amazon Simple Queue Service? - Amazon Simple Queue Service](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/welcome.html)

## aws-saa-c03-244 · Skill 2.1.2 · concept · hard
Workers in an Auto Scaling group read from an SQS queue. Which metric does AWS suggest for scaling them?

- A. Average CPU use of the worker instances alone  
  _Why not:_ CPU may not track queue depth.
- B. Number of messages deleted from the queue each hour  
  _Why not:_ Deleted messages show past work, not backlog.
- C. Number of instances that passed their health checks  
  _Why not:_ Healthy count doesn't show demand.
- **D. Backlog per instance: visible messages divided by instances**

**Why:** AWS suggests a backlog-per-instance metric, compared with an acceptable backlog per instance, as the target for scaling.

Docs: [Scaling policy based on Amazon SQS - Amazon EC2 Auto Scaling](https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-using-sqs-queue.html)

## aws-saa-c03-245 · Skill 2.2.6 · concept · easy
What does the recovery point objective (RPO) of a workload measure?

- **A. The longest data loss, in time, that is acceptable**
- B. The longest downtime that is acceptable after a failure  
  _Why not:_ That is the RTO.
- C. The number of backups that are stored in another Region  
  _Why not:_ RPO isn't a count of backups.
- D. The percentage of requests that succeed in one month  
  _Why not:_ That is an availability measure.

**Why:** RPO is the maximum acceptable time since the last data recovery point. RTO is the maximum acceptable downtime.

Docs: [Business continuity plan (BCP) - Disaster Recovery of Workloads on AWS](https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/business-continuity-plan-bcp.html)

## aws-saa-c03-246 · Skill 2.2.6 · concept · hard
What separates a warm standby DR strategy from pilot light?

- A. Warm standby keeps only backups; pilot light runs the full stack  
  _Why not:_ That reverses them, and pilot light doesn't run the full stack.
- **B. Warm standby runs a scaled-down working copy; pilot light keeps servers off**
- C. Warm standby works only in one AZ; pilot light spans two Regions  
  _Why not:_ Both are used across Regions.
- D. Warm standby has no data copy; pilot light copies data each night  
  _Why not:_ Both keep data copies.

**Why:** Pilot light keeps data live but servers switched off. Warm standby runs a scaled-down but working copy that can take traffic.

Docs: [Disaster recovery options in the cloud - Disaster Recovery of Workloads on AWS](https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-options-in-the-cloud.html)

## aws-saa-c03-247 · Skill 2.2.2 · scenario · hard
A DR plan fails over to a second Region by scaling up 200 instances there. In a test, launches stop early with quota errors. What should have been done?

- A. Nothing, since quotas follow the account to every Region at once  
  _Why not:_ Many quotas are Region-specific.
- B. Use larger instances, because quotas only limit instance count  
  _Why not:_ Changing size doesn't avoid quota limits.
- **C. Request matching quota increases in the DR Region ahead of time**
- D. Move the account into AWS Organizations to lift Region quotas  
  _Why not:_ Organizations doesn't lift quotas.

**Why:** Many service quotas are per Region, so the DR Region needs its own increases before a failover.

Docs: [What is Service Quotas? - Service Quotas](https://docs.aws.amazon.com/servicequotas/latest/userguide/intro.html)

## aws-saa-c03-248 · Skill 2.2.1 · concept · hard
What does an immutable infrastructure approach mean for releasing a change to a fleet of servers?

- A. Patch each running server in place, one at a time  
  _Why not:_ In-place patching is what immutable avoids.
- B. Freeze the servers so that no change is ever released  
  _Why not:_ Changes still ship, as replacements.
- C. Snapshot each server, then edit its files directly  
  _Why not:_ Editing servers is an in-place change.
- **D. Build new servers with the change and replace the old ones**

**Why:** Immutable infrastructure means no updates in place: changes ship as new resources that replace the old ones.

Docs: [REL08-BP04 Deploy using immutable infrastructure - Reliability Pillar](https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/rel_tracking_change_management_immutable_infrastructure.html)

## aws-saa-c03-249 · Skill 2.2.2 · concept · easy
A request passes through several microservices and is sometimes slow. Which service shows which component adds the delay?

- **A. AWS X-Ray**
- B. AWS Config  
  _Why not:_ Config records resource settings.
- C. AWS CloudTrail  
  _Why not:_ CloudTrail records API calls.
- D. AWS Trusted Advisor  
  _Why not:_ Trusted Advisor checks best practices.

**Why:** X-Ray traces requests across the services they touch, so slow components can be found.

Docs: [What is AWS X-Ray? - AWS X-Ray](https://docs.aws.amazon.com/xray/latest/devguide/aws-xray.html)

## aws-saa-c03-250 · Skill 2.2.8 · concept · easy
A support team wants to find out whether customer emails are positive or negative without building a model. Which service fits?

- A. Amazon Polly  
  _Why not:_ Polly turns text into speech.
- **B. Amazon Comprehend**
- C. Amazon Rekognition  
  _Why not:_ Rekognition analyzes images and video.
- D. Amazon Textract  
  _Why not:_ Textract extracts text from documents.

**Why:** Amazon Comprehend uses natural language processing to find sentiment, entities and key phrases in text.

Docs: [What is Amazon Comprehend? - Amazon Comprehend](https://docs.aws.amazon.com/comprehend/latest/dg/what-is.html)

## aws-saa-c03-251 · Skill 2.2.8 · concept · easy
An app must read news articles aloud to users in natural-sounding voices. Which managed service does this?

- A. Amazon Transcribe  
  _Why not:_ Transcribe turns speech into text.
- B. Amazon Translate  
  _Why not:_ Translate changes language.
- **C. Amazon Polly**
- D. Amazon Lex  
  _Why not:_ Lex builds chat and voice bots.

**Why:** Amazon Polly converts text into lifelike speech.

Docs: [What is Amazon Polly? - Amazon Polly](https://docs.aws.amazon.com/polly/latest/dg/what-is.html)

## aws-saa-c03-252 · Skill 2.2.5 · concept · hard
A team tries to add a Cross-Region Replication rule for DR and is told the configuration isn't valid. What is a requirement it may have missed?

- A. The destination must be in the same AWS account as the source  
  _Why not:_ Cross-account replication is supported.
- B. The source bucket must use the S3 One Zone-IA storage class  
  _Why not:_ There's no storage class requirement like that.
- C. Both buckets must be in Regions on the same continent  
  _Why not:_ Regions can be anywhere.
- **D. Both buckets must have versioning turned on**

**Why:** Replication needs versioning on both the source and destination buckets.

Docs: [Requirements and considerations for replication - Amazon Simple Storage Service](https://docs.aws.amazon.com/AmazonS3/latest/userguide/replication-requirements.html)

## aws-saa-c03-253 · Skill 2.2.5 · concept · hard
Why does S3 Standard keep data through the loss of a whole Availability Zone?

- **A. It stores data on devices in at least three AZs**
- B. It keeps a copy of all data in a second Region  
  _Why not:_ Cross-Region copies need replication.
- C. It writes data to the EBS volumes of each instance  
  _Why not:_ S3 doesn't use customers' EBS volumes.
- D. It holds data in memory until it is read again  
  _Why not:_ S3 doesn't hold data only in memory.

**Why:** S3 stores objects on multiple devices across at least three AZs in a Region, designed for 11 nines of durability.

Docs: [Data protection in Amazon S3 - Amazon Simple Storage Service](https://docs.aws.amazon.com/AmazonS3/latest/userguide/DataDurability.html)

## aws-saa-c03-254 · Skill 2.2.7 · scenario · hard
A legacy app runs on one EC2 instance and can't be changed to run on more than one. When the instance fails, someone must rebuild it by hand. What improves recovery with no code change?

- A. Move the app to Lambda, with no changes to its code  
  _Why not:_ Lambda needs the app to be rewritten.
- **B. Put it in an Auto Scaling group with min and max of 1**
- C. Take a daily snapshot and keep it in another Region  
  _Why not:_ Snapshots help restore data, not replace instances automatically.
- D. Run a second copy in another AZ, writing the same files  
  _Why not:_ The app can't run as two copies.

**Why:** An Auto Scaling group with one instance replaces it automatically when health checks fail, with no change to the app.

Docs: [Health checks for instances in an Auto Scaling group - Amazon EC2 Auto Scaling](https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-health-checks.html)

## aws-saa-c03-255 · Skill 2.2.3 · scenario · medium
A business needs at least four working web servers behind its ALB at all times. Which CloudWatch metric should drive the alarm?

- A. The ALB's RequestCount for the target group  
  _Why not:_ RequestCount shows traffic, not working servers.
- B. The ALB's ConsumedLCUs for the load balancer  
  _Why not:_ LCUs measure usage for billing.
- **C. The ALB's HealthyHostCount for the target group**
- D. The ALB's ProcessedBytes for the load balancer  
  _Why not:_ ProcessedBytes shows data volume.

**Why:** HealthyHostCount shows how many targets are healthy, which maps directly to the four-server requirement.

Docs: [CloudWatch metrics for your Application Load Balancer - Elastic Load Balancing](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-cloudwatch-metrics.html)

## aws-saa-c03-256 · Skill 2.2.1 · concept · hard
Infrastructure is deployed with CloudFormation, but someone may have changed resources by hand. How can the team find these changes?

- A. Run a change set against the stack's current template  
  _Why not:_ A change set previews template changes, not manual changes.
- B. Delete the stack and see which resources fail to delete  
  _Why not:_ Deleting the stack is destructive.
- C. Turn on termination protection for the stack and wait  
  _Why not:_ Termination protection only blocks stack deletion.
- **D. Run drift detection on the stack and its resources**

**Why:** Drift detection finds stack resources whose configuration differs from what the template expects.

Docs: [Detect unmanaged configuration changes to stacks and resources with drift detection - AWS CloudFormation](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift.html)
