# PCNE batch 1 (Design + VPC config and routing, gcp-pcne-201..226)

All drafts (`origin: generated-practice`, `reviewStatus: draft`). Bold = correct answer.

## gcp-pcne-201 · 1.1a · concept · easy
How do Premium Tier and Standard Tier networking differ?

- A. Premium is for internal traffic only; Standard is for internet traffic  
  _Why not:_ Both tiers carry internet traffic.
- B. Premium works in a single region only; Standard works globally  
  _Why not:_ This reverses their reach.
- C. They differ only in the console icons used for each tier  
  _Why not:_ They differ in routing and cost.
- **D. Premium uses Google's backbone; Standard uses ISP networks**

**Why:** Premium Tier delivers traffic on Google's premium backbone and optimizes for performance. Standard Tier uses regular ISP networks and optimizes for cost.

Docs: [Network Service Tiers overview](https://docs.cloud.google.com/network-tiers/docs/overview)

## gcp-pcne-202 · 1.1g · concept · medium
How does private services access connect a VPC to services such as Cloud SQL?

- A. Through public IP addresses on each database  
  _Why not:_ Public IPs aren't used for this.
- **B. Through VPC Network Peering to the producer**
- C. Through a Cloud VPN tunnel to each instance  
  _Why not:_ No VPN is involved.
- D. Through Cloud CDN edge locations worldwide  
  _Why not:_ CDN caches content.

**Why:** Private services access creates a private connection to the service producer's VPC network using VPC Network Peering, so instances reach the service by internal IP.

Docs: [Private services access](https://docs.cloud.google.com/vpc/docs/private-services-access)

## gcp-pcne-203 · 1.1h · concept · medium
Why must a network engineer plan quotas across peered networks, not only per VPC?

- A. Because peered networks share one billing account  
  _Why not:_ Billing isn't the reason.
- B. Because peering doubles every quota automatically  
  _Why not:_ Quotas aren't doubled.
- **C. Because some limits apply across a peering group**
- D. Because quotas don't apply to peered networks  
  _Why not:_ Quotas still apply.

**Why:** Some VPC quotas and limits apply per peering group, so resources in peered networks count together toward those limits.

Docs: [Quotas and limits](https://docs.cloud.google.com/vpc/docs/quota)

## gcp-pcne-204 · 1.2e · concept · medium
What MTU values can a VPC network use?

- A. Only 1,500 bytes, fixed for every network  
  _Why not:_ The MTU can be changed.
- B. Any value from 64 bytes up to 1,024 bytes  
  _Why not:_ That range is far too small.
- C. A fixed 9,000-byte default for every VPC  
  _Why not:_ The default is 1,460 bytes.
- **D. 1,460 by default; 1,300–8,896 allowed**

**Why:** VPC networks default to an MTU of 1,460 bytes and can be set to any value from 1,300 to 8,896 bytes.

Docs: [Maximum transmission unit](https://docs.cloud.google.com/vpc/docs/mtu)

## gcp-pcne-205 · 1.2e · scenario · medium
A high-performance computing workload moves large data blocks between VMs in one VPC and would benefit from fewer, larger packets. What should the engineer consider?

- A. Lowering the VPC MTU to 1,300 bytes  
  _Why not:_ A lower MTU means smaller packets.
- B. Moving the VMs into auto mode subnets  
  _Why not:_ Subnet mode doesn't set MTU.
- **C. Raising the VPC MTU and matching NICs**
- D. Adding more firewall rules to the VPC  
  _Why not:_ Firewall rules don't change packet size.

**Why:** A larger VPC MTU, up to 8,896 bytes, allows bigger packets. The NIC MTU on each instance should match the VPC MTU.

Docs: [Maximum transmission unit](https://docs.cloud.google.com/vpc/docs/mtu)

## gcp-pcne-206 · 1.2d · concept · easy
Which statement about the scope of Google Cloud VPC resources is correct?

- A. VPC networks and subnets are both zonal  
  _Why not:_ Neither is zonal.
- **B. VPC networks are global; subnets are regional**
- C. VPC networks are regional; subnets are global  
  _Why not:_ This reverses them.
- D. VPC networks must be recreated in each region  
  _Why not:_ A single VPC spans regions.

**Why:** VPC networks, with their routes and firewall rules, are global resources. Subnets are regional resources.

Docs: [VPC networks](https://docs.cloud.google.com/vpc/docs/vpc)

## gcp-pcne-207 · 1.3k · concept · medium
What does MACsec for Cloud Interconnect protect?

- **A. The on-premises router to Google edge link**
- B. Data stored in Cloud Storage buckets  
  _Why not:_ Storage encryption is separate.
- C. Traffic between VMs inside one subnet  
  _Why not:_ It doesn't cover intra-subnet traffic.
- D. Log entries written to Cloud Logging  
  _Why not:_ It doesn't encrypt logs.

**Why:** MACsec for Cloud Interconnect secures traffic on Interconnect connections between your on-premises router and Google's edge routers, using IEEE 802.1AE.

Docs: [MACsec for Cloud Interconnect overview](https://docs.cloud.google.com/network-connectivity/docs/interconnect/concepts/macsec-overview)

## gcp-pcne-208 · 1.3j · scenario · hard
A team plans HA VPN over Cloud Interconnect and wants jumbo frames end to end for bulk transfers. Why won't this work as planned?

- A. Because Interconnect never supports an MTU above 1,300  
  _Why not:_ Interconnect supports larger MTUs without VPN.
- B. Because jumbo frames require Standard Tier networking  
  _Why not:_ Network tiers don't control MTU.
- C. Because VPN encapsulation only applies to IPv6 traffic  
  _Why not:_ Encapsulation applies to all tunneled traffic.
- **D. Because encrypted HA VPN attachments lack jumbo frames**

**Why:** VPN packets are encrypted and encapsulated, which reduces the usable payload. HA VPN over Cloud Interconnect doesn't support jumbo frames for encrypted VLAN attachments.

Docs: [MTU considerations](https://docs.cloud.google.com/network-connectivity/docs/vpn/concepts/mtu-considerations)

## gcp-pcne-209 · 1.3f · scenario · easy
On-premises servers connected over Cloud Interconnect must call Google APIs without using the public internet. What should the design include?

- A. Public IP addresses on every on-premises server  
  _Why not:_ Public IPs use the internet.
- B. A Cloud CDN cache in front of the API responses  
  _Why not:_ CDN doesn't route API calls privately.
- **C. Private Google Access for on-premises hosts**
- D. A separate billing account for API calls  
  _Why not:_ Billing doesn't change network paths.

**Why:** Private Google Access for on-premises hosts lets connected on-premises systems reach Google APIs privately, using the appropriate routes and DNS.

Docs: [Private Google Access](https://docs.cloud.google.com/vpc/docs/private-google-access)

## gcp-pcne-210 · 1.4f · concept · easy
What advantage does container-native load balancing with NEGs give GKE workloads?

- **A. Traffic goes straight to Pods, not via nodes**
- B. Kubernetes Services are no longer needed  
  _Why not:_ Services are still used.
- C. It works only for UDP traffic to Pods  
  _Why not:_ It supports HTTP(S) traffic.
- D. Every Pod gets its own public IP address  
  _Why not:_ Pods don't get public IPs.

**Why:** Container-native load balancing uses network endpoint groups so the load balancer targets Pods directly, improving efficiency and visibility.

Docs: [GKE Ingress for Application Load Balancers](https://docs.cloud.google.com/kubernetes-engine/docs/concepts/container-native-load-balancing)

## gcp-pcne-211 · 1.4g · scenario · medium
A GKE Standard cluster's Pod range is filling up, but one node pool runs only a few Pods per node. How can the engineer use addresses more efficiently?

- A. Increase the maximum Pods per node on every node pool  
  _Why not:_ Raising it consumes more addresses.
- **B. Set a lower maximum Pods per node on that node pool**
- C. Disable VPC-native networking  
  _Why not:_ VPC-native networking is needed for alias IPs.
- D. Move the cluster to auto mode VPC  
  _Why not:_ VPC mode doesn't help.

**Why:** GKE reserves Pod addresses per node based on the maximum Pods per node. Lowering it for pools that run few Pods reduces the range each node consumes.

Docs: [Configure maximum Pods per node](https://docs.cloud.google.com/kubernetes-engine/docs/how-to/flexible-pod-cidr)

## gcp-pcne-212 · 2.1a · scenario · medium
A Cloud Build pipeline must reach a private artifact server in the company's VPC, which the default worker pool can't access. What should the engineer configure?

- **A. A private pool with access to the network**
- B. A public IP on the artifact server  
  _Why not:_ Exposing the server publicly adds risk.
- C. A larger default-pool machine type  
  _Why not:_ Machine size doesn't add network access.
- D. A Cloud DNS public zone for the server  
  _Why not:_ Public zones don't create private paths.

**Why:** Private pools are dedicated, fully managed Cloud Build worker pools that can access resources in a private network, unlike the default pool.

Docs: [Private pools overview](https://docs.cloud.google.com/build/docs/private-pools/private-pools-overview)

## gcp-pcne-213 · 2.1a · scenario · easy
An engineer needs a new VPC network `core-net` where they will create subnets manually. Which command fits?

- A. gcloud compute networks create core-net --subnet-mode=auto  
  _Why not:_ Auto mode creates subnets automatically.
- **B. gcloud compute networks create core-net --subnet-mode=custom**
- C. gcloud compute routers create core-net  
  _Why not:_ That creates a Cloud Router.
- D. gcloud dns managed-zones create core-net  
  _Why not:_ That creates a DNS zone.

**Why:** Creating a network with `--subnet-mode=custom` creates a custom mode VPC, with no subnets until you add them.

Docs: [Quickstart: Create and manage VPC networks](https://docs.cloud.google.com/vpc/docs/create-modify-vpc-networks)

## gcp-pcne-214 · 2.1b · concept · easy
`net-a` is peered with `net-b`, and `net-a` is also peered with `net-c`. Can VMs in `net-b` reach `net-c` through `net-a`?

- A. Yes, peering is always transitive  
  _Why not:_ Peering isn't transitive.
- B. Yes, but only for UDP traffic  
  _Why not:_ Protocol doesn't change transitivity.
- **C. No, VPC Network Peering doesn't provide transitive routing**
- D. No, because peering supports only two networks in total  
  _Why not:_ A network can have several peerings.

**Why:** VPC Network Peering is non-transitive: net-b and net-c aren't connected just because each peers with net-a.

Docs: [VPC Network Peering](https://docs.cloud.google.com/vpc/docs/vpc-peering)

## gcp-pcne-215 · 2.1e · concept · easy
At what level is Private Google Access enabled?

- A. Per organization  
  _Why not:_ It isn't an organization setting.
- B. Per project  
  _Why not:_ It isn't a project setting.
- C. Per VM instance  
  _Why not:_ It isn't set per VM.
- **D. Per subnet**

**Why:** Private Google Access is enabled subnet by subnet; it's a setting on subnets in a VPC network.

Docs: [Private Google Access](https://docs.cloud.google.com/vpc/docs/private-google-access)

## gcp-pcne-216 · 2.1d · scenario · easy
In a Shared VPC, a service project team should be able to use only two specific subnets in the host project. What should the Shared VPC Admin grant?

- **A. compute.networkUser on those two subnets only**
- B. compute.networkUser on the whole host project  
  _Why not:_ Project-level grants allow all subnets.
- C. Owner on the host project  
  _Why not:_ Owner is far too broad.
- D. compute.networkAdmin on the service project  
  _Why not:_ That role is on the wrong project and too broad.

**Why:** Granting compute.networkUser on selected subnets restricts a Service Project Admin to using only those subnets.

Docs: [Shared VPC](https://docs.cloud.google.com/vpc/docs/shared-vpc)

## gcp-pcne-217 · 2.1e · concept · medium
Why don't VMs need external IP addresses to reach a Cloud SQL instance over private services access?

- A. Because Cloud SQL copies itself into each VM  
  _Why not:_ Databases aren't copied into VMs.
- **B. Because peering to the producer stays internal**
- C. Because private services access uses Cloud CDN  
  _Why not:_ CDN isn't involved.
- D. Because external IPs are blocked in all projects  
  _Why not:_ External IPs aren't blocked by default.

**Why:** Private services access connects your VPC to the producer's VPC through peering, so instances reach the service using internal addresses.

Docs: [Private services access](https://docs.cloud.google.com/vpc/docs/private-services-access)

## gcp-pcne-218 · 2.1g · scenario · medium
A security team wants to stop users inside a project from copying BigQuery data into storage in an unauthorized project, even with valid IAM permissions. What should the engineer configure?

- A. A larger BigQuery reservation for the project  
  _Why not:_ Reservations affect capacity, not data movement.
- B. A Cloud NAT gateway for the project's VMs  
  _Why not:_ Cloud NAT handles egress addressing.
- C. A Network Service Tier change to Standard  
  _Why not:_ Tiers don't control data copying.
- **D. A VPC Service Controls perimeter on services**

**Why:** VPC Service Controls perimeters protect specified services so data can't be copied to unauthorized resources outside the perimeter.

Docs: [Overview of VPC Service Controls](https://docs.cloud.google.com/vpc-service-controls/docs/overview)

## gcp-pcne-219 · 2.1a · scenario · easy
A team needs a subnet where VMs get both IPv4 and IPv6 addresses. Which subnet type should it create?

- A. An IPv4-only subnet  
  _Why not:_ IPv4-only subnets have no IPv6.
- **B. A dual-stack subnet**
- C. An auto mode subnet  
  _Why not:_ Auto mode subnets don't provide IPv6 by default.
- D. A proxy-only subnet  
  _Why not:_ Proxy-only subnets are for Envoy-based load balancers.

**Why:** Dual-stack subnets define both an IPv4 range and an IPv6 range.

Docs: [VPC networks](https://docs.cloud.google.com/vpc/docs/vpc)

## gcp-pcne-220 · 2.2c · concept · easy
Two static routes cover the same destination with different priorities. Which one does Google Cloud prefer?

- A. The route with the higher priority number  
  _Why not:_ A higher number means lower precedence.
- B. The route created most recently  
  _Why not:_ Creation time doesn't decide.
- **C. The route with the lower priority number**
- D. A random route each time  
  _Why not:_ Selection isn't random.

**Why:** For routes, a lower priority number means higher precedence, so the route with the lower value is preferred.

Docs: [Routes](https://docs.cloud.google.com/vpc/docs/routes)

## gcp-pcne-221 · 2.2c · scenario · easy
Only VMs tagged `legacy` should send traffic for `10.50.0.0/16` through an appliance VM. How should the static route be configured?

- A. Apply the route to all VMs in the network  
  _Why not:_ That affects every VM.
- B. Use a firewall rule instead of a route  
  _Why not:_ Firewall rules don't route traffic.
- C. Create the route in a different VPC  
  _Why not:_ Routes apply within their own VPC.
- **D. Add the `legacy` network tag to the route**

**Why:** Static routes can apply to selected instances by network tag, so only tagged VMs use them.

Docs: [Routes](https://docs.cloud.google.com/vpc/docs/routes)

## gcp-pcne-222 · 2.2a · concept · medium
What role does Cloud Router play in dynamic routing?

- A. It forwards every packet through a physical appliance  
  _Why not:_ Cloud Router doesn't forward packets.
- **B. It manages BGP and creates routes; it doesn't forward**
- C. It replaces firewall rules for the whole network  
  _Why not:_ Firewalls are separate.
- D. It assigns internal IP addresses to every VM  
  _Why not:_ IP assignment is separate.

**Why:** Cloud Router manages BGP sessions with Cloud VPN, Cloud Interconnect, and router appliances to create dynamic routes. It doesn't route or forward packets itself.

Docs: [Cloud Router overview](https://docs.cloud.google.com/network-connectivity/docs/router/concepts/overview)

## gcp-pcne-223 · 2.2f · scenario · medium
`vpc-a` has static routes to on-premises, and peered `vpc-b` needs to use them. What must be configured?

- **A. Custom route export on vpc-a, import on vpc-b**
- B. Only subnet route exchange, which is always on  
  _Why not:_ Subnet routes don't include custom routes.
- C. A Cloud NAT gateway configured in each VPC  
  _Why not:_ NAT doesn't share routes.
- D. A larger MTU configured on both networks  
  _Why not:_ MTU doesn't share routes.

**Why:** To share custom routes across peering, the exporting network enables custom route export and the peered network enables custom route import.

Docs: [VPC Network Peering](https://docs.cloud.google.com/vpc/docs/vpc-peering)

## gcp-pcne-224 · 2.2g · concept · medium
Where do policy-based routes fall in Google Cloud's route evaluation order?

- A. After all dynamic routes are evaluated  
  _Why not:_ They come before dynamic routes.
- B. Only when no other route exists at all  
  _Why not:_ They're evaluated first, not as a fallback.
- C. They permanently replace subnet routes  
  _Why not:_ They don't replace subnet routes.
- **D. Before subnet, static, and dynamic routes**

**Why:** Policy-based routes are evaluated before subnet, static, and dynamic routes, but after special routing paths.

Docs: [Policy-based routes](https://docs.cloud.google.com/vpc/docs/policy-based-routes)

## gcp-pcne-225 · 2.2a · scenario · medium
An engineer wants on-premises prefixes learned automatically over HA VPN, without maintaining static routes. What is required?

- **A. A Cloud Router with BGP sessions on the tunnels**
- B. A static route for every on-premises prefix  
  _Why not:_ Static routes are what the team wants to avoid.
- C. A Cloud DNS forwarding zone  
  _Why not:_ DNS doesn't exchange routes.
- D. A larger VPN gateway machine type  
  _Why not:_ VPN gateways aren't sized this way.

**Why:** Dynamic routing over HA VPN uses Cloud Router BGP sessions to learn and advertise routes automatically.

Docs: [Cloud Router overview](https://docs.cloud.google.com/network-connectivity/docs/router/concepts/overview)

## gcp-pcne-226 · 2.2c · concept · easy
An engineer reading a VPC route table asks what each route entry consists of. What is the answer?

- A. A username and a password  
  _Why not:_ Routes aren't credentials.
- B. A source VM and a firewall rule  
  _Why not:_ Routes don't consist of firewall rules.
- **C. A destination prefix and a next hop**
- D. A region and a billing account  
  _Why not:_ Routes don't include billing data.

**Why:** A route consists of a single destination prefix in CIDR format and a single next hop.

Docs: [Routes](https://docs.cloud.google.com/vpc/docs/routes)
