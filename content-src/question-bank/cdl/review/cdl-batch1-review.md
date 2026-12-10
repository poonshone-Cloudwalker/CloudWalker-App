# CDL batch 1 (Domain 1, gcp-cdl-126..158)

All drafts (`origin: generated-practice`, `reviewStatus: draft`). Bold = correct answer.

## gcp-cdl-126 · 1.1a · concept · easy
Which description best defines "the cloud" in cloud computing?

- **A. On-demand access to computing resources over the internet, paid for as they're used**
- B. A single, very large server that a company keeps in its own basement  
  _Why not:_ An on-premises server isn't the cloud.
- C. A type of software that runs only on mobile phones and tablets  
  _Why not:_ Cloud services aren't limited to mobile devices.
- D. A backup tape stored at a secure offsite facility each night  
  _Why not:_ Offsite tape is a backup practice, not cloud computing.

**Why:** Cloud computing is the on-demand availability of computing resources, such as storage, compute, and applications, delivered over the internet, typically with pay-as-you-go pricing.

Docs: [What is Cloud Computing?](https://cloud.google.com/learn/what-is-cloud-computing)

## gcp-cdl-127 · 1.1a · concept · medium
What most distinguishes agentic AI from a generative AI chatbot that only answers questions?

- A. Agentic AI can only produce images, never text answers  
  _Why not:_ Agentic AI isn't limited to images.
- B. Agentic AI works only when no data is available to it  
  _Why not:_ Agents use data and tools.
- **C. Agentic AI can plan and act toward a goal on its own**
- D. Agentic AI always needs a human to type every single step  
  _Why not:_ Agents act with some autonomy.

**Why:** Agentic AI systems can reason, plan, and take actions, often using tools and other systems, to pursue goals with a degree of autonomy, rather than only generating a response.

Docs: [What is agentic AI? Definition and differentiators](https://cloud.google.com/discover/what-is-agentic-ai)

## gcp-cdl-128 · 1.1a · scenario · medium
A company builds its applications on open standards rather than one vendor's proprietary formats. Which business benefit does this most directly provide?

- A. It guarantees that every application runs faster  
  _Why not:_ Speed isn't guaranteed by standards.
- **B. It makes it easier to move workloads between platforms**
- C. It removes the need for any security controls  
  _Why not:_ Security controls are still needed.
- D. It means the company never pays for software again  
  _Why not:_ Open standards don't make all software free.

**Why:** Open standards are publicly defined specifications that many vendors implement. Building on them improves portability and interoperability, reducing vendor lock-in.

Docs: [Why Google Cloud](https://cloud.google.com/why-google-cloud)

## gcp-cdl-129 · 1.1b · scenario · easy
A product team wants to test a new idea next week without waiting months to buy and install servers. Which cloud benefit helps most?

- A. Physical ownership of all hardware  
  _Why not:_ Owning hardware slows things down.
- B. Longer hardware depreciation periods  
  _Why not:_ Depreciation is an accounting matter.
- C. Fixed annual capacity contracts  
  _Why not:_ Fixed contracts reduce flexibility.
- **D. Agility and speed to provision resources**

**Why:** Cloud resources can be provisioned in minutes, so teams can experiment and launch quickly instead of waiting for hardware purchases.

Docs: [Advantages of cloud computing](https://cloud.google.com/learn/advantages-of-cloud-computing)

## gcp-cdl-130 · 1.1b · scenario · medium
A tax-preparation firm needs large computing capacity for six weeks a year and very little the rest of the time. Which cloud benefit fits this pattern best?

- **A. Paying only for the capacity used, when it's used**
- B. Buying enough servers for the peak, all year long  
  _Why not:_ Owning peak capacity wastes money most of the year.
- C. Signing a fixed contract for peak capacity  
  _Why not:_ A fixed contract pays for unused capacity.
- D. Keeping spare servers idle in a second office  
  _Why not:_ Idle spare servers waste money.

**Why:** Pay-as-you-go pricing and elastic capacity mean the firm pays for peak resources only during the busy period, instead of owning idle hardware all year.

Docs: [Advantages of cloud computing](https://cloud.google.com/learn/advantages-of-cloud-computing)

## gcp-cdl-131 · 1.1b · scenario · medium
A small company with no dedicated security staff worries about keeping its servers patched and protected. How can moving to the cloud help?

- A. The cloud removes every one of the company's security duties  
  _Why not:_ Customers keep some security responsibilities.
- B. The company no longer needs passwords for any of its staff  
  _Why not:_ Access controls are still needed.
- **C. The provider secures the infrastructure with specialist teams**
- D. The company can safely turn off all of its network firewalls  
  _Why not:_ Network controls are still needed.

**Why:** Cloud providers secure the underlying infrastructure with dedicated expertise, which can strengthen a small company's security, while the customer still secures its own data and access.

Docs: [Advantages of cloud computing](https://cloud.google.com/learn/advantages-of-cloud-computing)

## gcp-cdl-132 · 1.1b · concept · medium
A CFO asks what "flexibility" in the cloud's list of benefits actually gives the company. Which answer is right?

- **A. It can choose and change services and sizes as needs change**
- B. It must commit to one server size for at least five years  
  _Why not:_ Fixed commitments are the opposite of flexibility.
- C. It has to run every single application in one location  
  _Why not:_ Clouds offer many locations.
- D. It cannot change any services after it has signed up  
  _Why not:_ Services can be changed.

**Why:** Flexibility means a business can pick from many services and configurations and adjust them as its needs evolve, without being tied to fixed hardware.

Docs: [Advantages of cloud computing](https://cloud.google.com/learn/advantages-of-cloud-computing)

## gcp-cdl-133 · 1.1b · scenario · hard
A payment service must stay available even if an entire geographic area has a major outage. Which cloud capability supports this most directly?

- A. Running the service in one zone on a much bigger machine  
  _Why not:_ One zone is a single failure domain.
- B. Taking a daily backup to the same data center as production  
  _Why not:_ Same-site backups fail with the site.
- C. Limiting the service to business hours only to reduce load  
  _Why not:_ Limiting hours doesn't improve availability.
- **D. Deploying across multiple regions with traffic failover**

**Why:** Global reach lets a business run in several regions. Spreading a service across regions, with failover, keeps it available even when one region has a major outage.

Docs: [Geography and regions](https://docs.cloud.google.com/docs/geography-and-regions)

## gcp-cdl-134 · 1.1c · scenario · medium
A bank's customers now expect to open accounts on their phones in minutes, but the bank's process takes a week and paper forms. Which driver of digital transformation does this show?

- A. Lower electricity prices in data centers  
  _Why not:_ Electricity prices aren't the driver here.
- B. A new lease on the head office building  
  _Why not:_ A lease isn't a transformation driver.
- **C. Rising expectations for digital services**
- D. A change to the company's logo and colors  
  _Why not:_ A logo change isn't a driver.

**Why:** Changing customer expectations, such as fast, digital, self-service experiences, are a primary driver pushing organizations to transform.

Docs: [What is Digital Transformation?](https://cloud.google.com/learn/what-is-digital-transformation)

## gcp-cdl-135 · 1.1c · concept · medium
A transformation lead lists likely obstacles for next year's program. Which item belongs on that list?

- A. Having far too many skilled cloud engineers on staff  
  _Why not:_ Too many skilled engineers isn't a hurdle.
- **B. Skills shortages, together with legacy systems**
- C. Customers asking for slower, paper-based services  
  _Why not:_ Customers don't ask for slower services.
- D. Too little data being available anywhere at all  
  _Why not:_ Most organizations have plenty of data.

**Why:** Common hurdles include skills gaps, legacy systems and processes, and resistance to change, which can slow transformation even when the technology is ready.

Docs: [What is Digital Transformation?](https://cloud.google.com/learn/what-is-digital-transformation)

## gcp-cdl-136 · 1.1c · scenario · hard
A company decides to stay entirely on its aging on-premises systems. Five years later, which outcome is the most likely risk of that decision?

- A. Its hardware costs fall to zero as servers get older  
  _Why not:_ Aging hardware usually costs more.
- B. It automatically gains new AI capabilities over time  
  _Why not:_ Old systems don't gain new capabilities by themselves.
- **C. Rising upkeep and security exposure as rivals move faster**
- D. Its customers stop expecting any digital services  
  _Why not:_ Customer expectations keep rising.

**Why:** Not adopting cloud can mean rising maintenance costs, accumulating technical debt, harder security patching, and falling behind competitors that innovate faster.

Docs: [What is Digital Transformation?](https://cloud.google.com/learn/what-is-digital-transformation)

## gcp-cdl-137 · 1.1c · scenario · hard
A retailer notices that competitors adjust prices and stock daily using data, while it updates them quarterly from spreadsheets. What should this signal to leadership?

- A. That spreadsheets are the best long-term pricing tool  
  _Why not:_ Quarterly spreadsheets are too slow to compete.
- **B. That data-driven rivals may outpace it, so it should change**
- C. That pricing never affects which store customers choose  
  _Why not:_ Pricing affects choices.
- D. That it should reduce the amount of data it collects  
  _Why not:_ Collecting less data worsens the gap.

**Why:** Competitors using data and cloud for faster decisions are a key motivator for transformation; failing to respond risks losing customers and margin.

Docs: [What is Digital Transformation?](https://cloud.google.com/learn/what-is-digital-transformation)

## gcp-cdl-138 · 1.1d · scenario · medium
A global media company wants its users' traffic carried over a large private network with many edge points of presence, rather than across the public internet as much as possible. Which Google Cloud differentiator fits?

- A. Spreadsheet templates for budgeting cloud spend  
  _Why not:_ Templates aren't a network differentiator.
- B. A single regional data center in one country  
  _Why not:_ A single data center is the opposite of global reach.
- C. Printed user manuals for each of its services  
  _Why not:_ Manuals aren't a differentiator.
- **D. Google's global network infrastructure**

**Why:** Google's global network, built with private infrastructure and edge points of presence worldwide, is one of Google Cloud's key differentiators for performance and reliability.

Docs: [Global Infrastructure](https://cloud.google.com/infrastructure)

## gcp-cdl-139 · 1.1d · scenario · hard
A company wants its AI projects to use governed data from across the business without copying it into separate tools for each project. Which Google Cloud differentiator addresses this?

- A. A dedicated fax line for each project team to send data  
  _Why not:_ Fax lines aren't data platforms.
- B. Separate data copies for every individual AI model  
  _Why not:_ Separate copies create silos.
- C. Manual exports of business data into weekly spreadsheets  
  _Why not:_ Manual exports are slow and error-prone.
- **D. An AI-ready data platform unifying analytics and AI data**

**Why:** Google Cloud positions its AI-ready data platform as a differentiator: unified, governed data that feeds both analytics and AI without fragmenting it across tools.

Docs: [Why Google Cloud](https://cloud.google.com/why-google-cloud)

## gcp-cdl-140 · 1.1d · concept · medium
Which pairing best reflects Google Cloud's "world-leading AI" differentiator?

- **A. Its own advanced models and purpose-built AI infrastructure**
- B. A large catalog of physical office furniture for teams  
  _Why not:_ Furniture isn't an AI differentiator.
- C. A guarantee that its AI projects will never need data  
  _Why not:_ AI always needs data.
- D. Large discounts on desktop computers for employees  
  _Why not:_ Desktop discounts aren't an AI differentiator.

**Why:** Google Cloud highlights its AI leadership through its own advanced models, such as Gemini, and infrastructure built for AI, such as TPUs and AI Hypercomputer.

Docs: [AI Infrastructure](https://cloud.google.com/solutions/ai-hypercomputer)

## gcp-cdl-141 · 1.1d · scenario · hard
A regulated insurer is comparing cloud providers and asks how Google Cloud's security differs. Which answer reflects one of its differentiators?

- A. Security is left entirely to each customer to build  
  _Why not:_ Providers secure the infrastructure.
- B. Security is added only when customers pay for each feature  
  _Why not:_ Core protections are built in.
- C. Google Cloud has never been the target of any attacks  
  _Why not:_ No provider can claim that.
- **D. Security is built in by design, with default encryption**

**Why:** Google Cloud emphasizes a secure-by-design infrastructure, with protections such as default encryption of data at rest, as a key differentiator.

Docs: [Why Google Cloud](https://cloud.google.com/why-google-cloud)

## gcp-cdl-142 · 1.2a · concept · easy
What is a public cloud?

- **A. Resources a provider offers to many customers online**
- B. A data center used only by one company on its premises  
  _Why not:_ That describes on-premises or private infrastructure.
- C. A network open to anyone without any security at all  
  _Why not:_ Public clouds are secured.
- D. A free service with no usage limits of any kind  
  _Why not:_ Public clouds are paid services with limits.

**Why:** A public cloud is run by a provider that offers shared computing resources to many customers over the internet, with each customer's resources kept separate.

Docs: [What Is a Public Cloud?](https://cloud.google.com/learn/what-is-public-cloud)

## gcp-cdl-143 · 1.2a · scenario · medium
A defense contractor needs cloud-style self-service and automation, but on infrastructure dedicated solely to its own organization. Which architecture fits?

- A. Public cloud  
  _Why not:_ Public cloud resources serve many customers.
- B. Software as a Service  
  _Why not:_ SaaS is a service model, not dedicated infrastructure.
- **C. Private cloud**
- D. Edge caching  
  _Why not:_ Edge caching delivers content; it isn't an architecture.

**Why:** A private cloud provides cloud capabilities, such as self-service and automation, on infrastructure dedicated to a single organization.

Docs: [What is Cloud Computing?](https://cloud.google.com/learn/what-is-cloud-computing)

## gcp-cdl-144 · 1.2a · scenario · hard
A retailer runs its main systems on premises but wants extra cloud capacity only during holiday peaks, connected to those systems. Which architecture and benefit fit?

- A. Private cloud, to keep all peak traffic on premises  
  _Why not:_ Private cloud alone doesn't add peak capacity.
- **B. Hybrid cloud, to burst into cloud capacity when demand spikes**
- C. Multicloud, to split customers randomly between vendors  
  _Why not:_ Random splitting isn't the goal.
- D. SaaS, to replace the retailer's systems overnight  
  _Why not:_ Overnight replacement isn't required.

**Why:** Hybrid cloud connects on-premises systems with public cloud. One common use case is bursting into cloud capacity for peaks while keeping core systems on premises.

Docs: [What Is Hybrid Cloud? Benefits and Networking](https://cloud.google.com/learn/what-is-hybrid-cloud)

## gcp-cdl-145 · 1.2a · scenario · medium
A company on Google Cloud acquires a firm whose systems run on another cloud provider. It plans to keep both for several years. Which architecture describes this?

- A. Private cloud  
  _Why not:_ Private cloud is dedicated to one organization.
- B. Single-tenant hosting  
  _Why not:_ Single-tenant hosting isn't the pattern here.
- C. On-premises only  
  _Why not:_ Both environments are in the cloud.
- **D. Multicloud**

**Why:** Multicloud means using services from more than one public cloud provider, as happens when a company keeps an acquired firm's cloud alongside its own.

Docs: [What Is multicloud? Definition and benefits](https://cloud.google.com/learn/what-is-multicloud)

## gcp-cdl-146 · 1.2b · concept · easy
A network engineer mentions a server's "IP address." What is that?

- A. A password used to sign in to cloud services  
  _Why not:_ It isn't a password.
- **B. A number identifying a device on a network**
- C. A type of storage disk used in data centers  
  _Why not:_ It isn't storage.
- D. A billing account used for network charges  
  _Why not:_ It isn't a billing account.

**Why:** An IP address is a numerical label that identifies a device or resource on a network, so traffic can be routed to it.

Docs: [IP addresses](https://docs.cloud.google.com/vpc/docs/ip-addresses)

## gcp-cdl-147 · 1.2b · concept · easy
What does the Domain Name System (DNS) do?

- A. It encrypts every file stored in the cloud  
  _Why not:_ DNS doesn't encrypt files.
- B. It measures how fast a website loads  
  _Why not:_ DNS doesn't measure load time.
- C. It stores customer orders for online shops  
  _Why not:_ DNS doesn't store orders.
- **D. It translates domain names into IP addresses**

**Why:** DNS translates human-readable domain names, such as example.com, into the IP addresses that computers use to reach each other.

Docs: [Cloud DNS overview](https://docs.cloud.google.com/dns/docs/overview)

## gcp-cdl-148 · 1.2b · concept · hard
How do latency and bandwidth differ?

- **A. Latency is the travel delay; bandwidth is data per second**
- B. Latency is data per second; bandwidth is the travel delay  
  _Why not:_ This reverses the definitions.
- C. Both measure exactly the same thing in different units  
  _Why not:_ They measure different things.
- D. Latency is only for storage; bandwidth is only for compute  
  _Why not:_ Both are network measures.

**Why:** Latency is the time it takes data to travel from source to destination. Bandwidth is the capacity, how much data can be transferred per second.

Docs: [Network Service Tiers overview](https://docs.cloud.google.com/network-tiers/docs/overview)

## gcp-cdl-149 · 1.2b · scenario · medium
A film studio's uploads of very large video files to the cloud take hours, even though each upload starts almost immediately. Which network property is the bottleneck?

- A. DNS resolution  
  _Why not:_ Name lookup isn't the bottleneck.
- B. Latency  
  _Why not:_ The upload starts quickly, so latency isn't the issue.
- **C. Bandwidth**
- D. IP addressing  
  _Why not:_ Addressing doesn't limit throughput.

**Why:** Transfers start quickly, so delay isn't the issue. Moving very large files takes long when bandwidth, the data transferred per second, is limited.

Docs: [Network Service Tiers overview](https://docs.cloud.google.com/network-tiers/docs/overview)

## gcp-cdl-150 · 1.2b · scenario · hard
A company wants its users' traffic to enter Google's network close to them and travel on Google's network for as much of the path as possible, to improve performance. Which option provides this?

- A. Standard Tier networking, which uses the public internet more  
  _Why not:_ Standard Tier uses the public internet more.
- B. A larger virtual machine in one zone  
  _Why not:_ Machine size doesn't change the network path.
- **C. Premium Tier networking on Google's global network**
- D. A second DNS name for the same site  
  _Why not:_ Another DNS name doesn't change routing.

**Why:** Premium Tier routes traffic over Google's global network, entering and leaving at points of presence close to users. Standard Tier relies more on the public internet.

Docs: [Network Service Tiers overview](https://docs.cloud.google.com/network-tiers/docs/overview)

## gcp-cdl-151 · 1.2c · scenario · easy
Most of a company's customers are in Brazil. Where should it run its customer-facing application to reduce latency?

- **A. In a Google Cloud region in or near Brazil**
- B. In whichever region has the most data centers  
  _Why not:_ Number of data centers doesn't reduce distance.
- C. In a region on the opposite side of the world  
  _Why not:_ Distance increases latency.
- D. In a region chosen at random each month  
  _Why not:_ Random placement hurts performance.

**Why:** Running workloads in a region close to users shortens the distance data travels, which reduces latency.

Docs: [Global Locations - Regions & Zones](https://cloud.google.com/about/locations)

## gcp-cdl-152 · 1.2c · scenario · medium
A company must store its European customers' data in Europe to meet its compliance obligations. How do Google Cloud regions help?

- A. Because each zone uses a different billing currency  
  _Why not:_ Billing currency isn't tied to zones.
- B. Because zones are the only place data can be stored  
  _Why not:_ Data can also be stored regionally or multi-regionally.
- C. Because each zone serves only one single customer  
  _Why not:_ Zones serve many customers.
- **D. Because a zone is treated as a single failure domain**

**Why:** Customers choose the regions where resources run and data is stored, which helps meet data residency requirements.

Docs: [Geography and regions](https://docs.cloud.google.com/docs/geography-and-regions)

## gcp-cdl-153 · 1.2c · concept · hard
Why does Google Cloud advise deploying critical applications across multiple zones?

- A. Because each zone uses a different billing currency  
  _Why not:_ Billing currency isn't tied to zones.
- B. Because zones are the only place where data can be stored  
  _Why not:_ Data can also be stored regionally or multi-regionally.
- **C. Because a zone should be considered a single failure domain**
- D. Because each zone serves only one customer  
  _Why not:_ Zones serve many customers.

**Why:** A zone is treated as a single failure domain within a region. Spreading an application across zones keeps it running if one zone fails.

Docs: [Geography and regions](https://docs.cloud.google.com/docs/geography-and-regions)

## gcp-cdl-154 · 1.2c · scenario · medium
A bank's recovery plan must survive a disaster affecting an entire metropolitan area. Where should its standby environment run?

- A. In another zone of the same region  
  _Why not:_ Zones in a region could share the same disaster.
- B. On a second server in the same rack  
  _Why not:_ The same rack fails together.
- C. In the same zone with more memory  
  _Why not:_ More memory doesn't add geographic protection.
- **D. In a different region, far from the primary**

**Why:** Zones in a region are close together, so a wide-area disaster could affect them all. A standby in a separate region protects against regional events.

Docs: [Geography and regions](https://docs.cloud.google.com/docs/geography-and-regions)

## gcp-cdl-155 · 1.2d · concept · medium
As an organization moves from IaaS to PaaS to SaaS, how does its share of management responsibility change?

- A. It stays the same across all three models  
  _Why not:_ It changes significantly.
- **B. It decreases, as the provider manages more of the stack**
- C. It increases, as the customer manages more of the stack  
  _Why not:_ It goes the other way.
- D. It moves entirely to the customer in SaaS  
  _Why not:_ SaaS shifts most responsibility to the provider.

**Why:** With IaaS the customer manages operating systems and up; with PaaS the provider manages the platform; with SaaS the provider manages nearly everything.

Docs: [PaaS vs IaaS vs SaaS: What's the difference?](https://cloud.google.com/learn/paas-vs-iaas-vs-saas)

## gcp-cdl-156 · 1.2d · concept · medium
What is the main tradeoff of choosing IaaS rather than SaaS?

- **A. SaaS requires the company to patch its servers**
- B. SaaS gives full control over the source code  
  _Why not:_ IaaS gives more control, not less.
- C. SaaS limits customization to vendor options  
  _Why not:_ IaaS requires more management, not less.
- D. SaaS always costs more than building in-house  
  _Why not:_ The models differ substantially.

**Why:** IaaS gives the most control over the environment but requires the customer to manage more of it. SaaS minimizes management but offers less control.

Docs: [PaaS vs IaaS vs SaaS: What's the difference?](https://cloud.google.com/learn/paas-vs-iaas-vs-saas)

## gcp-cdl-157 · 1.2d · scenario · hard
A company adopted a SaaS HR application but now wants deep changes to its core workflow that the vendor doesn't support. Which tradeoff of SaaS is it experiencing?

- A. SaaS requires the company to patch servers  
  _Why not:_ The vendor patches SaaS infrastructure.
- B. SaaS gives full control over the source code  
  _Why not:_ SaaS customers don't control source code.
- **C. SaaS limits customization to what the vendor offers**
- D. SaaS always costs more than building in-house  
  _Why not:_ Cost comparisons vary.

**Why:** SaaS reduces management effort but limits customization to the options the vendor provides, so very specific workflow changes may not be possible.

Docs: [PaaS vs IaaS vs SaaS: What's the difference?](https://cloud.google.com/learn/paas-vs-iaas-vs-saas)

## gcp-cdl-158 · 1.2d · scenario · medium
A team chose PaaS to stop managing servers, but now needs a specific operating system setting that the platform doesn't expose. What tradeoff does this show?

- A. PaaS removes the need to write any application code  
  _Why not:_ Teams still write application code.
- **B. PaaS trades some environment control for less upkeep**
- C. PaaS requires the team to buy physical servers  
  _Why not:_ PaaS doesn't require hardware purchases.
- D. PaaS can't run any kind of web application  
  _Why not:_ PaaS commonly runs web applications.

**Why:** PaaS handles the operating system and runtime, which saves effort but limits control over those lower layers.

Docs: [PaaS vs IaaS vs SaaS: What's the difference?](https://cloud.google.com/learn/paas-vs-iaas-vs-saas)
