# Answer-length re-authoring review — DVA-C03

Pack file: `content-packs/aws-dva-c03-practice.json`  
Pack version: 2026.12.08  
Checksum: `a79cbba10d8c4f44102041c9f58f20bf74f5f3df7a4035638b401cc28d72d009`

This batch re-authors the options of 6 questions whose correct answer was a length giveaway (correct option >1.25× the second-longest, or <0.6× the second-shortest). The correct answer, `correct_index`, rationale and docLinks are unchanged; only option wording was adjusted so distractors are comparably specific and length no longer signals the answer. Answer-letter counts are therefore unchanged.

---
### aws-dva-c03-011

- **Domain:** 1. Development with AWS Services (D1) — 1.3 Use data stores during application development
- **Type / difficulty:** scenario / easy

**Stem:** A bucket collects application debug logs that are read briefly after upload and then kept for audit for a year before deletion. Storage cost is the main concern after the first weeks. Which feature reduces cost while keeping the logs retrievable for the audit period?

- [ ] Create an S3 lifecycle rule that deletes the logs after 30 days.
- [ ] Enable S3 Versioning and delete the noncurrent versions after one year for retention.
- [ ] Copy the logs to a second bucket in a cheaper Region each week.
- [x] Transition logs to infrequent-access storage by lifecycle rule and expire after one year.

**Correct rationale:** Lifecycle rules can transition objects to lower-cost storage classes and expire them later, matching the short read pattern followed by a year of retention.

**Why distractors are wrong:**
- Deleting after 30 days breaks the one-year audit retention.
- Versioning governs object versions, not storage cost for current objects.
- Cross-Region copies double management effort and do not remove the original objects' cost.

**Docs:**
- [Managing your storage lifecycle](https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lifecycle-mgmt.html)

---
### aws-dva-c03-080

- **Domain:** 3. Testing and Deployment (D3) — 3.1 Prepare application artifacts to be deployed to AWS
- **Type / difficulty:** scenario / medium

**Stem:** A containerized service runs on ECS. Operations must define the service's image, port mappings, CPU and memory in one versioned artifact that task runs reference, and updates to that artifact must not require rebuilding the image. Which ECS object fits?

- [ ] The ECS cluster's configuration for the service.
- [ ] The Elastic Load Balancer target group configured for the service
- [x] A task definition that declares the image, ports, and resource requirements.
- [ ] The container image's Dockerfile used to build it.

**Correct rationale:** A task definition is the versioned declaration of image, ports, and resources that task runs reference; changing it does not rebuild the image.

**Why distractors are wrong:**
- Cluster configuration governs infrastructure, not the service's runtime declaration.
- A target group routes traffic and holds no image or resource settings.
- The Dockerfile builds the image; the requirement excludes rebuilding it.

**Docs:**
- [Amazon ECS task definitions](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task_definitions.html)

---
### aws-dva-c03-086

- **Domain:** 3. Testing and Deployment (D3) — 3.3 Deploy code by using AWS continuous integration and continuous delivery (CI/CD) services
- **Type / difficulty:** scenario / hard

**Stem:** A serverless API's function is invoked by API Gateway. Releases must shift a small percentage of traffic to the new version, hold there while error metrics are checked, then continue — with automatic rollback if errors rise. The compute must stay Lambda. Which mechanism fits?

- [ ] Increasing the function's reserved concurrency and redeploying the function.
- [ ] Redeploy the function under a new name and then update the API integration by hand.
- [x] A CodeDeploy Lambda deployment with a canary traffic-shifting configuration and alarm-based rollback
- [ ] Publish a new layer version and let functions adopt it at their own pace.

**Correct rationale:** CodeDeploy supports traffic-shifting deployments for Lambda versions with canary or linear configurations and automatic rollback on CloudWatch alarms.

**Why distractors are wrong:**
- Concurrency changes capacity, not release safety.
- A manual rename-and-repoint has no percentage shifting or automatic rollback.
- Layers ship dependencies; they do not shift traffic between function versions.

**Docs:**
- [Deployment configurations in CodeDeploy](https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-configurations.html)

---
### aws-dva-c03-092

- **Domain:** 4. Troubleshooting and Optimization (D4) — 4.1 Assist in a root cause analysis
- **Type / difficulty:** scenario / hard

**Stem:** A security tool must receive application log events in near-real time for its own analysis, without the applications writing anywhere except CloudWatch Logs, and without polling the log groups. Which mechanism forwards the events?

- [ ] A scheduled Lambda that reads the log group contents on a timer.
- [ ] A nightly export of the log groups to S3, with the destination bucket settings unchanged.
- [ ] The applications posting each log line to the security tool directly
- [x] A subscription filter on the log groups, streaming matching log events to the security tool's stream.

**Correct rationale:** Subscription filters push log events in near-real time from CloudWatch Logs to destinations such as Kinesis streams.

**Why distractors are wrong:**
- A scheduled reader is polling with delay, which the requirement excludes.
- Nightly export is neither real time nor continuous.
- Direct dual-writing couples the applications to the tool and defeats the single logging path.

**Docs:**
- [CloudWatch Logs subscriptions](https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/Subscriptions.html)

---
### aws-dva-c03-099

- **Domain:** 4. Troubleshooting and Optimization (D4) — 4.3 Optimize applications by using AWS services and features
- **Type / difficulty:** scenario / hard

**Stem:** Tracing every request through a high-traffic API costs more than the team can justify, yet the on-call team must still see traces when latency crosses a slow threshold or errors occur. Which configuration balances both?

- [ ] Sampling only the first request of every hour for traces, leaving the tracing behavior unchanged.
- [ ] Tracing every request and paying the cost with the stated behavior unchanged.
- [ ] Turning tracing off and relying on log text with the logging behavior unchanged.
- [x] Sampling rules that trace a small baseline share of requests plus all requests that exceed latency or error conditions.

**Correct rationale:** Sampling rules combine a low baseline rate with unconditional tracing of anomalous requests, cutting cost while keeping the traces incidents need.

**Why distractors are wrong:**
- Hourly sampling captures nothing relevant to a specific slow or failing request.
- Tracing everything is the cost being cut.
- No tracing leaves incidents blind by design.

**Docs:**
- [AWS X-Ray concepts](https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html)

---
### aws-dva-c03-136

- **Domain:** 3. Testing and Deployment (D3) — 3.3 Deploy code by using AWS continuous integration and continuous delivery (CI/CD) services
- **Type / difficulty:** scenario / medium

**Stem:** A team's code lives in a third-party hosted repository. The pipeline must trigger on commits without any long-lived credentials for the repository stored in AWS. Which mechanism fits?

- [ ] A long-lived personal access token stored in a pipeline variable for source polling.
- [x] A CodePipeline connection to the third-party source using the connections feature, which authorizes via the provider's app.
- [ ] A scheduled export of the repository into an S3 bucket for the pipeline to poll.
- [ ] A web page that the team must check by hand to start deployments after each push to the repository.

**Correct rationale:** Connections authorize the third-party provider through its app integration, so commits trigger the pipeline without stored tokens.

**Why distractors are wrong:**
- A stored personal access token is the long-lived credential the requirement excludes.
- Scheduled exports add lag and copy the repository without a trigger path.
- Manual checks defeat the automatic triggering the pipeline exists for.

**Docs:**
- [Working with connections](https://docs.aws.amazon.com/codepipeline/latest/userguide/connections.html)
