# CLF-C02 batch 3 (Domain 3)

All drafts (`origin: generated-practice`, `reviewStatus: draft`). Bold = correct answer.

## aws-clf-c02-267 · Skill 3.1.1 · concept · easy
Which approach lets a team define its AWS resources in templates and recreate identical environments on demand?

- **A. Infrastructure as code with AWS CloudFormation**
- B. Clicking through the AWS Management Console  
  _Why not:_ Manual console steps are hard to repeat exactly.
- C. Emailing AWS Support to build each environment  
  _Why not:_ AWS Support doesn't build customer environments.
- D. Copying screenshots of console settings to a wiki  
  _Why not:_ Screenshots document settings but can't create resources.

**Why:** AWS CloudFormation provisions resources from templates, so the same environment can be created repeatedly and consistently.

Docs: [What is CloudFormation? - AWS CloudFormation](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/Welcome.html)

## aws-clf-c02-268 · Skill 3.1.2 · scenario · medium
A new engineer needs to check one setting on a single EC2 instance, just once. Which method is simplest?

- A. Write a CloudFormation template that describes the instance  
  _Why not:_ A template is meant for repeatable provisioning, not a one-time check.
- **B. Use the AWS Management Console to view the instance**
- C. Build an application with an AWS SDK to read the setting  
  _Why not:_ Writing an application is far more effort than a one-time lookup needs.
- D. Open a case with AWS Support and ask them to check it  
  _Why not:_ AWS Support doesn't look up settings in customer accounts for routine tasks.

**Why:** The AWS Management Console suits one-time, interactive tasks such as checking a setting. Infrastructure as code and SDK programs suit work that must be repeated or automated.

Docs: [What is CloudFormation? - AWS CloudFormation](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/Welcome.html)

## aws-clf-c02-269 · Skill 3.1.3 · concept · easy
A company keeps some workloads in its own data centre and connects them to workloads running on AWS. Which deployment model is this?

- A. Cloud-only deployment  
  _Why not:_ A cloud-only deployment runs entirely in the cloud.
- B. On-premises deployment  
  _Why not:_ An on-premises deployment uses no cloud resources.
- **C. Hybrid deployment**
- D. Single-tenant deployment  
  _Why not:_ Tenancy describes server sharing, not where workloads run.

**Why:** A hybrid deployment connects infrastructure and applications between cloud-based resources and existing resources outside the cloud, such as an on-premises data centre.

Docs: [Types of cloud computing - Overview of Amazon Web Services](https://docs.aws.amazon.com/whitepapers/latest/aws-overview/types-of-cloud-computing.html), [Hybrid Cloud with AWS](https://aws.amazon.com/hybrid/)

## aws-clf-c02-270 · Skill 3.1.1 · concept · medium
A developer wants an application written in Python to upload files to Amazon S3 directly from its code. What should the developer use?

- A. The AWS Management Console  
  _Why not:_ The console is for people working interactively, not application code.
- B. AWS Artifact  
  _Why not:_ Artifact provides compliance documents.
- C. The AWS Pricing Calculator  
  _Why not:_ Pricing Calculator estimates costs.
- **D. The AWS SDK for Python**

**Why:** AWS SDKs provide language-specific libraries for calling AWS services from application code. The AWS CLI suits commands and scripts in a terminal, and the console suits interactive use.

Docs: [AWS SDKs and Tools Reference Guide - Overview](https://docs.aws.amazon.com/sdkref/latest/guide/overview.html), [What is the AWS Command Line Interface? - AWS Command Line Interface](https://docs.aws.amazon.com/cli/latest/userguide/cli-chap-welcome.html)

## aws-clf-c02-271 · Skill 3.2.3 · concept · medium
Why can deploying across multiple Availability Zones protect an application from a single data-centre failure?

- **A. Each AZ has independent, redundant power and networking**
- B. All AZs in a Region share one power supply  
  _Why not:_ AZs are designed not to share power infrastructure.
- C. AZs are located in different countries  
  _Why not:_ AZs are within one Region, not spread across countries.
- D. AZs replicate customer data automatically for every service  
  _Why not:_ Replication across AZs depends on how the workload is designed.

**Why:** An Availability Zone is one or more discrete data centres with independent and redundant power, networking and connectivity. AZs are separated to avoid correlated failures.

Docs: [Availability Zones - AWS Fault Isolation Boundaries](https://docs.aws.amazon.com/whitepapers/latest/aws-fault-isolation-boundaries/availability-zones.html)

## aws-clf-c02-272 · Skill 3.2.1 · concept · easy
What do AWS edge locations mainly do?

- A. Host the primary copy of every database  
  _Why not:_ Primary databases run in Regions.
- **B. Cache content closer to users to reduce latency**
- C. Replace Regions for running EC2 instances  
  _Why not:_ EC2 instances run in Regions and their Availability Zones.
- D. Store AWS compliance reports  
  _Why not:_ Compliance reports come from AWS Artifact.

**Why:** Edge locations are used by services such as Amazon CloudFront to cache and deliver content from locations close to users, which lowers latency.

Docs: [What is Amazon CloudFront? - Amazon CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Introduction.html)

## aws-clf-c02-273 · Skill 3.2.4 · scenario · hard
A payments company already runs across three Availability Zones. Its regulator now requires recovery even if an entire AWS Region becomes unavailable. What should it add?

- A. A fourth Availability Zone in the same Region  
  _Why not:_ Every AZ in the Region would still be affected by a Region-wide event.
- B. Larger instances in each existing Availability Zone  
  _Why not:_ Instance size doesn't protect against losing the Region.
- **C. A disaster recovery setup in a second AWS Region**
- D. More edge locations through Amazon CloudFront  
  _Why not:_ Edge locations cache content; they don't run the payment system.

**Why:** Multiple Availability Zones protect against data-centre failures within a Region. Recovering from a Region-wide event needs resources or backups in another Region, which is a common reason to use multiple Regions.

Docs: [Disaster recovery options in the cloud - Disaster Recovery of Workloads on AWS](https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-options-in-the-cloud.html)

## aws-clf-c02-274 · Skill 3.3.1 · concept · medium
Which EC2 instance family suits compute-bound workloads such as batch processing, media transcoding and dedicated game servers?

- A. Memory optimized  
  _Why not:_ Memory optimized instances suit large in-memory datasets.
- B. Storage optimized  
  _Why not:_ Storage optimized instances suit heavy local disk I/O.
- C. Accelerated computing for graphics  
  _Why not:_ Accelerated computing uses hardware accelerators such as GPUs.
- **D. Compute optimized**

**Why:** Compute optimized instances are designed for compute-bound applications that benefit from high-performance processors, such as batch processing, media transcoding and dedicated game servers.

Docs: [Amazon EC2 Instance Types](https://aws.amazon.com/ec2/instance-types/)

## aws-clf-c02-275 · Skill 3.3.1 · concept · medium
A workload needs very high sequential read and write access to large datasets on local storage. Which EC2 instance family fits?

- **A. Storage optimized**
- B. Compute optimized  
  _Why not:_ Compute optimized instances focus on processor performance.
- C. General purpose burstable  
  _Why not:_ Burstable instances suit variable, modest workloads.
- D. Memory optimized  
  _Why not:_ Memory optimized instances focus on large amounts of RAM.

**Why:** Storage optimized instances are designed for workloads that need high, sequential read and write access to very large datasets on local storage.

Docs: [Amazon EC2 Instance Types](https://aws.amazon.com/ec2/instance-types/)

## aws-clf-c02-276 · Skill 3.3.2 · scenario · medium
A team already uses Kubernetes tools and manifests on premises and wants a managed service that runs Kubernetes on AWS. Which service fits?

- A. Amazon ECS  
  _Why not:_ ECS is AWS's own orchestrator, not Kubernetes.
- **B. Amazon EKS**
- C. AWS Lambda  
  _Why not:_ Lambda runs functions, not Kubernetes workloads.
- D. Amazon Lightsail  
  _Why not:_ Lightsail offers simple virtual servers.

**Why:** Amazon EKS is a managed Kubernetes service, so teams can keep using Kubernetes tooling. Amazon ECS is AWS's own container orchestration service and doesn't use Kubernetes APIs.

Docs: [What is Amazon EKS? - Amazon EKS](https://docs.aws.amazon.com/eks/latest/userguide/what-is-eks.html), [What is Amazon Elastic Container Service? - Amazon Elastic Container Service](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/Welcome.html)

## aws-clf-c02-277 · Skill 3.3.3 · scenario · hard
A nightly containerised job runs for about four hours. The team doesn't want to manage servers. Which option fits?

- A. AWS Lambda, because it suits every serverless workload  
  _Why not:_ The job runs far longer than Lambda's maximum function timeout.
- B. Amazon EC2 instances the team patches and scales itself  
  _Why not:_ Managing EC2 instances is what the team wants to avoid.
- **C. AWS Fargate running the container as a task**
- D. Amazon CloudFront running the job at edge locations  
  _Why not:_ CloudFront delivers content; it doesn't run batch jobs.

**Why:** AWS Fargate runs containers without the team managing servers, and tasks can run for hours. A Lambda function has a maximum timeout (currently 30 minutes for standard functions), so a four-hour job doesn't fit.

Docs: [AWS Fargate for Amazon ECS - Amazon Elastic Container Service](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/AWS_Fargate.html), [Lambda quotas - AWS Lambda](https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html)

## aws-clf-c02-278 · Skill 3.3.5 · concept · easy
What is the main purpose of Elastic Load Balancing?

- A. Storing static files for a website  
  _Why not:_ Static files are stored in services such as Amazon S3.
- B. Encrypting data stored on EBS volumes  
  _Why not:_ EBS encryption uses AWS KMS.
- C. Registering domain names for an application  
  _Why not:_ Domain registration is done with Route 53.
- **D. Distributing traffic across healthy targets**

**Why:** Elastic Load Balancing distributes incoming traffic across multiple targets, such as EC2 instances in several Availability Zones, and routes only to targets that pass health checks.

Docs: [What is Elastic Load Balancing? - Elastic Load Balancing](https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/what-is-load-balancing.html)

## aws-clf-c02-279 · Skill 3.4.1 · scenario · medium
A vendor's database software needs custom operating system settings and full administrator access to the server. When is running it on Amazon EC2 a better fit than a managed database service?

- **A. When the team needs OS-level access a managed service doesn't give**
- B. When the team wants AWS to patch the database engine  
  _Why not:_ AWS patching the engine is a benefit of managed databases like RDS.
- C. When the team wants the least administration possible  
  _Why not:_ Least administration points to a managed service.
- D. When the team wants automated backups without setup  
  _Why not:_ Automated backups are a managed-service feature.

**Why:** A self-managed database on EC2 gives full control of the operating system and database, at the cost of more administration. Managed services such as Amazon RDS handle patching and backups but limit OS-level access.

Docs: [Security in Amazon RDS - Amazon Relational Database Service](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/UsingWithRDS.html)

## aws-clf-c02-280 · Skill 3.4.4 · concept · easy
Which AWS service provides an in-memory data store that caches frequent queries and reduces load on a database?

- A. Amazon S3 Glacier  
  _Why not:_ Glacier is for archive storage.
- **B. Amazon ElastiCache**
- C. Amazon Redshift  
  _Why not:_ Redshift is a data warehouse for analytics.
- D. AWS Backup  
  _Why not:_ Backup manages backups.

**Why:** Amazon ElastiCache is a managed in-memory caching service. Serving frequent reads from memory lowers latency and reduces load on the main database.

Docs: [What is Amazon ElastiCache? - Amazon ElastiCache](https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/WhatIs.html)

## aws-clf-c02-281 · Skill 3.4.5 · scenario · hard
A company is moving from an on-premises Oracle database to Amazon Aurora PostgreSQL. Which pairing of tools fits?

- A. AWS Backup to convert the schema and Amazon S3 to move the data  
  _Why not:_ Backup doesn't convert schemas, and S3 doesn't migrate databases.
- B. AWS Snowball for the schema and Amazon Route 53 for the data  
  _Why not:_ Snowball moves bulk data offline; Route 53 is DNS.
- **C. AWS SCT to convert the schema and AWS DMS to migrate the data**
- D. AWS DMS to convert the schema and AWS SCT to migrate the data  
  _Why not:_ This swaps the roles of the two tools.

**Why:** Moving between different database engines usually needs schema conversion. AWS SCT converts the schema and code objects, and AWS DMS migrates the data, including ongoing changes.

Docs: [What is the AWS Schema Conversion Tool? - AWS Schema Conversion Tool](https://docs.aws.amazon.com/SchemaConversionTool/latest/userguide/CHAP_Welcome.html), [What is AWS Database Migration Service? - AWS Database Migration Service](https://docs.aws.amazon.com/dms/latest/userguide/Welcome.html)

## aws-clf-c02-282 · Skill 3.4.3 · concept · medium
Why does Amazon DynamoDB suit applications whose traffic can jump suddenly and unpredictably?

- A. It requires a fixed number of database servers chosen in advance  
  _Why not:_ DynamoDB is serverless; there are no servers to size.
- B. It only stores relational tables joined with SQL  
  _Why not:_ DynamoDB is a NoSQL key-value and document database.
- C. It runs only on EC2 instances the customer patches  
  _Why not:_ DynamoDB is fully managed by AWS.
- **D. It is serverless and scales without servers to manage**

**Why:** Amazon DynamoDB is a serverless, fully managed NoSQL database for key-value and document data. It scales to handle changing traffic without customers provisioning or managing servers.

Docs: [What is Amazon DynamoDB? - Amazon DynamoDB](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Introduction.html)

## aws-clf-c02-283 · Skill 3.5.1 · concept · medium
What makes a subnet in a VPC a public subnet?

- **A. Its route table has a route to an internet gateway**
- B. It contains only database servers and no web servers  
  _Why not:_ What a subnet contains doesn't make it public.
- C. It is in the Region closest to most of its users  
  _Why not:_ Distance to users doesn't define public subnets.
- D. It has no security groups attached to its instances  
  _Why not:_ Security groups are applied to resources, not subnets.

**Why:** A public subnet has a route in its route table to an internet gateway, so resources with public IP addresses can reach the internet. A private subnet has no such route.

Docs: [Subnets for your VPC - Amazon Virtual Private Cloud](https://docs.aws.amazon.com/vpc/latest/userguide/configure-subnets.html)

## aws-clf-c02-284 · Skill 3.5.2 · concept · hard
Which statement correctly compares security groups and network ACLs?

- A. Security groups are stateless with deny rules; NACLs are stateful allow rules  
  _Why not:_ This reverses the two.
- **B. Security groups are stateful allow rules; NACLs are stateless and can deny**
- C. Both act only at the subnet level, and both support deny rules  
  _Why not:_ Security groups apply to resources such as instances.
- D. Network ACLs replace security groups, so only one is needed per VPC  
  _Why not:_ They're complementary layers of defence.

**Why:** Security groups act at the resource level, support allow rules only, and are stateful, so return traffic is allowed automatically. Network ACLs act at the subnet level, support allow and deny rules, and are stateless.

Docs: [Infrastructure security in Amazon VPC - Amazon Virtual Private Cloud](https://docs.aws.amazon.com/vpc/latest/userguide/infrastructure-security.html)

## aws-clf-c02-285 · Skill 3.5.3 · concept · easy
Which AWS service provides DNS, domain registration and health checking?

- A. Amazon CloudFront  
  _Why not:_ CloudFront delivers content.
- B. AWS Direct Connect  
  _Why not:_ Direct Connect provides dedicated network connections.
- **C. Amazon Route 53**
- D. Amazon VPC  
  _Why not:_ VPC provides isolated networks.

**Why:** Amazon Route 53 is a DNS web service that also offers domain registration and health checking.

Docs: [What is Amazon Route 53? - Amazon Route 53](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/Welcome.html)

## aws-clf-c02-286 · Skill 3.5.4 · scenario · medium
A company needs an encrypted connection from its office network to its VPC this week. Later it plans a dedicated private link with more consistent performance. What should it set up first?

- A. AWS Direct Connect, because it can be set up within hours  
  _Why not:_ Direct Connect provisioning usually takes much longer than a VPN.
- B. Amazon CloudFront in front of the VPC  
  _Why not:_ CloudFront delivers content to viewers; it doesn't connect networks.
- C. A public S3 bucket for sharing files  
  _Why not:_ A public bucket isn't a network connection and exposes data.
- **D. AWS Site-to-Site VPN over the internet**

**Why:** Site-to-Site VPN creates encrypted tunnels over the internet and is quick to set up. AWS Direct Connect provides a dedicated private connection with more consistent performance, but it takes longer to provision.

Docs: [What is AWS Site-to-Site VPN? - AWS Site-to-Site VPN](https://docs.aws.amazon.com/vpn/latest/s2svpn/VPC_VPN.html), [What is AWS Direct Connect? - AWS Direct Connect](https://docs.aws.amazon.com/directconnect/latest/UserGuide/Welcome.html)

## aws-clf-c02-287 · Skill 3.6.3 · concept · medium
Which statement about EC2 instance store is correct?

- **A. It provides temporary block storage for frequently changing data**
- B. It keeps its data after the instance is stopped or terminated  
  _Why not:_ Instance store data doesn't persist after the instance stops or terminates.
- C. It is object storage that applications reach through an API  
  _Why not:_ Instance store is block storage, not object storage.
- D. It can be shared by many instances in different AZs at once  
  _Why not:_ Instance store is attached to one instance's host.

**Why:** Instance store provides temporary block-level storage that is physically attached to the host. It suits buffers, caches and scratch data. Data that must persist belongs on EBS or another durable service.

Docs: [Instance store temporary block storage for EC2 instances - Amazon Elastic Compute Cloud](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/InstanceStorage.html)

## aws-clf-c02-288 · Skill 3.6.4 · scenario · medium
A company's Windows applications need a shared file system that uses the SMB protocol and integrates with Microsoft Active Directory. Which service fits?

- A. Amazon Elastic File System (EFS)  
  _Why not:_ EFS uses NFS, mainly for Linux.
- **B. Amazon FSx for Windows File Server**
- C. Amazon S3 Glacier Flexible Retrieval  
  _Why not:_ Glacier is for archives.
- D. Amazon Elastic Block Store (EBS)  
  _Why not:_ EBS is block storage for a single instance, not a shared file system.

**Why:** Amazon FSx for Windows File Server provides fully managed Windows file shares accessed over SMB, with Active Directory integration. Amazon EFS provides NFS file storage mainly for Linux workloads.

Docs: [What is FSx for Windows File Server? - Amazon FSx for Windows File Server](https://docs.aws.amazon.com/fsx/latest/WindowsGuide/what-is.html), [What is Amazon Elastic File System? - Amazon Elastic File System](https://docs.aws.amazon.com/efs/latest/ug/whatisefs.html)

## aws-clf-c02-289 · Skill 3.6.5 · scenario · easy
On-premises applications need to keep using local file shares while their data is stored in AWS, with frequently used data cached locally. Which service fits?

- A. Amazon EBS  
  _Why not:_ EBS attaches only to EC2 instances.
- B. AWS Backup  
  _Why not:_ Backup manages backups; it doesn't present file shares.
- **C. AWS Storage Gateway**
- D. Amazon ElastiCache  
  _Why not:_ ElastiCache caches database queries, not on-premises files.

**Why:** AWS Storage Gateway gives on-premises applications access to virtually unlimited cloud storage, with local caching of frequently accessed data.

Docs: [What is AWS Storage Gateway? - AWS Storage Gateway](https://docs.aws.amazon.com/storagegateway/latest/vgw/WhatIsStorageGateway.html)

## aws-clf-c02-290 · Skill 3.6.2 · scenario · hard
A media company stores millions of objects in Amazon S3 but can't predict which ones will be accessed or when. It wants to cut storage costs without managing transitions. Which storage class fits?

- A. S3 One Zone-IA for every object  
  _Why not:_ One Zone-IA stores data in one AZ and adds retrieval charges for frequent access.
- B. S3 Glacier Deep Archive for every object  
  _Why not:_ Deep Archive takes hours to retrieve, which doesn't suit unpredictable access.
- C. S3 Standard with no further changes  
  _Why not:_ S3 Standard doesn't reduce cost for rarely accessed objects.
- **D. S3 Intelligent-Tiering**

**Why:** S3 Intelligent-Tiering moves objects between access tiers automatically based on changing access patterns, optimising cost without performance impact or operational overhead.

Docs: [How S3 Intelligent-Tiering works - Amazon Simple Storage Service](https://docs.aws.amazon.com/AmazonS3/latest/userguide/intelligent-tiering-overview.html), [Understanding and managing Amazon S3 storage classes - Amazon Simple Storage Service](https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage-class-intro.html)

## aws-clf-c02-291 · Skill 3.6.7 · concept · medium
What does AWS Backup provide?

- **A. Central, policy-based backups across many AWS services**
- B. A content delivery network for backup files  
  _Why not:_ Content delivery is CloudFront.
- C. A relational database designed for backup data  
  _Why not:_ Backup isn't a database.
- D. A DNS service that fails over to backup sites  
  _Why not:_ DNS failover is a Route 53 feature.

**Why:** AWS Backup centralises and automates data protection across AWS services, using backup plans and policies.

Docs: [What is AWS Backup? - AWS Backup](https://docs.aws.amazon.com/aws-backup/latest/devguide/whatisbackup.html)

## aws-clf-c02-292 · Skill 3.7.1 · concept · easy
Which AWS service is used to build, train and deploy machine learning models?

- A. Amazon Route 53  
  _Why not:_ Route 53 is a DNS service.
- **B. Amazon SageMaker AI**
- C. AWS CloudTrail Lake  
  _Why not:_ CloudTrail Lake stores and queries API activity.
- D. Amazon Simple Email Service  
  _Why not:_ SES sends email.

**Why:** Amazon SageMaker AI provides tools to build, train and deploy machine learning models.

Docs: [What is Amazon SageMaker AI? - Amazon SageMaker AI](https://docs.aws.amazon.com/sagemaker/latest/dg/whatis.html)

## aws-clf-c02-293 · Skill 3.7.2 · scenario · medium
Analysts want to run SQL queries directly on log files stored in Amazon S3, without loading them into a database or managing servers. Which service fits?

- A. Amazon RDS  
  _Why not:_ RDS needs the data loaded into a database.
- B. Amazon ElastiCache  
  _Why not:_ ElastiCache is an in-memory cache.
- **C. Amazon Athena**
- D. Amazon EBS  
  _Why not:_ EBS is block storage, not a query service.

**Why:** Amazon Athena is a serverless, interactive query service that analyses data directly in Amazon S3 using standard SQL.

Docs: [What is Amazon Athena? - Amazon Athena](https://docs.aws.amazon.com/athena/latest/ug/what-is.html)

## aws-clf-c02-294 · Skill 3.7.2 · scenario · medium
A retailer wants to capture and process website clickstream events in real time as they happen. Which service fits?

- A. Amazon S3 Glacier Deep Archive  
  _Why not:_ Glacier archives data; it doesn't process streams.
- B. AWS Glue Data Catalog  
  _Why not:_ The Data Catalog stores metadata.
- C. AWS Backup with a daily plan  
  _Why not:_ Backup protects copies of data.
- **D. Amazon Kinesis Data Streams**

**Why:** Amazon Kinesis Data Streams captures and processes large streams of data records in real time, such as clickstreams and application logs.

Docs: [What is Amazon Kinesis Data Streams? - Amazon Kinesis Data Streams](https://docs.aws.amazon.com/streams/latest/dev/introduction.html)

## aws-clf-c02-295 · Skill 3.7.2 · concept · hard
Which service is a serverless data integration service for discovering, preparing and combining data from many sources for analytics?

- **A. AWS Glue**
- B. Amazon Kinesis Data Streams  
  _Why not:_ Kinesis ingests real-time streams; it isn't mainly an ETL service.
- C. Amazon Athena  
  _Why not:_ Athena queries data; it doesn't prepare and combine sources.
- D. Amazon Lex  
  _Why not:_ Lex builds chatbots.

**Why:** AWS Glue is a serverless data integration service. It discovers data, prepares and transforms it (ETL), and keeps metadata in the Data Catalog for analytics.

Docs: [What is AWS Glue? - AWS Glue](https://docs.aws.amazon.com/glue/latest/dg/what-is-glue.html)

## aws-clf-c02-296 · Skill 3.8.1 · concept · medium
An application must send the same alert to many subscribers at once, including email addresses, SMS and other applications. Which service fits?

- A. Amazon SQS  
  _Why not:_ SQS queues messages for processing; it doesn't fan out to email and SMS.
- **B. Amazon SNS**
- C. AWS Glue  
  _Why not:_ Glue is a data integration service.
- D. Amazon Athena  
  _Why not:_ Athena queries data.

**Why:** Amazon SNS is a publish/subscribe service: one message published to a topic is delivered to all its subscribers, such as email, SMS and application endpoints. SQS queues messages for consumers to pull.

Docs: [What is Amazon SNS? - Amazon Simple Notification Service](https://docs.aws.amazon.com/sns/latest/dg/welcome.html)

## aws-clf-c02-297 · Skill 3.8.5 · scenario · medium
A company wants users to run one Windows desktop application from a web browser, without installing it on their devices or giving them full virtual desktops. Which service fits?

- A. Amazon Connect (cloud contact centre)  
  _Why not:_ Connect is a contact centre service.
- B. AWS Amplify Hosting for web apps  
  _Why not:_ Amplify builds and hosts web and mobile front ends.
- **C. Amazon WorkSpaces Applications**
- D. AWS IoT Core device gateway  
  _Why not:_ IoT Core connects devices.

**Why:** Amazon WorkSpaces Applications, formerly AppStream 2.0, is a fully managed application streaming service. Users can stream desktop applications in an HTML5 browser without installing them.

Docs: [What is Amazon WorkSpaces Applications? - Amazon WorkSpaces Applications](https://docs.aws.amazon.com/appstream2/latest/developerguide/what-is-appstream.html)

## aws-clf-c02-298 · Skill 3.8.4 · concept · medium
Which service helps developers trace requests through a distributed application to find performance bottlenecks and errors?

- A. AWS CodePipeline  
  _Why not:_ CodePipeline automates release pipelines.
- B. Amazon SES  
  _Why not:_ SES sends email.
- C. AWS Artifact  
  _Why not:_ Artifact provides compliance documents.
- **D. AWS X-Ray**

**Why:** AWS X-Ray collects data about requests as they travel through an application and shows a service map and traces, helping developers find bottlenecks and errors.

Docs: [What is AWS X-Ray? - AWS X-Ray](https://docs.aws.amazon.com/xray/latest/devguide/aws-xray.html)

## aws-clf-c02-299 · Skill 3.8.2 · scenario · hard
An online store needs to send order confirmations and password-reset emails to customers at high volume from its application. Which service fits?

- A. Amazon Connect  
  _Why not:_ Connect runs contact-centre voice and chat, not bulk email.
- B. Amazon SNS mobile push  
  _Why not:_ Mobile push sends app notifications, not branded email.
- **C. Amazon SES**
- D. Amazon WorkSpaces  
  _Why not:_ WorkSpaces provides virtual desktops.

**Why:** Amazon SES is an email platform for sending transactional and marketing email from applications. Amazon Connect is a cloud contact centre for voice and chat.

Docs: [What is Amazon SES? - Amazon Simple Email Service](https://docs.aws.amazon.com/ses/latest/dg/Welcome.html), [What is Amazon Connect? - Amazon Connect](https://docs.aws.amazon.com/connect/latest/adminguide/what-is-amazon-connect.html)

## aws-clf-c02-300 · Skill 3.8.7 · concept · hard
Which service connects large numbers of devices to the cloud, routes their messages and lets them interact securely with other AWS services?

- A. AWS Amplify  
  _Why not:_ Amplify is for web and mobile front ends, not device connectivity.
- B. Amazon WorkSpaces Applications  
  _Why not:_ WorkSpaces Applications streams desktop applications.
- C. Amazon Connect  
  _Why not:_ Connect is a contact centre service.
- **D. AWS IoT Core**

**Why:** AWS IoT Core connects IoT devices to the AWS Cloud, routes device messages and integrates them with other AWS services. AWS Amplify builds and hosts web and mobile front ends.

Docs: [What is AWS IoT? - AWS IoT Core](https://docs.aws.amazon.com/iot/latest/developerguide/what-is-aws-iot.html), [Welcome to AWS Amplify Hosting - AWS Amplify Hosting](https://docs.aws.amazon.com/amplify/latest/userguide/welcome.html)
