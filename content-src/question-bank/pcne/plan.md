# PCNE (Google Cloud Professional Cloud Network Engineer): plan for 100 new questions

## Source (re-read 2026-12-02)

- **Exam guide:** the official PDF, https://services.google.com/fh/files/misc/042426_professional_cloud_network_engineer_exam_guide_english.pdf
- **Certification page:** https://cloud.google.com/learn/certification/cloud-network-engineer
- **Exam facts from the certification page:**
  - 2 hours, 50–60 multiple-choice questions.
  - $200 (plus tax where applicable); English and Japanese.
  - Valid for 2 years; 3+ years of industry experience recommended, including 1+ year on Google Cloud.
- **Sections and weights in the current guide:**
  1. Designing and planning a Google Cloud VPC network (~21%)
  2. Implementing a VPC network (~20%)
  3. Configuring managed network services (~16%)
  4. Hybrid and multicloud interconnectivity (~16%)
  5. Managing, monitoring, and troubleshooting network operations (~14%)
  6. Configuring, implementing, and managing a cloud network security solution (~13%)

## Structure mismatch, and how it's handled

The app has 5 domains (26 / 22 / 21 / 18 / 13). The guide's Section 6 (security) corresponds to subsections that the app files under its Domains 2 and 3: 2.5 Cloud NGFW, 3.2 Cloud Armor, 3.5 Internet egress and 3.6 Packet inspection.

This is the same situation as ACE, so the same choices apply: count against the official weights, keep the app's labels (no new label is needed here), and lean the mix on the gaps. Existing questions aren't changed. The app's PCNE `domain_weights` still hold the old values; updating them is a separate change, made only with your approval.

| Official section | App subsections it maps to | Existing | Target (300) | New |
|---|---|---|---|---|
| 1 Design (21%) | Domain 1: 1.1–1.4 | 52 | 63 | **+11** |
| 2 Implement VPC (20%) | 2.1–2.4 | 34 | 60 | **+26** |
| 3 Managed services (16%) | 3.1 Load balancing, 3.3 Cloud CDN, 3.4 Cloud DNS | 23 | 48 | **+25** |
| 4 Hybrid (16%) | Domain 4: 4.1–4.4 | 36 | 48 | **+12** |
| 5 Operations (14%) | Domain 5: 5.1–5.3 | 26 | 42 | **+16** |
| 6 Security (13%) | 2.5 NGFW, 3.2 Cloud Armor, 3.5 Internet egress, 3.6 Packet inspection | 29 | 39 | **+10** |
| **Total** | | **200** | **300** | **100** |

App domain totals after this: 63 / 75 / 72 / 48 / 42.

## Per subsection (new or thin guide bullets first)

| App label | Guide bullets prioritized | New |
|---|---|---|
| 1.1 Design overall network architecture | Network Service Tiers, IAM for load balancer and Shared VPC work, managed-service connectivity (PSA, PSC, Serverless VPC Access), quotas | 3 |
| 1.2 Design VPC networks | IPAM (IPv6, BYOIP, PUPI, Private NAT), MTU sizing, network virtual appliance insertion | 3 |
| 1.3 Design resilient hybrid and multicloud connectivity | Direct Peering vs Verified Peering Provider, MACsec, hybrid MTU, private access to Google APIs from on-premises | 3 |
| 1.4 Design IP addressing for GKE | Pod and Service ranges, IPv6, public or private endpoints | 2 |
| 2.1 Configure VPCs | private services access, Shared VPC permissions, VPC Service Controls perimeters, private pools | 8 |
| 2.2 Configure VPC routing | global vs regional dynamic routing, tags and priority, internal load balancer as next hop, custom route import/export, policy-based routes | 7 |
| 2.3 Network Connectivity Center | spoke types, star vs mesh, IP range filters, PSC propagation, monitoring | 5 |
| 2.4 GKE networking | DNS-based control plane endpoint, Dataplane V2, IP masquerade, additional Pod ranges, NodeLocal DNSCache | 6 |
| 2.5 Cloud NGFW (Section 6) | Essentials, Standard and Enterprise tiers, migration from VPC rules, hierarchical policy effects, secure-tag micro-segmentation, layer 7 inspection | 5 |
| 3.1 Load balancing | choosing a load balancer, NEGs, balancing mode and capacity, session affinity, Gateway controller, traffic mirroring, URL rewrites | 10 |
| 3.2 Cloud Armor (Section 6) | bot management, Adaptive Protection | 2 |
| 3.3 Cloud CDN | supported origins, internet NEGs and third-party storage, cache invalidation | 6 |
| 3.4 Cloud DNS | migration, geolocation and failover routing policies, DNSSEC, server policies, split-horizon, cross-project binding, DNS peering, ExternalDNS for GKE | 9 |
| 3.5 Internet egress (Section 6) | Cloud NAT static vs dynamic port allocation, Secure Web Proxy | 2 |
| 3.6 Packet inspection (Section 6) | out-of-band Network Security Integration and Packet Mirroring | 1 |
| 4.1 Cloud Interconnect | Partner L2 vs L3, Cross-Cloud Interconnect VLANs, 99.9% vs 99.99% topologies, HA VPN over Interconnect | 4 |
| 4.2 Site-to-site IPsec VPN | HA VPN to other VPCs, Classic VPN route-based vs policy-based | 3 |
| 4.3 Cloud Router | BGP MED, BFD, custom-learned routes, standard vs legacy best path selection | 3 |
| 4.4 NCC hybrid networking | router appliances, site-to-site data transfer | 2 |
| 5.1 Logging and monitoring | logs and metrics for VPN, Cloud Router, NAT, Interconnect and VLAN attachments, Cloud Armor | 5 |
| 5.2 Maintain and troubleshoot connectivity | draining traffic, VPN and Interconnect issues, BGP peering issues, Packet Mirroring | 5 |
| 5.3 Network Intelligence Center | Network Topology, Connectivity Tests, Performance Dashboard, Firewall Insights, Network Analyzer, Flow Analyzer | 6 |
| **Total** | | **100** |

**Exception to "at least 3 per subsection":** in the Section 6 areas, 3.2 / 3.5 / 3.6 get 1–2 each because the bank already holds 19 questions there. Section 1.4 gets 2 because the bank holds 10 GKE design questions.

## Mix (same rule as ACE and PCA: lean on the gaps)

The existing 200 are 195 scenario / 5 concept and 195 hard / 5 medium.

- **New questions:** 40 concept / 60 scenario; 40 easy / 55 medium / 5 hard.
- **Exam at 300:** 45 concept (15%), and 40 / 60 / 200 easy / medium / hard (13 / 20 / 67).
- **Correct answers:** new A24 B24 C27 D25, so the exam ends at 75 per position.

## docLinks

Confirmed official Google Cloud pages only, each fetched before use.

## Pack and batches

- **New pack:** `content-packs/gcp-pcne-practice.json`, packId `gcp-pcne-practice`.
- **New ids:** `gcp-pcne-201` to `gcp-pcne-300`.
- **Every new item:** `origin: "generated-practice"`, `reviewStatus: "draft"`.
- **Batch 1 (26):** 1.1–1.4 (11) + 2.1 (8) + 2.2 (7).
- **Batch 2 (26):** 2.3 (5) + 2.4 (6) + 2.5 (5) + 3.1 (10).
- **Batch 3 (20):** 3.2–3.6.
- **Batch 4 (28):** Domain 4 (12) + Domain 5 (16).
