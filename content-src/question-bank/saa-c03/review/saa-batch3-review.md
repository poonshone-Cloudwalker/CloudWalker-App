# SAA-C03 batch 3 review (Domains 3 and 4)

All drafts (`origin: generated-practice`, `reviewStatus: draft`). Bold = correct answer.

## aws-saa-c03-257 · Skill 3.1.1 · concept · easy
An EBS volume was created in us-east-1a. Which EC2 instances can it be attached to?

- **A. Instances in the same Availability Zone, us-east-1a**
- B. Instances in any Availability Zone in us-east-1  
  _Why not:_ Other AZs need a snapshot and a new volume.
- C. Instances in any Region, through a VPC peering link  
  _Why not:_ Volumes can't cross Regions.
- D. Only instances that were launched from the same AMI  
  _Why not:_ The AMI doesn't matter.

**Why:** EBS volumes can only be attached to instances in the same Availability Zone as the volume.

Docs: [Attach an Amazon EBS volume to an Amazon EC2 instance - Amazon EBS](https://docs.aws.amazon.com/ebs/latest/userguide/ebs-attaching-volume.html)

## aws-saa-c03-258 · Skill 3.1.2 · concept · easy
A shared file system's size is hard to predict and may reach many terabytes. Which Amazon EFS trait helps most?

- A. It must be resized by hand before it fills up  
  _Why not:_ No manual resizing is needed.
- **B. It grows and shrinks automatically as files change**
- C. It is limited to one EC2 instance in one AZ  
  _Why not:_ Many instances across AZs can mount it.
- D. It stores data on the instance's local disks  
  _Why not:_ EFS is a managed network file system.

**Why:** EFS grows and shrinks automatically as files are added and removed, and Regional file systems store data across AZs.

Docs: [What is Amazon Elastic File System? - Amazon Elastic File System](https://docs.aws.amazon.com/efs/latest/ug/whatisefs.html)

## aws-saa-c03-259 · Skill 3.1.1 · scenario · hard
On-premises apps write files over NFS. The company wants those files stored as objects in S3, with recently used files cached on site for low latency. What should it deploy?

- A. AWS DataSync, which runs a one-time copy to S3 each night  
  _Why not:_ DataSync moves data; it doesn't serve files with a cache.
- B. An S3 Interface endpoint reached through Direct Connect  
  _Why not:_ Endpoints don't present NFS shares.
- **C. Amazon S3 File Gateway, which serves NFS backed by S3**
- D. Amazon EFS, mounted on site over the internet by NFS  
  _Why not:_ EFS doesn't store files as S3 objects or cache on site.

**Why:** S3 File Gateway gives on-premises apps NFS or SMB access to files stored as S3 objects, with a local cache.

Docs: [What is Amazon S3 File Gateway - AWS Storage Gateway](https://docs.aws.amazon.com/filegateway/latest/files3/what-is-file-s3.html)

## aws-saa-c03-260 · Skill 3.1.2 · concept · hard
A company's backup software writes to a physical tape library that is costly to maintain. Which option lets the same software keep working with no tape hardware?

- A. S3 File Gateway mounted as a network drive  
  _Why not:_ Tape software expects a tape library, not a file share.
- B. Volume Gateway in cached volume mode  
  _Why not:_ Volume Gateway presents block volumes.
- C. Amazon FSx for Windows File Server  
  _Why not:_ FSx is a file server.
- **D. Tape Gateway, which presents virtual tapes**

**Why:** Tape Gateway presents a virtual tape library to existing backup software and stores the tapes in AWS.

Docs: [What is Tape Gateway - AWS Storage Gateway](https://docs.aws.amazon.com/storagegateway/latest/tgw/WhatIsStorageGateway.html)

## aws-saa-c03-261 · Skill 3.1.1 · concept · hard
An app keeps scratch data on an EC2 instance store volume for speed. When is that data lost?

- **A. When the instance is stopped, hibernated or terminated**
- B. Only when the instance is terminated by its owner  
  _Why not:_ Stopping also loses the data.
- C. Every time the instance reboots after an update  
  _Why not:_ Data persists through a reboot.
- D. Never, because instance store is copied to EBS  
  _Why not:_ Instance store isn't copied to EBS.

**Why:** Instance store data survives a reboot but not a stop, hibernation or termination.

Docs: [Data persistence for Amazon EC2 instance store volumes - Amazon Elastic Compute Cloud](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-store-lifetime.html)

## aws-saa-c03-262 · Skill 3.2.3 · concept · easy
Which service runs queued batch jobs and provisions the compute they need, without the team managing a scheduler?

- A. Amazon EMR  
  _Why not:_ EMR runs big data frameworks.
- **B. AWS Batch**
- C. Amazon MQ  
  _Why not:_ MQ is a message broker.
- D. AWS Glue  
  _Why not:_ Glue is for ETL.

**Why:** AWS Batch provisions compute resources in response to submitted jobs and manages the job queues.

Docs: [What is AWS Batch? - AWS Batch](https://docs.aws.amazon.com/batch/latest/userguide/what-is-batch.html)

## aws-saa-c03-263 · Skill 3.2.3 · concept · easy
A team needs a managed cluster to run Apache Spark and Hadoop jobs over large datasets. Which service fits?

- A. AWS Batch  
  _Why not:_ Batch runs generic batch jobs, not Spark clusters.
- B. Amazon Athena  
  _Why not:_ Athena runs SQL queries, not Spark clusters.
- **C. Amazon EMR**
- D. AWS Lambda  
  _Why not:_ Lambda isn't a Spark cluster.

**Why:** Amazon EMR runs big data frameworks such as Apache Spark and Hadoop on managed clusters.

Docs: [What is Amazon EMR? - Amazon EMR](https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-what-is-emr.html)

## aws-saa-c03-264 · Skill 3.2.2 · concept · hard
What does a target tracking scaling policy do?

- A. It adds a fixed number of instances at a set time each day  
  _Why not:_ That is scheduled scaling.
- B. It replaces unhealthy instances and keeps the count fixed  
  _Why not:_ That is health replacement, not scaling.
- C. It scales by different amounts based on alarm breach size  
  _Why not:_ That is step scaling.
- **D. It adjusts capacity to keep a metric near a target value**

**Why:** With target tracking, you choose a metric and a target value, and Auto Scaling adjusts capacity to keep the metric near it.

Docs: [Target tracking scaling policies for Amazon EC2 Auto Scaling - Amazon EC2 Auto Scaling](https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-scaling-target-tracking.html)

## aws-saa-c03-265 · Skill 3.2.1 · concept · hard
An ECS service on EC2 adds tasks when load rises, but new tasks stay pending because the cluster's instances are full. What is missing?

- **A. Cluster auto scaling with a capacity provider for the instances**
- B. A higher desired count for the service, set by hand  
  _Why not:_ More tasks still have nowhere to run.
- C. A larger task definition for each of the service's tasks  
  _Why not:_ Larger tasks make the problem worse.
- D. A second service that runs the same task definition  
  _Why not:_ A second service needs the same capacity.

**Why:** Service auto scaling changes the number of tasks. A capacity provider with managed scaling adds EC2 instances to fit them.

Docs: [Automatically scale your Amazon ECS service - Amazon Elastic Container Service](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-auto-scaling.html), [Automatically manage Amazon ECS capacity with cluster auto scaling - Amazon Elastic Container Service](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/cluster-auto-scaling.html)

## aws-saa-c03-266 · Skill 3.2.4 · concept · easy
When running a container on AWS Fargate, how does a team size the compute for it?

- A. By choosing an EC2 instance type for the cluster  
  _Why not:_ Fargate has no instances to choose.
- **B. By setting CPU and memory in the task definition**
- C. By attaching a larger EBS volume to each host  
  _Why not:_ Fargate hosts aren't managed by the customer.
- D. By picking a placement group for the tasks  
  _Why not:_ Placement groups are for EC2 instances.

**Why:** With Fargate there are no instances to choose; CPU and memory are set at the task level.

Docs: [Amazon ECS task definition differences for Fargate - Amazon Elastic Container Service](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/fargate-tasks-services.html)

## aws-saa-c03-267 · Skill 3.3.2 · concept · hard
How does Amazon Aurora store a cluster's data?

- A. On one EBS volume attached to the writer instance  
  _Why not:_ Aurora doesn't use a single EBS volume.
- B. On instance store disks of each reader instance  
  _Why not:_ Instance store isn't used for data.
- **C. In a cluster volume with copies across three AZs**
- D. In S3, read back to the writer on every query  
  _Why not:_ Queries aren't served from S3.

**Why:** Aurora keeps copies of the data across three Availability Zones in a cluster volume that grows automatically.

Docs: [Amazon Aurora storage - Amazon Aurora](https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Aurora.Overview.StorageReliability.html)

## aws-saa-c03-268 · Skill 3.3.4 · concept · hard
A provisioned DynamoDB table must handle 100 strongly consistent reads per second of 4 KB items. How many read capacity units does it need?

- A. 25 RCUs  
  _Why not:_ That's too few for strong reads.
- B. 50 RCUs  
  _Why not:_ 50 would fit eventually consistent reads.
- C. 400 RCUs  
  _Why not:_ Items up to 4 KB need one RCU each.
- **D. 100 RCUs**

**Why:** One RCU is one strongly consistent read per second of an item up to 4 KB, so 100 reads need 100 RCUs.

Docs: [DynamoDB provisioned capacity mode - Amazon DynamoDB](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/provisioned-capacity-mode.html)

## aws-saa-c03-269 · Skill 3.3.5 · scenario · medium
An app puts ElastiCache in front of its database. Only data that users actually request should go into the cache. Which strategy fits?

- **A. Lazy loading, which fills the cache on a miss**
- B. Write-through, which writes on each update  
  _Why not:_ Write-through caches all written data.
- C. Read replicas, which copy the whole database  
  _Why not:_ Replicas aren't a cache strategy.
- D. Multi-AZ, which keeps a standby node ready  
  _Why not:_ Multi-AZ is for availability.

**Why:** Lazy loading adds data to the cache only when it is requested and missing. Write-through writes every update, even data never read.

Docs: [Caching strategies - Amazon ElastiCache](https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/Strategies.html)

## aws-saa-c03-270 · Skill 3.3.3 · scenario · easy
A mapping app needs to store and query spatial data, such as distances between points, inside its relational database. Which RDS engine fits best?

- A. RDS for MariaDB, with JSON columns  
  _Why not:_ JSON columns don't add spatial functions.
- **B. RDS for PostgreSQL, with PostGIS**
- C. RDS for MySQL, with full-text indexes  
  _Why not:_ Full-text indexes are for text search.
- D. RDS for SQL Server, with Express edition  
  _Why not:_ Express edition is a licensing tier.

**Why:** PostGIS is a PostgreSQL extension for storing and managing spatial data.

Docs: [Managing spatial data with the PostGIS extension - Amazon Relational Database Service](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Appendix.PostgreSQL.CommonDBATasks.PostGIS.html)

## aws-saa-c03-271 · Skill 3.3.3 · concept · hard
A company is moving from Oracle to Aurora PostgreSQL. Why does this need more than copying the data?

- A. Aurora can't import data from any other database type  
  _Why not:_ Aurora can import data from other engines.
- B. Data copies between engines are only possible offline  
  _Why not:_ DMS can copy data online.
- **C. Schemas and code must be converted to the new engine**
- D. Oracle data must first be moved to RDS for Oracle  
  _Why not:_ No intermediate RDS for Oracle step is required.

**Why:** A heterogeneous migration changes engines, so schemas and code are converted, for example with DMS Schema Conversion, before data moves.

Docs: [Converting database schemas using DMS Schema Conversion - AWS Database Migration Service](https://docs.aws.amazon.com/dms/latest/userguide/CHAP_SchemaConversion.html)

## aws-saa-c03-272 · Skill 3.4.1 · concept · hard
VPC A is peered with VPC B, and VPC B is peered with VPC C. Can instances in VPC A reach VPC C through VPC B?

- A. Yes, routes pass through B automatically  
  _Why not:_ Routes don't pass through a peered VPC.
- B. Yes, if B has a NAT gateway in each AZ  
  _Why not:_ A NAT gateway doesn't make peering transitive.
- C. Yes, if all three VPCs are in one Region  
  _Why not:_ Being in one Region doesn't change it.
- **D. No, because peering isn't transitive**

**Why:** VPC peering doesn't support transitive relationships. A and C need their own peering connection or a hub such as Transit Gateway.

Docs: [VPC peering connections - Amazon Virtual Private Cloud](https://docs.aws.amazon.com/vpc/latest/peering/vpc-peering-basics.html)

## aws-saa-c03-273 · Skill 3.4.2 · concept · hard
Two teams both used 10.0.0.0/16 for their VPCs and now want to peer them. What happens?

- **A. The peering can't be made because the CIDR blocks overlap**
- B. The peering works, and AWS renumbers one VPC automatically  
  _Why not:_ AWS doesn't renumber VPCs.
- C. The peering works, but only for IPv6 traffic between them  
  _Why not:_ Overlap blocks the peering itself.
- D. The peering works if both VPCs are in the same account  
  _Why not:_ Account ownership doesn't matter.

**Why:** A peering connection can't be created between VPCs with overlapping CIDR blocks, so address plans should avoid overlaps.

Docs: [VPC peering connections - Amazon Virtual Private Cloud](https://docs.aws.amazon.com/vpc/latest/peering/vpc-peering-basics.html)

## aws-saa-c03-274 · Skill 3.4.2 · concept · hard
An architect sizes a subnet with a /28 IPv4 block, which has 16 addresses. How many can be used for resources?

- A. 16  
  _Why not:_ AWS reserves addresses.
- **B. 11**
- C. 14  
  _Why not:_ AWS reserves five, not two.
- D. 15  
  _Why not:_ AWS reserves five, not one.

**Why:** AWS reserves five addresses in each subnet: the first four and the last. A /28 leaves 11 usable.

Docs: [Subnet CIDR blocks - Amazon Virtual Private Cloud](https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html)

## aws-saa-c03-275 · Skill 3.4.4 · concept · easy
A company wants all VPC traffic to pass through a fleet of third-party firewall appliances that scale with demand. Which load balancer is made for this?

- A. Application Load Balancer  
  _Why not:_ ALBs route HTTP requests.
- B. Network Load Balancer  
  _Why not:_ NLBs balance TCP/UDP traffic to targets.
- **C. Gateway Load Balancer**
- D. Classic Load Balancer  
  _Why not:_ Classic is a previous generation.

**Why:** Gateway Load Balancers deploy, scale and manage virtual appliances such as firewalls.

Docs: [What is a Gateway Load Balancer? - Elastic Load Balancing](https://docs.aws.amazon.com/elasticloadbalancing/latest/gateway/introduction.html)

## aws-saa-c03-276 · Skill 3.4.3 · scenario · easy
A two-tier web app must be reachable from the internet, but its application servers must not have public IP addresses. How should resources be placed?

- A. Servers and load balancer both in private subnets  
  _Why not:_ An internet-facing load balancer needs public subnets.
- B. Servers in public subnets with public IP addresses  
  _Why not:_ That gives servers public IPs.
- C. Servers and load balancer both in public subnets  
  _Why not:_ Servers in public subnets are more exposed.
- **D. Load balancer in public subnets, servers in private**

**Why:** An internet-facing load balancer sits in public subnets and forwards to servers in private subnets with no public IPs.

Docs: [Subnets for your VPC - Amazon Virtual Private Cloud](https://docs.aws.amazon.com/vpc/latest/userguide/configure-subnets.html)

## aws-saa-c03-277 · Skill 3.5.2 · concept · easy
A team wants streaming data delivered into S3 without writing or running any consumer code. Which service fits?

- **A. Amazon Data Firehose**
- B. Amazon SQS FIFO queue  
  _Why not:_ SQS needs consumers to move data.
- C. Amazon Kinesis Video Streams  
  _Why not:_ Video Streams is for video.
- D. AWS Step Functions  
  _Why not:_ Step Functions runs workflows.

**Why:** Amazon Data Firehose is a fully managed service that delivers streaming data to destinations such as S3.

Docs: [What is Amazon Data Firehose? - Amazon Data Firehose](https://docs.aws.amazon.com/firehose/latest/dev/what-is-this-service.html)

## aws-saa-c03-278 · Skill 3.5.4 · concept · easy
Business users need interactive dashboards built on data the company queries in AWS. Which service provides BI dashboards?

- A. AWS Glue DataBrew projects  
  _Why not:_ DataBrew prepares data.
- **B. AWS Quick (Quick Sight)**
- C. Amazon Kinesis Data Streams  
  _Why not:_ Kinesis streams data.
- D. AWS Lake Formation tags  
  _Why not:_ Lake Formation governs data lakes.

**Why:** AWS Quick, which evolved from QuickSight, provides visualization and business intelligence dashboards through Quick Sight.

Docs: [What is AWS Quick? - AWS Quick](https://docs.aws.amazon.com/quick/latest/userguide/what-is.html), [Content Domain 3: Design High-Performing Architectures - AWS Certified Solutions Architect - Associate (SAA-C03)](https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain3.html)

## aws-saa-c03-279 · Skill 3.5.6 · scenario · medium
A team sends events through Firehose to S3 and sees each file appear a few minutes after its events. Which setting explains the delay?

- A. The stream's shard count, which limits write speed  
  _Why not:_ Firehose doesn't use shards that way.
- B. The bucket's lifecycle rule, which moves new files  
  _Why not:_ Lifecycle rules don't delay delivery.
- **C. The buffer size and interval, which batch the data**
- D. The S3 storage class, which delays object writes  
  _Why not:_ Storage classes don't delay writes.

**Why:** Firehose buffers incoming data up to a size or for an interval before delivering it, so delivery is near real time.

Docs: [What is Amazon Data Firehose? - Amazon Data Firehose](https://docs.aws.amazon.com/firehose/latest/dev/what-is-this-service.html)

## aws-saa-c03-280 · Skill 3.5.1 · concept · hard
A data lake bucket serves many teams, and one bucket policy is getting too complex. Which S3 feature gives each team its own endpoint and policy?

- A. S3 Object Lock in governance mode  
  _Why not:_ Object Lock prevents deletion.
- B. S3 Transfer Acceleration endpoints  
  _Why not:_ Transfer Acceleration speeds uploads.
- C. S3 Inventory reports for each team  
  _Why not:_ Inventory lists objects.
- **D. S3 access points, each with its own policy**

**Why:** Access points simplify access to shared datasets, each with its own name and access policy.

Docs: [Managing access to shared datasets with access points - Amazon Simple Storage Service](https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-points.html)

## aws-saa-c03-281 · Skill 4.1.1 · concept · easy
A research group shares a large public dataset in S3 and wants downloaders, not the group, to pay transfer costs. What should it use?

- **A. A Requester Pays bucket**
- B. S3 Transfer Acceleration  
  _Why not:_ Acceleration adds cost for the owner.
- C. S3 Cross-Region Replication  
  _Why not:_ Replication adds cost for the owner.
- D. S3 Object Lambda  
  _Why not:_ Object Lambda transforms data.

**Why:** With Requester Pays, the requester pays for requests and data transfer; the owner pays for storage.

Docs: [Using Requester Pays general purpose buckets for storage transfers and usage - Amazon Simple Storage Service](https://docs.aws.amazon.com/AmazonS3/latest/userguide/RequesterPaysBuckets.html)

## aws-saa-c03-282 · Skill 4.1.6 · concept · hard
Records in S3 Glacier Deep Archive are needed for an audit. With a standard retrieval, about how long until they can be read?

- A. Milliseconds, like S3 Standard  
  _Why not:_ Millisecond access is Glacier Instant Retrieval.
- **B. Typically within 12 hours**
- C. About one to five minutes  
  _Why not:_ Minutes apply to expedited retrievals in Flexible Retrieval.
- D. Exactly seven days  
  _Why not:_ There is no seven-day retrieval.

**Why:** Standard retrievals from S3 Glacier Deep Archive typically finish within 12 hours.

Docs: [Understanding archive retrieval options - Amazon Simple Storage Service](https://docs.aws.amazon.com/AmazonS3/latest/userguide/restoring-objects-retrieval-options.html)

## aws-saa-c03-283 · Skill 4.1.8 · concept · hard
A team moves objects that are deleted after 10 days into S3 Standard-IA to save money. The bill goes up. Why?

- A. Standard-IA charges a fee for every object that is uploaded  
  _Why not:_ The charge is the minimum duration.
- B. Standard-IA keeps three copies, so storage is tripled  
  _Why not:_ Storage isn't tripled in billing.
- **C. Standard-IA bills at least 30 days of storage per object**
- D. Standard-IA can't be used for objects under 1 GB in size  
  _Why not:_ There's no 1 GB limit; small objects are billed at 128 KB.

**Why:** Standard-IA has a 30-day minimum storage duration; objects deleted earlier are still charged for 30 days.

Docs: [Understanding and managing Amazon S3 storage classes - Amazon Simple Storage Service](https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage-class-intro.html)

## aws-saa-c03-284 · Skill 4.1.2 · scenario · easy
A team gave a database server a 2 TB EBS volume, but it uses 300 GB and grows slowly. Next time, how can it start smaller and still grow later?

- A. Use instance store, which grows automatically with data  
  _Why not:_ Instance store doesn't grow and isn't persistent.
- B. Buy a larger instance size, which adds more EBS space  
  _Why not:_ Instance size doesn't change volume size.
- C. Attach the volume to two instances to share its space  
  _Why not:_ Sharing doesn't add space.
- **D. Start smaller and grow the volume later with Elastic Volumes**

**Why:** Elastic Volumes can increase size or change type and performance on a live volume, so it can start small.

Docs: [Modify an Amazon EBS volume using Elastic Volumes operations - Amazon EBS](https://docs.aws.amazon.com/ebs/latest/userguide/ebs-modify-volume.html)

## aws-saa-c03-285 · Skill 4.1.1 · concept · hard
Resources are tagged with Project, but the tag doesn't appear in billing reports. What must be done?

- **A. Activate Project as a cost allocation tag in Billing**
- B. Turn on AWS Config to record the tags on resources  
  _Why not:_ Config doesn't control billing reports.
- C. Copy the tag onto every resource's CloudWatch logs  
  _Why not:_ Logs don't carry cost data.
- D. Buy a Savings Plan that names the Project tag  
  _Why not:_ Savings Plans don't enable tags.

**Why:** User-defined tags must be activated as cost allocation tags before they appear in billing reports.

Docs: [Activating user-defined cost allocation tags - AWS Billing](https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/activating-tags.html)

## aws-saa-c03-286 · Skill 4.2.2 · concept · hard
An app takes 15 minutes to warm its in-memory state. To save money, the team wants to stop instances overnight but resume quickly. What helps?

- A. Stopping the instance with instance store root volumes  
  _Why not:_ Instance store root volumes don't support this.
- **B. Hibernation, which saves RAM to the EBS root volume**
- C. Rebooting each night so that memory stays allocated  
  _Why not:_ A reboot doesn't stop billing.
- D. Detaching the EBS root volume before each shutdown  
  _Why not:_ Detaching the root volume breaks the instance.

**Why:** Hibernation saves memory to the EBS root volume and restores it on start, so the app resumes with its state.

Docs: [Hibernate your Amazon EC2 instance - Amazon Elastic Compute Cloud](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Hibernate.html)

## aws-saa-c03-287 · Skill 4.2.3 · concept · easy
A factory app needs AWS services but must run on site for very low latency to local machines. Which option fits?

- A. AWS Local Zones in the nearest city  
  _Why not:_ Local Zones are AWS sites, not on premises.
- B. Amazon EC2 in the nearest Region  
  _Why not:_ A Region adds network latency.
- **C. AWS Outposts installed on premises**
- D. AWS Snowball Edge shipped monthly  
  _Why not:_ Snowball is mainly for data transfer and edge jobs, not ongoing hosting.

**Why:** AWS Outposts brings AWS infrastructure and services on premises for workloads that must run close to local data and systems.

Docs: [What is AWS Outposts? - AWS Outposts](https://docs.aws.amazon.com/outposts/latest/userguide/what-is-outposts.html)

## aws-saa-c03-288 · Skill 4.2.3 · concept · easy
How much warning does an EC2 Spot Instance get before it is interrupted?

- A. None at all  
  _Why not:_ There is a notice.
- B. Ten seconds  
  _Why not:_ The notice is longer.
- C. One full hour  
  _Why not:_ The notice is shorter.
- **D. Two minutes**

**Why:** Spot Instances get a two-minute interruption notice.

Docs: [Spot Instance interruption notices - Amazon Elastic Compute Cloud](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/spot-instance-termination-notices.html)

## aws-saa-c03-289 · Skill 4.2.4 · scenario · easy
Production runs across three AZs. A test environment used for daily builds runs the same way, and cost is a concern. What should change?

- **A. Run the test environment in a single AZ with fewer instances**
- B. Move the test environment to Dedicated Hosts in each AZ  
  _Why not:_ Dedicated Hosts cost more.
- C. Add a fourth AZ to test environment for higher availability  
  _Why not:_ That adds cost.
- D. Keep test the same and buy Reserved Instances for production  
  _Why not:_ It leaves the test waste in place.

**Why:** Non-production workloads usually don't need production's availability, so they can run in one AZ with less capacity.

Docs: [Content Domain 4: Design Cost-Optimized Architectures - AWS Certified Solutions Architect - Associate (SAA-C03)](https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03-domain4.html)

## aws-saa-c03-290 · Skill 4.2.1 · concept · medium
An app needs routing by URL path and HTTP headers. Which load balancer works at the layer that can see them?

- A. Network Load Balancer, at layer 4  
  _Why not:_ Layer 4 can't see HTTP paths or headers.
- **B. Application Load Balancer, at layer 7**
- C. Gateway Load Balancer, at layer 3  
  _Why not:_ GWLB is for virtual appliances.
- D. Classic Load Balancer, at layer 2  
  _Why not:_ Classic doesn't work at layer 2.

**Why:** An ALB works at the application layer (layer 7), so it can route on paths and headers. An NLB works at layer 4.

Docs: [What is an Application Load Balancer? - Elastic Load Balancing](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/introduction.html), [What is a Network Load Balancer? - Elastic Load Balancing](https://docs.aws.amazon.com/elasticloadbalancing/latest/network/introduction.html)

## aws-saa-c03-291 · Skill 4.3.3 · concept · hard
A dev database is idle most nights and weekends. How can Aurora Serverless v2 avoid charging for compute capacity while it is idle?

- A. By moving it to a smaller instance class each night  
  _Why not:_ Serverless v2 doesn't use instance classes that way.
- B. By deleting the cluster and restoring it each morning  
  _Why not:_ Deleting and restoring adds work and risk.
- **C. By setting the minimum capacity to 0 ACUs to auto-pause**
- D. By switching it to a read replica outside work hours  
  _Why not:_ A replica still has capacity running.

**Why:** Aurora Serverless v2 can scale to 0 ACUs and pause automatically, and capacity isn't charged while paused.

Docs: [Scaling to Zero ACUs with automatic pause and resume for Aurora Serverless v2 - Amazon Aurora](https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-serverless-v2-auto-pause.html)

## aws-saa-c03-292 · Skill 4.3.3 · scenario · easy
A new app stores user carts by user ID and reads them by that key only, with spiky traffic. The team wants no servers to manage. Which database fits?

- A. Amazon RDS for MySQL on a large instance  
  _Why not:_ An instance to manage and size.
- B. Amazon Redshift with a cart table  
  _Why not:_ Redshift is for analytics.
- C. Amazon Neptune with a graph model  
  _Why not:_ Neptune is for graph relationships.
- **D. Amazon DynamoDB, a serverless key-value database**

**Why:** DynamoDB is a serverless key-value and document database that suits simple key lookups at any scale.

Docs: [What is Amazon DynamoDB? - Amazon DynamoDB](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Introduction.html)

## aws-saa-c03-293 · Skill 4.3.4 · concept · easy
An IoT app stores trillions of timestamped sensor readings and queries them by time range. Which purpose-built database fits?

- **A. Amazon Timestream**
- B. Amazon Neptune  
  _Why not:_ Neptune is a graph database.
- C. Amazon DocumentDB  
  _Why not:_ DocumentDB stores JSON documents.
- D. Amazon Keyspaces  
  _Why not:_ Keyspaces is for Cassandra workloads.

**Why:** Timestream is a purpose-built time series database for storing and analyzing large numbers of data points.

Docs: [What is Amazon Timestream? - Amazon Timestream](https://docs.aws.amazon.com/timestream/latest/developerguide/what-is-timestream.html)

## aws-saa-c03-294 · Skill 4.3.1 · concept · medium
A team wants RDS automated backups kept for 90 days. What does it need to know?

- A. Automated backups can be kept for up to 10 years  
  _Why not:_ The limit is much shorter.
- **B. Automated backups are limited to 35 days of retention**
- C. Automated backups are kept until the instance is deleted  
  _Why not:_ Retention follows the set period.
- D. Automated backups are kept for exactly 7 days, always  
  _Why not:_ The period can be set from 0 to 35 days.

**Why:** The automated backup retention period is up to 35 days. Longer retention needs manual snapshots or AWS Backup.

Docs: [Backup retention period - Amazon Relational Database Service](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_WorkingWithAutomatedBackups.BackupRetention.html)

## aws-saa-c03-295 · Skill 4.3.5 · scenario · hard
A company moves a MySQL database to Amazon RDS for MySQL and can allow only minutes of downtime. How should it use AWS DMS?

- A. Take a one-time dump each weekend and restore it later  
  _Why not:_ A weekend dump means long downtime and lost changes.
- B. Copy the database files to S3 and attach them to RDS  
  _Why not:_ RDS doesn't attach raw database files.
- **C. Run a full load, then replicate ongoing changes until cutover**
- D. Use DMS Schema Conversion first to convert to PostgreSQL  
  _Why not:_ No engine change is needed.

**Why:** DMS can do a full load and then replicate ongoing changes, so the cutover takes only minutes.

Docs: [What is AWS Database Migration Service? - AWS Database Migration Service](https://docs.aws.amazon.com/dms/latest/userguide/Welcome.html)

## aws-saa-c03-296 · Skill 4.4.1 · scenario · hard
A production VPC uses one NAT gateway for private subnets in three AZs. What is the trade-off of moving to one NAT gateway per AZ?

- A. Lower cost, but each AZ loses outbound access  
  _Why not:_ Adding gateways costs more, not less.
- B. No cost change, but the routes become static  
  _Why not:_ More gateways add hourly charges.
- C. Lower cost, and internet traffic stays inside AWS  
  _Why not:_ Cost goes up, not down.
- **D. Higher cost, but each AZ stays up if another fails**

**Why:** Each NAT gateway is in one AZ. One per AZ costs more but avoids losing access when one AZ fails and avoids cross-AZ traffic.

Docs: [NAT gateway basics - Amazon Virtual Private Cloud](https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateway-basics.html)

## aws-saa-c03-297 · Skill 4.4.5 · concept · easy
When a company moves data from the internet into Amazon EC2, how is that data transfer priced?

- **A. Data transfer in from the internet is free**
- B. It is charged per GB at the outbound rate  
  _Why not:_ Inbound isn't charged at the outbound rate.
- C. It is charged per hour of open connection  
  _Why not:_ There's no hourly connection fee.
- D. It is free only for the first 100 GB each day  
  _Why not:_ There's no daily cap on free inbound.

**Why:** AWS doesn't charge for data transferred into EC2 from the internet; data out is charged.

Docs: [Amazon EC2 On-Demand Pricing](https://aws.amazon.com/ec2/pricing/on-demand/)

## aws-saa-c03-298 · Skill 4.4.2 · scenario · easy
A small office needs secure access to one VPC this week for light traffic. Which connection is most cost-effective?

- A. A dedicated 10 Gbps Direct Connect link  
  _Why not:_ Direct Connect takes longer and costs more.
- **B. A Site-to-Site VPN over the internet**
- C. A Transit Gateway in every AWS Region  
  _Why not:_ Transit Gateways aren't needed for one VPC.
- D. An AWS Outposts rack in the small office  
  _Why not:_ Outposts is far more costly.

**Why:** Site-to-Site VPN sets up quickly over the internet at low cost, which suits light traffic.

Docs: [What is AWS Site-to-Site VPN? - AWS Site-to-Site VPN](https://docs.aws.amazon.com/vpn/latest/s2svpn/VPC_VPN.html)

## aws-saa-c03-299 · Skill 4.4.6 · concept · easy
An API's backend gets overwhelmed when a few clients send bursts of requests. Which API Gateway feature protects it?

- A. Turning on CORS for every API method  
  _Why not:_ CORS controls browser access.
- B. Adding a custom domain for each stage  
  _Why not:_ Domains don't limit requests.
- **C. Setting throttling limits and quotas**
- D. Exporting the API definition as OpenAPI  
  _Why not:_ Exports don't limit requests.

**Why:** Throttling and quotas limit how many requests reach the backend, protecting it from bursts.

Docs: [Throttle requests to your REST APIs for better throughput in API Gateway - Amazon API Gateway](https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-request-throttling.html)

## aws-saa-c03-300 · Skill 4.4.7 · concept · hard
A company is sizing a dedicated Direct Connect connection. Which port speeds can it choose?

- A. Any speed from 1 Mbps to 1 Gbps  
  _Why not:_ Dedicated ports have set speeds.
- B. Only 50 Mbps or 500 Mbps  
  _Why not:_ Those are hosted connection speeds.
- C. Only 2 Gbps or 20 Gbps  
  _Why not:_ Those aren't dedicated speeds.
- **D. 1, 10, 100 or 400 Gbps**

**Why:** Dedicated connections come at 1, 10, 100 and 400 Gbps. Lower speeds are available through hosted connections.

Docs: [Dedicated connections - AWS Direct Connect](https://docs.aws.amazon.com/directconnect/latest/UserGuide/dedicated_connection.html)
