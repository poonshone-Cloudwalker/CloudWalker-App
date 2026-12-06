# CDL batch 4 (Domain 4, gcp-cdl-222..254)

All drafts (`origin: generated-practice`, `reviewStatus: draft`). Bold = correct answer.

## gcp-cdl-222 · 4.1a · concept · easy
In cloud migration planning, what is a workload?

- **A. An application, with its resources, that is moved or run**
- B. The total number of hours employees work each week  
  _Why not:_ Working hours aren't a workload in this sense.
- C. A contract that sets out cloud pricing for one year  
  _Why not:_ Contracts aren't workloads.
- D. A list of every employee's job responsibilities  
  _Why not:_ Job descriptions aren't workloads.

**Why:** A workload is an application or service, together with the compute, storage, and data it relies on, that is planned for migration or runs in the cloud.

Docs: [Migrate to Google Cloud: Get started](https://docs.cloud.google.com/architecture/migration-to-gcp-getting-started)

## gcp-cdl-223 · 4.1a · scenario · medium
During migration planning, a company decides that a specialized lab system must stay in its own data center for now, because of a hardware dependency. Which migration decision is this?

- A. Retire  
  _Why not:_ Retire means decommissioning a workload.
- B. Rehost  
  _Why not:_ Rehost moves it as-is to the cloud.
- **C. Retain**
- D. Refactor  
  _Why not:_ Refactor changes its code for the cloud.

**Why:** Retain means keeping a workload where it is, at least for now, often because of dependencies, compliance, or timing.

Docs: [Migrate to Google Cloud: Get started](https://docs.cloud.google.com/architecture/migration-to-gcp-getting-started)

## gcp-cdl-224 · 4.1a · concept · hard
What does it mean to refactor an application during migration?

- A. To copy it to cloud VMs without any changes  
  _Why not:_ That is rehosting.
- **B. To change its code to use cloud-native services**
- C. To switch it off because nobody uses it now  
  _Why not:_ That is retiring.
- D. To keep it on premises without any changes  
  _Why not:_ That is retaining.

**Why:** Refactoring modifies an application's code and architecture, for example breaking it into services or using managed services, to gain cloud-native benefits.

Docs: [Migrate to Google Cloud: Get started](https://docs.cloud.google.com/architecture/migration-to-gcp-getting-started)

## gcp-cdl-225 · 4.1a · scenario · hard
Instead of moving its paper-heavy claims system as-is, an insurer redesigns the whole claims process around mobile photo uploads, AI damage assessment, and instant payouts. Which migration approach is this?

- A. Rehost the system as-is  
  _Why not:_ Rehost moves the system unchanged.
- B. Retire the old system  
  _Why not:_ Retire switches the system off.
- C. Retain it on premises  
  _Why not:_ Retain leaves it where it is.
- **D. Reimagine the process**

**Why:** Reimagining goes beyond moving or rewriting software: it rethinks the business process itself using cloud and AI capabilities.

Docs: [Migrate to Google Cloud: Get started](https://docs.cloud.google.com/architecture/migration-to-gcp-getting-started)

## gcp-cdl-226 · 4.1a · concept · hard
A CIO must choose between rehosting and refactoring a key application. What tradeoff should guide the decision?

- **A. Rehost is faster with fewer benefits; refactor is slower with more**
- B. Rehosting always costs more and takes longer than refactoring  
  _Why not:_ Rehosting is usually the faster option.
- C. Refactoring needs no testing, while rehosting needs a rewrite  
  _Why not:_ Both need testing, and rehosting doesn't rewrite.
- D. There's no difference in speed, effort, or cloud benefit  
  _Why not:_ They differ substantially.

**Why:** Rehosting moves applications quickly with little change but keeps their old design. Refactoring takes more time and effort but can deliver more cloud-native benefits.

Docs: [Migrate to Google Cloud: Get started](https://docs.cloud.google.com/architecture/migration-to-gcp-getting-started)

## gcp-cdl-227 · 4.1b · concept · easy
An executive hears that the company's servers will become "virtual machines" in the cloud. What is a virtual machine?

- A. A physical server bolted into a rack  
  _Why not:_ A VM is virtual, not physical.
- B. A spreadsheet that tracks server costs  
  _Why not:_ A spreadsheet isn't a computer.
- **C. A software-based computer on shared hardware**
- D. A network cable linking two data centers  
  _Why not:_ Cables aren't computers.

**Why:** A virtual machine is a software-based computer, with its own operating system, that runs on physical hardware shared with other VMs.

Docs: [What is a virtual machine (VM)? Uses & benefits](https://cloud.google.com/learn/what-is-a-virtual-machine)

## gcp-cdl-228 · 4.1b · concept · medium
What is Kubernetes?

- A. A database for storing customer records  
  _Why not:_ Kubernetes isn't a database.
- **B. Open-source software for running containers at scale**
- C. A programming language for building mobile apps  
  _Why not:_ It isn't a programming language.
- D. A tool for designing company logos and brands  
  _Why not:_ It isn't a design tool.

**Why:** Kubernetes is an open-source platform that automates deploying, scaling, and managing containerized applications.

Docs: [What Is Kubernetes?](https://cloud.google.com/learn/what-is-kubernetes)

## gcp-cdl-229 · 4.1b · concept · medium
What does it mean when a cloud service is described as a managed service?

- A. The customer must patch and maintain the underlying servers  
  _Why not:_ That describes self-managed infrastructure.
- B. The service can be used only by a manager  
  _Why not:_ Anyone authorized can use it.
- C. The service runs only on the customer's premises  
  _Why not:_ Managed services run in the cloud.
- **D. The provider handles operations such as patching, scaling, and backups**

**Why:** With a managed service, the provider takes care of operational tasks such as provisioning, patching, scaling, and backups, so customers focus on their applications.

Docs: [What is serverless computing? Benefits and use cases](https://cloud.google.com/discover/what-is-serverless-computing)

## gcp-cdl-230 · 4.1b · concept · medium
What is a microservices architecture?

- **A. An app built as small services that talk over APIs**
- B. A single, large application deployed as one unit  
  _Why not:_ That describes a monolith.
- C. A data center built from very small physical servers  
  _Why not:_ Microservices are about software, not server size.
- D. A discounted pricing plan for small businesses  
  _Why not:_ It isn't a pricing plan.

**Why:** Microservices split an application into small, independently deployable services that communicate through APIs, unlike a single monolithic application.

Docs: [What Is Microservices Architecture?](https://cloud.google.com/learn/what-is-microservices-architecture)

## gcp-cdl-231 · 4.1b · concept · easy
What does a load balancer do?

- A. It encrypts every file in storage  
  _Why not:_ Encryption is a separate function.
- **B. It distributes incoming traffic across multiple servers**
- C. It backs up databases each night  
  _Why not:_ Backups are a separate function.
- D. It translates domain names into IP addresses  
  _Why not:_ That's DNS.

**Why:** A load balancer spreads incoming requests across multiple instances, improving performance and availability.

Docs: [Cloud Load Balancing overview](https://docs.cloud.google.com/load-balancing/docs/load-balancing-overview)

## gcp-cdl-232 · 4.2a · scenario · medium
A visual effects studio needs powerful VMs with attached GPUs for rendering, but only during project crunches. Why does Compute Engine fit?

- A. It offers only one fixed machine size for every workload  
  _Why not:_ It offers many machine types.
- B. It requires buying the GPUs outright before any use  
  _Why not:_ GPUs are used on demand, not bought.
- **C. It offers VMs with GPUs on demand, in many machine types**
- D. It runs only on the studio's own on-premises hardware  
  _Why not:_ It runs on Google's infrastructure.

**Why:** Compute Engine offers many machine families, including VMs with GPUs, that can be created when needed and removed afterward.

Docs: [Machine families resource and comparison guide](https://docs.cloud.google.com/compute/docs/machine-resource), [Compute Engine instances](https://docs.cloud.google.com/compute/docs/instances)

## gcp-cdl-233 · 4.2a · scenario · medium
A team's application needs a lot of memory but little CPU, and no predefined machine size fits well. What can it do on Compute Engine?

- A. Buy a larger on-premises server instead  
  _Why not:_ That gives up cloud benefits.
- B. Use the biggest predefined machine, whatever the cost  
  _Why not:_ Oversizing wastes money.
- C. Run the app on a laptop to save money  
  _Why not:_ Laptops aren't production platforms.
- **D. Use a custom machine type with the CPU and memory it needs**

**Why:** Compute Engine supports custom machine types, so teams can choose the amount of CPU and memory they need and avoid paying for unused capacity.

Docs: [Machine families resource and comparison guide](https://docs.cloud.google.com/compute/docs/machine-resource)

## gcp-cdl-234 · 4.2a · scenario · easy
A company must exit its data center quickly and wants to move its existing VM-based applications with minimal changes. Which Google Cloud product is the natural landing place?

- **A. Compute Engine**
- B. Looker for BI  
  _Why not:_ Looker is for BI.
- C. Apigee gateway  
  _Why not:_ Apigee manages APIs.
- D. Pub/Sub topics  
  _Why not:_ Pub/Sub is for messaging.

**Why:** Compute Engine runs virtual machines on Google's infrastructure, making it a natural target for moving existing VM-based applications as-is.

Docs: [Compute Engine instances](https://docs.cloud.google.com/compute/docs/instances)

## gcp-cdl-235 · 4.2a · scenario · hard
An online service can't tolerate restarts, and leadership worries that infrastructure maintenance by the cloud provider will cause downtime. Which Compute Engine capability addresses this?

- A. Turning every VM off each night for maintenance  
  _Why not:_ Nightly shutdowns create downtime.
- B. Moving VMs to Archive storage during updates  
  _Why not:_ Archive storage isn't a place to run VMs.
- **C. Live migration of running VMs during maintenance**
- D. Making the customer patch the physical hosts  
  _Why not:_ Google maintains the physical hosts.

**Why:** Compute Engine can live-migrate running VMs to other hosts during maintenance events, keeping them running without a reboot.

Docs: [Compute Engine instances](https://docs.cloud.google.com/compute/docs/instances)

## gcp-cdl-236 · 4.2b · scenario · medium
A retailer releases new website features only twice a year, because each release requires manual server setup and testing. How does modern application development on managed services help?

- A. By requiring more manual approval steps for each release  
  _Why not:_ More manual steps slow releases further.
- **B. By automating builds and deployments so releases can happen often**
- C. By freezing all changes until the next fiscal year  
  _Why not:_ Freezing changes is the opposite.
- D. By moving all code back to on-premises servers  
  _Why not:_ Moving back doesn't speed releases.

**Why:** Modern application development uses managed services and automated pipelines, accelerating deployment so teams can release smaller changes more often.

Docs: [What is serverless computing? Benefits and use cases](https://cloud.google.com/discover/what-is-serverless-computing)

## gcp-cdl-237 · 4.2b · scenario · hard
In a monolithic shopping app, a bug in the reviews feature crashes the whole site. After moving to microservices, what is the main resilience benefit?

- **A. A failure in one service is less likely to crash all**
- B. Bugs can no longer occur in any part of the app  
  _Why not:_ Bugs still occur.
- C. The application no longer needs any monitoring  
  _Why not:_ Monitoring is still needed.
- D. Every service must be redeployed together each time  
  _Why not:_ Independent deployment is a benefit of microservices.

**Why:** Independent microservices isolate failures, so a problem in one service, such as reviews, doesn't necessarily crash the others.

Docs: [What Is Microservices Architecture?](https://cloud.google.com/learn/what-is-microservices-architecture)

## gcp-cdl-238 · 4.2b · scenario · medium
During a sale, only the checkout part of a microservices store gets heavy traffic. What is the cost and scaling benefit?

- A. The whole application must be scaled up together  
  _Why not:_ That's a monolith limitation.
- **B. Checkout can scale on its own, without the rest**
- C. Traffic must be blocked until the sale has ended  
  _Why not:_ Blocking traffic loses sales.
- D. The store must switch to one large server instead  
  _Why not:_ One server is a single point of failure.

**Why:** Microservices can scale independently, so resources go only where demand is, which improves efficiency and controls cost.

Docs: [What Is Microservices Architecture?](https://cloud.google.com/learn/what-is-microservices-architecture)

## gcp-cdl-239 · 4.2b · scenario · medium
An IT team spends most of its time patching servers and managing databases. How does moving to managed services improve operational efficiency?

- A. The team spends even more time on server upkeep  
  _Why not:_ Maintenance work decreases.
- B. The team must hire more staff to patch servers  
  _Why not:_ Patching is handled by the provider.
- **C. The team can build features instead of doing upkeep**
- D. The team no longer needs to deploy any applications  
  _Why not:_ Teams still deploy applications.

**Why:** Managed services take over routine operations, freeing teams to spend time on work that differentiates the business.

Docs: [What is serverless computing? Benefits and use cases](https://cloud.google.com/discover/what-is-serverless-computing)

## gcp-cdl-240 · 4.2c · scenario · hard
A company wants to run its containers on Kubernetes but doesn't want to manage or size the underlying nodes. Which GKE option fits?

- A. Running Kubernetes manually on its own laptops  
  _Why not:_ Laptops aren't a production platform.
- B. Managing every node and its capacity itself in Standard mode  
  _Why not:_ Standard mode leaves node management to the customer.
- C. Replacing containers with physical servers  
  _Why not:_ Physical servers lose container benefits.
- **D. GKE Autopilot, where Google manages the nodes**

**Why:** In GKE Autopilot mode, Google manages the cluster's nodes and infrastructure, so teams focus on their workloads.

Docs: [GKE overview](https://docs.cloud.google.com/kubernetes-engine/docs/concepts/kubernetes-engine-overview)

## gcp-cdl-241 · 4.2c · concept · medium
Why does building on GKE, which is based on open-source Kubernetes, reduce lock-in?

- **A. Kubernetes workloads run in many supported environments**
- B. GKE can run only on Google Cloud's own hardware  
  _Why not:_ Kubernetes runs in many places.
- C. GKE prevents applications from using containers  
  _Why not:_ GKE runs containers.
- D. Kubernetes is owned by a single cloud customer  
  _Why not:_ Kubernetes is an open-source project.

**Why:** Kubernetes is open source and widely supported, so containerized workloads built for it are portable across clouds and on-premises environments.

Docs: [What Is Kubernetes?](https://cloud.google.com/learn/what-is-kubernetes), [GKE overview](https://docs.cloud.google.com/kubernetes-engine/docs/concepts/kubernetes-engine-overview)

## gcp-cdl-242 · 4.2d · scenario · easy
An internal tool is used only a few times a week. The team wants to pay nothing while it sits idle. Which Cloud Run behavior helps?

- A. It always keeps ten instances running  
  _Why not:_ Cloud Run scales down when idle.
- B. It bills a fixed monthly fee per container  
  _Why not:_ Billing is based on usage.
- C. It requires reserving capacity for a year  
  _Why not:_ No reservation is required.
- **D. It scales down to zero when there are no requests**

**Why:** Cloud Run scales automatically, down to zero instances when there's no traffic, so idle services cost little or nothing.

Docs: [What is Cloud Run](https://docs.cloud.google.com/run/docs/overview/what-is-cloud-run)

## gcp-cdl-243 · 4.2d · scenario · hard
A small team wants to deploy a containerized web service with the least operational work, and doesn't need control over cluster configuration. Which choice fits best, and why?

- A. GKE Standard, because it gives the most cluster control  
  _Why not:_ Control comes with more management work.
- **B. Cloud Run, because it runs containers without managing clusters**
- C. Compute Engine, because it needs no operating system  
  _Why not:_ VMs need operating systems to be managed.
- D. Bigtable, because it serves web pages quickly  
  _Why not:_ Bigtable is a database.

**Why:** Cloud Run runs containers serverlessly, with no clusters to manage, which suits teams that want minimal operations. GKE suits teams that need more control.

Docs: [What is Cloud Run](https://docs.cloud.google.com/run/docs/overview/what-is-cloud-run), [GKE overview](https://docs.cloud.google.com/kubernetes-engine/docs/concepts/kubernetes-engine-overview)

## gcp-cdl-244 · 4.2d · concept · medium
When is Cloud Run functions a better fit than deploying a full container service?

- A. When a full relational database must be hosted  
  _Why not:_ Functions don't host databases.
- B. When long batch analytics must run for days  
  _Why not:_ Functions suit short, event-driven tasks.
- **C. When single-purpose code should run on events**
- D. When a whole multi-page website must be hosted  
  _Why not:_ Full sites suit services such as Cloud Run.

**Why:** Cloud Run functions run small, single-purpose pieces of code in response to events or HTTP requests, without packaging a container.

Docs: [Compare Cloud Run functions](https://docs.cloud.google.com/run/docs/functions/comparison)

## gcp-cdl-245 · 4.2e · scenario · medium
A company keeps data in several databases across Google Cloud and another cloud provider. It wants one BI tool that connects to them and gives consistent reports. Which product supports this?

- **A. Looker**
- B. Cloud CDN  
  _Why not:_ Cloud CDN caches content.
- C. Cloud DNS  
  _Why not:_ Cloud DNS resolves names.
- D. Cloud Run functions  
  _Why not:_ Functions run code.

**Why:** Looker connects to many databases, including those in other clouds, providing consistent BI across a multicloud environment.

Docs: [Looker](https://docs.cloud.google.com/looker/docs/intro)

## gcp-cdl-246 · 4.2e · scenario · hard
A company uses AlloyDB in Google Cloud but also needs the same PostgreSQL-compatible database engine running in another cloud and at edge sites. Which product fits?

- A. Cloud Storage Nearline  
  _Why not:_ Nearline is object storage.
- B. Pub/Sub  
  _Why not:_ Pub/Sub is messaging.
- C. Cloud Run functions  
  _Why not:_ Functions run code.
- **D. AlloyDB Omni**

**Why:** AlloyDB Omni is a downloadable edition of AlloyDB that can run in other clouds, on premises, or at the edge.

Docs: [AlloyDB Omni overview](https://docs.cloud.google.com/alloydb/omni/docs/overview)

## gcp-cdl-247 · 4.3a · concept · medium
Why do APIs make it easier for teams to change their internal systems?

- A. Because APIs expose every internal detail to callers  
  _Why not:_ APIs hide internal details.
- **B. Because callers rely only on the API, not the internals**
- C. Because APIs prevent any system from ever changing  
  _Why not:_ APIs enable change behind a stable interface.
- D. Because APIs remove the need for any documentation  
  _Why not:_ APIs need clear documentation.

**Why:** An API acts as a contract. As long as the interface stays stable, teams can change the systems behind it without breaking the applications that use it.

Docs: [What Is API Management?](https://cloud.google.com/learn/what-is-api-management)

## gcp-cdl-248 · 4.3b · scenario · medium
A mapping company wants developers to pay for access to its route API, with a free tier for small apps and paid tiers for heavy use. Which business opportunity is this?

- A. Hiding the API from all developers  
  _Why not:_ Hiding it creates no business.
- B. Giving every developer unlimited free access  
  _Why not:_ Unlimited free access forgoes revenue.
- **C. Monetizing a public-facing API with tiered plans**
- D. Replacing the API with printed maps  
  _Why not:_ Printed maps aren't an API business.

**Why:** Organizations can create new revenue by exposing public APIs and charging for usage, often with tiered plans.

Docs: [What is Apigee?](https://docs.cloud.google.com/apigee/docs/api-platform/get-started/what-apigee)

## gcp-cdl-249 · 4.3b · scenario · easy
A bank exposes a secure public API so fintech partners can build budgeting apps on top of its accounts. What business value does this create?

- **A. A partner ecosystem that extends the bank's reach**
- B. Fewer ways for customers to use their accounts  
  _Why not:_ It creates more ways, not fewer.
- C. A guarantee that partners never need security checks  
  _Why not:_ Security checks are still needed.
- D. The end of the bank's own mobile app  
  _Why not:_ The bank can keep its own app.

**Why:** Public APIs let partners build new products on a company's services, creating an ecosystem that reaches new customers and use cases.

Docs: [What Is API Management?](https://cloud.google.com/learn/what-is-api-management)

## gcp-cdl-250 · 4.3b · concept · hard
What is an API product in API management?

- A. A physical device in the data center that runs APIs  
  _Why not:_ API products are logical, not physical.
- **B. A bundle of APIs with access rules for an audience**
- C. A single line of code inside one application  
  _Why not:_ It's broader than a line of code.
- D. A printed manual describing all of the company's APIs  
  _Why not:_ Documentation is separate.

**Why:** An API product bundles one or more APIs with policies, such as quotas and access levels, so they can be offered to a specific group of consumers.

Docs: [What is Apigee?](https://docs.cloud.google.com/apigee/docs/api-platform/get-started/what-apigee)

## gcp-cdl-251 · 4.3c · scenario · easy
A company wants outside developers to discover its APIs, read documentation, and sign up for keys on their own. Which Apigee capability helps?

- A. A database migration job  
  _Why not:_ Migration jobs move databases.
- B. A content delivery network  
  _Why not:_ A CDN caches content.
- C. A virtual machine image  
  _Why not:_ VM images don't onboard developers.
- **D. A developer portal**

**Why:** Apigee supports developer portals where developers can discover APIs, read documentation, and register apps to get access.

Docs: [What is Apigee?](https://docs.cloud.google.com/apigee/docs/api-platform/get-started/what-apigee)

## gcp-cdl-252 · 4.3c · scenario · hard
A company already exposes APIs through Apigee and now wants to charge partners based on how much they use them. What should it use?

- A. Cloud DNS records  
  _Why not:_ DNS doesn't handle billing.
- **B. Apigee's API monetization capabilities**
- C. A spreadsheet of partner phone numbers  
  _Why not:_ A spreadsheet doesn't meter usage.
- D. Cloud Storage Archive class  
  _Why not:_ Archive storage isn't for billing.

**Why:** Apigee includes monetization capabilities for creating rate plans and charging developers or partners for API usage.

Docs: [What is Apigee?](https://docs.cloud.google.com/apigee/docs/api-platform/get-started/what-apigee)

## gcp-cdl-253 · 4.3c · scenario · hard
A company must change its order API in a way that would break older partner apps. How can API management help it roll out the change?

- A. Switch off the old API overnight with no notice  
  _Why not:_ Sudden shutdowns break partners.
- B. Ask every partner to rewrite their apps that day  
  _Why not:_ Same-day rewrites aren't realistic.
- **C. Run a new version alongside the old, then phase out**
- D. Remove the API and replace it with email orders  
  _Why not:_ Email orders are a step backward.

**Why:** API management helps run multiple API versions in parallel, so consumers can migrate on a schedule without sudden breakage.

Docs: [What Is API Management?](https://cloud.google.com/learn/what-is-api-management)

## gcp-cdl-254 · 4.3c · scenario · medium
A company wants every call to its partner APIs to be authenticated and checked against security policies before reaching its backend systems. What does Apigee provide?

- **A. A gateway enforcing security policies like OAuth**
- B. A way to skip authentication for trusted partners  
  _Why not:_ Skipping authentication weakens security.
- C. A storage class for keeping API logs cheaply  
  _Why not:_ Storage classes don't secure APIs.
- D. A tool for designing logos for each API  
  _Why not:_ Design tools don't secure APIs.

**Why:** Apigee acts as a gateway in front of backend services, enforcing security policies such as API keys and OAuth before requests reach the backend.

Docs: [What is Apigee?](https://docs.cloud.google.com/apigee/docs/api-platform/get-started/what-apigee)
