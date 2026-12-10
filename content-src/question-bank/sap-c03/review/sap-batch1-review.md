# SAP-C03 batch 1 review (Domain 1)

All drafts (`origin: generated-practice`, `reviewStatus: draft`). Bold = correct answer.

## aws-sap-c03-201 · Skill 1.1.4 · concept · medium
A team wants a multi-step order workflow written as ordinary code in one Lambda function, able to wait days for a payment callback without paying for idle compute. Which feature fits?

- **A. Lambda durable functions, which checkpoint steps and suspend during waits**
- B. Lambda provisioned concurrency, which keeps environments warm for days  
  _Why not:_ Provisioned concurrency is billed while idle and doesn't hold workflow state.
- C. Lambda SnapStart, which restores the function from a saved snapshot  
  _Why not:_ SnapStart speeds startup; it doesn't run long workflows.
- D. Lambda reserved concurrency, which keeps capacity set aside for the flow  
  _Why not:_ Reserved concurrency limits scaling; it doesn't keep state.

**Why:** Durable functions checkpoint progress, retry steps and suspend during waits without compute charges, for runs of up to one year.

Docs: [Lambda durable functions - AWS Lambda](https://docs.aws.amazon.com/lambda/latest/dg/durable-functions.html)

## aws-sap-c03-202 · Skill 1.1.5 · concept · easy
A company wants events from an event bus in one Region delivered to a central event bus in another Region. What can it configure?

- A. An SQS queue in each Region that a script copies between them  
  _Why not:_ Copy scripts add code and delay.
- **B. A rule whose target is the event bus in the other Region**
- C. An S3 bucket with replication that stores every event file  
  _Why not:_ S3 replication isn't an event route.
- D. A VPC peering connection between the two Regions' VPCs  
  _Why not:_ EventBridge doesn't use VPC peering for this.

**Why:** EventBridge can send events between Regions by targeting an event bus in another Region, and can allow or deny events by Region.

Docs: [Sending and receiving events between AWS Regions in Amazon EventBridge - Amazon EventBridge](https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-cross-region.html)

## aws-sap-c03-203 · Skill 1.1.7 · concept · medium
ECS services must call each other by short names and get standard traffic metrics, without the team running its own mesh. Which feature provides this?

- A. An internal ALB for every service, with a rule per service path  
  _Why not:_ ALBs per service add cost and don't give a mesh.
- B. ECS task placement constraints that keep tasks on one instance  
  _Why not:_ Placement constraints don't provide discovery.
- **C. ECS Service Connect, which adds discovery and a managed proxy**
- D. A Route 53 public hosted zone holding every task's IP address  
  _Why not:_ Public zones expose names and need manual updates.

**Why:** Service Connect builds service discovery and a service mesh into ECS, with a proxy and standardized metrics and logs.

Docs: [Use Service Connect to connect Amazon ECS services with short names - Amazon Elastic Container Service](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-connect.html)

## aws-sap-c03-204 · Skill 1.1.9 · concept · easy
On Amazon EKS, what is the difference between the Horizontal Pod Autoscaler and Karpenter or Cluster Autoscaler?

- A. Both scale the number of nodes; HPA only works on Fargate  
  _Why not:_ HPA scales pods, not nodes.
- B. HPA scales node size; Karpenter scales the number of pods  
  _Why not:_ That reverses their roles.
- C. HPA restarts failed pods; Karpenter restarts failed nodes  
  _Why not:_ Neither is mainly a restart tool.
- **D. HPA scales pods; Karpenter and Cluster Autoscaler scale nodes**

**Why:** HPA changes the number of pods based on metrics such as CPU. Karpenter and Cluster Autoscaler add or remove nodes so pods have room.

Docs: [Scale pod deployments with Horizontal Pod Autoscaler - Amazon EKS](https://docs.aws.amazon.com/eks/latest/userguide/horizontal-pod-autoscaler.html), [Scale cluster compute with Karpenter and Cluster Autoscaler - Amazon EKS](https://docs.aws.amazon.com/eks/latest/userguide/autoscaling.html)

## aws-sap-c03-205 · Skill 1.1.10 · concept · medium
On EKS, what does the AWS Load Balancer Controller do when a team creates a Kubernetes Ingress resource?

- **A. It provisions an Application Load Balancer that routes to the pods**
- B. It provisions a NAT gateway so pods can reach the internet  
  _Why not:_ NAT gateways aren't created by the controller.
- C. It provisions a CloudFront distribution in front of the cluster  
  _Why not:_ It doesn't create CloudFront distributions.
- D. It provisions an API Gateway HTTP API for every Ingress path  
  _Why not:_ It doesn't create API Gateway APIs.

**Why:** The controller watches Ingress and Service resources and creates matching load balancers; an Ingress gets an ALB.

Docs: [Route internet traffic with AWS Load Balancer Controller - Amazon EKS](https://docs.aws.amazon.com/eks/latest/userguide/aws-load-balancer-controller.html)

## aws-sap-c03-206 · Skill 1.1.11 · concept · medium
An edge function must read each request's body and call an external fraud API before forwarding it. Why does this need Lambda@Edge rather than CloudFront Functions?

- A. CloudFront Functions run only in the origin's Region, not at the edge  
  _Why not:_ CloudFront Functions run at edge locations.
- **B. CloudFront Functions can't read the request body or call any destination**
- C. CloudFront Functions support only Python, not the JavaScript code  
  _Why not:_ CloudFront Functions use JavaScript.
- D. CloudFront Functions can't run on viewer requests to a distribution  
  _Why not:_ Viewer requests are their main use.

**Why:** CloudFront Functions can't access the request body, and their network access is limited to the distribution's origin. Lambda@Edge can do both.

Docs: [Differences between CloudFront Functions and Lambda@Edge - Amazon CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/edge-functions-choosing.html)

## aws-sap-c03-207 · Skill 1.1.12 · scenario · medium
A trading app keeps clients connected through an API Gateway WebSocket API. The backend must push a price update to one connected client. How does it do that?

- A. It sends the update to the client's IP address over UDP  
  _Why not:_ API Gateway manages the connection; the backend doesn't reach clients directly.
- B. It writes to the client's SQS queue, which the browser polls  
  _Why not:_ Browsers don't poll SQS queues.
- **C. It posts to the @connections URL with the connection ID**
- D. It returns the update in the response to the last request  
  _Why not:_ Pushes don't wait for a request.

**Why:** Backends send messages to WebSocket clients by posting to the @connections callback URL for that connection ID.

Docs: [Use @connections commands in your backend service - Amazon API Gateway](https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-how-to-call-websocket-api-connections.html)

## aws-sap-c03-208 · Skill 1.2.2 · concept · easy
A company wants its AI agents to reach existing APIs and Lambda functions as tools through one secure entry point. Which service is built for this?

- A. Amazon Bedrock Guardrails  
  _Why not:_ Guardrails filter content.
- B. Amazon API Gateway usage plans  
  _Why not:_ Usage plans throttle API clients.
- C. Amazon Bedrock Knowledge Bases  
  _Why not:_ Knowledge bases retrieve documents.
- **D. Amazon Bedrock AgentCore Gateway**

**Why:** AgentCore Gateway gives agents a single secure entry point to tools, other agents and models, turning APIs and Lambda functions into agent-ready tools.

Docs: [Amazon Bedrock AgentCore Gateway - Amazon Bedrock AgentCore](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/gateway.html)

## aws-sap-c03-209 · Skill 1.2.4 · concept · easy
During ingestion into an Amazon Bedrock knowledge base, what happens to source documents?

- **A. They are split into chunks, embedded and written to a vector index**
- B. They are copied whole into the model's weights by fine-tuning  
  _Why not:_ Knowledge bases don't change model weights.
- C. They are compressed and stored in Glacier for later retrieval  
  _Why not:_ Glacier isn't part of ingestion.
- D. They are turned into SQL tables with one row for each sentence  
  _Why not:_ Text isn't turned into SQL rows.

**Why:** Documents are split into chunks, converted to embeddings and written to a vector index, mapped back to the source.

Docs: [How Amazon Bedrock knowledge bases work - Amazon Bedrock](https://docs.aws.amazon.com/bedrock/latest/userguide/kb-how-it-works.html)

## aws-sap-c03-210 · Skill 1.2.3 · concept · easy
A model must score a 2 TB dataset once a week, and nothing needs real-time predictions. Which SageMaker AI option avoids paying for a persistent endpoint?

- A. A real-time endpoint that runs all week  
  _Why not:_ A real-time endpoint is billed while idle.
- **B. Batch transform, run when each job is due**
- C. A multi-model endpoint with one model  
  _Why not:_ That's still a persistent endpoint.
- D. A serverless endpoint called per record  
  _Why not:_ Per-record calls suit a different pattern.

**Why:** Batch transform runs inference on whole datasets when no persistent endpoint is needed.

Docs: [Batch transform for inference with Amazon SageMaker AI - Amazon SageMaker AI](https://docs.aws.amazon.com/sagemaker/latest/dg/batch-transform.html)

## aws-sap-c03-211 · Skill 1.2.4 · concept · medium
A RAG assistant misses documents when users search for exact part numbers, though semantic matches work well. Which retrieval change helps, where the vector store supports it?

- A. Larger chunks, so each part number has more context  
  _Why not:_ Chunk size doesn't fix exact-match recall.
- B. A higher temperature, so the model guesses more often  
  _Why not:_ Temperature affects generation, not retrieval.
- **C. Hybrid search, which adds keyword matching to semantic**
- D. A smaller embeddings model, so the index is rebuilt  
  _Why not:_ A smaller model doesn't add keyword matching.

**Why:** Hybrid search combines semantic and keyword search, which helps exact terms such as part numbers. It is supported for some vector stores.

Docs: [Configure and customize queries and response generation - Amazon Bedrock](https://docs.aws.amazon.com/bedrock/latest/userguide/kb-test-config.html)

## aws-sap-c03-212 · Skill 1.3.1 · scenario · medium
A bank's critical workloads need the highest resiliency for Direct Connect, so a failure of one device or one location must not cut it off. What should it build?

- A. Two connections on one device at a single Direct Connect location  
  _Why not:_ One device and one location are single points of failure.
- B. One connection, with a hosted VPN in the same colocation cage  
  _Why not:_ One location is still a single point of failure.
- C. One connection per Region, terminating at a single location  
  _Why not:_ One location is still a single point of failure.
- **D. Separate connections on separate devices at two or more locations**

**Why:** The maximum resiliency model uses separate connections terminating on separate devices in more than one location.

Docs: [AWS Direct Connect Resiliency Toolkit - AWS Direct Connect](https://docs.aws.amazon.com/directconnect/latest/UserGuide/resiliency_toolkit.html)

## aws-sap-c03-213 · Skill 1.3.3 · scenario · easy
A legacy app uses Apache ActiveMQ with JMS. The company wants a managed broker in AWS without rewriting messaging code. What fits?

- **A. Amazon MQ for ActiveMQ, as a managed broker**
- B. Amazon SQS with a JMS wrapper written in-house  
  _Why not:_ That means rewriting and maintaining code.
- C. Amazon Kinesis Data Streams with shards  
  _Why not:_ Kinesis isn't a JMS broker.
- D. Amazon SNS with FIFO topics and filters  
  _Why not:_ SNS isn't a JMS broker.

**Why:** Amazon MQ offers managed ActiveMQ and RabbitMQ brokers, so existing brokers can move without rewriting messaging code.

Docs: [What is Amazon MQ? - Amazon MQ](https://docs.aws.amazon.com/amazon-mq/latest/developer-guide/welcome.html)

## aws-sap-c03-214 · Skill 1.3.4 · concept · medium
A company wants app.example.com to resolve to a public IP for internet users and to a private IP for clients inside its VPCs. How is this done in Route 53?

- A. A geolocation record that detects which users are inside AWS  
  _Why not:_ Geolocation is by user location, not network.
- **B. Public and private hosted zones with the same domain name**
- C. A weighted record that sends half the queries to each address  
  _Why not:_ Weighted records split traffic randomly.
- D. A single public zone with two A records for the same name  
  _Why not:_ Two records in one zone go to everyone.

**Why:** Split-view (split-horizon) DNS uses public and private hosted zones with overlapping names; VPC clients get the private answer.

Docs: [Considerations when working with a private hosted zone - Amazon Route 53](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/hosted-zone-private-considerations.html)

## aws-sap-c03-215 · Skill 1.3.4 · scenario · medium
EC2 instances in a VPC must resolve names in corp.internal, which only on-premises DNS servers know. What should the architect set up?

- A. An inbound Resolver endpoint and a public hosted zone  
  _Why not:_ Inbound endpoints handle queries coming into AWS.
- B. A private hosted zone copied from on premises each night  
  _Why not:_ Copies go stale and add work.
- **C. An outbound Resolver endpoint and a forwarding rule**
- D. A DHCP option set that points to a public DNS service  
  _Why not:_ Public DNS doesn't know internal names.

**Why:** To send queries from VPCs to an on-premises network, create an outbound endpoint and forwarding rules for that domain.

Docs: [Forwarding outbound DNS queries to your network - Amazon Route 53](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver-forwarding-outbound-queries.html)

## aws-sap-c03-216 · Skill 1.3.1 · concept · medium
Branch offices far from the AWS Region see unstable VPN performance over the public internet. What does an accelerated Site-to-Site VPN change?

- A. It replaces the VPN with a dedicated Direct Connect link  
  _Why not:_ It's still a VPN, not Direct Connect.
- B. It removes IPsec encryption to cut the processing delay  
  _Why not:_ IPsec stays in place.
- C. It moves the VPC to the Region closest to each branch  
  _Why not:_ The VPC doesn't move.
- **D. It enters AWS at the nearest edge location via Global Accelerator**

**Why:** Accelerated VPN uses Global Accelerator to route traffic from the customer gateway to the nearest AWS edge location and across the AWS network.

Docs: [Accelerated Site-to-Site VPN connections - AWS Site-to-Site VPN](https://docs.aws.amazon.com/vpn/latest/s2svpn/accelerated-vpn.html)

## aws-sap-c03-217 · Skill 1.4.4 · concept · medium
During an IPv6 migration, workloads in IPv6-only subnets must still reach IPv4-only services. What makes this possible?

- **A. NAT64 on a NAT gateway together with DNS64 on Route 53 Resolver**
- B. An egress-only internet gateway, which translates IPv6 to IPv4  
  _Why not:_ Egress-only gateways handle IPv6 outbound, not translation.
- C. A VPC peering connection between IPv4 and IPv6 VPCs  
  _Why not:_ Peering doesn't translate protocols.
- D. An Elastic IP address attached to each IPv6-only instance  
  _Why not:_ Elastic IPs are IPv4 and don't translate.

**Why:** NAT64 lets IPv6 resources talk to IPv4 resources, with DNS64 on Route 53 Resolver or another DNS64 server.

Docs: [DNS64 and NAT64 - Amazon Virtual Private Cloud](https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateway-nat64-dns64.html)

## aws-sap-c03-218 · Skill 1.4.1 · concept · easy
Why might a team share one internal service through AWS PrivateLink instead of peering the consumer VPCs?

- A. PrivateLink joins whole VPCs so that every resource can talk  
  _Why not:_ That describes peering, not PrivateLink.
- **B. PrivateLink exposes only that service, without routing whole VPCs**
- C. PrivateLink sends traffic over the internet with TLS turned on  
  _Why not:_ Traffic stays on the AWS network.
- D. PrivateLink needs an internet gateway in each consumer VPC  
  _Why not:_ No internet gateway is needed.

**Why:** PrivateLink connects consumers to a specific service as if it were in their VPC, with no internet gateway, NAT or route sharing of whole networks.

Docs: [What is AWS PrivateLink? - Amazon Virtual Private Cloud](https://docs.aws.amazon.com/vpc/latest/privatelink/what-is-privatelink.html)

## aws-sap-c03-219 · Skill 1.4.3 · concept · medium
A team creates an AWS Network Firewall, but traffic isn't being inspected. What step is usually missing?

- A. Attaching the firewall policy to each EC2 security group  
  _Why not:_ Firewall policies aren't attached to security groups.
- B. Enabling AWS WAF on every subnet that the VPC contains  
  _Why not:_ WAF isn't attached to subnets.
- **C. Updating VPC route tables to send traffic to firewall endpoints**
- D. Turning on VPC Flow Logs so the firewall can read the traffic  
  _Why not:_ Flow logs record traffic; they don't route it.

**Why:** Network Firewall inspects traffic only after VPC route tables send it through the firewall endpoints.

Docs: [How AWS Network Firewall works - AWS Network Firewall](https://docs.aws.amazon.com/network-firewall/latest/developerguide/how-it-works.html)

## aws-sap-c03-220 · Skill 1.4.5 · scenario · easy
A multi-Region app must send all users in Europe to its EU Region, whatever latency they see. Which Route 53 policy does this?

- A. Latency routing  
  _Why not:_ Latency routing picks the fastest Region.
- B. Weighted routing  
  _Why not:_ Weighted routing splits by percentage.
- C. Failover routing  
  _Why not:_ Failover routing uses health checks.
- **D. Geolocation routing**

**Why:** Geolocation routing chooses resources based on where users are, such as sending all European queries to EU endpoints.

Docs: [Geolocation routing - Amazon Route 53](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy-geo.html)

## aws-sap-c03-221 · Skill 1.4.5 · concept · medium
An app behind Global Accelerator runs in two Regions. Before maintenance, the team wants to drain traffic from one Region gradually. Which feature fits?

- **A. Lower the endpoint group's traffic dial for that Region**
- B. Change the accelerator's static IP addresses to new ones  
  _Why not:_ Static IPs stay the same; that's their purpose.
- C. Delete the listener and create it again after maintenance  
  _Why not:_ Deleting the listener drops all traffic.
- D. Set the Route 53 record's TTL to one second for that Region  
  _Why not:_ DNS TTLs don't control Global Accelerator.

**Why:** A traffic dial sets the percentage of traffic sent to a Region's endpoint group.

Docs: [Adjusting traffic flow with traffic dials - AWS Global Accelerator](https://docs.aws.amazon.com/global-accelerator/latest/dg/about-endpoint-groups-traffic-dial.html)

## aws-sap-c03-222 · Skill 1.5.1 · concept · easy
Why would a data lake team store tables in Apache Iceberg format on S3?

- A. Iceberg turns S3 into block storage for EC2 database servers  
  _Why not:_ S3 stays object storage.
- **B. Iceberg adds table features such as updates, deletes and time travel**
- C. Iceberg removes the need for a data catalog for the tables  
  _Why not:_ Iceberg tables still use a catalog.
- D. Iceberg keeps the data only in memory for faster queries  
  _Why not:_ Data stays in S3.

**Why:** Iceberg is an open table format; services such as Athena support reads, writes, deletes, time travel and table evolution on it.

Docs: [Query Apache Iceberg tables - Amazon Athena](https://docs.aws.amazon.com/athena/latest/ug/querying-iceberg.html), [Using Apache Iceberg on AWS - AWS Prescriptive Guidance](https://docs.aws.amazon.com/prescriptive-guidance/latest/apache-iceberg-on-aws/introduction.html)

## aws-sap-c03-223 · Skill 1.5.2 · scenario · easy
Analysts need Salesforce records copied into S3 on a schedule, and the company wants no custom integration code. Which service fits?

- A. AWS DataSync with an agent placed on premises  
  _Why not:_ DataSync moves file and object storage.
- B. Amazon Kinesis Data Streams with a custom producer  
  _Why not:_ That needs custom code.
- **C. Amazon AppFlow with Salesforce as the flow's source**
- D. AWS Transfer Family with an SFTP server endpoint  
  _Why not:_ Salesforce doesn't push files over SFTP here.

**Why:** Amazon AppFlow moves data between SaaS applications such as Salesforce and AWS services such as S3 and Redshift.

Docs: [What is Amazon AppFlow? - Amazon AppFlow](https://docs.aws.amazon.com/appflow/latest/userguide/what-is-appflow.html)

## aws-sap-c03-224 · Skill 1.5.7 · concept · easy
Two companies want to find shared customers for a joint campaign, but neither may see the other's raw data. Which service fits?

- A. AWS Data Exchange  
  _Why not:_ Data Exchange shares or sells datasets outright.
- B. Amazon S3 Access Points  
  _Why not:_ Access points expose the data itself.
- C. AWS Lake Formation  
  _Why not:_ Lake Formation grants access to the data.
- **D. AWS Clean Rooms**

**Why:** Clean Rooms lets parties analyze combined datasets without revealing the underlying data to each other.

Docs: [What is AWS Clean Rooms? - AWS Clean Rooms](https://docs.aws.amazon.com/clean-rooms/latest/userguide/what-is.html)

## aws-sap-c03-225 · Skill 1.5.4 · concept · medium
An app must accept writes in three Regions at the same time with fast local writes. Which comparison guides the choice?

- **A. DynamoDB global tables are multi-active; Aurora Global Database has one primary**
- B. Aurora Global Database is multi-active; DynamoDB global tables are read-only  
  _Why not:_ That reverses them.
- C. Both accept local writes in every Region with no extra configuration  
  _Why not:_ Aurora secondaries are read-only.
- D. Neither can replicate between Regions without a custom pipeline  
  _Why not:_ Both replicate between Regions.

**Why:** Global tables are multi-active with local reads and writes in each Region. Aurora Global Database has a primary cluster and read-only secondaries (with optional write forwarding).

Docs: [Global tables - multi-active, multi-Region replication - Amazon DynamoDB](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/GlobalTables.html), [Using Amazon Aurora Global Database - Amazon Aurora](https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-global-database.html)
