# CDL batch 6 (Domain 6, gcp-cdl-286..300)

All drafts (`origin: generated-practice`, `reviewStatus: draft`). Bold = correct answer.

## gcp-cdl-286 · 6.1a · scenario · hard
A CFO compares only server purchase prices with cloud VM prices and concludes the cloud is more expensive. What is wrong with this total cost of ownership comparison?

- A. Nothing; server prices are the only cost that matters here  
  _Why not:_ Hardware is only part of the cost.
- **B. It leaves out power, space, staff, upkeep, and idle capacity**
- C. It should compare only the software license costs instead  
  _Why not:_ Licenses are also only part of the cost.
- D. Nothing, since cloud costs can't be estimated in advance  
  _Why not:_ Cloud costs can be estimated.

**Why:** TCO includes all costs of owning infrastructure, such as power, cooling, space, staff, maintenance, and idle capacity, not just hardware purchases.

Docs: [Well-Architected Framework: Cost optimization pillar](https://docs.cloud.google.com/architecture/framework/cost-optimization)

## gcp-cdl-287 · 6.1b · scenario · easy
A finance lead wants to see how the company's Google Cloud costs have trended over the past six months, broken down by project and service. Which tool should she use?

- **A. Cloud Billing reports**
- B. Cloud DNS  
  _Why not:_ DNS resolves names.
- C. Identity-Aware Proxy  
  _Why not:_ IAP secures application access.
- D. Cloud Interconnect  
  _Why not:_ Interconnect provides private connectivity.

**Why:** Cloud Billing reports show cost trends over time, with filters and breakdowns such as by project and service.

Docs: [Cloud Billing Reports](https://docs.cloud.google.com/billing/docs/reports)

## gcp-cdl-288 · 6.1b · concept · medium
What is the aim of a cloud FinOps practice?

- A. To ban all cloud spending above a fixed yearly amount  
  _Why not:_ FinOps manages spend; it doesn't simply ban it.
- B. To move every workload back to on-premises servers  
  _Why not:_ FinOps works in the cloud.
- **C. To have finance, tech, and business manage spend together**
- D. To give one engineer sole control of every purchase  
  _Why not:_ FinOps spreads accountability, not concentrates it.

**Why:** FinOps is a practice that brings finance, technology, and business teams together, with shared accountability, to manage cloud costs and maximize business value.

Docs: [What is Cloud FinOps?](https://cloud.google.com/learn/what-is-finops)

## gcp-cdl-289 · 6.1c · scenario · medium
A company's cost tools work well, but developers don't know what their resources cost and rarely turn anything off. Which part of cost control needs attention?

- A. Technology: buy another cost tool  
  _Why not:_ The tools already work.
- B. Process: remove all of the budgets  
  _Why not:_ Removing budgets weakens control.
- C. Technology: switch to another region  
  _Why not:_ Region changes don't change behavior.
- **D. People: build cost awareness**

**Why:** Cost control depends on people, process, and technology together. Here the gap is people: teams need awareness of costs and responsibility for them.

Docs: [Well-Architected Framework: Cost optimization pillar](https://docs.cloud.google.com/architecture/framework/cost-optimization)

## gcp-cdl-290 · 6.1d · concept · medium
An access policy is set on a folder in the Google Cloud resource hierarchy. What happens to the projects inside that folder?

- **A. They inherit the policy from the folder**
- B. They ignore the policy unless it's copied to each one  
  _Why not:_ Inheritance removes the need to copy it.
- C. They are deleted when the policy changes  
  _Why not:_ Policies don't delete projects.
- D. They must be moved to another organization  
  _Why not:_ No move is needed.

**Why:** Policies set higher in the hierarchy are inherited by the resources below them, so a folder's policy applies to its projects.

Docs: [About resource hierarchy](https://docs.cloud.google.com/resource-manager/docs/cloud-platform-resource-hierarchy)

## gcp-cdl-291 · 6.1d · concept · medium
Why do organizations often create separate Google Cloud projects for different applications or environments?

- A. Because each project must contain every application  
  _Why not:_ Projects separate applications.
- **B. Because projects separate resources, access, and billing**
- C. Because projects can't have any access policies applied  
  _Why not:_ Projects support access policies.
- D. Because projects prevent any kind of cost tracking  
  _Why not:_ Projects help cost tracking.

**Why:** Projects group resources and act as boundaries for access, billing, and quotas, which makes control and cost visibility clearer.

Docs: [About resource hierarchy](https://docs.cloud.google.com/resource-manager/docs/cloud-platform-resource-hierarchy)

## gcp-cdl-292 · 6.1e · scenario · medium
Several teams share one project, and finance can't tell which team's resources are driving costs. What should the company do?

- A. Delete the shared project and start over  
  _Why not:_ Deleting the project disrupts work.
- B. Ask each team to guess its share each month  
  _Why not:_ Guesses aren't reliable.
- **C. Label resources by team, then filter reports**
- D. Stop all of the teams from using the cloud  
  _Why not:_ Stopping use isn't a fix.

**Why:** Labels on resources flow into billing data, so reports can break down costs by team, application, or environment.

Docs: [Cloud Billing Reports](https://docs.cloud.google.com/billing/docs/reports)

## gcp-cdl-293 · 6.2a · scenario · medium
A request to an online store passes through five microservices and is slow, but no one knows which service causes the delay. Which tool shows where the time is spent?

- A. Cloud Billing reports  
  _Why not:_ Billing reports show costs.
- B. Cloud Storage  
  _Why not:_ Cloud Storage stores objects.
- C. Cloud DNS  
  _Why not:_ Cloud DNS resolves names.
- **D. Cloud Trace**

**Why:** Cloud Trace tracks requests as they move through services and shows the latency of each step, revealing bottlenecks.

Docs: [Cloud Trace overview](https://docs.cloud.google.com/trace/docs/overview)

## gcp-cdl-294 · 6.2a · scenario · easy
A team wants application crashes collected, grouped by type, and sent as notifications when new errors appear. Which tool fits?

- **A. Error Reporting**
- B. Cloud CDN cache  
  _Why not:_ CDN caches content.
- C. Cloud VPN tunnel  
  _Why not:_ VPN connects networks.
- D. BigQuery ML model  
  _Why not:_ BigQuery ML builds models.

**Why:** Error Reporting counts, groups, and analyzes application errors, and can notify teams when new errors occur.

Docs: [Error Reporting documentation](https://docs.cloud.google.com/error-reporting/docs)

## gcp-cdl-295 · 6.2a · scenario · medium
An application uses far more CPU than expected, raising costs. The team wants to see which functions in the code consume the most resources in production. Which tool helps?

- A. Cloud Logging  
  _Why not:_ Logging records events; it doesn't profile code.
- **B. Cloud Profiler**
- C. Cloud Armor WAF  
  _Why not:_ Cloud Armor protects against attacks.
- D. Cloud Interconnect  
  _Why not:_ Interconnect provides connectivity.

**Why:** Cloud Profiler continuously analyzes the CPU and memory use of production code, showing which functions consume the most resources.

Docs: [Cloud Profiler overview](https://docs.cloud.google.com/profiler/docs/about-profiler)

## gcp-cdl-296 · 6.2b · concept · medium
What does operational excellence mean for cloud workloads?

- **A. Running workloads efficiently and reliably, always improving**
- B. Never changing any system once it has been deployed  
  _Why not:_ Avoiding change prevents improvement.
- C. Having the largest possible number of servers running  
  _Why not:_ More servers isn't excellence.
- D. Eliminating all monitoring to reduce operating cost  
  _Why not:_ Monitoring is essential.

**Why:** Operational excellence means running and managing workloads efficiently, delivering business value, and continuously improving operations.

Docs: [Well-Architected Framework: Operational excellence pillar](https://docs.cloud.google.com/architecture/framework/operational-excellence)

## gcp-cdl-297 · 6.2c · scenario · hard
A company replicates its database in real time to a second region and assumes it no longer needs backups. Then a bad script deletes key records. Why were backups still needed?

- A. Because replication only runs during the weekend hours  
  _Why not:_ Replication runs continuously.
- B. Because backups make the replicated database run faster  
  _Why not:_ Backups aren't for speed.
- C. Because replication only works for image and video files  
  _Why not:_ Replication works for any data.
- **D. Because replication copies the deletion, while backups don't**

**Why:** Replication copies changes, including mistakes, to other locations. Backups preserve earlier points in time, so data can be recovered after deletion or corruption.

Docs: [Well-Architected Framework: Reliability pillar](https://docs.cloud.google.com/architecture/framework/reliability)

## gcp-cdl-298 · 6.2d · scenario · easy
A service's response times are fine, but its servers are running at 95% of memory capacity and close to their limits. Which of the four golden signals does this measure?

- A. Latency  
  _Why not:_ Latency measures response time.
- B. Traffic  
  _Why not:_ Traffic measures demand.
- **C. Saturation**
- D. Error rate  
  _Why not:_ Errors measure failed requests.

**Why:** Saturation measures how "full" a service is, such as how close resources like memory or CPU are to their limits.

Docs: [Cloud Monitoring overview](https://docs.cloud.google.com/monitoring/docs/monitoring-overview)

## gcp-cdl-299 · 6.2e · concept · hard
How does a service level objective (SLO) relate to a service level agreement (SLA)?

- A. An SLO is the measurement itself; an SLA is the internal target  
  _Why not:_ The measurement is the SLI.
- B. They mean exactly the same thing in every organization  
  _Why not:_ They differ in audience and consequences.
- C. An SLA is a measurement; an SLO is a legal contract  
  _Why not:_ This reverses the roles.
- **D. An SLO is an internal target; an SLA is a customer commitment**

**Why:** An SLI is the measurement, an SLO is the internal target for that measurement, and an SLA is the external commitment to customers, typically with penalties. SLOs are usually stricter than SLAs.

Docs: [Well-Architected Framework: Reliability pillar](https://docs.cloud.google.com/architecture/framework/reliability)

## gcp-cdl-300 · 6.2e · scenario · hard
A service's SLO is 99.9% availability per month. Two weeks in, outages have already used up nearly all the allowed downtime. Following SRE practice, what should the team do?

- A. Ship riskier features faster to make up for lost time  
  _Why not:_ That raises the risk of more outages.
- B. Ignore the SLO completely until next month begins  
  _Why not:_ Ignoring the SLO defeats its purpose.
- **C. Prioritize reliability and slow risky releases for now**
- D. Change the SLO to 90% so that the problem disappears  
  _Why not:_ Moving the target hides the problem.

**Why:** The allowed unreliability (0.1% here) is the error budget. When it is nearly spent, SRE practice shifts effort toward reliability and slows risky changes.

Docs: [Well-Architected Framework: Reliability pillar](https://docs.cloud.google.com/architecture/framework/reliability)
