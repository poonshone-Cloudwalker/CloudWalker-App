# PCA batch 1 (Domain 1, gcp-pca-201..227)

All drafts (`origin: generated-practice`, `reviewStatus: draft`). Bold = correct answer.

## gcp-pca-201 · 1.1i · scenario · easy
During portfolio review, an architect finds an internal app with no active users whose functions are fully covered by a newer system. Which disposition fits?

- A. Build a new version of it on GKE  
  _Why not:_ Rebuilding adds cost with no benefit.
- B. Buy a SaaS replacement for it  
  _Why not:_ Buying a replacement isn't needed.
- C. Modify it to run on Cloud Run  
  _Why not:_ Modifying it still keeps an unused app.
- **D. Deprecate and retire the application**

**Why:** Workload disposition strategies include build, buy, modify, or deprecate. An unused app whose functions are covered elsewhere should be deprecated, not migrated.

Docs: [Migrate to Google Cloud: Get started](https://docs.cloud.google.com/architecture/migration-to-gcp-getting-started)

## gcp-pca-202 · 1.1i · scenario · medium
A company's custom-built expense tool needs a major rewrite, and mature SaaS products already meet all its requirements. The tool gives no competitive advantage. What should the architect recommend?

- A. Rewrite it as microservices on GKE  
  _Why not:_ Rewriting spends effort on a non-differentiating tool.
- **B. Buy a SaaS product that meets the requirements**
- C. Rehost it unchanged on Compute Engine  
  _Why not:_ Rehosting keeps the problems that need a rewrite.
- D. Keep it on premises with no changes at all  
  _Why not:_ Doing nothing leaves the rewrite need unaddressed.

**Why:** When a commodity capability is well served by existing products and offers no differentiation, buying usually beats building or modifying.

Docs: [Migrate to Google Cloud: Get started](https://docs.cloud.google.com/architecture/migration-to-gcp-getting-started)

## gcp-pca-203 · 1.1j · concept · easy
Why should an architect agree on success measurements, such as KPIs and ROI targets, before designing a solution?

- **A. So design choices can be tied to measurable business outcomes**
- B. So the project can avoid any testing before launch  
  _Why not:_ Testing is still needed.
- C. So the team can skip talking with stakeholders  
  _Why not:_ Stakeholder input is how measures are defined.
- D. So that every service used is the most expensive  
  _Why not:_ Cost isn't the goal.

**Why:** Agreed KPIs, ROI targets, and metrics tie architectural decisions to business outcomes and show whether the solution succeeds.

Docs: [Google Cloud Well-Architected Framework](https://docs.cloud.google.com/architecture/framework)

## gcp-pca-204 · 1.1f · concept · medium
A company's systems integrate through dozens of direct point-to-point calls, and any change breaks several others. Which integration pattern reduces this coupling?

- A. More direct calls between every pair of systems  
  _Why not:_ More direct calls increase coupling.
- B. A single shared database that all systems write to  
  _Why not:_ A shared database couples systems through its schema.
- **C. Event-driven integration through a messaging service**
- D. Nightly file exports emailed between the teams  
  _Why not:_ Emailed files are slow and fragile.

**Why:** Event-driven integration, for example through Pub/Sub or Eventarc, decouples producers from consumers, so systems can change independently.

Docs: [What is Pub/Sub?](https://docs.cloud.google.com/pubsub/docs/overview), [Eventarc overview](https://docs.cloud.google.com/eventarc/docs/overview)

## gcp-pca-205 · 1.1g · scenario · medium
A company must copy new objects from an Amazon S3 bucket to Cloud Storage every night as part of its solution. What should the architect use?

- A. A Compute Engine VM running a custom copy script  
  _Why not:_ A custom script adds maintenance burden.
- **B. Storage Transfer Service with a scheduled transfer job**
- C. Manual downloads to a laptop, then uploads each day  
  _Why not:_ Manual copies don't scale.
- D. A Cloud SQL import from the S3 bucket each night  
  _Why not:_ Cloud SQL doesn't import from S3 this way.

**Why:** Storage Transfer Service moves data between object and file storage systems, including from Amazon S3 to Cloud Storage, on a schedule.

Docs: [Storage Transfer Service](https://docs.cloud.google.com/storage-transfer/docs/overview)

## gcp-pca-206 · 1.1b · concept · easy
Which of these is a non-functional requirement for a new ordering system?

- A. Customers can add items to a shopping cart  
  _Why not:_ That's a functional feature.
- B. Customers can pay using a card they saved earlier  
  _Why not:_ That's a functional feature.
- C. Staff can issue refunds from an admin page  
  _Why not:_ That's a functional feature.
- **D. Respond within 300 ms for 95% of requests**

**Why:** Non-functional requirements describe qualities such as performance, availability, and security. Functional requirements describe what the system does.

Docs: [Google Cloud Well-Architected Framework](https://docs.cloud.google.com/architecture/framework)

## gcp-pca-207 · 1.2a · concept · easy
Which list matches the pillars of the Google Cloud Well-Architected Framework named in the exam guide?

- A. Speed, size, color, branding, licensing, naming, and support tiers  
  _Why not:_ These aren't framework pillars.
- B. Compute, storage, networking, databases, analytics, and AI products  
  _Why not:_ These are product categories.
- C. Planning, building, testing, launching, selling, and supporting  
  _Why not:_ These are project phases.
- **D. Operational excellence, security, reliability, performance, cost, sustainability**

**Why:** The framework's pillars are operational excellence, security, reliability, performance optimization, cost optimization, and sustainability.

Docs: [Google Cloud Well-Architected Framework](https://docs.cloud.google.com/architecture/framework)

## gcp-pca-208 · 1.2f · scenario · medium
An architecture team wants AI help to design, deploy, and later troubleshoot and optimize its Google Cloud workloads, using context about its environment. What can it use?

- **A. Gemini Cloud Assist**
- B. Cloud Billing reports  
  _Why not:_ Billing reports show costs.
- C. Cloud DNS policies  
  _Why not:_ DNS policies control name resolution.
- D. Storage Transfer Service  
  _Why not:_ Storage Transfer moves data.

**Why:** Gemini Cloud Assist offers agentic guidance across the application lifecycle: designing, deploying, troubleshooting, and optimizing workloads.

Docs: [Gemini Cloud Assist overview](https://docs.cloud.google.com/cloud-assist/overview)

## gcp-pca-209 · 1.2d · concept · medium
Why do architects keep application servers stateless when designing for horizontal scaling?

- A. Because stateless servers never need any monitoring  
  _Why not:_ Monitoring is still needed.
- B. Because stateless servers can never fail in production  
  _Why not:_ Instances can still fail.
- C. Because stateless servers are required for every database  
  _Why not:_ Databases are stateful by nature.
- **D. Because any instance can serve any request, easing scale-out**

**Why:** When session state is kept outside the servers, any instance can handle any request, so autoscaling can add or remove instances without losing user state.

Docs: [Autoscaling groups of instances](https://docs.cloud.google.com/compute/docs/autoscaler)

## gcp-pca-210 · 1.2e · scenario · easy
Users worldwide load large images from a website hosted in one region, and pages are slow for distant users. Which change improves latency most directly?

- A. Use a larger VM for the web server  
  _Why not:_ A larger VM doesn't shorten distance.
- B. Move the database to another zone  
  _Why not:_ Database placement doesn't speed images.
- **C. Turn on Cloud CDN to cache content near users**
- D. Add more firewall rules to the network  
  _Why not:_ Firewall rules don't reduce latency.

**Why:** Cloud CDN caches content at edge locations close to users, reducing latency for distant visitors.

Docs: [Cloud CDN overview](https://docs.cloud.google.com/cdn/docs/overview)

## gcp-pca-211 · 1.2g · concept · medium
Why does a design that replicates data to a second region still need backups?

- A. Because replication is always slower than taking backups  
  _Why not:_ Speed isn't the reason.
- B. Because backups are required before using any region  
  _Why not:_ Regions don't require backups.
- C. Because replicated data can't be read by applications  
  _Why not:_ Replicated data can be read.
- **D. Because replication copies corruption; backups keep old copies**

**Why:** Replication keeps copies in sync, so mistakes and corruption spread too. Backups preserve point-in-time copies that allow recovery.

Docs: [Backup and DR overview](https://docs.cloud.google.com/backup-disaster-recovery/docs/concepts/backup-dr)

## gcp-pca-212 · 1.3b · scenario · medium
A team wants to compare Google, third-party, and open models for a summarization feature before committing to one. Where should the architect point them?

- A. Cloud DNS in the project  
  _Why not:_ DNS doesn't provide models.
- **B. Model Garden on Agent Platform**
- C. Cloud Storage Archive class  
  _Why not:_ Archive storage holds data.
- D. Cloud Router configuration  
  _Why not:_ Routers handle networking.

**Why:** Model Garden offers access to Google models, such as Gemini, plus third-party and open models, for comparison and use.

Docs: [Overview of models on Agent Platform](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/overview)

## gcp-pca-213 · 1.3b · scenario · easy
A media company wants one model to summarize video clips and their transcripts together for editors. Which option fits?

- **A. A multimodal Gemini model**
- B. A Cloud SQL stored procedure  
  _Why not:_ Stored procedures can't understand video.
- C. A regional load balancer  
  _Why not:_ Load balancers route traffic.
- D. A Cloud Storage lifecycle rule  
  _Why not:_ Lifecycle rules manage object age.

**Why:** Gemini models are multimodal, so they can reason over video, images, and text together.

Docs: [Overview of models on Agent Platform](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/overview)

## gcp-pca-214 · 1.3b · scenario · medium
A company will train a large model and wants integrated accelerators, optimized software, and flexible consumption options, rather than assembling infrastructure piece by piece. What fits?

- A. A single Compute Engine VM without accelerators  
  _Why not:_ One VM without accelerators is far too small.
- B. Cloud Functions with high memory limits  
  _Why not:_ Functions aren't for large training.
- **C. Google Cloud's AI Hypercomputer**
- D. Cloud SQL with read replicas  
  _Why not:_ Cloud SQL is a database.

**Why:** AI Hypercomputer combines purpose-built accelerators, optimized and open software, and flexible consumption models for training and serving AI.

Docs: [AI Infrastructure](https://cloud.google.com/solutions/ai-hypercomputer)

## gcp-pca-215 · 1.3a · scenario · hard
A company runs analytics on Google Cloud and its ERP on another cloud. It needs a dedicated, high-bandwidth private connection between the two clouds. What should the architect design?

- A. HA VPN over the internet to each office  
  _Why not:_ VPN uses the internet and offers lower bandwidth.
- **B. Cross-Cloud Interconnect to the provider**
- C. Public IPs on every VM with firewall rules  
  _Why not:_ Public IPs expose systems.
- D. VPC Network Peering to the other cloud  
  _Why not:_ VPC Peering connects Google Cloud VPCs, not other clouds.

**Why:** Cross-Cloud Interconnect provides a dedicated physical connection between Google's network and another cloud provider's network.

Docs: [Cross-Cloud Interconnect overview](https://docs.cloud.google.com/network-connectivity/docs/interconnect/concepts/cci-overview)

## gcp-pca-216 · 1.3e · scenario · easy
A design must store millions of user-uploaded photos that are written once and read often over the web. Which storage type fits best?

- **A. Object storage in Cloud Storage**
- B. Block storage on a single VM disk  
  _Why not:_ One VM disk doesn't scale or serve the web well.
- C. A relational table holding each image  
  _Why not:_ Databases aren't ideal for large binary files.
- D. A file share mounted on one server  
  _Why not:_ A single file share limits scale.

**Why:** Object storage suits large volumes of unstructured data such as images, scaling easily and serving content over HTTP.

Docs: [Design an optimal storage strategy for your cloud workload](https://docs.cloud.google.com/architecture/storage-advisor)

## gcp-pca-217 · 1.3f · scenario · easy
A team has a stateless containerized HTTP API with spiky traffic and wants no infrastructure to manage. Which platform maps best?

- A. Compute Engine with manual scaling  
  _Why not:_ Manual scaling adds work.
- B. GKE Standard with fixed node pools  
  _Why not:_ Fixed node pools need management.
- **C. Cloud Run for serverless containers**
- D. Bare metal servers in a colocation site  
  _Why not:_ Bare metal adds operations work.

**Why:** Cloud Run runs stateless containers serverlessly and scales automatically with traffic, including to zero.

Docs: [What is Cloud Run](https://docs.cloud.google.com/run/docs/overview/what-is-cloud-run)

## gcp-pca-218 · 1.3g · concept · easy
When would an architect choose sole-tenant nodes for Compute Engine VMs?

- **A. For hardware isolation or certain BYOL license terms**
- B. For the lowest possible price on interruptible batch jobs  
  _Why not:_ Spot VMs suit low-cost batch work.
- C. For applications that must scale down to zero by themselves  
  _Why not:_ Scaling to zero describes serverless platforms.
- D. For VMs that are only allowed to run on weekends  
  _Why not:_ Schedules aren't the reason.

**Why:** Sole-tenant nodes are physical servers dedicated to one project, used for hardware isolation, compliance, or BYOL licensing needs.

Docs: [Sole-tenancy overview](https://docs.cloud.google.com/compute/docs/nodes/sole-tenant-nodes)

## gcp-pca-219 · 1.4b · scenario · easy
Before planning a migration, an architect needs an inventory of the current on-premises servers and an estimate of cloud spend. Which Google Cloud tool fits?

- **A. Migration Center**
- B. Cloud Armor  
  _Why not:_ Cloud Armor protects web apps.
- C. Cloud Scheduler  
  _Why not:_ Scheduler runs jobs on a schedule.
- D. Error Reporting  
  _Why not:_ Error Reporting groups app errors.

**Why:** Migration Center provides asset discovery of the current environment and cloud spend estimation to plan migrations.

Docs: [Migration Center overview](https://docs.cloud.google.com/migration-center/docs/migration-center-overview)

## gcp-pca-220 · 1.4c · concept · medium
Why does a migration plan map application dependencies before scheduling move groups?

- A. So every app can be migrated on the same day  
  _Why not:_ Moving everything at once adds risk.
- **B. So linked systems move together without breaking**
- C. So the team can skip testing after each move  
  _Why not:_ Testing is still required.
- D. So that all licenses become free after migration  
  _Why not:_ Licenses aren't affected this way.

**Why:** Identifying dependencies during assessment lets planners group systems that rely on each other, avoiding latency issues or outages when only one side has moved.

Docs: [Migrate to Google Cloud: Get started](https://docs.cloud.google.com/architecture/migration-to-gcp-getting-started)

## gcp-pca-221 · 1.4c · concept · medium
Why is IP address planning important when a migration will connect Google Cloud VPCs to on-premises networks?

- **A. Because overlapping ranges can't be routed between networks**
- B. Because Google Cloud only supports public IP addresses  
  _Why not:_ Private addressing is supported.
- C. Because every VM needs its own separate VPC network  
  _Why not:_ VMs share VPC networks.
- D. Because IP ranges decide which region resources use  
  _Why not:_ Regions are chosen separately.

**Why:** Connected networks need non-overlapping address ranges so traffic can be routed correctly between them.

Docs: [Subnets](https://docs.cloud.google.com/vpc/docs/subnets)

## gcp-pca-222 · 1.4c · scenario · medium
A team migrated an order system to Google Cloud and plans to switch production traffic tomorrow. What should happen before cutover?

- A. Turn off the old system first to save on cost  
  _Why not:_ Shutting down first removes the fallback.
- B. Skip testing because the code itself didn't change  
  _Why not:_ The environment changed even if code didn't.
- C. Switch all traffic and fix issues as they appear  
  _Why not:_ That risks customer impact.
- **D. Test the workload, including performance, first**

**Why:** Migration methodologies include workload testing, such as functional and performance testing, against criteria before cutover.

Docs: [Migrate to Google Cloud: Get started](https://docs.cloud.google.com/architecture/migration-to-gcp-getting-started)

## gcp-pca-223 · 1.4d · concept · medium
Why must a migration plan review software license terms early?

- A. Because licenses are always cheaper in the cloud  
  _Why not:_ Costs can go either way.
- **B. Because terms can limit where software runs and its cost**
- C. Because licensing only matters for open-source software  
  _Why not:_ Commercial licenses matter most.
- D. Because cloud providers forbid any commercial software  
  _Why not:_ Commercial software runs in the cloud.

**Why:** License terms can limit deployment options, such as requiring dedicated hardware for BYOL, and strongly affect the financial impact of a migration.

Docs: [Sole-tenancy overview](https://docs.cloud.google.com/compute/docs/nodes/sole-tenant-nodes)

## gcp-pca-224 · 1.5c · concept · easy
What does a cloud-first design approach mean for new solutions?

- A. Every system must stay on premises until it fails  
  _Why not:_ That's the opposite of cloud-first.
- B. Only one cloud product may ever be used by the company  
  _Why not:_ Cloud-first doesn't limit product choice.
- C. Cloud services are used only for storing backups  
  _Why not:_ It covers far more than backups.
- **D. New solutions target the cloud and managed services by default**

**Why:** A cloud-first approach makes the cloud the default target for new solutions, favoring managed services unless there's a reason not to.

Docs: [Google Cloud Well-Architected Framework](https://docs.cloud.google.com/architecture/framework)

## gcp-pca-225 · 1.5b · concept · medium
Business needs are expected to change often. Which design choice best keeps the architecture adaptable?

- A. One large monolith with shared code for everything  
  _Why not:_ Monoliths make change harder.
- B. Hard-coding business rules across many services  
  _Why not:_ Scattered rules are hard to change.
- **C. Loosely coupled components with clear interfaces**
- D. Avoiding any automation of deployments  
  _Why not:_ Manual deployments slow change.

**Why:** Loosely coupled components with well-defined interfaces can change or be replaced independently, supporting evolving business needs.

Docs: [Google Cloud Well-Architected Framework](https://docs.cloud.google.com/architecture/framework)

## gcp-pca-226 · 1.5a · scenario · medium
A team runs a self-managed message queue on VMs that needs constant patching. A managed service now offers the same capability. What should the architect propose?

- A. Keep patching it forever, since it already works  
  _Why not:_ Ongoing patching keeps the burden.
- B. Add more VMs to the self-managed queue cluster  
  _Why not:_ More VMs add more work.
- **C. Plan a move to the managed service to cut upkeep**
- D. Stop applying patches to save engineering time  
  _Why not:_ Skipping patches creates risk.

**Why:** Envisioning improvements includes adopting new cloud capabilities, such as managed services, that reduce operational burden over time.

Docs: [Well-Architected Framework: Operational excellence pillar](https://docs.cloud.google.com/architecture/framework/operational-excellence)

## gcp-pca-227 · 1.5a · scenario · medium
A solution launched two years ago still meets its goals, but Google Cloud has released many new services since. How should the architect keep it current?

- A. Never change an architecture that is working  
  _Why not:_ Avoiding all change misses improvements.
- B. Rebuild everything from scratch every single year  
  _Why not:_ Yearly rebuilds are wasteful.
- **C. Review it regularly against the framework**
- D. Wait for an outage before making any changes  
  _Why not:_ Waiting for outages is reactive.

**Why:** Regular architecture reviews against the Well-Architected Framework find improvements as technology and business needs change.

Docs: [Google Cloud Well-Architected Framework](https://docs.cloud.google.com/architecture/framework)
