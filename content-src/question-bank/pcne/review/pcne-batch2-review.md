# PCNE batch 2 (NCC, GKE networking, NGFW, load balancing, gcp-pcne-227..252)

All drafts (`origin: generated-practice`, `reviewStatus: draft`). Bold = correct answer.

## gcp-pcne-227 · 2.3a · concept · easy
Which of these is a spoke type that Network Connectivity Center supports?

- A. Cloud Storage bucket spokes  
  _Why not:_ Buckets aren't spokes.
- **B. Producer VPC spokes**
- C. BigQuery dataset spokes  
  _Why not:_ Datasets aren't spokes.
- D. IAM role spokes  
  _Why not:_ Roles aren't spokes.

**Why:** NCC supports VPC spokes, Producer VPC spokes, NCC Gateway spokes, and hybrid spokes.

Docs: [NCC overview](https://docs.cloud.google.com/network-connectivity/docs/network-connectivity-center/concepts/overview)

## gcp-pcne-228 · 2.3b · concept · easy
When you create an NCC hub without choosing a topology, which preset topology does it use?

- A. Star topology  
  _Why not:_ Star must be chosen explicitly.
- B. Hybrid inspection topology  
  _Why not:_ Hybrid inspection must be chosen explicitly.
- **C. Mesh topology**
- D. Ring topology  
  _Why not:_ Ring isn't an NCC preset.

**Why:** NCC hubs offer preset topologies: mesh, star, and hybrid inspection. Mesh is the default.

Docs: [Preset connectivity topologies](https://docs.cloud.google.com/network-connectivity/docs/network-connectivity-center/concepts/connectivity-topologies)

## gcp-pcne-229 · 2.3b · concept · medium
Why should a network engineer decide between mesh and star topology before creating an NCC hub?

- **A. Because a hub's topology can't change after creation**
- B. Because star hubs can only hold two spokes in total  
  _Why not:_ Star hubs hold many spokes.
- C. Because mesh hubs can't connect any VPC networks  
  _Why not:_ Mesh hubs connect VPC networks.
- D. Because changing topology deletes all of the subnets  
  _Why not:_ The limit is on the hub, not subnets.

**Why:** After you create a hub with a preset topology, you can't change the topology, so it must be planned up front.

Docs: [Preset connectivity topologies](https://docs.cloud.google.com/network-connectivity/docs/network-connectivity-center/concepts/connectivity-topologies)

## gcp-pcne-230 · 2.3b · scenario · medium
In a star topology hub, a team needs shared-services VPCs reachable by all spokes while edge spokes can't reach each other. What makes this possible?

- A. Each spoke uses a different Cloud DNS zone  
  _Why not:_ DNS zones don't control routing between spokes.
- **B. Spoke groups are routing domains with own tables**
- C. Each spoke gets its own separate billing account  
  _Why not:_ Billing doesn't affect routing.
- D. All of the spokes share a single firewall rule  
  _Why not:_ Firewall rules don't create routing domains.

**Why:** Each spoke group is a routing domain with its own route table, which lets a star topology separate center and edge groups.

Docs: [Preset connectivity topologies](https://docs.cloud.google.com/network-connectivity/docs/network-connectivity-center/concepts/connectivity-topologies)

## gcp-pcne-231 · 2.3a · scenario · medium
A company wants its HA VPN tunnels and Interconnect VLAN attachments to an office to participate in an NCC hub. Which spoke type represents them?

- **A. Hybrid spokes**
- B. VPC spokes  
  _Why not:_ VPC spokes represent VPC networks.
- C. Producer VPC spokes  
  _Why not:_ Producer VPC spokes represent service producer networks.
- D. GKE spokes  
  _Why not:_ GKE spokes aren't an NCC spoke type.

**Why:** Hybrid spokes connect external networks, through VPN tunnels, VLAN attachments, or router appliances, to the hub.

Docs: [NCC overview](https://docs.cloud.google.com/network-connectivity/docs/network-connectivity-center/concepts/overview)

## gcp-pcne-232 · 2.3e · scenario · easy
An engineer suspects a spoke isn't receiving a route through the NCC hub. Where should they look first?

- A. The Cloud Billing report for the project  
  _Why not:_ Billing doesn't show routes.
- B. The project's IAM allow policy  
  _Why not:_ IAM doesn't show routes.
- C. The Cloud Storage bucket list  
  _Why not:_ Buckets don't show routes.
- **D. The hub route table for the spoke group**

**Why:** Each spoke group has its own route table, so checking the hub's route tables shows whether the expected routes were exchanged.

Docs: [Preset connectivity topologies](https://docs.cloud.google.com/network-connectivity/docs/network-connectivity-center/concepts/connectivity-topologies)

## gcp-pcne-233 · 2.4e · scenario · medium
A team wants a stable, policy-controlled way to reach a GKE control plane from CI systems without managing IP allowlists. What does Google recommend?

- A. Public IP endpoints with no restrictions  
  _Why not:_ Unrestricted public access is risky.
- B. SSH into a node and run kubectl there  
  _Why not:_ Nodes aren't the control plane access path.
- **C. The DNS-based control plane endpoint**
- D. A VPN tunnel to each node  
  _Why not:_ VPNs to nodes don't reach the control plane this way.

**Why:** GKE recommends using only the DNS-based endpoint, which provides a unique, stable DNS name for the control plane with a flexible, policy-based security layer.

Docs: [About network isolation in GKE](https://docs.cloud.google.com/kubernetes-engine/docs/concepts/network-isolation)

## gcp-pcne-234 · 2.4k · scenario · easy
Applications in a busy GKE cluster see slow DNS lookups. Which add-on reduces DNS latency by caching on each node?

- A. Dataplane V2  
  _Why not:_ Dataplane V2 handles packet processing.
- B. Cloud NAT gateway  
  _Why not:_ Cloud NAT handles egress.
- **C. NodeLocal DNSCache**
- D. Cloud CDN cache  
  _Why not:_ Cloud CDN caches web content.

**Why:** NodeLocal DNSCache runs a DNS cache on each node, reducing lookup latency.

Docs: [Set up NodeLocal DNSCache](https://docs.cloud.google.com/kubernetes-engine/docs/how-to/nodelocal-dns-cache)

## gcp-pcne-235 · 2.4k · concept · medium
What changes when Cloud DNS is used as the DNS provider for a GKE cluster?

- A. Services can no longer be resolved at all  
  _Why not:_ Services still resolve.
- **B. Cloud DNS manages the Service DNS records**
- C. Every Pod gets a public DNS name by default  
  _Why not:_ Records are cluster-scoped by default.
- D. kube-dns must still run on every node  
  _Why not:_ Cloud DNS replaces the in-cluster provider.

**Why:** With Cloud DNS for GKE, Cloud DNS manages records for Kubernetes Services; by default they're accessible only within the cluster.

Docs: [Use Cloud DNS for GKE](https://docs.cloud.google.com/kubernetes-engine/docs/how-to/cloud-dns)

## gcp-pcne-236 · 2.4a · concept · easy
In an IPv4 VPC-native GKE cluster, how do Pods get IP addresses that are routable in the VPC?

- **A. From alias IP address ranges on the subnet**
- B. From custom static routes per node  
  _Why not:_ That describes routes-based clusters.
- C. From public IPs assigned by Cloud NAT  
  _Why not:_ Cloud NAT doesn't assign Pod IPs.
- D. From the on-premises DHCP server  
  _Why not:_ On-premises DHCP isn't involved.

**Why:** VPC-native clusters use alias IP address ranges for Pods. Clusters that use custom static routes are called routes-based clusters.

Docs: [VPC-native clusters](https://docs.cloud.google.com/kubernetes-engine/docs/concepts/alias-ips)

## gcp-pcne-237 · 2.4f · concept · easy
How does GKE Dataplane V2 process packets?

- A. With iptables rules on each node  
  _Why not:_ Dataplane V2 replaces iptables processing.
- **B. With eBPF programs in the kernel**
- C. With a separate VM appliance per cluster  
  _Why not:_ No appliance VM is used.
- D. With Cloud Router BGP sessions  
  _Why not:_ BGP isn't packet processing.

**Why:** GKE Dataplane V2 is implemented with eBPF, so packets are processed in the kernel using Kubernetes-aware programs rather than iptables.

Docs: [GKE Dataplane V2](https://docs.cloud.google.com/kubernetes-engine/docs/concepts/dataplane-v2)

## gcp-pcne-238 · 2.4a · scenario · medium
A team wants Pod IPs reachable directly from peered VPCs and on-premises, without per-node static routes. Which cluster type should it create?

- A. A routes-based cluster  
  _Why not:_ Routes-based clusters rely on custom static routes.
- B. A cluster in an auto mode VPC only  
  _Why not:_ VPC mode doesn't make clusters VPC-native.
- **C. A VPC-native cluster**
- D. A cluster with no Pod range  
  _Why not:_ Pods always need addresses.

**Why:** VPC-native clusters use alias IPs, so Pod ranges are native to the VPC and can be reached across connected networks without custom static routes per node.

Docs: [VPC-native clusters](https://docs.cloud.google.com/kubernetes-engine/docs/concepts/alias-ips)

## gcp-pcne-239 · 2.5j · concept · easy
What does the Cloud NGFW Essentials tier provide?

- A. URL filtering and intrusion prevention  
  _Why not:_ Those are Enterprise features.
- B. FQDN objects and threat intelligence  
  _Why not:_ Those are Standard features.
- C. Advanced malware sandboxing for files  
  _Why not:_ That's an Enterprise feature.
- **D. IP, port, and protocol rules, at no cost**

**Why:** Essentials is the foundational tier, with rules based on standard attributes such as IP ranges, ports, and protocols, offered at no cost.

Docs: [Cloud NGFW overview](https://docs.cloud.google.com/firewall/docs/about-firewalls)

## gcp-pcne-240 · 2.5j · scenario · medium
A team needs firewall rules that allow egress only to specific domain names and block known-malicious IPs from threat intelligence, without Layer 7 inspection. Which tier fits?

- **A. Cloud NGFW Standard**
- B. Cloud NGFW Essentials  
  _Why not:_ Essentials lacks FQDN objects and threat intelligence.
- C. Cloud NGFW Enterprise  
  _Why not:_ Enterprise works but adds Layer 7 features that aren't needed.
- D. No firewall tier supports this  
  _Why not:_ Standard supports this.

**Why:** Cloud NGFW Standard extends Essentials with FQDN objects and threat intelligence. Enterprise adds Layer 7 capabilities.

Docs: [Cloud NGFW overview](https://docs.cloud.google.com/firewall/docs/about-firewalls)

## gcp-pcne-241 · 2.5e · scenario · medium
Security requires URL filtering and intrusion detection and prevention for traffic between VMs. Which Cloud NGFW tier is needed?

- A. Essentials  
  _Why not:_ Essentials has basic rules only.
- B. Standard  
  _Why not:_ Standard lacks Layer 7 inspection.
- **C. Enterprise**
- D. None, because VPC firewall rules do this  
  _Why not:_ VPC firewall rules don't inspect Layer 7.

**Why:** Cloud NGFW Enterprise provides Layer 7 capabilities, including URL filtering, advanced malware sandboxing, and intrusion detection and prevention.

Docs: [Cloud NGFW overview](https://docs.cloud.google.com/firewall/docs/about-firewalls)

## gcp-pcne-242 · 2.5j · concept · medium
Why does Cloud NGFW offer separate Essentials, Standard, and Enterprise tiers?

- A. To limit each project to only one firewall rule  
  _Why not:_ Tiers don't limit rule counts this way.
- B. To force every customer to pay for Layer 7 inspection  
  _Why not:_ Essentials is offered at no cost.
- C. To make firewall rules apply only on weekends  
  _Why not:_ Tiers aren't time-based.
- **D. To control which capabilities, and costs, are used**

**Why:** The tier system gives granular control over security spending, so teams pay only for the capabilities they need.

Docs: [Cloud NGFW overview](https://docs.cloud.google.com/firewall/docs/about-firewalls)

## gcp-pcne-243 · 3.1a · scenario · medium
Internal HTTP services run in several regions, and internal clients should reach the closest healthy backend through one internal load balancer. Which mode fits?

- A. A regional external Application Load Balancer  
  _Why not:_ External load balancers serve internet clients.
- **B. A cross-region internal Application Load Balancer**
- C. An external passthrough Network Load Balancer  
  _Why not:_ Passthrough NLBs don't do HTTP routing across regions.
- D. A classic proxy Network Load Balancer  
  _Why not:_ Proxy NLBs are for TCP, not HTTP routing.

**Why:** The cross-region internal Application Load Balancer is a multi-region, Envoy-based load balancer that directs traffic to the closest backend across globally distributed backend services.

Docs: [Internal Application Load Balancer overview](https://docs.cloud.google.com/load-balancing/docs/l7-internal)

## gcp-pcne-244 · 3.1a · scenario · medium
A non-HTTP TCP service needs global external load balancing with TLS offloaded at the load balancer. Which load balancer fits?

- A. A global external Application Load Balancer  
  _Why not:_ Application Load Balancers are for HTTP(S).
- B. An internal passthrough Network Load Balancer  
  _Why not:_ Internal passthrough NLBs are internal and don't offload TLS.
- C. A regional internal Application Load Balancer  
  _Why not:_ Internal ALBs are internal and for HTTP.
- **D. A global external proxy Network Load Balancer**

**Why:** Proxy Network Load Balancers handle TCP traffic, with or without SSL, and the global external proxy NLB can offload TLS at the load balancing layer.

Docs: [Proxy Network Load Balancer overview](https://docs.cloud.google.com/load-balancing/docs/proxy-network-load-balancer)

## gcp-pcne-245 · 3.1b · scenario · easy
A Cloud Run service needs a dedicated frontend IP, Cloud Armor, and Cloud CDN through an Application Load Balancer. What backend should the engineer use?

- **A. A serverless NEG for the Cloud Run service**
- B. A zonal managed instance group of VMs  
  _Why not:_ Instance groups hold VMs, not Cloud Run.
- C. A hybrid connectivity NEG to on-premises  
  _Why not:_ Hybrid NEGs point to on-premises endpoints.
- D. An internet NEG pointing to the run.app URL  
  _Why not:_ Serverless NEGs are the supported way for Cloud Run.

**Why:** A serverless NEG connects serverless workloads, such as Cloud Run, to Application Load Balancers, enabling features such as a dedicated IP, Cloud CDN, and Cloud Armor.

Docs: [Serverless network endpoint groups overview](https://docs.cloud.google.com/load-balancing/docs/negs/serverless-neg-concepts)

## gcp-pcne-246 · 3.1c · scenario · medium
A backend service has two instance groups of different sizes, and traffic should be spread by requests per second each can handle. What should be configured per backend?

- A. A Cloud DNS weighted record for each group  
  _Why not:_ DNS doesn't set backend capacity.
- B. A longer health check interval on the group  
  _Why not:_ Health check timing doesn't distribute load.
- C. A separate subnet for each instance group  
  _Why not:_ Subnets don't set capacity.
- **D. A balancing mode with target capacity (RATE)**

**Why:** Each backend in a backend service has a balancing mode, such as rate-based, that determines how the load balancer distributes traffic.

Docs: [Backend services overview](https://docs.cloud.google.com/load-balancing/docs/backend-service)

## gcp-pcne-247 · 3.1c · scenario · easy
A legacy web app keeps session state in memory, so each user's requests must keep going to the same backend. What should be set on the backend service?

- **A. Session affinity**
- B. A larger MTU  
  _Why not:_ MTU doesn't control routing.
- C. Cloud NAT  
  _Why not:_ NAT handles egress.
- D. A shorter TTL on DNS  
  _Why not:_ DNS TTL doesn't pin backends.

**Why:** Session affinity on the backend service sends a client's requests to the same backend when possible.

Docs: [Backend services overview](https://docs.cloud.google.com/load-balancing/docs/backend-service)

## gcp-pcne-248 · 3.1b · scenario · medium
A MIG behind an external Application Load Balancer should add VMs when backends approach their configured serving capacity. Which autoscaling signal fits?

- A. Disk size on each VM  
  _Why not:_ Disk size isn't a scaling signal here.
- **B. LB serving capacity**
- C. Number of firewall rules  
  _Why not:_ Firewall rules aren't a signal.
- D. Cloud Billing spend  
  _Why not:_ Spend isn't an autoscaling signal.

**Why:** A MIG can autoscale based on the serving capacity of an external or internal Application Load Balancer, adding VMs as it nears capacity.

Docs: [Scaling based on load balancing serving capacity](https://docs.cloud.google.com/compute/docs/autoscaler/scaling-load-balancing)

## gcp-pcne-249 · 3.1e · scenario · easy
Clients call `/v2/orders`, but the backend still expects `/orders`. The team wants the load balancer to change the path before forwarding. What should it configure?

- A. A Cloud DNS CNAME record  
  _Why not:_ DNS can't rewrite paths.
- B. A new subnet for the backend  
  _Why not:_ Subnets don't change paths.
- **C. A URL rewrite in the route action**
- D. A firewall rule on port 80  
  _Why not:_ Firewall rules don't rewrite requests.

**Why:** Application Load Balancer route actions include URL rewrites, which change the path or host before the request reaches the backend.

Docs: [Traffic management overview for internal Application Load Balancers](https://docs.cloud.google.com/load-balancing/docs/l7-internal/traffic-management)

## gcp-pcne-250 · 3.1c · concept · easy
What do health checks do for load balancer backends?

- A. Encrypt traffic between clients and backends  
  _Why not:_ Encryption is separate.
- **B. Decide which backends can receive traffic**
- C. Assign internal IP addresses to backend VMs  
  _Why not:_ IP assignment is separate.
- D. Cache static content at Google's edge  
  _Why not:_ Caching is Cloud CDN.

**Why:** Health checks probe backends so the load balancer sends traffic only to healthy ones.

Docs: [Health checks overview](https://docs.cloud.google.com/load-balancing/docs/health-check-concepts)

## gcp-pcne-251 · 3.1a · scenario · easy
A team plans to put a proxy Network Load Balancer in front of a public HTTPS website. What does Google recommend instead?

- A. A Cloud NAT gateway for the website  
  _Why not:_ NAT isn't a load balancer.
- B. An internal passthrough Network Load Balancer  
  _Why not:_ That's internal and Layer 4.
- C. A VPC Network Peering connection to clients  
  _Why not:_ Peering isn't load balancing.
- **D. An Application Load Balancer, built for HTTP(S)**

**Why:** Proxy Network Load Balancers are intended for TCP traffic. For HTTP(S) traffic, Google recommends an Application Load Balancer.

Docs: [Proxy Network Load Balancer overview](https://docs.cloud.google.com/load-balancing/docs/proxy-network-load-balancer)

## gcp-pcne-252 · 3.1a · scenario · hard
Internal clients send UDP traffic to a pool of VMs in one region, and the VMs must see the original client IP addresses. Which load balancer fits?

- A. A cross-region internal Application Load Balancer  
  _Why not:_ Application Load Balancers handle HTTP, not UDP.
- B. A global external proxy Network Load Balancer  
  _Why not:_ External proxy NLBs serve internet clients over TCP.
- **C. An internal passthrough Network Load Balancer**
- D. A global external Application Load Balancer  
  _Why not:_ External ALBs serve HTTP from the internet.

**Why:** An internal passthrough Network Load Balancer handles internal TCP and UDP traffic and passes packets through, so backends see the original client IP.

Docs: [Choose a load balancer](https://docs.cloud.google.com/load-balancing/docs/choosing-load-balancer)
