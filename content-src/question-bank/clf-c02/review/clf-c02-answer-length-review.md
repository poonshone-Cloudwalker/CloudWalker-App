# Answer-length re-authoring review — CLF-C02

Pack file: `content-packs/aws-clf-c02-practice.json`  
Pack version: 2026.12.08  
Checksum: `9f40d64475d375d4fc7b794e053c0877df4cabdb94237e66475a3c0267b16782`

This batch re-authors the options of 5 questions whose correct answer was a length giveaway (correct option >1.25× the second-longest, or <0.6× the second-shortest). The correct answer, `correct_index`, rationale and docLinks are unchanged; only option wording was adjusted so distractors are comparably specific and length no longer signals the answer. Answer-letter counts are therefore unchanged.

---
### aws-clf-c02-013

- **Domain:** 2. Security and Compliance (D2) — 2.4 Identify components and resources for security.
- **Type / difficulty:** scenario / medium

**Stem:** A public web application behind an Application Load Balancer is receiving requests that try SQL injection and cross-site scripting. Which service can inspect these HTTP(S) requests and block the matches?

- [ ] AWS Shield Standard
- [x] AWS WAF web ACL
- [ ] Network ACLs
- [ ] Amazon GuardDuty

**Correct rationale:** AWS WAF is a web application firewall that monitors HTTP(S) requests to protected resources, including Application Load Balancers, and it has rule statements that inspect for SQL injection and cross-site scripting.

**Why distractors are wrong:**
- Shield protects against DDoS attacks. It does not provide request-content rules for SQL injection or cross-site scripting.
- Network ACLs filter by IP address, protocol, and port at the subnet level. They cannot inspect HTTP request content.
- GuardDuty detects threats from logs and other data sources. It does not sit in the request path to block web requests.

**Docs:**
- [AWS WAF - AWS WAF, AWS Firewall Manager, AWS Shield Advanced, and AWS Shield network security director](https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html)
- [SQL injection attack rule statement - AWS WAF, AWS Firewall Manager, AWS Shield Advanced, and AWS Shield network security director](https://docs.aws.amazon.com/waf/latest/developerguide/waf-rule-statement-type-sqli-match.html)
- [AWS Shield - AWS WAF, AWS Firewall Manager, AWS Shield Advanced, and AWS Shield network security director](https://docs.aws.amazon.com/waf/latest/developerguide/shield-chapter.html)

---
### aws-clf-c02-099

- **Domain:** 2. Security and Compliance (D2) — 2.4 Identify components and resources for security.
- **Type / difficulty:** scenario / easy

**Stem:** A team wants its EC2 instances, container images in Amazon ECR, and Lambda functions scanned continually for known software vulnerabilities. Which AWS service does this?

- [x] Amazon Inspector
- [ ] Amazon Macie scan
- [ ] AWS Shield Advanced
- [ ] AWS Artifact reports

**Correct rationale:** Amazon Inspector is a vulnerability management service that automatically discovers workloads such as EC2 instances, ECR container images, and Lambda functions and continually scans them for software vulnerabilities and unintended network exposure.

**Why distractors are wrong:**
- Macie finds sensitive data in S3, not software vulnerabilities.
- Shield protects against DDoS attacks; it does not scan software.
- Artifact provides compliance reports, not vulnerability scanning.

**Docs:**
- [What is Amazon Inspector? - Amazon Inspector](https://docs.aws.amazon.com/inspector/latest/user/what-is-inspector.html)

---
### aws-clf-c02-117

- **Domain:** 3. Cloud Technology and Services (D3) — 3.7 Identify AWS artificial intelligence and machine learning (AI/ML) services and analytics services.
- **Type / difficulty:** scenario / medium

**Stem:** A gaming company wants to capture millions of player click events per minute and process them within seconds to update live leaderboards and trigger alerts. Which AWS service is designed to collect and process these data records in real time?

- [ ] Amazon Athena SQL queries
- [ ] AWS Glue Data Catalog
- [x] Amazon Kinesis Data Streams
- [ ] Amazon S3 Glacier

**Correct rationale:** Amazon Kinesis Data Streams collects and processes large streams of data records in real time, and applications can send the processed records to dashboards or use them to generate alerts.

**Why distractors are wrong:**
- Athena runs SQL queries on data already stored in S3; it does not ingest and process streams within seconds.
- The Glue Data Catalog stores table metadata; it does not collect streaming records.
- Glacier is archival storage, not a real-time stream.

**Docs:**
- [What is Amazon Kinesis Data Streams? - Amazon Kinesis Data Streams](https://docs.aws.amazon.com/streams/latest/dev/introduction.html)

---
### aws-clf-c02-126

- **Domain:** 1. Cloud Concepts (D1) — 1.1 Define the benefits of the AWS Cloud.
- **Type / difficulty:** scenario / easy

**Stem:** A regional insurer spends a large share of its IT budget on racking servers, replacing failed power supplies, and renewing cooling contracts. Leadership wants that effort spent on claims software that customers notice. Which advantage of cloud computing matches this goal?

- [ ] Benefit from massive economies of scale
- [x] Stop spending money running and maintaining data centers
- [ ] Increase speed and agility for your developers
- [ ] Go global in minutes with more Regions

**Correct rationale:** AWS describes this advantage as focusing on projects that differentiate the business rather than the infrastructure, so the effort spent on racking, power, and cooling moves to work customers see.

**Why distractors are wrong:**
- Economies of scale describes lower pay-as-you-go prices from aggregated usage, not freeing staff from facility work.
- Speed and agility is about getting resources in minutes instead of weeks, not about who maintains facilities.
- Going global is about deploying in more Regions for lower latency, which the scenario does not ask for.

**Docs:**
- [Six advantages of cloud computing - Overview of Amazon Web Services](https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html)

---
### aws-clf-c02-167

- **Domain:** 3. Cloud Technology and Services (D3) — 3.7 Identify AWS artificial intelligence and machine learning (AI/ML) services and analytics services.
- **Type / difficulty:** scenario / medium

**Stem:** A platform team wants to search and analyze application logs in near real time to troubleshoot incidents, using an open-source search and analytics engine. It does not want to run the cluster nodes or replace failed nodes itself. Which service fits?

- [ ] Amazon Redshift data warehouse
- [x] Amazon OpenSearch Service
- [ ] AWS Glue
- [ ] Amazon Translate service

**Correct rationale:** OpenSearch Service is a managed service for deploying, operating, and scaling OpenSearch clusters; OpenSearch is used for log analytics and real-time application monitoring, and the service detects and replaces failed nodes.

**Why distractors are wrong:**
- Redshift is a data warehouse for analytics on structured data, not a managed open-source search engine for logs.
- AWS Glue discovers, prepares, and integrates data; it is not a search engine for logs.
- Translate converts text between languages.

**Docs:**
- [What is Amazon OpenSearch Service? - Amazon OpenSearch Service](https://docs.aws.amazon.com/opensearch-service/latest/developerguide/what-is.html)
- [What is Amazon Redshift? - Amazon Redshift](https://docs.aws.amazon.com/redshift/latest/mgmt/welcome.html)
