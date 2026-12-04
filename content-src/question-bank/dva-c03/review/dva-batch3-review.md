# DVA-C03 batch 3 review (Domains 3 and 4)

All drafts (`origin: generated-practice`, `reviewStatus: draft`). Bold = correct answer.

## aws-dva-c03-257 · Skill 3.1.2 · concept · easy
Why do the Amazon ECS docs advise tagging each container image build with a version instead of always deploying the latest tag?

- **A. A version tag names one exact build, so every task runs the same code**
- B. The latest tag is rejected by Amazon ECR when images are pushed  
  _Why not:_ ECR accepts the latest tag.
- C. Version tags make the image smaller when it is pulled by a task  
  _Why not:_ Tags don't change image size.
- D. Only version-tagged images can be scanned for known vulnerabilities  
  _Why not:_ Scanning doesn't depend on the tag name.

**Why:** The docs say to use tags to version images; latest is only a pointer that moves, so tasks started at different times can run different builds.

Docs: [Architect your application for Amazon ECS - container image considerations - Amazon ECS](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/container-considerations.html), [Preventing image tags from being overwritten in Amazon ECR - Amazon ECR](https://docs.aws.amazon.com/AmazonECR/latest/userguide/image-tag-mutability.html)

## aws-dva-c03-258 · Skill 3.1.2 · concept · medium
A team wants to make sure that a tag such as v2.4.0 in its Amazon ECR repository can never be pointed at a different image later. Which setting does this?

- A. A lifecycle policy that expires untagged images after one day  
  _Why not:_ Lifecycle policies delete images; they don't protect tags.
- **B. Tag immutability turned on for the repository**
- C. Enhanced scanning turned on for every image push  
  _Why not:_ Scanning finds vulnerabilities; it doesn't lock tags.
- D. Cross-Region replication to a second repository  
  _Why not:_ Replication copies images; tags can still move.

**Why:** With tag immutability on, a push that reuses an existing tag is refused, so a version tag always names one image.

Docs: [Preventing image tags from being overwritten in Amazon ECR - Amazon ECR](https://docs.aws.amazon.com/AmazonECR/latest/userguide/image-tag-mutability.html), [Best practices for container images - Amazon ECS](https://docs.aws.amazon.com/AmazonECS/latest/bestpracticesguide/application.html)

## aws-dva-c03-259 · Skill 3.1.4 · concept · easy
How can a developer organize Parameter Store values so that each environment's settings can be read together?

- A. Put each environment's values in a separate AWS account only  
  _Why not:_ Separate accounts are possible but aren't how hierarchies work.
- B. Store every value in one parameter as a single long text string  
  _Why not:_ One large string is hard to manage and secure.
- **C. Name them as paths, such as /prod/orders/db-url and /dev/orders/db-url**
- D. Add the environment name as a suffix to each parameter's description  
  _Why not:_ Descriptions don't group parameters for reading.

**Why:** Parameter Store supports hierarchies: names built as paths with forward slashes, which can be read and secured by path.

Docs: [Working with parameter hierarchies in Parameter Store - AWS Systems Manager](https://docs.aws.amazon.com/systems-manager/latest/userguide/sysman-paramstore-hierarchies.html)

## aws-dva-c03-260 · Skill 3.1.4 · scenario · medium
A REST API has dev and prod stages. Each stage must call a different Lambda alias, but the team wants one set of method definitions. What should it use?

- A. Two copies of the API, one for each environment, kept in sync by hand  
  _Why not:_ Two copies double the maintenance the team wants to avoid.
- B. A Lambda environment variable read by API Gateway when it routes  
  _Why not:_ API Gateway can't read a function's environment variables.
- C. A usage plan for each stage that names the alias to be invoked  
  _Why not:_ Usage plans set quotas and throttling, not integrations.
- **D. A stage variable that holds the alias name in each stage**

**Why:** Stage variables are key-value pairs defined per stage. The integration can reference one, so each stage calls its own alias with the same methods.

Docs: [Use stage variables for a REST API in API Gateway - Amazon API Gateway](https://docs.aws.amazon.com/apigateway/latest/developerguide/stage-variables.html)

## aws-dva-c03-261 · Skill 3.1.5 · concept · easy
A REST API is deployed to a stage named beta. Which part of the default invoke URL identifies that stage?

- **A. The path segment after the host, such as /beta**
- B. A query string parameter named stage=beta on each call  
  _Why not:_ The stage isn't a query string parameter.
- C. A request header named x-stage that the caller must send  
  _Why not:_ No header selects the stage.
- D. A subdomain that starts with beta before the API ID  
  _Why not:_ The subdomain is the API ID, not the stage.

**Why:** The default invoke URL is https://{api-id}.execute-api.{region}.amazonaws.com/{stage}/, so the stage is the first path segment.

Docs: [Invoke REST APIs in API Gateway - Amazon API Gateway](https://docs.aws.amazon.com/apigateway/latest/developerguide/how-to-call-api.html)

## aws-dva-c03-262 · Skill 3.1.3 · concept · easy
Unless a project names a different file, where does AWS CodeBuild look for build commands?

- A. In a file named build.json inside the project's S3 bucket  
  _Why not:_ There is no default build.json.
- B. In the Dockerfile that is found in the source directory  
  _Why not:_ A Dockerfile isn't read as build commands.
- C. In the pipeline's stage settings within AWS CodePipeline  
  _Why not:_ The pipeline starts CodeBuild; the commands come from the buildspec.
- **D. In a buildspec.yml file at the root of the source code**

**Why:** By default CodeBuild expects a file named buildspec.yml in the root directory of the source.

Docs: [Build specification reference for CodeBuild - AWS CodeBuild](https://docs.aws.amazon.com/codebuild/latest/userguide/build-spec-ref.html)

## aws-dva-c03-263 · Skill 3.1.4 · scenario · medium
A team rolls out a configuration change with AWS AppConfig over 30 minutes. If its error-rate alarm fires during the rollout, the old configuration must come back without anyone acting. What should it set up?

- A. An Amazon EventBridge rule that deletes the configuration profile  
  _Why not:_ Deleting the profile breaks the application.
- B. A Lambda function that compares the two versions every minute  
  _Why not:_ Custom polling isn't needed and doesn't roll back by itself.
- **C. A CloudWatch alarm as a monitor on the AppConfig environment**
- D. A second environment that stays on the previous configuration  
  _Why not:_ A second environment doesn't revert the first one.

**Why:** AppConfig can watch CloudWatch alarms during a deployment and roll back automatically when one goes into the ALARM state.

Docs: [Monitoring deployments for automatic rollback - AWS AppConfig](https://docs.aws.amazon.com/appconfig/latest/userguide/monitoring-deployments.html), [Creating a deployment strategy - AWS AppConfig](https://docs.aws.amazon.com/appconfig/latest/userguide/appconfig-creating-deployment-strategy.html)

## aws-dva-c03-264 · Skill 3.2.3 · concept · easy
What does a developer supply when testing a Lambda function from the Lambda console?

- **A. A JSON event that the function receives as its input**
- B. A Dockerfile that is used to build the test runtime  
  _Why not:_ No Dockerfile is needed to test a function.
- C. A YAML template that describes the function's resources  
  _Why not:_ Templates deploy resources; they aren't test input.
- D. A CSV file that lists the expected outputs for each case  
  _Why not:_ The console doesn't take a CSV of expected outputs.

**Why:** A console test sends a JSON test event to the function as its event input; saved events can be shared.

Docs: [Testing Lambda functions in the console - AWS Lambda](https://docs.aws.amazon.com/lambda/latest/dg/testing-functions.html)

## aws-dva-c03-265 · Skill 3.2.1 · concept · hard
A pipeline runs the CloudFormation ValidateTemplate action and it passes, but stack creation still fails. Why is this possible?

- A. ValidateTemplate only works for templates written in JSON  
  _Why not:_ It accepts both JSON and YAML.
- **B. ValidateTemplate checks the format, not whether resources can be created**
- C. ValidateTemplate reads the template from the previous stack version  
  _Why not:_ It validates the template it is given.
- D. ValidateTemplate is limited to the first 100 resources in a file  
  _Why not:_ There is no such 100-resource limit on validation.

**Why:** ValidateTemplate checks that the template is valid JSON or YAML. It doesn't check that property values work or that resources can be created.

Docs: [ValidateTemplate - AWS CloudFormation API Reference](https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_ValidateTemplate.html)

## aws-dva-c03-266 · Skill 3.2.4 · concept · easy
Which statement about Lambda function versions is correct?

- A. A published version's code can be edited later in the console  
  _Why not:_ Published versions are immutable.
- B. Each alias always points at $LATEST and can't be changed  
  _Why not:_ An alias can point at any version and can be updated.
- **C. A published version's code is fixed; only $LATEST can change**
- D. Versions are created automatically on every code upload  
  _Why not:_ Versions are created when the developer publishes.

**Why:** Publishing creates a version whose code and most settings can't be changed. Only the unpublished version, $LATEST, is editable.

Docs: [Manage Lambda function versions - AWS Lambda](https://docs.aws.amazon.com/lambda/latest/dg/configuration-versions.html)

## aws-dva-c03-267 · Skill 3.2.4 · concept · easy
With AWS Amplify Hosting, how can a team give each Git branch, such as dev and main, its own deployed environment?

- A. Create a separate AWS account for every branch in the repository  
  _Why not:_ Separate accounts aren't needed.
- B. Copy the build output to a new S3 bucket for each branch by hand  
  _Why not:_ Amplify does this without manual copies.
- C. Add a CloudFront distribution for each branch in front of the app  
  _Why not:_ Amplify manages hosting per branch itself.
- **D. Connect the branches to the Amplify app so each one deploys on its own**

**Why:** Amplify Hosting supports branch deployments: each connected branch builds and deploys to its own environment.

Docs: [Feature branch deployments and team workflows - AWS Amplify Hosting](https://docs.aws.amazon.com/amplify/latest/userguide/multi-environments.html)

## aws-dva-c03-268 · Skill 3.2.2 · scenario · hard
A Python Lambda function calls DynamoDB through Boto3. Unit tests must run in CI with no AWS credentials and must check the exact request the code sends. What should the tests use?

- **A. The botocore Stubber, which queues expected requests and canned responses**
- B. A real DynamoDB table in a test account with full access granted  
  _Why not:_ A real table needs credentials and network access.
- C. AWS SAM to deploy the function and call it with a test event  
  _Why not:_ Deploying needs an AWS account; it isn't a unit test.
- D. A CloudFormation stack that creates a table for each test run  
  _Why not:_ Creating stacks needs credentials and is slow.

**Why:** botocore's Stubber replaces a client's calls with queued responses and checks the expected parameters, with no network or credentials.

Docs: [Stubber Reference - botocore documentation](https://botocore.amazonaws.com/v1/documentation/api/latest/reference/stubber.html)

## aws-dva-c03-269 · Skill 3.2.5 · concept · easy
Before a CI pipeline starts relying on unit tests that an AWS AI tool wrote for a new module, what step still matters?

- A. Nothing, because generated tests are always correct by design  
  _Why not:_ Generated tests can be wrong.
- **B. A developer reviews them to check they test the intended behavior**
- C. The tests are deleted and rewritten by hand to be sure they work  
  _Why not:_ Rewriting everything throws away the time saved.
- D. The module is frozen so that the tests never need to be changed  
  _Why not:_ Code still changes; tests change with it.

**Why:** The guide lists using AI tools to generate tests. Generated tests can be wrong or shallow, so a developer still reviews what they assert.

Docs: [Content Domain 3: Testing and Deployment - AWS Certified Developer - Associate (DVA-C03)](https://docs.aws.amazon.com/aws-certification/latest/developer-associate-03/developer-associate-03-domain3.html)

## aws-dva-c03-270 · Skill 3.2.1 · concept · medium
What does an AWS CDK snapshot test do?

- A. It deploys the stack and checks that each resource responds  
  _Why not:_ Snapshot tests don't deploy anything.
- B. It checks one property of one resource, such as a timeout value  
  _Why not:_ That is a fine-grained assertion.
- **C. It compares the synthesized template with a stored baseline template**
- D. It measures how long the stack takes to deploy to an account  
  _Why not:_ They don't measure deployment time.

**Why:** Snapshot tests compare the synthesized CloudFormation template with a stored baseline. Fine-grained assertions check single properties.

Docs: [Test AWS CDK applications - AWS Cloud Development Kit (AWS CDK) v2](https://docs.aws.amazon.com/cdk/v2/guide/testing.html)

## aws-dva-c03-271 · Skill 3.3.1 · scenario · hard
A function's dependencies come to 400 MB unzipped. The team uploads a .zip and gets a size error. Which change lets the function deploy?

- A. Upload the .zip through Amazon S3 instead of uploading it directly  
  _Why not:_ S3 lifts the 50 MB direct-upload limit, not the 250 MB unzipped limit.
- B. Split the code across three layers that are each 150 MB unzipped  
  _Why not:_ Layers count toward the same 250 MB total.
- C. Raise the function's memory to 10,240 MB before the upload  
  _Why not:_ Memory doesn't change package limits.
- **D. Package the function as a container image, which allows up to 10 GB**

**Why:** A .zip function and its layers are limited to 250 MB unzipped, whatever the upload path. Container images allow up to 10 GB.

Docs: [Lambda quotas - AWS Lambda](https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html), [Lambda deployment packages - AWS Lambda](https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-package.html)

## aws-dva-c03-272 · Skill 3.3.2 · scenario · medium
A team moves an ECS service to Fargate and wants to control traffic to each task with its own security group. Which fact supports this?

- **A. Fargate tasks use awsvpc mode, so each one gets its own network interface**
- B. Fargate tasks share the host's network, so one group covers them all  
  _Why not:_ Host network mode isn't used on Fargate.
- C. Fargate tasks can only be reached through a Network Load Balancer  
  _Why not:_ Tasks can be reached in other ways too.
- D. Fargate tasks need bridge mode, with ports mapped on each host  
  _Why not:_ Bridge mode isn't supported on Fargate.

**Why:** Fargate tasks use the awsvpc network mode: each task gets an elastic network interface with its own security groups.

Docs: [Amazon ECS task networking options for Fargate - Amazon ECS](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/fargate-task-networking.html), [AWS Fargate for Amazon ECS - Amazon ECS](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/AWS_Fargate.html)

## aws-dva-c03-273 · Skill 3.3.2 · concept · easy
How is an application usually deployed to an Amazon EKS cluster?

- A. By uploading a .zip file to the cluster's control plane endpoint  
  _Why not:_ The control plane doesn't take .zip uploads.
- **B. By applying a Kubernetes manifest with kubectl apply**
- C. By writing an AppSpec file for the cluster's worker nodes  
  _Why not:_ AppSpec files are for CodeDeploy.
- D. By creating an ECS task definition that names the cluster  
  _Why not:_ Task definitions are for ECS.

**Why:** Workloads on EKS are described in Kubernetes manifests (such as a Deployment and a Service) and applied with kubectl.

Docs: [Deploy a sample application on Linux - Amazon EKS](https://docs.aws.amazon.com/eks/latest/userguide/sample-deployment.html)

## aws-dva-c03-274 · Skill 3.3.4 · concept · easy
In AWS CodeDeploy, what is the AppSpec file used for?

- A. It sets the IAM permissions of the CodeDeploy service role  
  _Why not:_ Permissions come from IAM policies.
- B. It lists the Git branches that are allowed to start a deployment  
  _Why not:_ Branch rules belong to the source or pipeline.
- **C. It tells CodeDeploy how to deploy and which hooks to run**
- D. It stores the build logs from each previous deployment  
  _Why not:_ Logs aren't kept in the AppSpec file.

**Why:** The AppSpec file describes what to deploy and the lifecycle event hooks to run during the deployment.

Docs: [CodeDeploy AppSpec file reference - AWS CodeDeploy](https://docs.aws.amazon.com/codedeploy/latest/userguide/reference-appspec-file.html)

## aws-dva-c03-275 · Skill 3.3.6 · concept · medium
What is the difference between a canary and a linear CodeDeploy configuration for Lambda?

- A. Canary moves all traffic at once; linear moves it over two steps  
  _Why not:_ All at once is the AllAtOnce configuration.
- B. Canary is only for EC2 instances; linear is only for Lambda functions  
  _Why not:_ Both work for Lambda.
- C. Canary needs a load balancer; linear works without any load balancer  
  _Why not:_ Lambda traffic shifting uses aliases, not load balancers.
- **D. Canary shifts traffic in two steps; linear shifts equal steps over time**

**Why:** Canary shifts a share of traffic, waits, then shifts the rest. Linear shifts equal increments at set intervals.

Docs: [Working with deployment configurations in CodeDeploy - AWS CodeDeploy](https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-configurations.html)

## aws-dva-c03-276 · Skill 3.3.7 · scenario · hard
A stack update succeeds, but in the next ten minutes errors rise. The team wants CloudFormation itself to roll back the update when an error alarm fires in that window. What should it add?

- A. A DeletionPolicy of Retain on every resource that the stack updates  
  _Why not:_ DeletionPolicy keeps resources on delete; it doesn't roll back.
- B. Termination protection turned on for the stack in the console  
  _Why not:_ Termination protection stops stack deletion only.
- C. A stack policy that denies updates to the stack's resources  
  _Why not:_ Stack policies block updates; they don't react to alarms.
- **D. Rollback triggers that name the alarm and a monitoring time**

**Why:** Rollback triggers make CloudFormation watch named alarms during and after an update and roll back if one goes into ALARM.

Docs: [Roll back your CloudFormation stack on alarm breach with rollback triggers - AWS CloudFormation](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-rollback-triggers.html)

## aws-dva-c03-277 · Skill 3.3.8 · concept · easy
Which branching strategy keeps one main branch with short-lived branches and frequent merges?

- **A. Trunk-based development**
- B. Gitflow with release branches  
  _Why not:_ Gitflow uses several long-lived branches.
- C. One long-lived branch per developer  
  _Why not:_ Long-lived personal branches merge rarely.
- D. One permanent branch per customer  
  _Why not:_ Per-customer branches are long-lived forks.

**Why:** AWS Prescriptive Guidance describes trunk-based development as working off one main branch with small, frequent merges.

Docs: [Choosing a Git branching strategy - AWS Prescriptive Guidance](https://docs.aws.amazon.com/prescriptive-guidance/latest/choosing-git-branch-approach/introduction.html)

## aws-dva-c03-278 · Skill 3.3.5 · concept · medium
A team wants changes to stop before the Prod stage of a pipeline for a while, without editing or deleting the stage. What can it do?

- A. Delete the pipeline's artifact bucket until it is ready again  
  _Why not:_ Deleting the bucket breaks the whole pipeline.
- **B. Disable the transition into the Prod stage**
- C. Remove the source action's connection to the repository  
  _Why not:_ That stops all changes, not just Prod.
- D. Set the Prod stage's actions to run in a new AWS Region  
  _Why not:_ A new Region doesn't hold changes back.

**Why:** Transitions link stages and are enabled by default; disabling one stops revisions from moving into the next stage until it is enabled again.

Docs: [Disable or enable transitions (console) - AWS CodePipeline](https://docs.aws.amazon.com/codepipeline/latest/userguide/transitions.html)

## aws-dva-c03-279 · Skill 4.1.2 · concept · easy
Which Lambda metric counts invocations that were rejected because no concurrency was available?

- A. Errors  
  _Why not:_ Errors counts function errors.
- **B. Throttles**
- C. Duration  
  _Why not:_ Duration is run time.
- D. IteratorAge  
  _Why not:_ IteratorAge is stream lag.

**Why:** Throttles counts invocation requests that were throttled because concurrency was used up.

Docs: [Types of metrics for Lambda functions - AWS Lambda](https://docs.aws.amazon.com/lambda/latest/dg/monitoring-metrics-types.html)

## aws-dva-c03-280 · Skill 4.1.2 · concept · easy
An API's 4XXError metric is rising and its 5XXError metric is flat. What does this usually point to?

- A. The backend integration is timing out under load  
  _Why not:_ Integration timeouts are 5XX errors.
- B. API Gateway itself has a regional service failure  
  _Why not:_ A service failure would raise 5XX.
- **C. Clients are sending bad or unauthorized requests**
- D. The API's cache has been turned off for the stage  
  _Why not:_ Turning off a cache doesn't cause 4XX errors.

**Why:** 4XX errors are client-side errors, such as bad input or failed auth. Backend and server faults show up as 5XX.

Docs: [Amazon API Gateway dimensions and metrics - Amazon API Gateway](https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-metrics-and-dimensions.html)

## aws-dva-c03-281 · Skill 4.1.3 · scenario · medium
A developer needs the 20 most recent log events containing ORDER_FAILED in a Lambda log group. Which CloudWatch Logs Insights query fits?

- A. stats count(*) by ORDER_FAILED | sort count(*) desc | limit 20  
  _Why not:_ That counts groups; it doesn't return the events.
- B. parse @message 'ORDER_FAILED' as status | sort @timestamp asc  
  _Why not:_ parse extracts fields, and asc sorts oldest first.
- C. fields @message, @timestamp | stats max(@timestamp) by @logStream  
  _Why not:_ stats returns one aggregate, not the events.
- **D. filter @message like /ORDER_FAILED/ | sort @timestamp desc | limit 20**

**Why:** filter keeps matching events, sort @timestamp desc puts newest first and limit 20 caps the results.

Docs: [CloudWatch Logs Insights language query syntax - Amazon CloudWatch Logs](https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CWL_QuerySyntax.html)

## aws-dva-c03-282 · Skill 4.1.4 · scenario · hard
A stack update fails and the events list shows dozens of UPDATE_FAILED and rollback entries. Where should the developer look first for the cause?

- **A. The first failure event in time order, and its status reason**
- B. The last event, which always summarizes every earlier error  
  _Why not:_ The last event is often the rollback finishing.
- C. The stack's outputs, which list the resources that failed  
  _Why not:_ Outputs don't record failures.
- D. The template's Parameters section, which records each failure  
  _Why not:_ Parameters don't record failures.

**Why:** The first failed event usually holds the real cause; later failures and cancellations follow from it.

Docs: [Troubleshooting CloudFormation - AWS CloudFormation](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/troubleshooting.html)

## aws-dva-c03-283 · Skill 4.1.5 · concept · medium
During an incident, what can CloudWatch investigations give a developer?

- A. A fix that is applied to production code without review  
  _Why not:_ It suggests; it doesn't change code.
- **B. AI-generated observations and root-cause hypotheses from telemetry**
- C. A permanent increase in every service quota in the account  
  _Why not:_ It doesn't change quotas.
- D. A rollback of the last deployment as soon as an alarm fires  
  _Why not:_ Automatic rollbacks come from deployment tools.

**Why:** CloudWatch investigations uses AI to surface observations, suggestions and root-cause hypotheses from the account's telemetry.

Docs: [CloudWatch investigations - Amazon CloudWatch](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/Investigations.html)

## aws-dva-c03-284 · Skill 4.1.1 · scenario · medium
A new function that calls an external API keeps ending with 'Task timed out after 3.00 seconds', though the API answers in about 5 seconds. What is the likely cause?

- A. The function's memory is too high for a call of that length  
  _Why not:_ More memory doesn't cause timeouts.
- B. The external API is blocking calls that come from Lambda  
  _Why not:_ A blocked call would show a different error.
- **C. The function still uses Lambda's default timeout of 3 seconds**
- D. The function has reached its account concurrency limit  
  _Why not:_ Concurrency limits show as throttles.

**Why:** Lambda's default timeout is 3 seconds. The function needs a timeout longer than the API's response time.

Docs: [Configure Lambda function timeout - AWS Lambda](https://docs.aws.amazon.com/lambda/latest/dg/configuration-timeout.html)

## aws-dva-c03-285 · Skill 4.1.1 · scenario · hard
A REST API with no authorizer returns 403 'Missing Authentication Token' to a client. The client's credentials are fine. What should the developer check first?

- A. Whether the client's IAM user has a password policy set  
  _Why not:_ Password policies don't affect API calls.
- B. Whether the Lambda function's role can write to CloudWatch  
  _Why not:_ Logging permissions don't cause 403 errors.
- C. Whether the API key on the request has been rotated recently  
  _Why not:_ The API doesn't use API keys here.
- **D. Whether the request path and method exist on the deployed stage**

**Why:** API Gateway returns this error when a request matches no resource or method on the stage, so a wrong path or method is the usual cause.

Docs: [Gateway response types for API Gateway - Amazon API Gateway](https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-gatewayResponse-definition.html)

## aws-dva-c03-286 · Skill 4.2.1 · concept · easy
Why do the Lambda docs recommend the JSON log format over plain text for most functions?

- **A. JSON key-value pairs are easier to search and filter**
- B. JSON logs are stored for free in CloudWatch Logs  
  _Why not:_ JSON logs are billed like other logs.
- C. JSON logs are never truncated, whatever their size  
  _Why not:_ Size limits still apply.
- D. JSON logs are sent to X-Ray as traces automatically  
  _Why not:_ Logs don't become traces.

**Why:** Logs captured as JSON key-value pairs are easier to search and filter, so AWS recommends JSON unless tooling needs plain text.

Docs: [Configuring JSON and plain text log formats - AWS Lambda](https://docs.aws.amazon.com/lambda/latest/dg/monitoring-cloudwatchlogs-logformat.html), [Content Domain 4: Troubleshooting and Optimization - AWS Certified Developer - Associate (DVA-C03)](https://docs.aws.amazon.com/aws-certification/latest/developer-associate-03/developer-associate-03-domain4.html)

## aws-dva-c03-287 · Skill 4.2.1 · concept · medium
A function logs at DEBUG, INFO and ERROR. In production, the team wants only INFO and above sent to CloudWatch Logs, without code changes. What should it use?

- A. A metric filter that deletes DEBUG lines after they arrive  
  _Why not:_ Metric filters count matches; they don't delete lines.
- **B. Lambda log-level filtering with the application level set to INFO**
- C. A shorter retention period on the function's log group  
  _Why not:_ Retention deletes old logs, not low levels.
- D. A subscription filter that forwards only ERROR lines elsewhere  
  _Why not:_ A subscription filter doesn't stop DEBUG being stored.

**Why:** Lambda can filter application logs by level so only that level and more severe ones are sent to CloudWatch Logs.

Docs: [Log-level filtering - AWS Lambda](https://docs.aws.amazon.com/lambda/latest/dg/monitoring-cloudwatchlogs-log-level.html)

## aws-dva-c03-288 · Skill 4.2.2 · concept · easy
A service wants to publish its checkout count per payment type as a custom CloudWatch metric. Which approach fits?

- A. Write each count to a DynamoDB table that CloudWatch reads  
  _Why not:_ CloudWatch doesn't read metrics from DynamoDB.
- B. Turn on detailed monitoring for the service's EC2 instances  
  _Why not:_ Detailed monitoring adds EC2 metrics, not business counts.
- **C. Call PutMetricData with a PaymentType dimension on each data point**
- D. Create a CloudWatch dashboard with a text widget for each type  
  _Why not:_ Text widgets don't create metrics.

**Why:** PutMetricData publishes custom metrics; dimensions such as PaymentType split one metric into separate series.

Docs: [Publish custom metrics - Amazon CloudWatch](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/publishingMetrics.html)

## aws-dva-c03-289 · Skill 4.2.3 · concept · medium
A new CloudWatch alarm watches a metric that hasn't received any data yet. Which state is it in?

- A. OK, because no threshold has been breached yet  
  _Why not:_ OK needs data within the threshold.
- B. ALARM, because missing data counts as a breach  
  _Why not:_ ALARM needs data that breaches it.
- C. PENDING, until the first full evaluation period  
  _Why not:_ PENDING isn't an alarm state.
- **D. INSUFFICIENT_DATA, until enough data arrives**

**Why:** An alarm is in INSUFFICIENT_DATA when there isn't enough data to decide its state, such as right after it is created.

Docs: [Alarm evaluation - Amazon CloudWatch](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/alarm-evaluation.html)

## aws-dva-c03-290 · Skill 4.2.4 · concept · hard
A team wants to instrument services with an open standard so it can send traces to AWS X-Ray now and maybe to other back ends later. What should it use?

- **A. AWS Distro for OpenTelemetry (ADOT) for instrumentation**
- B. CloudTrail data events for each API the services call  
  _Why not:_ CloudTrail records API activity, not request traces.
- C. VPC Flow Logs on every subnet that the services use  
  _Why not:_ Flow logs record network traffic, not traces.
- D. AWS Config rules that record each service's settings  
  _Why not:_ Config records settings, not requests.

**Why:** ADOT is AWS's distribution of OpenTelemetry. It can send traces to X-Ray and also to other OpenTelemetry back ends.

Docs: [Using AWS Distro for OpenTelemetry with AWS X-Ray - AWS X-Ray](https://docs.aws.amazon.com/xray/latest/devguide/xray-services-adot.html)

## aws-dva-c03-291 · Skill 4.2.4 · concept · hard
A request passes through an API, a queue consumer and a downstream service. How does X-Ray tie their segments into one trace?

- A. Each service creates a new trace ID and X-Ray merges them by time  
  _Why not:_ Merging by time would be unreliable; the ID is propagated.
- **B. A tracing header carries the trace ID from one service to the next**
- C. X-Ray links segments that share the same IAM role name  
  _Why not:_ IAM roles don't link traces.
- D. X-Ray groups segments that were written to the same log group  
  _Why not:_ Log groups don't link traces.

**Why:** X-Ray passes a tracing header with the trace ID downstream, so each service's segments join the same trace.

Docs: [AWS X-Ray concepts - AWS X-Ray](https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html)

## aws-dva-c03-292 · Skill 4.2.5 · scenario · medium
A container takes 40 seconds to load a cache at start. Kubernetes sends it traffic too early, and requests fail. Which probe should the team add?

- A. A liveness probe, so the container restarts while it loads  
  _Why not:_ Liveness would restart it, not hold traffic.
- B. A sidecar that pings the container's port every few seconds  
  _Why not:_ A ping doesn't stop traffic routing.
- **C. A readiness probe, so traffic waits until the cache is loaded**
- D. A higher CPU request, so the cache loads in under one second  
  _Why not:_ More CPU doesn't guarantee readiness.

**Why:** Readiness probes tell Kubernetes when a pod can take traffic. Liveness probes decide whether to restart a container.

Docs: [Health checks and resiliency - Amazon EKS best practices](https://docs.aws.amazon.com/eks/latest/best-practices/application.html)

## aws-dva-c03-293 · Skill 4.2.5 · concept · medium
Which CloudWatch feature collects application metrics and traces automatically and lets a team set service level objectives (SLOs)?

- A. CloudWatch Logs Insights  
  _Why not:_ Logs Insights queries logs.
- B. CloudWatch Contributor Insights  
  _Why not:_ Contributor Insights finds top contributors.
- C. CloudWatch Synthetics  
  _Why not:_ Synthetics runs canaries.
- **D. CloudWatch Application Signals**

**Why:** Application Signals automatically collects metrics and traces for applications and supports SLOs.

Docs: [Application Signals - Amazon CloudWatch](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-Application-Monitoring-Sections.html)

## aws-dva-c03-294 · Skill 4.3.1 · concept · easy
Where should a Lambda function create its SDK clients and database connections so they can be reused?

- **A. Outside the handler, so later invocations reuse them**
- B. Inside the handler, so each call gets a fresh client  
  _Why not:_ That recreates them on every call.
- C. In a layer, so they are created once for each account  
  _Why not:_ Layers share code, not live connections.
- D. In an environment variable, so they persist when idle  
  _Why not:_ Environment variables hold text, not connections.

**Why:** Lambda best practices say to initialize clients and connections outside the handler so a warm environment reuses them.

Docs: [Best practices for working with AWS Lambda functions - AWS Lambda](https://docs.aws.amazon.com/lambda/latest/dg/best-practices.html)

## aws-dva-c03-295 · Skill 4.3.1 · concept · hard
How does Lambda SnapStart cut startup time?

- A. It keeps a set number of environments running all the time  
  _Why not:_ That is provisioned concurrency.
- **B. It snapshots the initialized environment when a version is published**
- C. It moves the function to larger hosts when traffic increases  
  _Why not:_ It doesn't change hosts.
- D. It skips loading the runtime and runs the handler code directly  
  _Why not:_ The runtime is still part of the snapshot.

**Why:** SnapStart takes a snapshot of the initialized environment when a version is published and resumes from it, giving sub-second starts.

Docs: [Improving startup performance with Lambda SnapStart - AWS Lambda](https://docs.aws.amazon.com/lambda/latest/dg/snapstart.html)

## aws-dva-c03-296 · Skill 4.3.2 · concept · medium
A CPU-bound Lambda function is slow. Which setting gives it more CPU?

- A. A longer timeout on the function  
  _Why not:_ Timeout only allows a longer run.
- B. More reserved concurrency  
  _Why not:_ Concurrency adds parallel copies, not CPU each.
- **C. More memory on the function**
- D. A larger ephemeral storage size  
  _Why not:_ Storage size doesn't add CPU.

**Why:** Lambda allocates CPU in proportion to the memory configured, so more memory means more CPU.

Docs: [Configure Lambda function memory - AWS Lambda](https://docs.aws.amazon.com/lambda/latest/dg/configuration-memory.html)

## aws-dva-c03-297 · Skill 4.3.3 · scenario · medium
One SNS topic fans out order events to several SQS queues. The refunds queue should get only events whose eventType attribute is refund. What is the simplest change?

- A. Give the refunds queue a consumer that deletes other events  
  _Why not:_ That moves filtering into code and wastes deliveries.
- B. Create a second topic and publish refund events twice  
  _Why not:_ Publishing twice adds work for publishers.
- C. Put a Lambda function between the topic and the queue  
  _Why not:_ A function adds code and cost.
- **D. Add a filter policy on the refunds queue's subscription**

**Why:** A subscription filter policy lets SNS deliver only messages whose attributes match, so no extra code is needed.

Docs: [Amazon SNS message filtering - Amazon Simple Notification Service](https://docs.aws.amazon.com/sns/latest/dg/sns-message-filtering.html)

## aws-dva-c03-298 · Skill 4.3.3 · concept · medium
How can a producer cut the number of requests, and the cost, of sending many SQS messages?

- **A. Use SendMessageBatch to send up to 10 messages per request**
- B. Turn on content-based deduplication for the standard queue  
  _Why not:_ Deduplication applies to FIFO queues and doesn't batch.
- C. Use a dead-letter queue for every message that is sent  
  _Why not:_ DLQs hold failed messages.
- D. Set a longer visibility timeout on the queue before sending  
  _Why not:_ Visibility timeout affects receiving.

**Why:** SQS batch actions handle up to 10 messages per request, which reduces the number of requests and the cost.

Docs: [Amazon SQS batch actions - Amazon Simple Queue Service](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-batch-api-actions.html)

## aws-dva-c03-299 · Skill 4.3.4 · scenario · hard
A read-heavy app uses DynamoDB GetItem calls and needs microsecond reads. The team wants the fewest code changes. What should it use?

- A. Amazon ElastiCache, with new cache-aside logic in the app  
  _Why not:_ ElastiCache needs new cache logic.
- **B. DAX, by switching the app to the DAX client**
- C. A CloudFront distribution placed in front of the table  
  _Why not:_ CloudFront doesn't front DynamoDB tables.
- D. A global secondary index on the table's partition key  
  _Why not:_ An index doesn't give microsecond reads.

**Why:** DAX is API-compatible with DynamoDB and gives microsecond reads, so the app mostly just switches to the DAX client.

Docs: [In-memory acceleration with DynamoDB Accelerator (DAX) - Amazon DynamoDB](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/DAX.html)

## aws-dva-c03-300 · Skill 4.3.5 · concept · medium
A developer needs CPU, memory, disk and network data for each Lambda function to find a bottleneck. Which feature provides it?

- A. CloudWatch Lambda Insights  
  _Why not:_ X-Ray shows request paths, not system metrics.
- B. AWS X-Ray service map  
  _Why not:_ Trusted Advisor checks account settings.
- **C. AWS Trusted Advisor checks**
- D. AWS CloudTrail Lake queries  
  _Why not:_ CloudTrail records API calls.

**Why:** Lambda Insights collects system-level metrics such as CPU time, memory, disk and network for Lambda functions.

Docs: [Amazon CloudWatch Lambda Insights - Amazon CloudWatch](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/Lambda-Insights.html)
