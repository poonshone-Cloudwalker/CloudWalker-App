# DVA-C03 batch 1 (Domain 1)

All drafts (`origin: generated-practice`, `reviewStatus: draft`). Bold = correct answer.

## aws-dva-c03-201 · Skill 1.1.9 · concept · easy
What does spec-driven code generation with an AI coding tool start from?

- **A. A written spec of requirements and design that guides the code**
- B. A random sample of existing code copied from other projects  
  _Why not:_ Copying unrelated code isn't a specification.
- C. A finished production deployment that the tool reverse-engineers  
  _Why not:_ Spec-driven work starts before deployment, not from it.
- D. A list of AWS bills used to estimate what code is needed  
  _Why not:_ Billing data doesn't describe what code should do.

**Why:** In spec-driven development, the developer first agrees a specification, such as requirements and a design, and the AI tool generates and updates code to match it. The exam guide lists it as an AI-assisted development skill; AWS points developers to Kiro for agentic coding.

Docs: [Content Domain 1: Development with AWS Services - AWS Certified Developer - Associate (DVA-C03)](https://docs.aws.amazon.com/aws-certification/latest/developer-associate-03/developer-associate-03-domain1.html), [What is Amazon Q Developer? (end of support notice) - Amazon Q Developer](https://docs.aws.amazon.com/amazonq/latest/qdeveloper-ug/what-is.html)

## aws-dva-c03-202 · Skill 1.1.9 · scenario · medium
A developer uses an AI coding assistant to generate a new data-access module. What should happen before it is merged?

- A. Merge it at once, because AI-generated code needs no review  
  _Why not:_ Generated code can contain defects or insecure patterns.
- **B. Review it and run tests and security scans, like any other code**
- C. Delete the unit tests so they don't conflict with the generated code  
  _Why not:_ Tests are how the team confirms the code works.
- D. Disable logging in the module to hide any errors it causes  
  _Why not:_ Hiding errors makes problems harder to find.

**Why:** AI tools can generate, review and suggest improvements to code, but the output still needs the same review, testing and security scanning as human-written code before release.

Docs: [Content Domain 1: Development with AWS Services - AWS Certified Developer - Associate (DVA-C03)](https://docs.aws.amazon.com/aws-certification/latest/developer-associate-03/developer-associate-03-domain1.html)

## aws-dva-c03-203 · Skill 1.1.10 · concept · medium
A developer wants to call several different foundation models in Amazon Bedrock with the same request format, so models can be swapped with little code change. Which API fits?

- A. The Amazon S3 PutObject API  
  _Why not:_ PutObject stores objects; it doesn't call models.
- B. A separate custom client written for each model provider  
  _Why not:_ Custom per-model clients are what the Converse API avoids.
- **C. The Amazon Bedrock Converse API**
- D. The AWS Glue StartJobRun API  
  _Why not:_ StartJobRun starts Glue jobs.

**Why:** The Converse API provides a consistent interface that works with all Amazon Bedrock models that support messages, so code can be written once and used with different models.

Docs: [Carry out a conversation with the Converse API operations - Amazon Bedrock](https://docs.aws.amazon.com/bedrock/latest/userguide/conversation-inference.html)

## aws-dva-c03-204 · Skill 1.1.7 · concept · easy
An application must send an order object as an Amazon SQS message body. What must it do first?

- **A. Serialize the object to a string, such as JSON**
- B. Compress the object into a ZIP archive  
  _Why not:_ Compression isn't required to send a message.
- C. Encrypt the object with a hard-coded password  
  _Why not:_ Hard-coded passwords are insecure and not needed to send.
- D. Split the object into one message per field  
  _Why not:_ One message per field breaks the order apart.

**Why:** An SQS message body is text, so the application serializes the object, for example to JSON, before sending. The consumer deserializes the text back into an object.

Docs: [Content Domain 1: Development with AWS Services - AWS Certified Developer - Associate (DVA-C03)](https://docs.aws.amazon.com/aws-certification/latest/developer-associate-03/developer-associate-03-domain1.html)

## aws-dva-c03-205 · Skill 1.1.7 · concept · hard
When calling the DynamoDB low-level API directly, how is an attribute such as name = "Fido" written in the request JSON?

- A. As "name": "Fido", exactly as in the application object  
  _Why not:_ Plain values are what higher-level clients accept, not the low-level API.
- **B. As "name": {"S": "Fido"}, with a data type descriptor**
- C. As "name": ["Fido"], inside a list  
  _Why not:_ A list would change the attribute's type.
- D. As "name": "S:Fido", with the type as a text prefix  
  _Why not:_ The type isn't written as a text prefix.

**Why:** The DynamoDB low-level API uses data type descriptors, such as S for string and N for number, so each attribute value is wrapped, for example {"S": "Fido"}. Higher-level SDK clients convert native types to and from this format.

Docs: [DynamoDB low-level API - Amazon DynamoDB](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Programming.LowLevelAPI.html)

## aws-dva-c03-206 · Skill 1.1.3 · scenario · easy
A product page calls a recommendations service that sometimes fails. The page must still load when that happens. Which approach fits?

- A. Return an error page whenever recommendations fail  
  _Why not:_ An error page turns a minor failure into a complete one.
- B. Retry the recommendations call forever until it succeeds  
  _Why not:_ Endless retries delay the page and add load.
- **C. Show the page with a default list instead of recommendations**
- D. Remove the product details so the page loads faster  
  _Why not:_ Removing core content doesn't address the failing dependency.

**Why:** Graceful degradation lets a component keep working, with reduced features, when a dependency fails. Showing a default list keeps the page usable.

Docs: [REL05-BP01 Implement graceful degradation - Reliability Pillar](https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/rel_mitigate_interaction_failure_graceful_degradation.html)

## aws-dva-c03-207 · Skill 1.1.3 · concept · hard
What does the circuit breaker pattern do when a downstream service keeps timing out?

- A. Retries every call immediately and keeps retrying indefinitely  
  _Why not:_ Repeated retries add contention and make the outage worse.
- B. Caches the failed responses and serves them to later requests  
  _Why not:_ Caching failures doesn't protect the caller.
- C. Sends all queued traffic to the failing service at once  
  _Why not:_ Sending more traffic to a failing service makes things worse.
- **D. Stops calling the service for a while, then tests if it has recovered**

**Why:** A circuit breaker stops a caller from calling a service that has caused repeated timeouts or failures, which prevents cascading failures. It also detects when the service works again.

Docs: [Circuit breaker pattern - AWS Prescriptive Guidance](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/circuit-breaker.html), [Retry with backoff pattern - AWS Prescriptive Guidance](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/retry-backoff.html)

## aws-dva-c03-208 · Skill 1.1.1 · concept · easy
Which design makes two application components loosely coupled?

- **A. The producer writes messages to a queue that the consumer reads later**
- B. The producer calls the consumer directly and waits for each reply  
  _Why not:_ Direct synchronous calls tie the producer to the consumer's availability.
- C. Both components share one database table and lock it for each write  
  _Why not:_ A shared, locked table couples both components tightly.
- D. Both components must be deployed together in the same release  
  _Why not:_ Joint releases are a sign of tight coupling.

**Why:** With loose coupling, components interact through intermediaries such as queues, so one can slow down, fail or change without breaking the other.

Docs: [REL04-BP03 Implement loosely coupled dependencies - Reliability Pillar](https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/rel_prevent_interaction_failure_loosely_coupled_system.html)

## aws-dva-c03-209 · Skill 1.1.2 · concept · medium
What happens when an application invokes a Lambda function asynchronously (InvocationType Event)?

- A. The caller waits for the function to finish and gets its result  
  _Why not:_ That describes synchronous invocation.
- **B. Lambda queues the event, returns a 202 status at once, and runs it later**
- C. Lambda discards the event if the function is busy  
  _Why not:_ Lambda queues events rather than discarding them.
- D. The function runs only after an administrator approves it  
  _Why not:_ No approval step is involved.

**Why:** For asynchronous invocation, Lambda places the event in a queue and immediately returns a success response (status 202). A separate process reads the queue and invokes the function.

Docs: [Invoking a Lambda function asynchronously - AWS Lambda](https://docs.aws.amazon.com/lambda/latest/dg/invocation-async.html), [Invoke a Lambda function synchronously - AWS Lambda](https://docs.aws.amazon.com/lambda/latest/dg/invocation-sync.html)

## aws-dva-c03-210 · Skill 1.1.4 · concept · easy
How can a REST API in API Gateway reject requests that lack required parameters or have an invalid body, before calling the backend?

- **A. Turn on a request validator with a model for the method**
- B. Add a CloudFront distribution in front of the API  
  _Why not:_ CloudFront caches and distributes content; it doesn't validate bodies.
- C. Increase the API's throttling limits  
  _Why not:_ Throttling limits request rates, not content.
- D. Enable CloudWatch detailed metrics  
  _Why not:_ Metrics report traffic but don't reject requests.

**Why:** API Gateway request validation checks required parameters and validates the body against a model. When validation fails, API Gateway fails the request immediately instead of calling the integration.

Docs: [Request validation for REST APIs in API Gateway - Amazon API Gateway](https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-method-request-validation.html)

## aws-dva-c03-211 · Skill 1.1.4 · concept · medium
A REST API must reshape a client's request into the different JSON format a backend expects, without changing either side's code. What should the developer use?

- A. A usage plan with an API key for each client  
  _Why not:_ Usage plans control quotas and throttling.
- B. A resource policy attached to the API  
  _Why not:_ Resource policies control who can call the API.
- **C. A mapping template on a non-proxy integration**
- D. A Lambda authorizer on the method  
  _Why not:_ Authorizers decide access; they don't reshape payloads.

**Why:** A mapping template modifies the integration request or response, so API Gateway can transform payloads between client and backend formats.

Docs: [Mapping template transformations for REST APIs in API Gateway - Amazon API Gateway](https://docs.aws.amazon.com/apigateway/latest/developerguide/models-mappings.html)

## aws-dva-c03-212 · Skill 1.1.6 · scenario · hard
A producer sends batches with the Kinesis PutRecords API. The call succeeds, but some records never reach the stream. What is the most likely cause?

- A. PutRecords always rejects the whole batch if one record fails  
  _Why not:_ PutRecords reports success or failure per record, not for the whole batch.
- B. The stream's retention period is too short  
  _Why not:_ Retention affects how long records are kept, not whether they arrive.
- C. Consumers deleted the records before reading them  
  _Why not:_ Consumers can't delete records from a Kinesis stream.
- **D. The response reported failed records that the code didn't retry**

**Why:** PutRecords can partially succeed. The response includes FailedRecordCount and a result for each record, so the producer must find the failed records and resend them.

Docs: [PutRecords - Amazon Kinesis Data Streams API Reference](https://docs.aws.amazon.com/kinesis/latest/APIReference/API_PutRecords.html)

## aws-dva-c03-213 · Skill 1.1.8 · scenario · medium
A bug in an event consumer caused it to mishandle order events for two hours. After the fix, the team wants to send those events through the consumer again. Which EventBridge feature helps?

- A. Input transformers  
  _Why not:_ Input transformers reshape events; they don't resend old ones.
- **B. Archive and replay**
- C. API destinations  
  _Why not:_ API destinations send events to HTTP endpoints.
- D. Schema discovery  
  _Why not:_ Schema discovery generates schemas for events.

**Why:** EventBridge can archive events that pass through a bus and later replay events from a chosen time window to the bus, so fixed consumers can reprocess them.

Docs: [Archiving and replaying events in Amazon EventBridge - Amazon EventBridge](https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-archive.html)

## aws-dva-c03-214 · Skill 1.1.5 · concept · easy
A list call through the AWS SDK returns only part of the results and a token for the next page. What is the simplest way to get every result?

- A. Call the same request again without the token  
  _Why not:_ Without the token, the same first page comes back.
- B. Increase the function's memory setting  
  _Why not:_ Memory doesn't change how many results are returned.
- **C. Use the SDK's paginator for that operation**
- D. Switch to the AWS Management Console  
  _Why not:_ The console isn't a way for code to fetch results.

**Why:** Many AWS list operations return results in pages. SDK paginators handle the continuation tokens and request each page for you.

Docs: [Paginators - Boto3 documentation](https://boto3.amazonaws.com/v1/documentation/api/latest/guide/paginators.html)

## aws-dva-c03-215 · Skill 1.2.2 · concept · easy
What is a Lambda layer used for?

- **A. Sharing libraries and other dependencies across functions**
- B. Routing traffic between two versions of a function  
  _Why not:_ Traffic routing between versions uses aliases.
- C. Encrypting a function's environment variables  
  _Why not:_ Environment variables are encrypted with AWS KMS.
- D. Storing a function's logs for later analysis  
  _Why not:_ Logs go to CloudWatch Logs.

**Why:** A layer packages library dependencies, custom runtimes or configuration files separately from function code, so several functions can share them and deployment packages stay small.

Docs: [Managing Lambda dependencies with layers - AWS Lambda](https://docs.aws.amazon.com/lambda/latest/dg/chapter-layers.html)

## aws-dva-c03-216 · Skill 1.2.2 · concept · medium
A team wants a monitoring agent to collect telemetry from its Lambda functions without adding the agent's code to each handler. What fits?

- A. A Lambda alias  
  _Why not:_ Aliases point to function versions.
- **B. A Lambda extension**
- C. A reserved concurrency setting  
  _Why not:_ Reserved concurrency limits scaling.
- D. A function URL  
  _Why not:_ Function URLs expose an HTTPS endpoint.

**Why:** Lambda extensions run inside the function's execution environment alongside the function code, and they integrate functions with monitoring, observability, security and governance tools.

Docs: [Augment Lambda functions using Lambda extensions - AWS Lambda](https://docs.aws.amazon.com/lambda/latest/dg/lambda-extensions.html)

## aws-dva-c03-217 · Skill 1.2.2 · concept · easy
A Python function's code is in the file app.py, and the entry function is named main. What should the function's handler setting be?

- A. main.app  
  _Why not:_ This reverses the file and function names.
- B. app/main  
  _Why not:_ The handler uses a dot, not a slash.
- **C. app.main**
- D. lambda_function.lambda_handler  
  _Why not:_ This is the console's default, which doesn't match this code.

**Why:** The Python handler setting is the file name (without .py) and the handler function's name, separated by a dot, so app.py with main gives app.main.

Docs: [Define Lambda function handler in Python - AWS Lambda](https://docs.aws.amazon.com/lambda/latest/dg/python-handler.html)

## aws-dva-c03-218 · Skill 1.2.2 · scenario · hard
A Lambda function behind a REST API in API Gateway takes about 45 seconds for some requests. Its timeout is 60 seconds, but callers get 504 errors on those requests. What explains this?

- A. Lambda functions can't run longer than 30 seconds  
  _Why not:_ Lambda functions can run for up to 30 minutes.
- B. The function needs more reserved concurrency  
  _Why not:_ Concurrency doesn't cause timeouts on single requests.
- C. REST APIs block any request that is larger than 1 MB  
  _Why not:_ Payload size isn't the cause of a timeout.
- **D. The API's integration timeout defaults to 29 seconds**

**Why:** API Gateway REST APIs have an integration timeout of up to 29 seconds by default, even though Lambda functions can run much longer. Long work should be made asynchronous, or the integration timeout raised where the quota allows.

Docs: [Amazon API Gateway quotas - Amazon API Gateway](https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-execution-service-limits-table.html), [Lambda quotas - AWS Lambda](https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html)

## aws-dva-c03-219 · Skill 1.2.3 · concept · medium
For asynchronous invocations, how do Lambda destinations differ from a dead-letter queue?

- **A. Destinations capture successes and failures, with invocation details**
- B. Destinations work only for synchronous invocations of a function  
  _Why not:_ Destinations apply to asynchronous invocations and some event sources.
- C. A dead-letter queue also records every successful invocation  
  _Why not:_ Dead-letter queues receive only failed events.
- D. A dead-letter queue retries each failed event until it succeeds  
  _Why not:_ A DLQ stores failed events; it doesn't retry them.

**Why:** Destinations can send records for successful events and for events that fail all attempts, and the record includes request and response details. A dead-letter queue receives only failed events.

Docs: [Capturing records of Lambda asynchronous invocations - AWS Lambda](https://docs.aws.amazon.com/lambda/latest/dg/invocation-async-retain-records.html)

## aws-dva-c03-220 · Skill 1.2.3 · concept · hard
By default, how does Lambda handle an asynchronous invocation whose function returns an error?

- A. It doesn't retry, and the event is dropped at once  
  _Why not:_ Lambda retries failed async events by default.
- **B. It retries two more times, and keeps events for up to 6 hours**
- C. It retries every minute for up to 14 days by default  
  _Why not:_ The defaults are two retries and up to 6 hours.
- D. It returns the error to the original caller of the function  
  _Why not:_ The async caller already got a 202 and isn't told about the error.

**Why:** By default Lambda retries a failed asynchronous invocation two more times and keeps unprocessed events in its queue for up to 6 hours. Both settings, maximum retry attempts and maximum event age, can be changed.

Docs: [Configuring error handling for Lambda asynchronous invocation - AWS Lambda](https://docs.aws.amazon.com/lambda/latest/dg/invocation-async-error-handling.html)

## aws-dva-c03-221 · Skill 1.2.1 · scenario · medium
A Lambda function attached to private subnets with no NAT gateway must read a DynamoDB table. The team doesn't want internet access from the subnets. What should it add?

- A. Attach an internet gateway to the private subnets' route tables  
  _Why not:_ An internet gateway gives internet access, which the team wants to avoid.
- B. Assign a public IP address to the function's network interface  
  _Why not:_ Lambda functions in a VPC don't get public IP addresses.
- **C. A gateway VPC endpoint for DynamoDB in the subnets' route tables**
- D. Increase the function's memory to speed up network calls  
  _Why not:_ Memory doesn't affect network routes.

**Why:** A gateway endpoint for DynamoDB adds a route so traffic from the VPC reaches DynamoDB without an internet gateway or NAT device. Gateway endpoints have no extra charge.

Docs: [Gateway endpoints for Amazon DynamoDB - Amazon Virtual Private Cloud](https://docs.aws.amazon.com/vpc/latest/privatelink/vpc-endpoints-ddb.html)

## aws-dva-c03-222 · Skill 1.2.4 · concept · medium
An SQS queue holds many message types, but a function must process only messages whose type is "refund". How can the team avoid invoking the function for other messages?

- A. Raise the queue's visibility timeout  
  _Why not:_ Visibility timeout controls retries, not filtering.
- B. Set the function's reserved concurrency to 1  
  _Why not:_ Concurrency limits scale; it doesn't choose messages.
- C. Add a dead-letter queue to the function  
  _Why not:_ A dead-letter queue holds failed messages.
- **D. Add filter criteria to the event source mapping**

**Why:** Event filtering lets an event source mapping invoke the function only for records that match filter criteria, such as a field value in the message body.

Docs: [Control which events Lambda sends to your function - AWS Lambda](https://docs.aws.amazon.com/lambda/latest/dg/invocation-eventfiltering.html)

## aws-dva-c03-223 · Skill 1.3.4 · concept · easy
How does a DynamoDB Query differ from a Scan?

- **A. Query reads one partition key's items; Scan reads the whole table**
- B. Query reads the whole table; Scan reads one partition key's items  
  _Why not:_ This reverses the two operations.
- C. Query works only on indexes, and Scan works only on base tables  
  _Why not:_ Both work on tables and indexes.
- D. Query is always strongly consistent, and Scan never is  
  _Why not:_ Consistency is a setting for both operations.

**Why:** A Query returns items with a specific partition key value, optionally narrowed by sort key. A Scan reads every item in a table or index, which costs more and is slower for large tables.

Docs: [Querying tables in DynamoDB - Amazon DynamoDB](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Query.html), [Scanning tables in DynamoDB - Amazon DynamoDB](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Scan.html)

## aws-dva-c03-224 · Skill 1.3.4 · concept · hard
An access pattern needs a different sort key, the same partition key as the table, and strongly consistent reads. Which index fits?

- A. A global secondary index, because it supports strong consistency  
  _Why not:_ GSIs support only eventually consistent reads.
- **B. A local secondary index**
- C. A global secondary index with a new partition key  
  _Why not:_ A new partition key isn't wanted, and GSIs are eventually consistent.
- D. No index; use a Scan with a filter  
  _Why not:_ A Scan reads the whole table and is inefficient.

**Why:** A local secondary index keeps the table's partition key with a different sort key and supports strongly consistent reads. Global secondary indexes support only eventually consistent reads.

Docs: [Local secondary indexes - Amazon DynamoDB](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/LSI.html), [Using Global Secondary Indexes in DynamoDB - Amazon DynamoDB](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/GSI.html)

## aws-dva-c03-225 · Skill 1.3.4 · concept · easy
Which attribute makes the best partition key for an orders table with millions of customers?

- A. order_status, with values such as open or shipped  
  _Why not:_ A few status values create hot partitions.
- B. country, with a few dozen values  
  _Why not:_ A few dozen countries concentrate traffic.
- **C. customer_id, with many distinct values**
- D. created_year, with one value per year  
  _Why not:_ One value per year sends a year's traffic to one key.

**Why:** DynamoDB spreads data and traffic by partition key. A high-cardinality key such as customer_id spreads activity evenly; low-cardinality keys concentrate traffic on a few partitions.

Docs: [Best practices for designing and using partition keys effectively - Amazon DynamoDB](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/bp-partition-key-design.html)

## aws-dva-c03-226 · Skill 1.3.4 · scenario · hard
A developer adds a projection expression so a GetItem call returns only 2 small attributes of a 40 KB item. Read capacity use doesn't drop. Why?

- A. Projection expressions work only on Scan operations  
  _Why not:_ Projections work with GetItem, Query and Scan.
- B. The table must use on-demand capacity for projections  
  _Why not:_ Capacity mode doesn't change how projections work.
- C. Projection expressions require strongly consistent reads  
  _Why not:_ Consistency isn't related to projections.
- **D. Capacity is charged on the item's size, not the data returned**

**Why:** A projection expression reduces the data returned to the application, but DynamoDB calculates consumed read capacity from the item's size, not the amount of data returned.

Docs: [Using projection expressions in DynamoDB - Amazon DynamoDB](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.ProjectionExpressions.html)

## aws-dva-c03-227 · Skill 1.3.3 · concept · medium
How does lazy loading differ from write-through caching?

- **A. Lazy loading fills the cache on a miss; write-through updates it on every write**
- B. Lazy loading writes to the cache before the database on every change  
  _Why not:_ That describes write-through behaviour, not lazy loading.
- C. Write-through only loads data when a cache miss happens  
  _Why not:_ That describes lazy loading.
- D. Both strategies make it impossible for cache data to be stale  
  _Why not:_ Lazy loading can return stale data; TTLs help limit it.

**Why:** Lazy loading puts data in the cache only when a read misses. Write-through adds or updates the cache whenever data is written to the database. Lazy loading can serve stale data; write-through can cache data that is never read.

Docs: [Caching strategies - Amazon ElastiCache](https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/Strategies.html)

## aws-dva-c03-228 · Skill 1.3.3 · concept · medium
A lazily loaded cache sometimes serves out-of-date product prices. What simple change limits how long stale data can stay in the cache?

- A. Turn off the cache entirely for prices  
  _Why not:_ Turning off the cache loses its performance benefits.
- **B. Add a time to live (TTL) to each cached key**
- C. Store the cache keys in an Amazon S3 bucket  
  _Why not:_ S3 doesn't control key expiry in the cache.
- D. Use a larger cache node type for the cluster  
  _Why not:_ Node size doesn't affect staleness.

**Why:** Adding a TTL to each key makes it expire after a set time, so the next read misses and loads fresh data from the database. This limits staleness while keeping the cache's benefits.

Docs: [Caching strategies - Amazon ElastiCache](https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/Strategies.html)

## aws-dva-c03-229 · Skill 1.3.2 · scenario · hard
An app stores user records in DynamoDB, and each record now needs a profile image of up to 5 MB. How should the images be stored?

- A. Store each image as a binary attribute in the item  
  _Why not:_ A 5 MB image exceeds the 400 KB item size limit.
- B. Split each image across many items in the table  
  _Why not:_ Splitting images across items is complex and costly.
- C. Compress the images until they fit in one item  
  _Why not:_ Compression may not reach 400 KB and damages image quality.
- **D. Store images in S3 and keep each object key in the item**

**Why:** DynamoDB items are limited to 400 KB. Large objects belong in Amazon S3, with the object identifier stored in the DynamoDB item.

Docs: [Best practices for storing large items and attributes - Amazon DynamoDB](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/bp-use-s3-too.html)

## aws-dva-c03-230 · Skill 1.3.1 · concept · medium
How long does Amazon SQS keep a message that nobody deletes?

- A. Forever, until the queue is deleted  
  _Why not:_ Messages are deleted after the retention period.
- B. Exactly 24 hours, with no way to change it  
  _Why not:_ Retention is configurable and defaults to 4 days.
- C. Up to 30 minutes, matching the Lambda timeout  
  _Why not:_ Retention isn't tied to Lambda settings.
- **D. 4 days by default, adjustable from 1 minute to 14 days**

**Why:** SQS keeps messages for 4 days by default. The retention period can be set from 60 seconds to 14 days, after which unprocessed messages are deleted.

Docs: [Amazon SQS message quotas - Amazon Simple Queue Service](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/quotas-messages.html)
