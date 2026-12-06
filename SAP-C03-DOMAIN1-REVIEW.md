# SAP-C03 Domain 1 batch review — ids 201–225 (Architecture Design)

- Pack: https://github.com/poonshone-Cloudwalker/CloudWalker-App/blob/sap-c03-batch1-review/content-packs/aws-sap-c03-practice-2.json
- Now contains 201–250: Domain 1 questions 201–225 (this batch) + retained Domain 2 questions 226–250
- Domain 1: +25 → 75/75 ✓ (existing 001–200 had 50 D1)
- New mix: concept 9 / scenario 16; easy 6 / medium 16 / hard 3; answers A7 B6 C6 D6
- Unique ids (no collision with 001–200) ✓
- Answer-length check ✓
- Stem similarity (Sørensen-Dice trigram, >0.6): clean ✓
- Doc links: all docs.aws.amazon.com, verified live (no index redirects) ✓
- Checksum verified (computed === stored) ✓

## Coverage notes
New Domain 1 topics across tasks 1.1–1.5: EventBridge Scheduler, serverless pipeline (Kinesis+Glue+Athena), ElastiCache session store, ECR lifecycle+scan, ECS Service Connect, API Gateway WebSocket, Bedrock Agents, SageMaker real-time endpoints, SageMaker batch transform, Bedrock inference profiles, SageMaker endpoint auto-scaling, Direct Connect redundancy, DataSync, Amazon MQ, split-horizon DNS, Local Zones, Transit Gateway vs peering, IPAM, Network Firewall, IPv6 dual-stack, Route 53 latency+failover, S3+Lake Formation+Iceberg, Amazon MSK, Redshift, S3 Intelligent-Tiering. Existing 001–200 already covers 50 D1 questions; these 25 add distinct topics/skills.

## aws-sap-c03-201 — 1.1 · scenario · medium · B
A team runs a Lambda function that must invoke a payment reconciliation job exactly once at a specific date next quarter and also run a daily cleanup at 9:00 AM, without maintaining a cron server or writing cron inside Lambda. Which AWS service should they use to schedule both the one-time and recurring invocations?
- A. AWS Lambda event source mapping with a cron expression
- B. Amazon EventBridge Scheduler, with one-time and recurring schedules  ✅
- C. Amazon EventBridge global event bus with a scheduled rule
- D. AWS Systems Manager State Manager on a fixed schedule
Rationale: Amazon EventBridge Scheduler supports one-time and recurring schedules that invoke targets like Lambda without a cron server, at minute-level precision.
Takeaway: EventBridge Scheduler runs one-time and recurring schedules.
Links: What is Amazon EventBridge Scheduler? - EventBridge Scheduler — https://docs.aws.amazon.com/scheduler/latest/UserGuide/what-is-scheduler.html

## aws-sap-c03-202 — 1.1 · scenario · medium · D
A retail company captures clickstream events and wants a serverless pipeline that ingests the stream, transforms it in batches, and lets analysts run ad-hoc SQL on the results without managing servers. Which combination of AWS services should the solutions architect use?
- A. Amazon MSK, Amazon EMR, and Amazon Redshift
- B. AWS DataSync, AWS Glue, and Amazon RDS
- C. Amazon Kinesis Data Firehose, AWS Lambda, and Amazon DynamoDB
- D. Amazon Kinesis Data Streams, AWS Glue, and Amazon Athena  ✅
Rationale: Kinesis Data Streams ingests the stream, AWS Glue transforms it, and Amazon Athena runs serverless SQL on the results.
Takeaway: A serverless pipeline: Kinesis Data Streams, Glue, Athena.
Links: What is Amazon Athena? - Amazon Athena — https://docs.aws.amazon.com/athena/latest/ug/what-is.html

## aws-sap-c03-203 — 1.1 · concept · easy · C
A team is moving a stateful web application to auto-scaling containers and wants to remove session state from the instances so any instance can serve any request. Which AWS service should they use to externalize the session store?
- A. Amazon S3, for object session blobs
- B. AWS Secrets Manager, for session credentials
- C. Amazon ElastiCache (Redis) for a shared session store  ✅
- D. Amazon EBS, for a per-instance session volume
Rationale: Amazon ElastiCache for Redis provides a fast in-memory session store shared across instances, enabling stateless, auto-scaling compute.
Takeaway: ElastiCache for Redis externalizes sessions for stateless scaling.
Links: What is Amazon ElastiCache? - Amazon ElastiCache — https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/WhatIs.html

## aws-sap-c03-204 — 1.1 · concept · easy · A
A team wants to keep only the most recent container images in Amazon ECR and automatically remove old, untagged images, while scanning all pushed images for vulnerabilities. Which two ECR features should they configure?
- A. Lifecycle policies and image scan-on-push  ✅
- B. Image tags and repository policies
- C. Cross-Region replication and IAM policies
- D. KMS encryption and S3 lifecycle rules
Rationale: ECR lifecycle policies retire old or untagged images, and scan-on-push scans each image for vulnerabilities at push time.
Takeaway: Use ECR lifecycle policies plus scan-on-push.
Links: Examples of lifecycle policies in Amazon ECR - Amazon ECR — https://docs.aws.amazon.com/AmazonECR/latest/userguide/lifecycle_policy_examples.html

## aws-sap-c03-205 — 1.1 · scenario · medium · A
An ECS service runs in a VPC and the team wants clients to discover and connect to it by a short, stable name with built-in traffic visibility, without a separate service registry or load balancer per consumer. Which ECS feature should they use?
- A. Amazon ECS Service Connect for service discovery and connectivity  ✅
- B. ECS tasks with public IPs and a Route 53 alias
- C. An Application Load Balancer in front of every service
- D. AWS Cloud Map with custom health checks only
Rationale: Amazon ECS Service Connect provides service discovery, connectivity, and observability for ECS services using short names.
Takeaway: ECS Service Connect gives named discovery and visibility.
Links: Use Service Connect to connect Amazon ECS services with short names - Amazon Elastic Container Service — https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-connect.html

## aws-sap-c03-206 — 1.1 · scenario · medium · B
A mobile chat app needs a persistent two-way connection so the server can push new messages to clients instantly, not on a poll. Which AWS service should the solutions architect use to implement this real-time channel?
- A. Amazon API Gateway REST API with long polling
- B. Amazon API Gateway WebSocket API for bidirectional push  ✅
- C. Amazon SNS with email subscriptions per device
- D. Amazon CloudFront with Lambda@Edge for push
Rationale: Amazon API Gateway WebSocket APIs support bidirectional, persistent real-time communication for push to clients.
Takeaway: API Gateway WebSocket APIs give bidirectional push.
Links: API Gateway WebSocket APIs - Amazon API Gateway — https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api.html

## aws-sap-c03-207 — 1.2 · scenario · hard · C
A company wants a generative AI assistant that can break a user request into steps, look up information in a knowledge base, and call external APIs to take actions, all orchestrated by AWS. Which Amazon Bedrock capability should they use?
- A. Amazon Bedrock Knowledge Bases alone, for retrieval
- B. Amazon Bedrock inference profiles for model access
- C. Amazon Bedrock Agents with action groups and knowledge bases  ✅
- D. Amazon Bedrock Guardrails for content filtering
Rationale: Amazon Bedrock Agents orchestrate multi-step tasks, use Knowledge Bases for retrieval, and call external APIs through action groups.
Takeaway: Bedrock Agents orchestrate steps, retrieval, and tool calls.
Links: Automate tasks in your application using AI agents - Amazon Bedrock — https://docs.aws.amazon.com/bedrock/latest/userguide/agents.html

## aws-sap-c03-208 — 1.2 · scenario · medium · C
A retail app needs single-digit-millisecond latency ML predictions for fraud scoring on every checkout, with the model loaded and ready. Which SageMaker AI hosting option should the solutions architect use?
- A. SageMaker batch transform for offline scoring
- B. SageMaker asynchronous inference for large payloads
- C. SageMaker real-time endpoints with a persistent instance  ✅
- D. SageMaker serverless inference for sporadic traffic
Rationale: SageMaker real-time endpoints keep a persistent instance warm for low-latency, synchronous predictions.
Takeaway: Real-time endpoints serve low-latency predictions.
Links: Real-time inference - Amazon SageMaker AI — https://docs.aws.amazon.com/sagemaker/latest/dg/realtime-endpoints.html

## aws-sap-c03-209 — 1.2 · scenario · medium · B
A bank runs a credit-risk model on one million loan applications each night with no real-time requirement, and wants to score all records without keeping an endpoint running between runs. Which SageMaker AI inference option should they use?
- A. A real-time endpoint called once per application
- B. SageMaker batch transform, which provisions compute per run  ✅
- C. An asynchronous inference endpoint with a queue
- D. Serverless inference invoked for each record
Rationale: SageMaker batch transform runs inference on a batch dataset, provisioning compute for the job and releasing it after, with no persistent endpoint.
Takeaway: Batch transform scores bulk data without a warm endpoint.
Links: Batch transform for inference with Amazon SageMaker AI - Amazon SageMaker AI — https://docs.aws.amazon.com/sagemaker/latest/dg/batch-transform.html

## aws-sap-c03-210 — 1.2 · concept · medium · D
A company uses Amazon Bedrock across many applications and wants a single reusable configuration that controls which foundation models can be invoked, with quotas and tracking applied consistently. Which Bedrock feature should they use?
- A. Bedrock Agents to centralize model calls
- B. Bedrock Knowledge Bases to wrap model access
- C. Bedrock Guardrails to limit model output
- D. Bedrock inference profiles for model invocation  ✅
Rationale: Bedrock inference profiles are a reusable resource that applications invoke to route to models, track usage, and apply quotas consistently.
Takeaway: Inference profiles govern and track model invocation.
Links: Set up a model invocation resource using inference profiles - Amazon Bedrock — https://docs.aws.amazon.com/bedrock/latest/userguide/inference-profiles.html

## aws-sap-c03-211 — 1.2 · scenario · medium · A
A SageMaker AI real-time endpoint serves a forecasting model whose request rate swings sharply during business hours and is quiet at night. The team wants the endpoint to add instances for the peak and remove them after, automatically. What should they configure?
- A. Application Auto Scaling with target tracking for the endpoint  ✅
- B. A larger static instance type chosen for peak load
- C. SageMaker batch transform on a nightly schedule
- D. Provisioned concurrency, which is a Lambda concept
Rationale: SageMaker real-time endpoints support Application Auto Scaling with target tracking to scale instance count with demand.
Takeaway: Auto-scale the endpoint with target tracking.
Links: Automatic scaling of Amazon SageMaker AI models - Amazon SageMaker AI — https://docs.aws.amazon.com/sagemaker/latest/dg/endpoint-auto-scaling.html

## aws-sap-c03-212 — 1.3 · scenario · medium · C
A company has a single AWS Direct Connect connection to its data center and must improve resiliency so a single port or device failure does not cut off private connectivity. Which approach should the solutions architect take?
- A. Add a second VPC peering connection as backup
- B. Use a Site-to-Site VPN over the same Direct Connect link
- C. Add a second Direct Connect at a different location, plus a backup  ✅
- D. Increase the bandwidth of the existing Direct Connect connection
Rationale: For resilience, AWS recommends redundant Direct Connect connections at diverse locations, with a VPN backup for failover.
Takeaway: Redundant Direct Connect plus a VPN backup.
Links: What is AWS Direct Connect? - AWS Direct Connect — https://docs.aws.amazon.com/directconnect/latest/UserGuide/Welcome.html

## aws-sap-c03-213 — 1.3 · scenario · medium · A
A company needs to move 50 TB of file data from an on-premises NFS server to Amazon S3 on a recurring schedule for analytics, with bandwidth throttling to protect business hours and no custom scripts. Which AWS service should they use?
- A. AWS DataSync, with a scheduled task and bandwidth throttling  ✅
- B. AWS Storage Gateway volume gateway with snapshots
- C. AWS Transfer Family with an SFTP client
- D. Amazon S3 Transfer Acceleration from the NFS server
Rationale: AWS DataSync automates data transfer between on-premises storage and AWS with scheduling and bandwidth throttling.
Takeaway: DataSync schedules and throttles the migration.
Links: What is AWS DataSync? - AWS DataSync — https://docs.aws.amazon.com/datasync/latest/userguide/what-is-datasync.html

## aws-sap-c03-214 — 1.3 · concept · medium · D
A company is modernizing a legacy Java application that uses the JMS API with an on-premises message broker. The team wants a managed message broker in AWS that keeps the existing JMS code with minimal changes. Which AWS service should they use?
- A. Amazon Kinesis Data Streams with a custom JMS client
- B. Amazon SQS with a JMS wrapper library
- C. Amazon SNS with HTTP subscriptions
- D. Amazon MQ, a managed ActiveMQ broker for JMS  ✅
Rationale: Amazon MQ is a managed message broker for ActiveMQ (and RabbitMQ) that supports JMS with minimal code changes.
Takeaway: Amazon MQ provides a managed JMS-compatible broker.
Links: What is Amazon MQ? - Amazon MQ — https://docs.aws.amazon.com/amazon-mq/latest/developer-guide/welcome.html

## aws-sap-c03-215 — 1.3 · scenario · medium · B
A company serves a web app from AWS and wants the same domain name to resolve to a public IP for internet users and a private IP for VPC resources. Which Route 53 configuration should they use?
- A. A single public hosted zone only, with weighted records
- B. A public hosted zone and a private hosted zone for the same domain  ✅
- C. A Route 53 Resolver inbound endpoint only
- D. Two public hosted zones in different accounts
Rationale: Split-horizon DNS uses a public hosted zone for internet users and a private hosted zone for the same domain inside VPCs.
Takeaway: Split-horizon uses public and private hosted zones.
Links: Working with private hosted zones - Amazon Route 53 — https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/hosted-zones-private.html

## aws-sap-c03-216 — 1.3 · scenario · easy · D
A media company runs its workload in a Region but has users in a city far from any Region who need single-digit-millisecond latency for a real-time editing tool that runs on EC2, without running a separate data center there. Which AWS option should they use?
- A. Amazon CloudFront with Lambda@Edge for the tool
- B. A second Region closer to the city
- C. AWS Outposts in the city office
- D. An AWS Local Zone in that city, extending the Region  ✅
Rationale: AWS Local Zones place compute and storage in large metro areas close to users, extending the parent Region for low-latency EC2 workloads.
Takeaway: Local Zones extend the Region into the city for low latency.
Links: What is AWS Local Zones? - AWS Local Zones — https://docs.aws.amazon.com/local-zones/latest/ug/what-is-aws-local-zones.html

## aws-sap-c03-217 — 1.4 · concept · medium · A
A company has 40 VPCs that must each reach a shared services VPC, and the network team wants to avoid managing a separate peering connection for every pair of VPCs as the number grows. Which AWS service should they use?
- A. AWS Transit Gateway to attach all VPCs once  ✅
- B. Full mesh VPC peering between every pair
- C. AWS PrivateLink endpoint services for each VPC
- D. A VPN over the public internet for each pair
Rationale: AWS Transit Gateway attaches each VPC once and routes between them centrally, avoiding full-mesh peering that does not scale.
Takeaway: Transit Gateway connects many VPCs without full-mesh peering.
Links: What is a transit gateway? - Amazon VPC — https://docs.aws.amazon.com/vpc/latest/tgw/what-is-transit-gateway.html

## aws-sap-c03-218 — 1.4 · concept · medium · B
An organization with many VPCs across multiple accounts and Regions keeps running out of, and overlapping, CIDR blocks. They want a managed way to plan, assign, and monitor IP addresses centrally. Which AWS service should they use?
- A. AWS Organizations with tag policies for CIDR labels
- B. Amazon VPC IP Address Manager (IPAM) for centralized allocation  ✅
- C. AWS Config rules to detect overlapping CIDRs
- D. Route 53 Resolver for IP address lookups
Rationale: Amazon VPC IPAM lets you plan, allocate, and monitor CIDRs across accounts and Regions centrally, avoiding overlap and exhaustion.
Takeaway: IPAM centralizes CIDR planning and allocation.
Links: Amazon VPC IPAM - Amazon VPC — https://docs.aws.amazon.com/vpc/latest/ipam/welcome.html

## aws-sap-c03-219 — 1.4 · scenario · hard · C
A security team must inspect all east-west traffic between VPCs attached to a transit gateway and block known threat signatures at the network layer, with centralized rule management. Which AWS service should they use?
- A. AWS WAF attached to the transit gateway
- B. Security groups and network ACLs only
- C. AWS Network Firewall with Gateway Load Balancer integration  ✅
- D. Amazon GuardDuty threat detection with Lambda remediation
Rationale: AWS Network Firewall provides stateful inspection and managed rule groups for VPC traffic and can be deployed at the edge with a Gateway Load Balancer for centralized inspection.
Takeaway: Network Firewall inspects and blocks VPC traffic inline.
Links: What is AWS Network Firewall? - AWS Network Firewall — https://docs.aws.amazon.com/network-firewall/latest/developerguide/what-is-aws-network-firewall.html

## aws-sap-c03-220 — 1.4 · concept · easy · D
A company needs to support IPv6 in a VPC because it is exhausting its private IPv4 space, while keeping all existing IPv4 connectivity working during the migration. Which AWS approach should they use?
- A. Replace all IPv4 addresses with IPv6 only
- B. Create a new IPv6-only VPC and migrate everything at once
- C. Assign public IPv4 addresses to every resource
- D. Enable IPv6 on the VPC for a dual-stack configuration  ✅
Rationale: Enabling IPv6 on a VPC adds IPv6 alongside IPv4 in a dual-stack configuration, so existing IPv4 connectivity keeps working during migration.
Takeaway: Dual-stack adds IPv6 alongside IPv4 with no disruption.
Links: IP addressing for your VPCs and subnets - Amazon Virtual Private Cloud — https://docs.aws.amazon.com/vpc/latest/userguide/vpc-ip-addressing.html

## aws-sap-c03-221 — 1.4 · scenario · medium · C
A global app runs in three Regions. Users must be routed to the Region that gives them the lowest latency, and if that Region is unhealthy, traffic must fail over to another. Which Route 53 routing policies should the solutions architect combine?
- A. Simple routing with one record per Region
- B. Weighted routing with equal weights across Regions
- C. Latency routing with health checks and failover  ✅
- D. Geoproximity routing with bias values
Rationale: Latency routing sends users to the lowest-latency Region, and failover routing with health checks sends traffic to a standby if the primary is unhealthy.
Takeaway: Latency routing plus failover with health checks.
Links: Choosing a routing policy - Amazon Route 53 — https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy.html

## aws-sap-c03-222 — 1.5 · scenario · hard · A
A company wants to build a data lake on Amazon S3 with fine-grained access control over tables, ACID transactions on large datasets, and the ability to query the data with multiple engines. Which combination should the solutions architect use?
- A. S3 storage, Lake Formation governance, and Apache Iceberg tables  ✅
- B. Amazon EBS volumes with a self-managed Hadoop cluster
- C. Amazon RDS for the data lake with row-level security
- D. Amazon DynamoDB with global tables for the lake
Rationale: S3 is the storage, Lake Formation provides fine-grained access control, and Apache Iceberg gives an ACID table format queryable by Athena, Redshift, and EMR.
Takeaway: S3 plus Lake Formation plus Iceberg for an ACID lake.
Links: What is AWS Lake Formation? - AWS Lake Formation — https://docs.aws.amazon.com/lake-formation/latest/dg/what-is-lake-formation.html

## aws-sap-c03-223 — 1.5 · scenario · medium · B
A streaming app needs a managed Apache Kafka cluster so multiple consumers can read event streams with Kafka-compatible APIs, without the team patching or managing the Kafka brokers. Which AWS service should they use?
- A. Amazon Kinesis Data Streams with a Kafka client shim
- B. Amazon Managed Streaming for Apache Kafka (Amazon MSK)  ✅
- C. Amazon SQS FIFO with consumer groups
- D. Amazon SNS with Kafka topic subscriptions
Rationale: Amazon MSK is a managed service for Apache Kafka that handles broker provisioning and management while exposing native Kafka APIs.
Takeaway: Amazon MSK provides managed, Kafka-native brokers.
Links: Welcome to the Amazon MSK Developer Guide - Amazon Managed Streaming for Apache Kafka — https://docs.aws.amazon.com/msk/latest/developerguide/what-is-msk.html

## aws-sap-c03-224 — 1.5 · concept · easy · D
A company runs complex aggregations and joins over petabytes of historical sales data for business reports. Which AWS database service is purpose-built for this analytical workload?
- A. Amazon DynamoDB for fast key lookups
- B. Amazon RDS for PostgreSQL for transactional consistency
- C. Amazon ElastiCache for in-memory queries
- D. Amazon Redshift, a columnar data warehouse for analytics  ✅
Rationale: Amazon Redshift is a petabyte-scale columnar data warehouse built for analytical queries and reporting.
Takeaway: Redshift is a columnar warehouse for analytics.
Links: Introduction to Amazon Redshift - Amazon Redshift — https://docs.aws.amazon.com/redshift/latest/dg/welcome.html

## aws-sap-c03-225 — 1.5 · concept · easy · A
A company stores log objects that are read frequently for 30 days, then rarely. They want to minimize storage cost without manually moving objects. Which S3 feature should they use?
- A. S3 Intelligent-Tiering, which auto-moves objects by tier  ✅
- B. S3 Standard for all objects, with a yearly delete
- C. S3 Glacier Deep Archive for all log objects
- D. S3 One Zone-IA for all objects from day one
Rationale: S3 Intelligent-Tiering automatically moves objects between access tiers based on usage, optimizing cost without manual effort or retrieval fees.
Takeaway: Intelligent-Tiering auto-moves objects by access pattern.
Links: Understanding and managing Amazon S3 storage classes - Amazon Simple Storage Service — https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage-class-intro.html

