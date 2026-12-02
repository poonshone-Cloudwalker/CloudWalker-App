# CLF-C02 batch 1 review (Domains 1 and 4, 36 questions)

All drafts (`origin: generated-practice`, `reviewStatus: draft`). Bold = correct answer.

## aws-clf-c02-201 · Skill 1.1.1 · concept · easy
Which benefit of the AWS Cloud lets a company deploy an application in several parts of the world within minutes?

- **A. Going global quickly using AWS Regions worldwide**
- B. Owning the physical servers in each country  
  _Why not:_ Owning servers abroad is the slow, capital-heavy model the cloud replaces.
- C. Signing a long-term hosting contract in each market  
  _Why not:_ Long hosting contracts add delay and commitment.
- D. Shipping preconfigured hardware to each office  
  _Why not:_ Shipping hardware takes weeks and isn't how AWS delivers capacity.

**Why:** AWS infrastructure spans Regions around the world, so a company can deploy in multiple Regions in minutes instead of building or leasing data centres in each market.

Docs: [Six advantages of cloud computing - Overview of Amazon Web Services](https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html), [Global infrastructure - Overview of Amazon Web Services](https://docs.aws.amazon.com/whitepapers/latest/aws-overview/global-infrastructure.html)

## aws-clf-c02-202 · Skill 1.1.2 · concept · medium
Which term describes resources that grow and shrink automatically to match demand, so you don't pay for idle capacity?

- A. High availability  
  _Why not:_ High availability keeps a system running through failures.
- **B. Elasticity**
- C. Durability  
  _Why not:_ Durability is about not losing stored data.
- D. Fault isolation  
  _Why not:_ Fault isolation limits the impact of a failure.

**Why:** Elasticity is the ability to add or remove resources as demand changes, which removes the need to guess capacity up front.

Docs: [Six advantages of cloud computing - Overview of Amazon Web Services](https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html)

## aws-clf-c02-203 · Skill 1.1.2 · scenario · medium
A booking application keeps serving customers even when one of the data centres it runs in has a power failure. Which benefit does this show?

- A. Elasticity  
  _Why not:_ Elasticity is about matching capacity to demand.
- B. Economies of scale  
  _Why not:_ Economies of scale lower prices; they don't keep systems running.
- **C. High availability**
- D. Agility  
  _Why not:_ Agility is about how fast teams can experiment and deliver.

**Why:** High availability means a system stays available despite component failures, for example by running across multiple Availability Zones.

Docs: [Global infrastructure - Overview of Amazon Web Services](https://docs.aws.amazon.com/whitepapers/latest/aws-overview/global-infrastructure.html)

## aws-clf-c02-204 · Skill 1.1.2 · concept · medium
How does the AWS Cloud increase an organisation's agility?

- A. It requires teams to plan hardware purchases years ahead  
  _Why not:_ Long-range hardware planning is the on-premises model.
- B. It ties each application to a single physical server  
  _Why not:_ Tying apps to one server reduces flexibility.
- C. It guarantees that every experiment will succeed  
  _Why not:_ The cloud lowers the cost of failure; it doesn't remove failure.
- **D. It makes resources available in minutes, so trying ideas is cheap**

**Why:** With resources available on demand, teams can experiment and deliver faster. The cost and time of trying something new fall, so failed experiments matter less.

Docs: [Six advantages of cloud computing - Overview of Amazon Web Services](https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html)

## aws-clf-c02-205 · Skill 1.1.1 · scenario · hard
A European retailer is expanding to Japan and Australia. Customers there see slow page loads because every request travels to Europe. The company doesn't want to build or lease data centres. What should it do?

- A. Buy faster servers for its European data centre  
  _Why not:_ Faster servers don't shorten the distance requests travel.
- B. Increase the internet bandwidth of its head office  
  _Why not:_ Head-office bandwidth isn't what customers' requests pass through.
- C. Move all customers to a single larger European Region  
  _Why not:_ A single European location keeps the latency problem.
- **D. Deploy in AWS Regions close to those customers**

**Why:** AWS Regions around the world let a company place applications close to its customers for lower latency, without building its own facilities.

Docs: [Global infrastructure - Overview of Amazon Web Services](https://docs.aws.amazon.com/whitepapers/latest/aws-overview/global-infrastructure.html)

## aws-clf-c02-206 · Skill 1.2.1 · concept · easy
Which Well-Architected pillar focuses on a workload performing its intended functions and recovering quickly from failure?

- **A. Reliability**
- B. Security  
  _Why not:_ Security focuses on protecting information and systems.
- C. Cost optimization  
  _Why not:_ Cost optimization focuses on avoiding unnecessary costs.
- D. Performance efficiency  
  _Why not:_ Performance efficiency focuses on using resources efficiently.

**Why:** The reliability pillar focuses on workloads performing their intended functions and recovering quickly from failure to meet demand.

Docs: [AWS Well-Architected](https://aws.amazon.com/architecture/well-architected/)

## aws-clf-c02-207 · Skill 1.2.1 · concept · medium
Which Well-Architected pillar's key topics include understanding spending over time, controlling how funds are allocated, and scaling to meet business needs without overspending?

- A. Operational excellence  
  _Why not:_ Operational excellence covers running and improving operations.
- **B. Cost optimization**
- C. Reliability  
  _Why not:_ Reliability covers recovering from failure.
- D. Security  
  _Why not:_ Security covers protecting data and systems.

**Why:** The cost optimization pillar focuses on avoiding unnecessary costs. Its key topics include understanding spending over time, controlling fund allocation, selecting resources of the right type and quantity, and scaling without overspending.

Docs: [AWS Well-Architected](https://aws.amazon.com/architecture/well-architected/)

## aws-clf-c02-208 · Skill 1.2.2 · concept · medium
Selecting resource types and sizes that best fit a workload's requirements, and monitoring performance as needs change, belongs mainly to which pillar?

- A. Security  
  _Why not:_ Security is about protecting information and systems.
- B. Reliability  
  _Why not:_ Reliability is about recovering from failure and meeting demand.
- **C. Performance efficiency**
- D. Operational excellence  
  _Why not:_ Operational excellence is about running operations and improving processes.

**Why:** The performance efficiency pillar covers selecting resource types and sizes optimised for workload requirements, monitoring performance and staying efficient as needs evolve.

Docs: [AWS Well-Architected](https://aws.amazon.com/architecture/well-architected/)

## aws-clf-c02-209 · Skill 1.2.2 · scenario · medium
A team automates its deployments, makes small changes that are easy to reverse, and reviews each incident to improve its procedures. Which pillar is it applying?

- A. Cost optimization pillar  
  _Why not:_ Cost optimization focuses on avoiding unnecessary spend.
- B. Sustainability pillar  
  _Why not:_ Sustainability focuses on environmental impact.
- C. Security pillar  
  _Why not:_ Security focuses on protecting data and systems.
- **D. Operational excellence pillar**

**Why:** The operational excellence pillar focuses on running and monitoring systems and continually improving processes, including automating changes and responding to events.

Docs: [AWS Well-Architected](https://aws.amazon.com/architecture/well-architected/)

## aws-clf-c02-210 · Skill 1.2.2 · concept · hard
Managing user permissions, protecting the confidentiality and integrity of data, and setting up controls to detect security events are key topics of which pillar?

- **A. Security**
- B. Reliability  
  _Why not:_ Reliability covers recovery from failure, not permissions or detection.
- C. Operational excellence  
  _Why not:_ Operational excellence covers running operations, not data protection.
- D. Performance efficiency  
  _Why not:_ Performance efficiency covers resource selection.

**Why:** The security pillar focuses on protecting information and systems, including data confidentiality and integrity, managing user permissions and detecting security events.

Docs: [AWS Well-Architected](https://aws.amazon.com/architecture/well-architected/)

## aws-clf-c02-211 · Skill 1.2.2 · scenario · hard
To save money, a team plans to run its customer-facing database in one Availability Zone instead of two. Which two pillars are most directly in tension?

- A. Security and sustainability  
  _Why not:_ Neither pillar is the main concern of this change.
- **B. Cost optimization and reliability**
- C. Operational excellence and security  
  _Why not:_ The change isn't mainly about operations or security.
- D. Performance efficiency and sustainability  
  _Why not:_ The change isn't mainly about resource fit or environmental impact.

**Why:** Removing the second Availability Zone lowers cost, which serves cost optimization, but it removes redundancy, which weakens reliability. The Well-Architected Framework helps teams understand such trade-offs.

Docs: [AWS Well-Architected Framework](https://docs.aws.amazon.com/wellarchitected/latest/framework/framework.html)

## aws-clf-c02-212 · Skill 1.3.1 · concept · easy
Which is a business outcome that the AWS Cloud Adoption Framework (AWS CAF) describes?

- A. Higher fixed hardware costs  
  _Why not:_ The cloud moves spending away from fixed hardware costs.
- B. Longer release cycles  
  _Why not:_ Cloud adoption aims to speed up delivery.
- **C. Improved ESG performance**
- D. More on-premises data centres  
  _Why not:_ Adoption reduces reliance on on-premises facilities.

**Why:** The exam guide lists AWS CAF outcomes such as reduced business risk, improved environmental, social and governance (ESG) performance, increased revenue and increased operational efficiency.

Docs: [Content Domain 1: Cloud Concepts - AWS Certified Cloud Practitioner (CLF-C02)](https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02-domain1.html), [An Overview of the AWS Cloud Adoption Framework](https://docs.aws.amazon.com/whitepapers/latest/overview-aws-cloud-adoption-framework/welcome.html)

## aws-clf-c02-213 · Skill 1.3.1 · concept · medium
AWS CAF groups its capabilities into six perspectives. Which list is correct?

- A. Compute, Storage, Network, Database, Security, Billing  
  _Why not:_ These are service categories, not CAF perspectives.
- B. Plan, Build, Test, Deploy, Operate, Retire  
  _Why not:_ These are delivery stages, not CAF perspectives.
- C. Rehost, Replatform, Refactor, Retire, Retain, Relocate  
  _Why not:_ These are migration strategies.
- **D. Business, People, Governance, Platform, Security, Operations**

**Why:** AWS CAF groups its capabilities into six perspectives: Business, People, Governance, Platform, Security and Operations.

Docs: [AWS CAF perspectives and foundational capabilities](https://docs.aws.amazon.com/whitepapers/latest/overview-aws-cloud-adoption-framework/foundational-capabilities.html)

## aws-clf-c02-214 · Skill 1.3.2 · scenario · easy
A company must leave its data centre within three months and wants to move its servers to Amazon EC2 without changing the applications. Which migration strategy fits?

- **A. Rehost**
- B. Refactor  
  _Why not:_ Refactoring changes the application and takes longest.
- C. Repurchase  
  _Why not:_ Repurchasing replaces the application with a different product.
- D. Retire  
  _Why not:_ Retiring shuts the application down.

**Why:** Rehosting, often called lift and shift, moves applications to the cloud without changes. It's common for large migrations with tight deadlines.

Docs: [Migration strategies - AWS Prescriptive Guidance](https://docs.aws.amazon.com/prescriptive-guidance/latest/large-migration-guide/migration-strategies.html)

## aws-clf-c02-215 · Skill 1.3.2 · scenario · medium
A team moves its self-managed MySQL database to Amazon RDS for MySQL to reduce administration, without changing the application's code. Which strategy is this?

- A. Retain  
  _Why not:_ Retain keeps the workload where it is.
- **B. Replatform**
- C. Refactor  
  _Why not:_ Refactoring re-architects the application.
- D. Relocate  
  _Why not:_ Relocating moves infrastructure, such as VMware workloads, without changes.

**Why:** Replatforming makes some cloud optimisations, such as moving to a managed database, without changing the application's core architecture.

Docs: [Migration strategies - AWS Prescriptive Guidance](https://docs.aws.amazon.com/prescriptive-guidance/latest/large-migration-guide/migration-strategies.html)

## aws-clf-c02-216 · Skill 1.3.2 · scenario · hard
An online shop must move its production database to AWS with only minutes of downtime. Orders keep arriving throughout the migration. Which approach fits?

- A. Export a backup, then accept a weekend of downtime  
  _Why not:_ A weekend of downtime breaks the requirement.
- B. Copy the data once and ignore later orders  
  _Why not:_ Orders placed after the copy would be lost.
- **C. Use AWS DMS with continuous replication, then cut over**
- D. Rebuild the database by hand from order emails  
  _Why not:_ Manual rebuilding is slow and error-prone.

**Why:** AWS DMS can perform a full load and then replicate ongoing changes from source to target, so the source stays in use until a short cut-over.

Docs: [What is AWS Database Migration Service? - AWS Database Migration Service](https://docs.aws.amazon.com/dms/latest/userguide/Welcome.html)

## aws-clf-c02-217 · Skill 1.3.2 · scenario · hard
During migration planning, a company finds an application that must stay in its own data centre for another two years because of a regulatory review. Which strategy applies to it for now?

- A. Rehost  
  _Why not:_ Rehosting moves it, which the review currently prevents.
- B. Repurchase  
  _Why not:_ Repurchasing replaces it with a new product.
- C. Replatform  
  _Why not:_ Replatforming moves it with some optimisation.
- **D. Retain**

**Why:** Retain means keeping an application in its current environment for now, for example because of compliance requirements or because it isn't ready to move.

Docs: [Migration strategies - AWS Prescriptive Guidance](https://docs.aws.amazon.com/prescriptive-guidance/latest/large-migration-guide/migration-strategies.html)

## aws-clf-c02-218 · Skill 1.4.1 · concept · easy
A CFO asks how the company's IT spending pattern will change after it moves its workloads to AWS. Which statement is correct?

- **A. Upfront fixed costs become variable, pay-as-you-go costs**
- B. Variable costs become large upfront purchases  
  _Why not:_ This reverses the change.
- C. All IT costs disappear once workloads move  
  _Why not:_ Cloud resources still cost money.
- D. Costs become fixed for the life of each application  
  _Why not:_ Cloud costs rise and fall with usage.

**Why:** Instead of investing heavily in data centres and servers up front, companies pay only for the resources they use, turning fixed capital expense into variable expense.

Docs: [Six advantages of cloud computing - Overview of Amazon Web Services](https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html)

## aws-clf-c02-219 · Skill 1.4.2 · concept · medium
Which cost of running an on-premises data centre does a company largely stop paying directly after it moves to AWS?

- A. The salaries of its application developers  
  _Why not:_ Developers are still needed in the cloud.
- **B. Power, cooling and the physical facility**
- C. The licence fees for its own business software  
  _Why not:_ Software licences may still apply, depending on the licensing model.
- D. The cost of training staff on its products  
  _Why not:_ Staff training remains a company cost.

**Why:** On premises, a company pays for facility space, power, cooling, physical security and hardware refreshes. On AWS, those costs are included in the price of the services.

Docs: [Key principles - How AWS Pricing Works](https://docs.aws.amazon.com/whitepapers/latest/how-aws-pricing-works/key-principles.html)

## aws-clf-c02-220 · Skill 1.4.3 · concept · medium
What is the difference between Bring Your Own License (BYOL) and license-included pricing for software such as Windows Server on Amazon EC2?

- A. BYOL means AWS supplies the licence free of charge  
  _Why not:_ Under BYOL the customer supplies the licence.
- B. License-included means the customer must buy licences separately  
  _Why not:_ License-included means AWS bundles the licence into the price.
- **C. BYOL reuses eligible existing licences; license-included bundles the cost**
- D. Both models are identical apart from the AWS Region used  
  _Why not:_ They differ in who provides and pays for the licence.

**Why:** License-included instances include the software licence in the hourly price. BYOL lets customers use eligible licences they already own, subject to their licence terms, for example on Dedicated Hosts.

Docs: [Windows on AWS FAQs](https://aws.amazon.com/windows/faq/), [Amazon EC2 Dedicated Hosts - Amazon Elastic Compute Cloud](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/dedicated-hosts-overview.html)

## aws-clf-c02-221 · Skill 1.4.4 · scenario · medium
A company's EC2 instances average 8% CPU use all month. Which action reflects rightsizing?

- A. Buy larger instances to prepare for growth  
  _Why not:_ Larger instances raise cost and waste even more capacity.
- B. Add more instances of the same size  
  _Why not:_ More instances multiply the waste.
- C. Move the instances to a different Region  
  _Why not:_ Changing Region doesn't fix oversized instances.
- **D. Move to smaller instance types that fit the load**

**Why:** Rightsizing matches instance types and sizes to actual needs. AWS Compute Optimizer analyses utilisation and recommends right-sized or idle resources.

Docs: [What is AWS Compute Optimizer? - AWS Compute Optimizer](https://docs.aws.amazon.com/compute-optimizer/latest/ug/what-is-compute-optimizer.html)

## aws-clf-c02-222 · Skill 1.4.5 · concept · medium
What is a cost benefit of automating infrastructure with infrastructure as code (IaC)?

- **A. Fewer manual errors and less staff time for repeated work**
- B. It removes all charges for the resources it creates  
  _Why not:_ Resources created by IaC are still billed.
- C. It guarantees that resources are always the cheapest type  
  _Why not:_ IaC builds whatever the template defines, cheap or not.
- D. It replaces the need for any monitoring or alerting  
  _Why not:_ Automated environments still need monitoring.

**Why:** IaC provisions resources from templates in a repeatable way. That reduces manual effort and configuration errors, which lowers operational cost.

Docs: [What is Infrastructure as Code? - AWS](https://aws.amazon.com/what-is/iac/)

## aws-clf-c02-223 · Skill 1.4.6 · concept · easy
Why can AWS offer lower pay-as-you-go prices than many companies could achieve running their own servers?

- A. AWS charges a fixed monthly fee to every customer  
  _Why not:_ Pricing is based on usage, not a fixed fee for all.
- **B. AWS aggregates usage from many customers into economies of scale**
- C. AWS requires customers to commit to ten-year contracts  
  _Why not:_ Pay-as-you-go pricing needs no long contract.
- D. AWS offers fewer services than most data centres  
  _Why not:_ Service range isn't the source of lower prices.

**Why:** Because usage from hundreds of thousands of customers is aggregated, AWS achieves economies of scale that translate into lower prices.

Docs: [Six advantages of cloud computing - Overview of Amazon Web Services](https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html)

## aws-clf-c02-224 · Skill 1.4.2 · scenario · hard
A finance manager compares the cost of a new on-premises server with the same capacity on AWS, but counts only the server's purchase price. Which costs is the comparison most likely missing?

- A. The AWS charge for each user who signs in to the console  
  _Why not:_ AWS doesn't charge per console sign-in.
- B. The cost of the application's source code  
  _Why not:_ Source code is needed either way.
- **C. Facility, power, cooling, maintenance staff and hardware refreshes**
- D. AWS charges for inbound data from the internet  
  _Why not:_ In most cases AWS doesn't charge for inbound data transfer.

**Why:** A fair total cost of ownership comparison includes the indirect costs of running on premises: facilities, power, cooling, staff time for maintenance, and hardware refresh cycles.

Docs: [Key principles - How AWS Pricing Works](https://docs.aws.amazon.com/whitepapers/latest/how-aws-pricing-works/key-principles.html)

## aws-clf-c02-225 · Skill 4.1.1 · concept · easy
Which EC2 purchasing option offers the deepest discounts for workloads that can tolerate interruption, such as batch jobs?

- **A. Spot Instances**
- B. Dedicated Hosts  
  _Why not:_ Dedicated Hosts cost more because they reserve a whole physical server.
- C. On-Demand Instances  
  _Why not:_ On-Demand is billed at standard rates with no discount.
- D. Capacity Reservations  
  _Why not:_ Capacity Reservations assure capacity; they don't discount it.

**Why:** Spot Instances use spare EC2 capacity at steep discounts. AWS can interrupt them when it needs the capacity back, so they suit flexible, fault-tolerant workloads.

Docs: [Spot Instances - Amazon Elastic Compute Cloud](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-spot-instances.html)

## aws-clf-c02-226 · Skill 4.1.1 · scenario · medium
A ticketing company needs guaranteed EC2 capacity in one Availability Zone for a three-day sales event, without a one-year or three-year commitment. Which option fits?

- A. A three-year Standard Reserved Instance  
  _Why not:_ A three-year term far exceeds a three-day event.
- **B. An On-Demand Capacity Reservation**
- C. Spot Instances with a high maximum price  
  _Why not:_ Spot capacity can be interrupted, whatever the price set.
- D. A Compute Savings Plan  
  _Why not:_ Savings Plans give discounts for a commitment; they don't reserve capacity.

**Why:** On-Demand Capacity Reservations reserve EC2 capacity in a specific Availability Zone for any duration, so capacity is available when needed without a term commitment.

Docs: [Reserve compute capacity with EC2 On-Demand Capacity Reservations](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-capacity-reservations.html)

## aws-clf-c02-227 · Skill 4.1.1 · concept · medium
A company wants to reuse existing software licences that are bound to physical sockets or cores. Which EC2 option is designed for this?

- A. Spot Instances  
  _Why not:_ Spot doesn't provide a dedicated physical server.
- B. On-Demand shared-tenancy instances  
  _Why not:_ Shared tenancy hides the physical sockets and cores.
- **C. Dedicated Hosts**
- D. Lambda functions  
  _Why not:_ Lambda doesn't expose servers for licence binding.

**Why:** Dedicated Hosts provide a physical server dedicated to you, with visibility of sockets and cores. That supports BYOL for per-socket, per-core or per-VM licences, subject to licence terms.

Docs: [Amazon EC2 Dedicated Hosts - Amazon Elastic Compute Cloud](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/dedicated-hosts-overview.html)

## aws-clf-c02-228 · Skill 4.1.3 · concept · hard
How do Reserved Instance discounts behave across accounts in an AWS Organizations organization with consolidated billing?

- A. The discount applies only to the account that bought the reservation  
  _Why not:_ Sharing lets other accounts benefit unless it's turned off.
- B. Each account must buy its own reservations to get any discount  
  _Why not:_ Accounts can benefit from reservations bought elsewhere in the organization.
- C. Discounts move automatically to accounts in other organizations  
  _Why not:_ Sharing stays within the organization.
- **D. Discounts can be shared with other accounts, as the management account controls**

**Why:** In an organization, Reserved Instance and Savings Plans discounts can be shared across accounts that have sharing turned on. The management account controls the sharing preferences.

Docs: [Reserved Instances and Savings Plans discount sharing - AWS Billing](https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/ri-turn-off.html)

## aws-clf-c02-229 · Skill 4.1.4 · scenario · medium
A company is estimating data transfer charges for a website on EC2. Which traffic is most likely to be charged?

- **A. Data sent from EC2 out to users on the internet**
- B. Data uploaded from the internet into EC2  
  _Why not:_ Inbound data transfer is generally free.
- C. Requests to view the AWS Billing console  
  _Why not:_ Viewing the Billing console isn't billed as data transfer.
- D. Data that never leaves the instance's own disk  
  _Why not:_ Data that stays on the instance isn't transferred anywhere.

**Why:** In most cases AWS doesn't charge for inbound data transfer. Data transferred out to the internet is charged, after a monthly free amount, at rates that decrease with volume.

Docs: [Key principles - How AWS Pricing Works](https://docs.aws.amazon.com/whitepapers/latest/how-aws-pricing-works/key-principles.html), [Amazon EC2 On-Demand Pricing](https://aws.amazon.com/ec2/pricing/on-demand/)

## aws-clf-c02-230 · Skill 4.1.2 · concept · medium
What is the difference between a regional Reserved Instance and a zonal Reserved Instance?

- A. A regional RI costs more than a zonal RI for the same instance  
  _Why not:_ Scope doesn't affect the price.
- **B. A regional RI's discount applies in any AZ but doesn't reserve capacity**
- C. A zonal RI's discount applies in every Region worldwide  
  _Why not:_ A zonal RI applies only in its specified Availability Zone.
- D. A zonal RI can't be used for Linux instances  
  _Why not:_ Zonal RIs aren't limited by operating system in this way.

**Why:** A regional Reserved Instance applies its discount to usage in any Availability Zone in the Region but doesn't reserve capacity. A zonal Reserved Instance reserves capacity in one Availability Zone. Both cost the same.

Docs: [Regional and zonal Reserved Instances (scope) - Amazon Elastic Compute Cloud](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/reserved-instances-scope.html)

## aws-clf-c02-231 · Skill 4.2.1 · scenario · easy
A start-up wants an email alert when its forecast AWS spend for the month is likely to exceed $5,000. Which tool fits?

- A. AWS Pricing Calculator  
  _Why not:_ Pricing Calculator estimates costs before you build; it doesn't send alerts.
- B. AWS Artifact  
  _Why not:_ Artifact provides compliance reports.
- **C. AWS Budgets**
- D. AWS Trusted Advisor  
  _Why not:_ Trusted Advisor gives recommendations, not budget alerts.

**Why:** AWS Budgets lets you set cost or usage budgets and receive alerts when actual or forecast amounts exceed the thresholds you set.

Docs: [Managing your costs with AWS Budgets](https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-managing-costs.html)

## aws-clf-c02-232 · Skill 4.2.2 · concept · easy
Which tool helps a team estimate the monthly cost of an architecture before it creates any AWS resources?

- A. AWS Cost Explorer  
  _Why not:_ Cost Explorer analyses costs you've already incurred.
- B. AWS Cost and Usage Report  
  _Why not:_ The Cost and Usage Report details actual usage and cost.
- C. AWS Budgets  
  _Why not:_ Budgets tracks spend against thresholds as it happens.
- **D. AWS Pricing Calculator**

**Why:** AWS Pricing Calculator creates cost estimates for AWS services from the configuration you plan, before you build anything.

Docs: [What is AWS Pricing Calculator? - AWS Pricing Calculator](https://docs.aws.amazon.com/pricing-calculator/latest/userguide/what-is-pricing-calculator.html)

## aws-clf-c02-233 · Skill 4.2.4 · scenario · hard
Finance wants each project billed for its own AWS usage, broken down by hour in a report delivered to Amazon S3. Resources already carry a Project tag. What should the team do?

- **A. Activate Project as a cost allocation tag and use the CUR**
- B. Create a separate AWS Region for every project  
  _Why not:_ Regions don't separate projects for billing.
- C. Ask AWS Support to split the invoice by project each month  
  _Why not:_ AWS Support doesn't split invoices by project.
- D. Use AWS Pricing Calculator to estimate each project share  
  _Why not:_ Pricing Calculator estimates future costs, not actual usage.

**Why:** After a tag is activated as a cost allocation tag, AWS uses it to organise costs. The AWS Cost and Usage Report delivers detailed cost and usage data to S3, broken down by hour, day or month and by tags you define.

Docs: [Organizing and tracking costs using AWS cost allocation tags - AWS Billing](https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/cost-alloc-tags.html), [What are AWS Cost and Usage Reports? - AWS Data Exports](https://docs.aws.amazon.com/cur/latest/userguide/what-is-cur.html)

## aws-clf-c02-234 · Skill 4.3.3 · concept · medium
Which AWS Support plan is the lowest-cost option that includes a designated Technical Account Manager (TAM)?

- A. Basic  
  _Why not:_ Basic covers account and billing questions only.
- **B. AWS Enterprise Support**
- C. AWS Business Support+  
  _Why not:_ Business Support+ gives 24x7 access to engineers but no designated TAM.
- D. AWS Unified Operations  
  _Why not:_ Unified Operations includes a TAM but goes well beyond Enterprise Support.

**Why:** AWS Enterprise Support adds a designated TAM to the Business Support+ features. Unified Operations also includes a designated TAM, but it is a more extensive plan. Basic and Business Support+ don't include one.

Docs: [AWS Support Plans - AWS Support](https://docs.aws.amazon.com/awssupport/latest/user/aws-support-plans.html)

## aws-clf-c02-235 · Skill 4.3.5 · scenario · medium
A company's website is being flooded with requests that come from IP addresses belonging to AWS. Whom should it report this abuse to?

- A. AWS Professional Services  
  _Why not:_ Professional Services helps customers with their own projects.
- B. The AWS Partner Network  
  _Why not:_ The Partner Network is for partners, not abuse reports.
- **C. The AWS Trust and Safety team**
- D. AWS Marketplace sellers  
  _Why not:_ Marketplace sellers offer software; they don't handle abuse reports.

**Why:** The AWS Trust and Safety team handles reports that AWS resources are being used for abuse, such as attacks, spam or other malicious activity.

Docs: [Content Domain 4: Billing, Pricing, and Support - AWS Certified Cloud Practitioner (CLF-C02)](https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02-domain4.html)

## aws-clf-c02-236 · Skill 4.3.4 · concept · medium
A company wants its own monitoring tools to receive AWS Health events programmatically through the AWS Health API. What does this require?

- A. Any account, because the API is part of Basic Support  
  _Why not:_ Basic Support doesn't include the AWS Health API.
- B. A Developer Support plan in every Region  
  _Why not:_ Developer Support doesn't include the API, and it ends on January 1, 2027.
- C. Enrolment in AWS Trusted Advisor Priority  
  _Why not:_ The API depends on the Support plan, not on Trusted Advisor Priority.
- **D. A Business Support+, Enterprise Support or Unified Operations plan**

**Why:** The AWS Health API requires a Business Support+, Enterprise Support or Unified Operations plan (or, where those aren't yet available, an eligible older plan). Calls from other accounts return a SubscriptionRequiredException error.

Docs: [Integrating AWS Health with other systems using the AWS Health API](https://docs.aws.amazon.com/health/latest/ug/health-api.html)
