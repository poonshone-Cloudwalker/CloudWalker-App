# PCNE batch 4 (Hybrid + operations, gcp-pcne-273..300)

All drafts (`origin: generated-practice`, `reviewStatus: draft`). Bold = correct answer.

## gcp-pcne-273 · 4.1a · concept · easy
Which circuit speeds can a Dedicated Interconnect connection use?

- A. 1 Gbps and 5 Gbps only  
  _Why not:_ Those aren't Dedicated circuit speeds.
- **B. 10 Gbps, 100 Gbps, and 400 Gbps**
- C. Any speed from 50 Mbps upward  
  _Why not:_ Fine-grained capacities are a Partner Interconnect pattern, not Dedicated circuits.
- D. Only 40 Gbps  
  _Why not:_ 40 Gbps isn't a listed circuit speed.

**Why:** Dedicated Interconnect supports 10-Gbps, 100-Gbps, and 400-Gbps circuits on single-mode fiber.

Docs: [Dedicated Interconnect overview](https://docs.cloud.google.com/network-connectivity/docs/interconnect/concepts/dedicated-overview)

## gcp-pcne-274 · 4.1a · scenario · medium
A company's router is 25 km from the Google demarcation point in a colocation facility. How can it complete a Dedicated Interconnect connection?

- A. Run single-mode fiber the full 25 km using LR optics  
  _Why not:_ Standard optics support at most 10 km.
- B. Use a Cloud DNS forwarding zone to extend the link  
  _Why not:_ DNS doesn't extend physical connections.
- C. Use Cloud NAT to extend the fiber's reach  
  _Why not:_ NAT doesn't extend fiber.
- **D. Use a lit wavelength, DWDM, or a managed circuit**

**Why:** The maximum supported fiber length for the listed optics is 10 km. Beyond that, you need a lit wavelength, DWDM, or another managed circuit.

Docs: [Dedicated Interconnect overview](https://docs.cloud.google.com/network-connectivity/docs/interconnect/concepts/dedicated-overview)

## gcp-pcne-275 · 4.1e · scenario · medium
A mission-critical trading system needs the highest Dedicated Interconnect availability Google recommends for production. What should the engineer follow?

- A. One connection with a single VLAN attachment  
  _Why not:_ A single connection has no redundancy.
- **B. Google's 99.99% availability configuration**
- C. A Classic VPN tunnel as the only network path  
  _Why not:_ Classic VPN offers a 99.9% SLA.
- D. Two VLAN attachments on one connection, one metro  
  _Why not:_ One connection in one metro is a single point of failure.

**Why:** Google recommends the 99.99% availability configuration for production-level, mission-critical applications with low tolerance for downtime.

Docs: [Establish 99.99% availability for Dedicated Interconnect](https://docs.cloud.google.com/network-connectivity/docs/interconnect/tutorials/dedicated-creating-9999-availability)

## gcp-pcne-276 · 4.1c · concept · medium
A team is planning a private link to another cloud provider and asks what Cross-Cloud Interconnect actually provisions. What is the answer?

- A. A VPN tunnel running over the public internet path  
  _Why not:_ It's a dedicated physical link, not an internet VPN.
- B. A migration of all the other cloud's workloads  
  _Why not:_ It connects clouds; it doesn't migrate workloads.
- C. A DNS peering zone set up between the two clouds  
  _Why not:_ DNS peering doesn't provide connectivity.
- **D. A dedicated physical link Google builds to it**

**Why:** Cross-Cloud Interconnect requires Google to create a dedicated physical connection between the Google network and another service provider's network.

Docs: [Cross-Cloud Interconnect overview](https://docs.cloud.google.com/network-connectivity/docs/interconnect/concepts/cci-overview)

## gcp-pcne-277 · 4.2a · concept · easy
How does the SLA of HA VPN compare with Classic VPN?

- A. Both offer 99.99% in every possible topology  
  _Why not:_ Classic VPN doesn't reach 99.99%.
- B. Classic VPN: 99.99%; HA VPN: 99.9%  
  _Why not:_ This reverses them.
- **C. HA VPN: 99.99% (most); Classic VPN: 99.9%**
- D. Neither type of VPN has any SLA  
  _Why not:_ Both have SLAs.

**Why:** HA VPN provides a 99.99% SLA for most topologies, while Classic VPN provides a 99.9% SLA.

Docs: [Cloud VPN overview](https://docs.cloud.google.com/network-connectivity/docs/vpn/concepts/overview)

## gcp-pcne-278 · 4.2a · concept · medium
When an HA VPN gateway is created, how are its external IP addresses assigned?

- A. The engineer must reserve one IP and share it across both interfaces  
  _Why not:_ IPs are assigned automatically, one per interface.
- B. No external IPs are used  
  _Why not:_ The gateway uses external IPs.
- **C. Google chooses two, one per interface, each from a unique address pool**
- D. Each tunnel gets a new random IP every hour  
  _Why not:_ IPs don't rotate hourly.

**Why:** Google Cloud automatically chooses two external IP addresses, one for each HA VPN interface, from unique pools to support high availability.

Docs: [Cloud VPN overview](https://docs.cloud.google.com/network-connectivity/docs/vpn/concepts/overview)

## gcp-pcne-279 · 4.2a · scenario · medium
A team wants to configure HA VPN with only static routes and no BGP. What should the engineer tell them?

- A. HA VPN supports only static routes, never BGP  
  _Why not:_ That isn't supported for HA VPN.
- B. HA VPN needs no routing configuration at all  
  _Why not:_ Routing must be configured.
- C. HA VPN uses Cloud DNS records for its routing  
  _Why not:_ DNS isn't routing.
- **D. HA VPN is BGP-only, so it needs a Cloud Router**

**Why:** HA VPN supports only dynamic routing (BGP), which requires Cloud Router.

Docs: [Cloud VPN overview](https://docs.cloud.google.com/network-connectivity/docs/vpn/concepts/overview)

## gcp-pcne-280 · 4.3c · scenario · medium
By default a Cloud Router advertises the VPC's subnet ranges. The team also needs to advertise an extra custom prefix to on-premises. What should it change?

- A. Nothing; custom prefixes are always advertised  
  _Why not:_ Default mode doesn't add arbitrary prefixes.
- B. Delete the subnets so only the prefix is sent  
  _Why not:_ Deleting subnets breaks workloads.
- **C. Switch to custom advertisement mode and add the prefix**
- D. Create a new VPC for the prefix  
  _Why not:_ A new VPC doesn't change advertisements.

**Why:** Advertisement modes control whether a Cloud Router advertises subnet routes, custom prefixes, or both. Custom mode lets you add custom prefixes.

Docs: [Advertised routes](https://docs.cloud.google.com/network-connectivity/docs/router/concepts/advertised-routes)

## gcp-pcne-281 · 4.3b · scenario · medium
Failover between two hybrid links takes too long because BGP waits for its timers to expire after a link goes down. What helps detect forwarding path outages faster?

- A. Lowering the VPC MTU  
  _Why not:_ MTU doesn't detect outages.
- B. Adding more firewall rules  
  _Why not:_ Firewall rules don't detect outages.
- **C. Enabling BFD on the BGP sessions**
- D. Increasing Cloud DNS TTLs  
  _Why not:_ DNS TTLs don't affect BGP.

**Why:** BFD detects forwarding path outages, such as link-down events, within a BGP session, making failover faster.

Docs: [Bidirectional Forwarding Detection (BFD) overview](https://docs.cloud.google.com/network-connectivity/docs/router/concepts/bfd)

## gcp-pcne-282 · 4.3c · scenario · hard
A Cloud Router's advertisement mode is set at the router level, but one BGP peer needs a different set of prefixes than the others. Where can the engineer configure this?

- A. Only by creating a second, separate VPC  
  _Why not:_ A new VPC isn't required.
- B. In the VPC's network firewall policy  
  _Why not:_ Firewall policies don't control advertisements.
- C. In a Cloud DNS response policy  
  _Why not:_ DNS policies don't control BGP.
- **D. Per BGP session, overriding the router's mode**

**Why:** Advertisement mode is configurable at both the Cloud Router level and the BGP session level, so one session can advertise a different set.

Docs: [Advertised routes](https://docs.cloud.google.com/network-connectivity/docs/router/concepts/advertised-routes)

## gcp-pcne-283 · 4.4c · scenario · medium
A company wants a third-party SD-WAN virtual appliance in Google Cloud to exchange routes dynamically with the VPC. Which NCC feature fits?

- **A. Router appliance, peering via BGP**
- B. A Cloud DNS forwarding zone  
  _Why not:_ DNS doesn't exchange routes.
- C. A Cloud CDN backend bucket  
  _Why not:_ CDN isn't routing.
- D. An organization policy constraint  
  _Why not:_ Org policies don't exchange routes.

**Why:** Router appliance lets a third-party network virtual appliance exchange routes with Cloud Router using BGP.

Docs: [Router appliance overview](https://docs.cloud.google.com/network-connectivity/docs/network-connectivity-center/concepts/ra-overview)

## gcp-pcne-284 · 4.4b · concept · easy
What does NCC site-to-site data transfer let a company do?

- A. Copy files between Cloud Storage buckets  
  _Why not:_ That's Storage Transfer, not NCC.
- **B. Use Google's network as its WAN between sites**
- C. Transfer domains between DNS registrars  
  _Why not:_ That's a DNS registrar task.
- D. Move VMs between Google Cloud regions  
  _Why not:_ That's a compute migration task.

**Why:** Site-to-site data transfer lets you use Google's network as part of a wide area network connecting external sites, such as offices.

Docs: [Site-to-site data transfer overview](https://docs.cloud.google.com/network-connectivity/docs/network-connectivity-center/concepts/data-transfer)

## gcp-pcne-285 · 5.1a · concept · medium
Which events can Cloud NAT logging record?

- A. Every DNS query made by the VMs  
  _Why not:_ DNS logging is separate.
- B. Firewall rule changes in the project  
  _Why not:_ Rule changes are in audit logs.
- C. BGP session state changes on routers  
  _Why not:_ BGP changes are Cloud Router events.
- **D. New NAT connections and no-port drops**

**Why:** Cloud NAT logging can record when a NAT connection is created and when a packet is dropped because no NAT port was available.

Docs: [Logs and metrics](https://docs.cloud.google.com/nat/docs/monitoring)

## gcp-pcne-286 · 5.1a · concept · medium
How does VPC Flow Logs collect traffic information?

- A. It captures full packet contents for each packet  
  _Why not:_ Full packets are Packet Mirroring.
- B. It records only the DNS queries made by VMs  
  _Why not:_ DNS logging is separate.
- C. It logs only traffic that firewall rules deny  
  _Why not:_ Flow Logs cover allowed traffic too.
- **D. It samples packets into 5-tuple flow records**

**Why:** VPC Flow Logs samples packets and aggregates flow logs by IP connection, the 5-tuple.

Docs: [VPC Flow Logs](https://docs.cloud.google.com/vpc/docs/flow-logs)

## gcp-pcne-287 · 5.1b · scenario · easy
An engineer wants a visual view of traffic over the company's Interconnect connections, with metric values shown on each connection. Where can they see this?

- **A. Network Topology**
- B. The billing invoice  
  _Why not:_ Invoices don't show traffic flows.
- C. Cloud DNS zone list  
  _Why not:_ DNS zones don't show traffic.
- D. The IAM policy page  
  _Why not:_ IAM doesn't show traffic.

**Why:** Network Topology displays hybrid connections, such as Interconnect, with metric values for each connection.

Docs: [Monitor connections](https://docs.cloud.google.com/network-connectivity/docs/interconnect/how-to/monitoring), [Network Topology overview](https://docs.cloud.google.com/network-intelligence-center/docs/network-topology/concepts/overview)

## gcp-pcne-288 · 5.1b · scenario · medium
An operations team wants to be paged as soon as a Cloud Router BGP session with on-premises goes down. What should it set up?

- A. A weekly manual review of BGP logs  
  _Why not:_ Weekly reviews are too slow.
- **B. An alert on BGP session status**
- C. A Cloud CDN cache invalidation  
  _Why not:_ CDN isn't related.
- D. A new VPC firewall rule  
  _Why not:_ Firewall rules don't alert.

**Why:** Cloud Router exposes BGP session status as monitoring data, so an alerting policy can notify the team when a session goes down.

Docs: [Troubleshoot BGP sessions](https://docs.cloud.google.com/network-connectivity/docs/router/support/troubleshooting)

## gcp-pcne-289 · 5.1a · scenario · medium
Some VMs behind Cloud NAT intermittently fail to open outbound connections during peaks. Which log entries would confirm port exhaustion?

- A. Cloud DNS query logs  
  _Why not:_ DNS logs don't show NAT ports.
- B. Load balancer request logs  
  _Why not:_ LB logs cover inbound requests.
- C. Cloud Armor rule logs  
  _Why not:_ Armor logs cover policy matches.
- **D. NAT logs for no-port drops**

**Why:** Cloud NAT logging records packets dropped because no NAT port was available, which confirms port exhaustion.

Docs: [Logs and metrics](https://docs.cloud.google.com/nat/docs/monitoring)

## gcp-pcne-290 · 5.2a · concept · easy
What range of values can a backend service's connection draining timeout take?

- A. Only exactly 30 seconds  
  _Why not:_ It isn't fixed.
- B. From 1 to 10 minutes only  
  _Why not:_ The range is in seconds, 0 to 3,600.
- **C. From 0 to 3,600 seconds**
- D. Up to 24 hours  
  _Why not:_ The maximum is 3,600 seconds.

**Why:** The connection draining timeout must be from 0 to 3,600 seconds, inclusive.

Docs: [Connection draining](https://docs.cloud.google.com/load-balancing/docs/enabling-connection-draining)

## gcp-pcne-291 · 5.2b · scenario · easy
A VPN tunnel isn't working. What is a quick first step to see why?

- A. Delete and recreate the VPC network  
  _Why not:_ Recreating the VPC is drastic.
- **B. Check the tunnel's status on the VPN page**
- C. Increase the Cloud NAT port allocation  
  _Why not:_ NAT ports don't affect VPN tunnels.
- D. Disable Cloud Logging for the project  
  _Why not:_ Disabling logging removes information.

**Why:** Cloud VPN troubleshooting starts with checking error and status messages on the VPN page, then logs and metrics as needed.

Docs: [Troubleshooting](https://docs.cloud.google.com/network-connectivity/docs/vpn/support/troubleshooting)

## gcp-pcne-292 · 5.2e · scenario · medium
An engineer suspects a firewall rule is blocking traffic to a backend. How can they confirm which rule is denying the connections?

- **A. Enable rule logging and review matches**
- B. Increase the backend's machine type  
  _Why not:_ Machine size doesn't change firewall decisions.
- C. Restart the Cloud Router for the VPC  
  _Why not:_ Cloud Router isn't a firewall.
- D. Change the DNS TTL for the backend  
  _Why not:_ DNS isn't involved.

**Why:** Firewall rules logging records connections matched by rules, including whether they were allowed or denied.

Docs: [Firewall policy rules logging overview](https://docs.cloud.google.com/firewall/docs/firewall-rules-logging)

## gcp-pcne-293 · 5.2e · scenario · medium
A client says its requests never reach a VM. Which data source shows whether flows to the VM are being seen at all?

- **A. VPC Flow Logs**
- B. Billing reports  
  _Why not:_ Billing doesn't show flows.
- C. DNS zone records  
  _Why not:_ DNS records don't show traffic.
- D. IAM audit settings  
  _Why not:_ IAM settings don't show traffic.

**Why:** VPC Flow Logs records sampled flows sent from and received by VMs, showing whether traffic is arriving.

Docs: [VPC Flow Logs](https://docs.cloud.google.com/vpc/docs/flow-logs)

## gcp-pcne-294 · 5.2e · scenario · medium
A protocol bug only shows up in packet payloads, and flow records don't reveal enough detail. Which tool lets engineers capture the actual packets?

- A. VPC Flow Logs  
  _Why not:_ Flow Logs capture metadata, not payloads.
- **B. Packet Mirroring**
- C. Firewall Insights  
  _Why not:_ Firewall Insights analyzes rules.
- D. Cloud NAT logs  
  _Why not:_ NAT logs record NAT events.

**Why:** Packet Mirroring copies traffic, including payloads, to a collector for deep analysis. Flow Logs record sampled flow metadata only.

Docs: [Packet Mirroring](https://docs.cloud.google.com/vpc/docs/packet-mirroring)

## gcp-pcne-295 · 5.3a · scenario · easy
A new engineer wants a visual map of the company's VPC networks, hybrid connections, and Google-managed services, with traffic metrics. Which tool fits?

- **A. Network Topology**
- B. Cloud Shell Editor  
  _Why not:_ Cloud Shell Editor is an IDE.
- C. Cloud Billing reports  
  _Why not:_ Billing reports show cost.
- D. Cloud Scheduler  
  _Why not:_ Scheduler runs jobs.

**Why:** Network Topology visualizes VPC networks, hybrid connectivity, connections to Google-managed services, and associated metrics.

Docs: [Network Topology overview](https://docs.cloud.google.com/network-intelligence-center/docs/network-topology/concepts/overview)

## gcp-pcne-296 · 5.3b · concept · medium
How does Connectivity Tests determine whether two endpoints can communicate?

- A. It only pings the destination across the public internet  
  _Why not:_ It does more than a ping.
- B. It reads billing data recorded for both endpoints  
  _Why not:_ Billing data isn't used.
- **C. It simulates the forwarding path, sometimes probing live**
- D. It checks only the DNS records of the two endpoints  
  _Why not:_ DNS alone isn't analyzed.

**Why:** Connectivity Tests analyzes network configuration by simulating the expected forwarding path and, in some cases, performs live data plane analysis.

Docs: [Connectivity Tests overview](https://docs.cloud.google.com/network-intelligence-center/docs/connectivity-tests/concepts/overview)

## gcp-pcne-297 · 5.3c · scenario · hard
An app reports packet loss between two zones. The team must decide whether the problem is in its own application or in the underlying Google Cloud network. Which tool helps most?

- A. Cloud CDN cache statistics  
  _Why not:_ CDN stats concern cache hits.
- B. Firewall Insights  
  _Why not:_ Firewall Insights analyzes rules.
- **C. Performance Dashboard**
- D. Cloud DNS logging  
  _Why not:_ DNS logs show queries.

**Why:** Performance Dashboard shows performance of the whole Google Cloud network and your project's resources, helping distinguish an application problem from an underlying network problem.

Docs: [Performance Dashboard overview](https://docs.cloud.google.com/network-intelligence-center/docs/performance-dashboard/concepts/overview)

## gcp-pcne-298 · 5.3d · scenario · medium
A security team wants to find firewall rules that never match any traffic so it can clean them up. Which tool helps?

- **A. Firewall Insights**
- B. Flow Analyzer  
  _Why not:_ Flow Analyzer studies traffic flows, not rule hits.
- C. Network Topology  
  _Why not:_ Topology maps networks.
- D. Cloud NAT logs  
  _Why not:_ NAT logs record NAT events.

**Why:** Firewall Insights identifies rules with no hits, shadowed rules, and unused attributes such as IP ranges and ports.

Docs: [Firewall Insights overview](https://docs.cloud.google.com/network-intelligence-center/docs/firewall-insights/concepts/overview)

## gcp-pcne-299 · 5.3f · scenario · easy
A network team wants to understand top traffic flows from VPC Flow Logs without writing complex SQL. Which tool fits?

- **A. Flow Analyzer**
- B. Cloud Shell  
  _Why not:_ Cloud Shell would need manual queries.
- C. Firewall Insights  
  _Why not:_ Firewall Insights analyzes rules.
- D. Cloud Router  
  _Why not:_ Cloud Router manages BGP.

**Why:** Flow Analyzer lets you understand VPC traffic flows without writing complex SQL queries over VPC Flow Logs.

Docs: [Flow Analyzer overview](https://docs.cloud.google.com/network-intelligence-center/docs/flow-analyzer/overview)

## gcp-pcne-300 · 5.3b · scenario · medium
Before changing routes and firewall rules, an engineer wants to confirm that a critical path from an app VM to its database will still be allowed. What should they do?

- A. Make the change, then wait for user reports  
  _Why not:_ Waiting for users risks an outage.
- B. Delete the database's firewall rules first  
  _Why not:_ That breaks the path.
- C. Turn off VPC Flow Logs during the change  
  _Why not:_ That removes visibility.
- **D. Run a Connectivity Test before and after**

**Why:** Connectivity Tests analyzes configuration along a path, so running it before and after a change confirms the path is still reachable.

Docs: [Connectivity Tests overview](https://docs.cloud.google.com/network-intelligence-center/docs/connectivity-tests/concepts/overview)
