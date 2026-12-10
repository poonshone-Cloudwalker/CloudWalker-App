# DEA-C01 batch 1 (Domain 1)

All drafts (`origin: generated-practice`, `reviewStatus: draft`). Bold = correct answer.

## aws-dea-c01-201 · Skill 1.1.12 · concept · easy
In a data ingestion pipeline, what makes a processing step stateless?

- **A. It handles each record on its own, with no memory of earlier records**
- B. It keeps running totals across records in a time window  
  _Why not:_ Running totals need state kept across records.
- C. It joins each record with records that arrived earlier  
  _Why not:_ Joining with earlier records needs stored state.
- D. It removes duplicates by remembering which IDs it has seen  
  _Why not:_ Remembering seen IDs is state.

**Why:** A stateless step handles each record independently and keeps no information between records. Windowed totals, joins with earlier data and de-duplication all need state that persists across records.

Docs: [Content Domain 1: Data Ingestion and Transformation - AWS Certified Data Engineer - Associate (DEA-C01)](https://docs.aws.amazon.com/aws-certification/latest/data-engineer-associate-01/data-engineer-associate-01-domain1.html), [What is Amazon Managed Service for Apache Flink? - Managed Service for Apache Flink](https://docs.aws.amazon.com/managed-flink/latest/java/what-is.html)

## aws-dea-c01-202 · Skill 1.1.12 · scenario · medium
A stream of sensor readings must produce a count of readings per device for every five-minute window, with state kept safely if a worker fails. Which service fits best?

- A. An Amazon S3 Event Notification for each reading  
  _Why not:_ S3 events fire per object and keep no state across readings.
- **B. Amazon Managed Service for Apache Flink**
- C. An Amazon SNS topic with email subscribers  
  _Why not:_ SNS delivers messages; it doesn't aggregate them.
- D. AWS Glue crawlers run every five minutes  
  _Why not:_ Crawlers infer schemas for the Data Catalog; they don't process streams.

**Why:** Windowed counts are stateful processing. Amazon Managed Service for Apache Flink runs Apache Flink applications, which keep and checkpoint state for windows and aggregations over streams.

Docs: [What is Amazon Managed Service for Apache Flink? - Managed Service for Apache Flink](https://docs.aws.amazon.com/managed-flink/latest/java/what-is.html)

## aws-dea-c01-203 · Skill 1.1.11 · concept · easy
Why do many data lakes keep an unchanged copy of the raw ingested data in Amazon S3?

- A. It removes the need for any data catalog  
  _Why not:_ A catalog is still needed to describe the data.
- B. It makes every query run faster than on curated data  
  _Why not:_ Raw data is usually slower to query than curated, columnar data.
- **C. So data can be replayed through fixed or new pipeline logic**
- D. It stops producers from ever sending duplicate records  
  _Why not:_ Keeping raw data doesn't control what producers send.

**Why:** Keeping immutable raw data makes an ingestion pipeline replayable: after a bug fix or a logic change, the same input can be processed again to rebuild downstream datasets.

Docs: [Content Domain 1: Data Ingestion and Transformation - AWS Certified Data Engineer - Associate (DEA-C01)](https://docs.aws.amazon.com/aws-certification/latest/data-engineer-associate-01/data-engineer-associate-01-domain1.html), [Change the data retention period - Amazon Kinesis Data Streams](https://docs.aws.amazon.com/streams/latest/dev/kinesis-extended-retention.html)

## aws-dea-c01-204 · Skill 1.1.8 · scenario · hard
A partner's API accepts calls only from IP addresses on its allowlist. A Lambda function in private VPC subnets must call that API. What should the data engineer give the partner?

- A. The private IP address of each Lambda execution environment  
  _Why not:_ Private IPs aren't visible to the partner and change between environments.
- B. The CIDR range of the VPC's private subnets  
  _Why not:_ Private CIDR ranges aren't routable on the internet.
- C. The ID of the security group attached to the function  
  _Why not:_ Security group IDs mean nothing outside the AWS account.
- **D. The Elastic IP address of the NAT gateway the subnets route through**

**Why:** Traffic from private subnets reaches the internet through a public NAT gateway, which uses its Elastic IP address as the source IP. That stable address is what the partner adds to its allowlist.

Docs: [NAT gateways - Amazon Virtual Private Cloud](https://docs.aws.amazon.com/vpc/latest/userguide/vpc-nat-gateway.html)

## aws-dea-c01-205 · Skill 1.1.9 · concept · easy
A producer receives throttling errors when writing to a DynamoDB table or a Kinesis stream. What should its code do first?

- **A. Retry with exponential backoff and jitter**
- B. Retry immediately in a tight loop until it succeeds  
  _Why not:_ Tight retry loops add load and make throttling worse.
- C. Drop the records and log a warning  
  _Why not:_ Dropping records loses data.
- D. Switch to writing the records to a different Region  
  _Why not:_ Changing Regions doesn't address the throttling.

**Why:** Throttling errors are transient. Retrying with exponential backoff and jitter spreads retries over time so the target can recover. The AWS SDKs implement this retry behaviour.

Docs: [Retry behavior - AWS SDKs and Tools](https://docs.aws.amazon.com/sdkref/latest/guide/feature-retry-behavior.html), [Troubleshooting throttling in Amazon DynamoDB - Amazon DynamoDB](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/TroubleshootingThrottling.html)

## aws-dea-c01-206 · Skill 1.1.9 · scenario · medium
Producers writing to a provisioned Kinesis data stream get ProvisionedThroughputExceeded errors at peak. Records are well spread across partition keys. What should the engineer do?

- A. Increase the stream's data retention period  
  _Why not:_ Retention controls how long records are kept, not write throughput.
- **B. Add shards to raise the stream's write capacity**
- C. Register an enhanced fan-out consumer  
  _Why not:_ Enhanced fan-out adds read throughput for consumers, not write capacity.
- D. Lower the Lambda consumer's batch size  
  _Why not:_ Consumer batch size doesn't change producer write limits.

**Why:** Each shard accepts up to 1 MB per second or 1,000 records per second of writes. When keys are already well spread, adding shards (resharding) raises the stream's total write capacity.

Docs: [Quotas and limits - Amazon Kinesis Data Streams](https://docs.aws.amazon.com/streams/latest/dev/service-sizes-and-limits.html), [Reshard a stream - Amazon Kinesis Data Streams](https://docs.aws.amazon.com/streams/latest/dev/kinesis-using-sdk-java-resharding.html)

## aws-dea-c01-207 · Skill 1.1.10 · concept · medium
Each order event must be delivered to three independent services, and each service must be able to process at its own pace and retry on its own. Which pattern fits?

- A. Send events to one SQS queue that all three services poll  
  _Why not:_ With one queue, each message goes to only one consumer.
- B. Write events to one S3 object that each service reads  
  _Why not:_ One shared object gives no per-event delivery or retries.
- **C. Publish to an SNS topic with an SQS queue for each service**
- D. Have each service query the order database every minute  
  _Why not:_ Polling a database is not event delivery and adds load.

**Why:** SNS-to-SQS fan-out delivers a copy of each message to every subscribed queue. Each service gets its own queue, so it can consume and retry at its own pace.

Docs: [Fanout Amazon SNS notifications to Amazon SQS queues - Amazon Simple Notification Service](https://docs.aws.amazon.com/sns/latest/dg/sns-sqs-as-subscriber.html)

## aws-dea-c01-208 · Skill 1.1.7 · scenario · hard
A Lambda function reading a 10-shard Kinesis stream falls behind, and its iterator age keeps rising. Records for each customer key must stay in order. What should the engineer change first?

- A. Merge shards so fewer batches run  
  _Why not:_ Fewer shards means less parallelism and slower processing.
- B. Switch the event source to start at LATEST  
  _Why not:_ Starting at LATEST skips unread records and loses data.
- C. Set the function's reserved concurrency to 1  
  _Why not:_ Concurrency of 1 slows processing further.
- **D. Raise the event source mapping's parallelization factor**

**Why:** The parallelization factor (1 to 10) sets how many batches Lambda processes from each shard at once. Lambda still keeps records in order for each partition key, so throughput rises without breaking per-key ordering.

Docs: [Using AWS Lambda with Amazon Kinesis - AWS Lambda](https://docs.aws.amazon.com/lambda/latest/dg/with-kinesis.html)

## aws-dea-c01-209 · Skill 1.1.10 · concept · easy
What does fan-in mean in streaming data distribution?

- **A. Many producers send data into one shared stream or destination**
- B. One producer sends each record to many separate consumers  
  _Why not:_ That describes fan-out.
- C. A consumer splits one record into many smaller records  
  _Why not:_ Splitting records is a transformation, not fan-in.
- D. A stream copies itself into several AWS Regions  
  _Why not:_ Cross-Region copying is replication.

**Why:** Fan-in combines data from many sources into one stream or destination, such as many devices writing to one Firehose stream that delivers to S3. Fan-out is the reverse: one source delivering to many consumers.

Docs: [Content Domain 1: Data Ingestion and Transformation - AWS Certified Data Engineer - Associate (DEA-C01)](https://docs.aws.amazon.com/aws-certification/latest/data-engineer-associate-01/data-engineer-associate-01-domain1.html), [What is Amazon Data Firehose? - Amazon Data Firehose](https://docs.aws.amazon.com/firehose/latest/dev/what-is-this-service.html)

## aws-dea-c01-210 · Skill 1.2.10 · scenario · medium
A company wants a foundation model to summarise five million archived support tickets stored in Amazon S3. Results are needed by next week, not in real time, and cost matters. Which approach fits?

- A. Call the model once per ticket from a laptop script  
  _Why not:_ Millions of one-off calls from a laptop are slow and fragile.
- **B. Run an Amazon Bedrock batch inference job over the files in S3**
- C. Load the tickets into Amazon ElastiCache first  
  _Why not:_ A cache doesn't run models.
- D. Use an AWS Glue crawler to write the summaries  
  _Why not:_ Crawlers infer schemas; they don't call models.

**Why:** Amazon Bedrock batch inference takes prompts from files in S3, runs them asynchronously and writes the responses back to S3. It suits large volumes of requests that don't need real-time answers.

Docs: [Process multiple prompts with batch inference - Amazon Bedrock](https://docs.aws.amazon.com/bedrock/latest/userguide/batch-inference.html)

## aws-dea-c01-211 · Skill 1.2.10 · concept · easy
Which AWS service gives a pipeline API access to foundation models for tasks such as extracting fields from free text?

- A. Amazon Athena  
  _Why not:_ Athena runs SQL queries.
- B. AWS Glue DataBrew  
  _Why not:_ DataBrew applies visual data preparation recipes.
- **C. Amazon Bedrock**
- D. Amazon Kinesis Data Streams  
  _Why not:_ Kinesis ingests streaming data.

**Why:** Amazon Bedrock is a fully managed service that provides foundation models through an API, so pipelines can use LLMs for tasks such as extraction, classification and summarisation.

Docs: [What is Amazon Bedrock? - Amazon Bedrock](https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html)

## aws-dea-c01-212 · Skill 1.2.1 · concept · easy
A team wants to run containerised transformation jobs on AWS without learning Kubernetes or managing servers. Which option fits?

- A. Amazon EKS on self-managed EC2 nodes  
  _Why not:_ EKS uses Kubernetes, and self-managed nodes add server work.
- B. Kubernetes installed on EC2 instances  
  _Why not:_ Self-installed Kubernetes is the most work of all.
- C. Amazon EC2 with Docker installed by hand  
  _Why not:_ Hand-built Docker hosts mean managing servers.
- **D. Amazon ECS with AWS Fargate**

**Why:** Amazon ECS is AWS's own container orchestration service, and Fargate runs its tasks without servers to manage. Amazon EKS is the managed Kubernetes option, which suits teams that use Kubernetes.

Docs: [What is Amazon Elastic Container Service? - Amazon ECS](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/Welcome.html), [AWS Fargate for Amazon ECS - Amazon ECS](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/AWS_Fargate.html), [What is Amazon EKS? - Amazon EKS](https://docs.aws.amazon.com/eks/latest/userguide/what-is-eks.html)

## aws-dea-c01-213 · Skill 1.2.2 · concept · easy
An AWS Glue job must read tables from an Amazon RDS for MySQL database. Which type of AWS Glue connection is used?

- **A. A JDBC connection**
- B. An Amazon S3 Event Notification  
  _Why not:_ S3 events signal object changes, not database reads.
- C. An SNS subscription  
  _Why not:_ SNS delivers messages.
- D. A Kinesis enhanced fan-out consumer  
  _Why not:_ Enhanced fan-out reads Kinesis streams.

**Why:** AWS Glue reaches relational databases such as Amazon RDS for MySQL through JDBC connections, which hold the URL, credentials and network settings.

Docs: [AWS Glue connection properties - AWS Glue](https://docs.aws.amazon.com/glue/latest/dg/connection-properties.html)

## aws-dea-c01-214 · Skill 1.2.8 · scenario · medium
Partner applications need to fetch a customer's latest loyalty balance over HTTPS from curated data, with authorisation and request throttling. Which design fits?

- A. Give partners read access to the S3 bucket  
  _Why not:_ Direct bucket access exposes raw files and offers no throttling.
- **B. Expose a REST API in Amazon API Gateway backed by Lambda**
- C. Email nightly CSV extracts to each partner  
  _Why not:_ Nightly files don't give a latest balance on request.
- D. Share the database password with each partner  
  _Why not:_ Sharing database credentials is insecure and has no throttling.

**Why:** Amazon API Gateway creates, publishes and secures APIs, with features such as authorisation and throttling. A Lambda integration can read the curated data and return it, making a data API for other systems.

Docs: [What is Amazon API Gateway? - Amazon API Gateway](https://docs.aws.amazon.com/apigateway/latest/developerguide/welcome.html)

## aws-dea-c01-215 · Skill 1.2.8 · concept · medium
A Lambda function must run SQL statements against Amazon Redshift without bundling database drivers or managing persistent connections. What should it use?

- A. A JDBC connection pool kept in /tmp  
  _Why not:_ Managing pooled JDBC connections is what the team wants to avoid.
- B. Amazon Redshift Spectrum  
  _Why not:_ Spectrum queries S3 data from Redshift; it isn't a client API.
- **C. The Amazon Redshift Data API**
- D. The Redshift UNLOAD command  
  _Why not:_ UNLOAD exports query results to S3.

**Why:** The Amazon Redshift Data API provides a secure HTTP endpoint and SDK integration for running SQL statements without managing connections or drivers.

Docs: [Using the Amazon Redshift Data API - Amazon Redshift](https://docs.aws.amazon.com/redshift/latest/mgmt/data-api.html)

## aws-dea-c01-216 · Skill 1.2.9 · concept · easy
A pipeline ingests relational tables, JSON event logs and scanned PDF invoices. How is JSON data usually classified?

- A. Unstructured  
  _Why not:_ Unstructured data, such as scanned PDFs, has no inherent fields.
- B. Strictly relational  
  _Why not:_ JSON doesn't follow a fixed relational schema.
- C. Binary media  
  _Why not:_ JSON is text with fields, not binary media.
- **D. Semi-structured**

**Why:** JSON carries its own field names and nesting but doesn't follow a fixed table schema, so it's semi-structured. Relational tables are structured, and scanned PDFs are unstructured.

Docs: [Content Domain 1: Data Ingestion and Transformation - AWS Certified Data Engineer - Associate (DEA-C01)](https://docs.aws.amazon.com/aws-certification/latest/data-engineer-associate-01/data-engineer-associate-01-domain1.html)

## aws-dea-c01-217 · Skill 1.2.9 · concept · easy
In the volume, velocity and variety model, what does velocity describe?

- **A. How quickly data is generated and must be processed**
- B. How many different formats the data comes in  
  _Why not:_ That's variety.
- C. How much storage the data takes up in total  
  _Why not:_ That's volume.
- D. How accurate and trustworthy the data is  
  _Why not:_ Accuracy is about data quality, not velocity.

**Why:** Velocity is the speed at which data arrives and must be handled, from daily batches to continuous streams. Volume is how much data there is, and variety is how many types and formats it has.

Docs: [Content Domain 1: Data Ingestion and Transformation - AWS Certified Data Engineer - Associate (DEA-C01)](https://docs.aws.amazon.com/aws-certification/latest/data-engineer-associate-01/data-engineer-associate-01-domain1.html)

## aws-dea-c01-218 · Skill 1.2.7 · scenario · hard
An AWS Glue job copying a 900-million-row table from a JDBC database runs for hours. Metrics show one executor doing almost all the work while the others sit idle. What should the engineer do?

- A. Add more workers to the job without changing how it reads  
  _Why not:_ More workers stay idle if the read is still one query.
- **B. Set hashfield or hashexpression and hashpartitions to read in parallel**
- C. Convert the job's output format from Parquet to CSV files  
  _Why not:_ Output format doesn't fix a single-threaded read.
- D. Run an AWS Glue crawler on the source table before every job run  
  _Why not:_ Crawlers update the catalog; they don't change how data is read.

**Why:** By default a JDBC table may be read through one query. Setting hashfield or hashexpression with hashpartitions makes AWS Glue run parallel queries against logical partitions, spreading the read across executors.

Docs: [Reading from JDBC tables in parallel - AWS Glue](https://docs.aws.amazon.com/glue/latest/dg/run-jdbc-parallel-read-job.html)

## aws-dea-c01-219 · Skill 1.3.1 · concept · easy
Which AWS Glue feature runs and monitors a group of crawlers, jobs and triggers as one ETL activity?

- A. AWS Glue DataBrew  
  _Why not:_ DataBrew is for visual data preparation.
- B. AWS Glue Data Catalog  
  _Why not:_ The Data Catalog stores metadata.
- **C. AWS Glue workflows**
- D. AWS Glue Schema Registry  
  _Why not:_ The Schema Registry manages stream schemas.

**Why:** AWS Glue workflows create and visualise ETL activities that involve multiple crawlers, jobs and triggers, and they manage the running and monitoring of each component.

Docs: [Overview of workflows in AWS Glue - AWS Glue](https://docs.aws.amazon.com/glue/latest/dg/workflows_overview.html)

## aws-dea-c01-220 · Skill 1.3.1 · scenario · medium
A pipeline must run a Lambda function, then an AWS Glue job, then an Amazon EMR step, with branching on results. The team wants a serverless visual workflow and has no Airflow experience. Which service fits?

- A. Amazon SQS standard queues  
  _Why not:_ Queues buffer messages but don't define multi-step workflows.
- B. AWS Glue crawlers  
  _Why not:_ Crawlers populate the Data Catalog.
- C. Amazon Kinesis Data Streams  
  _Why not:_ Kinesis carries streaming data.
- **D. AWS Step Functions**

**Why:** AWS Step Functions is a serverless orchestration service with visual workflows and direct integrations with services such as Lambda, AWS Glue and Amazon EMR, including branching and error handling.

Docs: [What is Step Functions? - AWS Step Functions](https://docs.aws.amazon.com/step-functions/latest/dg/welcome.html)

## aws-dea-c01-221 · Skill 1.3.2 · concept · medium
A step in a Step Functions workflow sometimes fails because of brief network errors. How can the workflow handle this without custom code?

- **A. Add a Retry field with backoff, and a Catch for errors that persist**
- B. Wrap the whole workflow in a nightly cron job  
  _Why not:_ Rerunning nightly doesn't retry the failed step.
- C. Switch the state machine to send failures to Amazon S3  
  _Why not:_ Writing to S3 doesn't retry anything.
- D. Increase the memory of every Lambda function in it  
  _Why not:_ More memory doesn't fix network errors.

**Why:** Step Functions states can declare Retry rules, with intervals and a backoff rate, for transient errors, and Catch rules that route persistent errors to a fallback path.

Docs: [Handling errors in Step Functions workflows - AWS Step Functions](https://docs.aws.amazon.com/step-functions/latest/dg/concepts-error-handling.html)

## aws-dea-c01-222 · Skill 1.3.3 · concept · hard
A workflow coordinates a multi-day data migration with human approval steps and must not run any step twice. Which Step Functions workflow type fits?

- A. Express, because it suits high-volume event processing  
  _Why not:_ Express suits high-volume, short workloads and can run steps more than once.
- **B. Standard, because it runs up to a year with exactly-once execution**
- C. Express, because executions can run for up to a year  
  _Why not:_ Express workflows run for at most five minutes.
- D. Standard, because it runs at-least-once for up to five minutes  
  _Why not:_ This mixes up the two types' properties.

**Why:** Standard workflows can run for up to one year and use an exactly-once execution model, which suits long-running, auditable processes. Express workflows run for up to five minutes with at-least-once execution.

Docs: [Choosing workflow type in Step Functions - AWS Step Functions](https://docs.aws.amazon.com/step-functions/latest/dg/choosing-workflow-type.html)

## aws-dea-c01-223 · Skill 1.3.2 · concept · easy
Why might a data engineer put an Amazon SQS queue between an ingestion service and a processing service?

- A. To encrypt data stored in Amazon S3  
  _Why not:_ S3 encryption is configured on the bucket or with KMS.
- B. To catalog the schema of each message  
  _Why not:_ Schema catalogs are a Glue Data Catalog feature.
- **C. To buffer messages so each side can scale and fail independently**
- D. To guarantee every message is processed in under one second  
  _Why not:_ Queues don't guarantee processing speed.

**Why:** Amazon SQS decouples producers and consumers. Messages wait in the queue, so a slow or failing consumer doesn't block the producer, which makes the pipeline more resilient.

Docs: [What is Amazon Simple Queue Service? - Amazon SQS](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/welcome.html)

## aws-dea-c01-224 · Skill 1.3.4 · scenario · medium
The on-call team must get an email whenever any AWS Glue job in the account fails. Which setup fits with the least custom code?

- **A. An EventBridge rule on Glue Job State Change FAILED that targets an SNS topic**
- B. A Lambda function that polls every Glue job's status each minute  
  _Why not:_ Polling works but is more custom code and slower to alert.
- C. A Glue crawler that scans the job logs each hour  
  _Why not:_ Crawlers catalog data; they don't read job logs for alerts.
- D. An S3 Lifecycle rule on the job output bucket  
  _Why not:_ Lifecycle rules manage object storage classes.

**Why:** AWS Glue emits job state change events to Amazon EventBridge. A rule matching the FAILED state can send the event to an SNS topic with email subscriptions.

Docs: [Automating AWS Glue with EventBridge - AWS Glue](https://docs.aws.amazon.com/glue/latest/dg/automating-awsglue-with-cloudwatch-events.html), [What is Amazon SNS? - Amazon Simple Notification Service](https://docs.aws.amazon.com/sns/latest/dg/welcome.html)

## aws-dea-c01-225 · Skill 1.4.9 · concept · easy
What does continuous integration mean for a data pipeline's code?

- A. Deploying to production once a quarter after manual review  
  _Why not:_ Infrequent manual releases are the opposite of CI/CD.
- B. Running every pipeline step on a single server  
  _Why not:_ Where steps run is unrelated to CI.
- C. Keeping all code changes on one engineer's laptop  
  _Why not:_ Unshared code can't be integrated.
- **D. Merging changes often and automatically building and testing them**

**Why:** Continuous integration means developers merge code changes into a shared repository often, and each change is automatically built and tested. Continuous delivery extends this by automatically preparing changes for release.

Docs: [Practicing Continuous Integration and Continuous Delivery on AWS](https://docs.aws.amazon.com/whitepapers/latest/practicing-continuous-integration-continuous-delivery/welcome.html)

## aws-dea-c01-226 · Skill 1.4.9 · scenario · medium
A team stores AWS Glue job scripts in a Git repository. Each merge to main should run unit tests and, if they pass, deploy the scripts to production automatically. What should they use?

- A. AWS Glue crawlers scheduled to run after every merge to main  
  _Why not:_ Crawlers catalog data; they don't deploy code.
- **B. AWS CodePipeline with a CodeBuild test stage and a deploy stage**
- C. Amazon S3 versioning turned on for the script bucket  
  _Why not:_ Versioning keeps old copies but doesn't test or deploy.
- D. Manual uploads of each script through the AWS Glue console  
  _Why not:_ Manual uploads aren't automated.

**Why:** AWS CodePipeline automates release pipelines from a source repository through build, test and deploy stages. AWS CodeBuild can run the unit tests as one stage.

Docs: [What is AWS CodePipeline? - AWS CodePipeline](https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome.html), [What is AWS CodeBuild? - AWS CodeBuild](https://docs.aws.amazon.com/codebuild/latest/userguide/welcome.html)

## aws-dea-c01-227 · Skill 1.4.6 · concept · easy
Which tool uses a shorthand template syntax to package and deploy serverless resources such as Lambda functions, Step Functions state machines and DynamoDB tables?

- A. AWS Glue Studio and its visual job editor  
  _Why not:_ Glue Studio builds Glue ETL jobs visually.
- B. Amazon Athena with federated query connectors  
  _Why not:_ Athena runs SQL queries.
- **C. The AWS Serverless Application Model (AWS SAM)**
- D. AWS DataSync scheduled transfer tasks  
  _Why not:_ DataSync moves files between storage systems.

**Why:** AWS SAM is an open-source infrastructure as code framework for serverless applications. Its shorthand syntax and CLI let developers declare, test and deploy serverless resources.

Docs: [What is the AWS Serverless Application Model (AWS SAM)? - AWS SAM](https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/what-is-sam.html)

## aws-dea-c01-228 · Skill 1.4.8 · concept · easy
A data team wants to define its pipeline infrastructure in Python, with reusable components, and deploy it repeatedly. Which tool fits?

- A. Manual steps in the AWS Management Console  
  _Why not:_ The console isn't code and isn't easily repeatable.
- B. AWS Artifact compliance reports  
  _Why not:_ Artifact provides compliance reports.
- C. Amazon QuickSight dashboards and analyses  
  _Why not:_ QuickSight builds dashboards.
- **D. The AWS Cloud Development Kit (AWS CDK)**

**Why:** The AWS CDK lets teams define cloud infrastructure in languages such as Python or TypeScript, using reusable constructs, and deploys it through AWS CloudFormation.

Docs: [What is the AWS CDK? - AWS Cloud Development Kit (AWS CDK) v2](https://docs.aws.amazon.com/cdk/v2/guide/home.html)

## aws-dea-c01-229 · Skill 1.4.7 · scenario · medium
Several Lambda functions must read the same 3 GB reference dataset and share files they write, across invocations. What should the engineer configure?

- **A. Mount an Amazon EFS file system in each function**
- B. Package the dataset inside each deployment .zip file  
  _Why not:_ Deployment packages have size limits and can't share written files.
- C. Store the files in each function's environment variables  
  _Why not:_ Environment variables hold small settings, not files.
- D. Copy the files into /tmp at the start of every invocation  
  _Why not:_ /tmp is per environment, so it doesn't share data and copying it every time is slow.

**Why:** Lambda functions can mount an Amazon EFS file system to a local path. The data is shared across functions and invocations, and files the functions write persist.

Docs: [Configuring file system access for Lambda functions - AWS Lambda](https://docs.aws.amazon.com/lambda/latest/dg/configuration-filesystem.html)

## aws-dea-c01-230 · Skill 1.4.2 · scenario · medium
A CPU-heavy Lambda function that decompresses and parses files runs slowly at 512 MB memory, although it uses only 200 MB. What change is most likely to speed it up?

- A. Lower the memory to 256 MB to save cost  
  _Why not:_ Less memory also means less CPU, so it would be slower.
- **B. Increase the memory setting to get more CPU**
- C. Add more environment variables  
  _Why not:_ Environment variables don't affect compute power.
- D. Set the function's reserved concurrency to zero  
  _Why not:_ Zero reserved concurrency stops the function from running.

**Why:** Lambda allocates CPU power in proportion to configured memory. A CPU-bound function can run faster with a higher memory setting, even if it doesn't need the extra memory.

Docs: [Configure Lambda function memory - AWS Lambda](https://docs.aws.amazon.com/lambda/latest/dg/configuration-memory.html)

## aws-dea-c01-231 · Skill 1.4.10 · concept · easy
What is distributed computing in the context of big data processing?

- A. Running a job on the largest single server available  
  _Why not:_ A single large server is scaling up, not distributing work.
- B. Storing each dataset in several AWS Regions  
  _Why not:_ Multi-Region storage is replication.
- **C. Splitting work across many nodes that process parts in parallel**
- D. Sending results to many users by email  
  _Why not:_ Emailing results is distribution of output, not computing.

**Why:** Distributed computing splits data and work across a cluster of nodes that process parts in parallel. Frameworks such as Apache Spark on Amazon EMR work this way.

Docs: [What is Amazon EMR? - Amazon EMR](https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-what-is-emr.html)

## aws-dea-c01-232 · Skill 1.4.11 · concept · medium
A fraud team needs to find rings of accounts linked through shared devices, addresses and payments, several hops apart. Which data structure fits these relationships best?

- A. A queue  
  _Why not:_ A queue only orders items for processing.
- B. A flat array  
  _Why not:_ Arrays don't represent relationships between items.
- C. A hash table  
  _Why not:_ Hash tables give fast key lookups but not multi-hop traversal.
- **D. A graph**

**Why:** A graph models entities as nodes and relationships as edges, so multi-hop connections can be traversed efficiently. Amazon Neptune is a managed graph database built for this kind of query.

Docs: [What Is Amazon Neptune? - Amazon Neptune](https://docs.aws.amazon.com/neptune/latest/userguide/intro.html)

## aws-dea-c01-233 · Skill 1.4.11 · concept · medium
An organisation chart where each employee has exactly one manager, and the chief executive has none, is an example of which data structure?

- **A. A tree**
- B. A graph with cycles  
  _Why not:_ A strict reporting hierarchy has no cycles.
- C. A stack  
  _Why not:_ A stack is last-in, first-out storage.
- D. A circular buffer  
  _Why not:_ A circular buffer is fixed-size, wrap-around storage.

**Why:** A tree is a hierarchy in which each node has one parent, except the root, which has none. Organisation charts and folder structures are common examples.

Docs: [Content Domain 1: Data Ingestion and Transformation - AWS Certified Data Engineer - Associate (DEA-C01)](https://docs.aws.amazon.com/aws-certification/latest/data-engineer-associate-01/data-engineer-associate-01-domain1.html)

## aws-dea-c01-234 · Skill 1.4.1 · scenario · hard
An AWS Glue job reads a catalog table partitioned by date, but each run needs only yesterday's partition. The job lists and loads every partition, then filters. How can the engineer cut runtime most?

- A. Add a filter step after all data is loaded  
  _Why not:_ Filtering after loading still reads every partition.
- B. Convert the table from Parquet to CSV  
  _Why not:_ CSV is less efficient to read than Parquet.
- C. Increase the number of workers and keep the code  
  _Why not:_ More workers cost more and still read data that isn't needed.
- **D. Use a pushdown predicate on the date partition column**

**Why:** A pushdown predicate filters on partition columns before data is read, so AWS Glue lists and loads only matching partitions. Filtering after loading still reads everything.

Docs: [Managing partitions for ETL output in AWS Glue - AWS Glue](https://docs.aws.amazon.com/glue/latest/dg/aws-glue-programming-etl-partitions.html)
