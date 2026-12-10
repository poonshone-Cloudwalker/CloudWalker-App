# PCNE batch 3 (Armor, CDN, DNS, egress, mirroring, gcp-pcne-253..272)

All drafts (`origin: generated-practice`, `reviewStatus: draft`). Bold = correct answer.

## gcp-pcne-253 · 3.2a · scenario · easy
A team wrote a new Cloud Armor rule but worries it might block legitimate users. How can it see the rule's effect without enforcing it?

- **A. Preview the rule and review results in Monitoring**
- B. Apply the rule in production and wait for complaints  
  _Why not:_ That risks blocking real users.
- C. Delete every other rule in the policy first  
  _Why not:_ Deleting rules weakens protection.
- D. Attach the rule to a Cloud DNS managed zone  
  _Why not:_ Cloud Armor rules don't attach to DNS zones.

**Why:** Preview mode records what a rule would do without enforcing it, with actions noted in Cloud Monitoring.

Docs: [Security policy overview](https://docs.cloud.google.com/armor/docs/security-policy-overview)

## gcp-pcne-254 · 3.2a · concept · medium
How many Cloud Armor security policies of each kind can a single backend service have at the same time?

- A. Any number of backend security policies  
  _Why not:_ It can't have two backend policies.
- B. Only one policy of any kind in total  
  _Why not:_ It can have one of each kind.
- **C. One edge security policy and one backend security policy**
- D. Two edge security policies and no backend policy  
  _Why not:_ It can't have two edge policies.

**Why:** A backend service can have one backend security policy and one edge security policy at the same time, but not two of the same kind.

Docs: [Security policy overview](https://docs.cloud.google.com/armor/docs/security-policy-overview)

## gcp-pcne-255 · 3.3a · concept · easy
In Cloud CDN, what are origin servers?

- A. The DNS servers that resolve the site's name  
  _Why not:_ DNS servers resolve names.
- B. The edge caches that are closest to users  
  _Why not:_ Edge caches store copies, not originals.
- **C. The backends the cached content comes from**
- D. The clients that request the content  
  _Why not:_ Clients request content.

**Why:** Cloud CDN caches content sourced from backends, which are also called origin servers.

Docs: [Cloud CDN overview](https://docs.cloud.google.com/cdn/docs/overview)

## gcp-pcne-256 · 3.3b · scenario · medium
Content lives on servers outside Google Cloud, and the team wants Cloud CDN to cache it behind an external Application Load Balancer. Which backend type is used?

- A. A zonal managed instance group  
  _Why not:_ Instance groups are inside Google Cloud.
- B. A serverless NEG for Cloud Run  
  _Why not:_ Serverless NEGs point to serverless services.
- **C. An internet NEG for the endpoint**
- D. A Cloud Storage backend bucket  
  _Why not:_ Backend buckets are Cloud Storage.

**Why:** An external backend, sometimes called a custom origin, outside Google Cloud is configured with an internet NEG.

Docs: [Set up an external backend with an internet NEG](https://docs.cloud.google.com/cdn/docs/setting-up-cdn-with-external-origin)

## gcp-pcne-257 · 3.3c · scenario · easy
A wrong product image under `/images/promo/` was cached by Cloud CDN. The team needs edge caches to stop serving it. What should it do?

- A. Delete the load balancer  
  _Why not:_ Deleting the load balancer causes an outage.
- **B. Invalidate the cached content matching that path**
- C. Change the domain name  
  _Why not:_ Renaming the domain is unnecessary.
- D. Wait for every client to clear its browser cache  
  _Why not:_ Browser caches don't affect edge caches.

**Why:** Cloud CDN cache invalidation removes cached responses that match matchers such as a URL path.

Docs: [Invalidate cached content](https://docs.cloud.google.com/cdn/docs/invalidating-cached-content)

## gcp-pcne-258 · 3.3a · scenario · medium
A backend serves personalized account pages and API responses. An engineer wants to set FORCE_CACHE_ALL to raise the hit rate. Why is this risky?

- A. Because FORCE_CACHE_ALL turns off HTTPS on the frontend  
  _Why not:_ It doesn't affect HTTPS.
- B. Because FORCE_CACHE_ALL caches only image files  
  _Why not:_ It caches all successful responses.
- **C. Because it ignores directives and may cache per-user data**
- D. Because FORCE_CACHE_ALL needs a separate CDN product  
  _Why not:_ It's a Cloud CDN setting.

**Why:** FORCE_CACHE_ALL caches successful responses unconditionally, overriding origin directives, so it may not suit private, per-user content.

Docs: [Caching overview](https://docs.cloud.google.com/cdn/docs/caching)

## gcp-pcne-259 · 3.3a · concept · medium
With the USE_ORIGIN_HEADERS cache mode, which responses does Cloud CDN cache?

- A. Every response, including error responses  
  _Why not:_ It doesn't cache everything.
- B. Only responses larger than 10 MB in size  
  _Why not:_ Size isn't the criterion.
- **C. Responses whose origin sets valid directives**
- D. No responses at all, in any situation  
  _Why not:_ It caches when directives allow.

**Why:** USE_ORIGIN_HEADERS requires successful origin responses to set valid cache directives and caching headers; others are forwarded from the origin.

Docs: [Caching overview](https://docs.cloud.google.com/cdn/docs/caching)

## gcp-pcne-260 · 3.3a · concept · hard
A team enables private bucket access for a Cloud Storage origin and wants Cloud CDN to cache its private content. Which cache mode is required?

- A. USE_ORIGIN_HEADERS  
  _Why not:_ That relies on origin headers.
- B. CACHE_ALL_STATIC  
  _Why not:_ That isn't the required mode here.
- C. Caching must be disabled  
  _Why not:_ Caching is supported with the right mode.
- **D. FORCE_CACHE_ALL**

**Why:** When private bucket access is enabled, you must set the FORCE_CACHE_ALL cache mode to cache private content from that bucket.

Docs: [Caching overview](https://docs.cloud.google.com/cdn/docs/caching)

## gcp-pcne-261 · 3.4c · scenario · medium
A public API runs in Europe and North America, and users should resolve the endpoint nearest to them. Which Cloud DNS routing policy fits?

- **A. A geolocation routing policy**
- B. A single A record with a long TTL  
  _Why not:_ One record can't steer by location.
- C. A DNS peering zone  
  _Why not:_ Peering zones share private resolution.
- D. A response policy  
  _Why not:_ Response policies override answers inside VPCs.

**Why:** Geolocation routing policies return different answers based on where queries come from, steering users to nearby endpoints.

Docs: [DNS routing policies and health checks](https://docs.cloud.google.com/dns/docs/routing-policies-overview)

## gcp-pcne-262 · 3.4c · scenario · medium
During a migration, a team wants about 10% of DNS answers to point to a new endpoint and 90% to the old one. Which routing policy fits?

- A. Geolocation routing  
  _Why not:_ Geolocation routes by location.
- **B. Weighted round robin**
- C. A forwarding zone  
  _Why not:_ Forwarding sends queries elsewhere.
- D. DNSSEC zone signing  
  _Why not:_ DNSSEC signs records.

**Why:** A WRR routing policy assigns weights to record sets so answers are distributed according to those weights.

Docs: [DNS routing policies and health checks](https://docs.cloud.google.com/dns/docs/routing-policies-overview)

## gcp-pcne-263 · 3.4c · concept · medium
A team wants to weight traffic within each region using WRR and also route by geolocation in the same policy. What should it know?

- **A. Combining WRR and geolocation routing policies isn't supported**
- B. WRR and geolocation are always combined by default  
  _Why not:_ They aren't combined.
- C. Geolocation policies can only be used with DNSSEC  
  _Why not:_ DNSSEC isn't required.
- D. WRR works only for private zones  
  _Why not:_ WRR isn't limited to private zones.

**Why:** Cloud DNS doesn't support combining WRR and geolocation routing policies.

Docs: [DNS routing policies and health checks](https://docs.cloud.google.com/dns/docs/routing-policies-overview)

## gcp-pcne-264 · 3.4d · concept · easy
What does enabling DNSSEC on a public zone protect against?

- A. Slow page loads for users  
  _Why not:_ It doesn't improve speed.
- B. High egress costs from DNS  
  _Why not:_ It doesn't reduce costs.
- **C. Spoofed or tampered responses**
- D. Firewall rule misconfigurations  
  _Why not:_ It doesn't check firewalls.

**Why:** DNSSEC signs DNS records so resolvers can verify responses, protecting against spoofing and tampering.

Docs: [DNS Security Extensions (DNSSEC) overview](https://docs.cloud.google.com/dns/docs/dnssec)

## gcp-pcne-265 · 3.4g · scenario · medium
In a Shared VPC, each service project team wants to own and manage its private DNS zone while the zone is still bound to the host project's network. What should be used?

- A. A public zone in each service project  
  _Why not:_ Public zones expose records publicly.
- B. A single zone owned only by the host project  
  _Why not:_ That removes service-team ownership.
- C. Hosts files maintained on every VM  
  _Why not:_ Hosts files don't scale.
- **D. A zone with cross-project binding**

**Why:** Cross-project binding lets a zone created in one project be bound to a VPC network in another project, such as a Shared VPC host network.

Docs: [Create a zone with cross-project binding](https://docs.cloud.google.com/dns/docs/zones/cross-project-binding)

## gcp-pcne-266 · 3.4b · scenario · medium
After updating the domain's name servers at the registrar to Cloud DNS, some users still reach the old DNS provider. What explains this?

- A. Cloud DNS has rejected the new zone  
  _Why not:_ The zone isn't rejected.
- **B. The registrar's old NS TTL hasn't expired**
- C. DNSSEC was turned on by default  
  _Why not:_ DNSSEC isn't the cause.
- D. The zone needs to be made private  
  _Why not:_ Public domains use public zones.

**Why:** The TTL set by the registrar tells you how long to wait before the new name servers are used; until then, resolvers may use cached old records.

Docs: [Migrate to Cloud DNS](https://docs.cloud.google.com/dns/docs/migrating)

## gcp-pcne-267 · 3.4e · concept · easy
What does a Cloud DNS forwarding zone do?

- A. Stores DNS records for public websites  
  _Why not:_ That's a public zone.
- B. Signs every record with DNSSEC keys  
  _Why not:_ DNSSEC is separate.
- **C. Sends its queries to target name servers**
- D. Caches web content at Google's edge  
  _Why not:_ That's Cloud CDN.

**Why:** A forwarding zone is a special private zone with forwarding targets instead of records, used for outbound DNS forwarding.

Docs: [DNS zones overview](https://docs.cloud.google.com/dns/docs/zones/zones-overview)

## gcp-pcne-268 · 3.4f · concept · easy
Who can resolve records in a Cloud DNS private zone?

- A. Anyone on the internet who queries it  
  _Why not:_ That's a public zone.
- B. Only users holding the Owner role  
  _Why not:_ Resolution doesn't depend on IAM roles.
- C. Only clients in the same compute zone  
  _Why not:_ Compute zones aren't the scope.
- **D. Only clients in authorized VPC networks**

**Why:** Private zones are visible only to the VPC networks you authorize.

Docs: [DNS zones overview](https://docs.cloud.google.com/dns/docs/zones/zones-overview)

## gcp-pcne-269 · 3.4a · scenario · easy
An engineer needs to add an A record for `api.example.com` in a Cloud DNS managed zone named `example-zone`. Which command fits?

- **A. gcloud dns record-sets create api.example.com. --zone=example-zone --type=A --rrdatas=IP**
- B. gcloud compute addresses create api --region=us-central1 --addresses=203.0.113.10  
  _Why not:_ That reserves an IP address.
- C. gcloud dns managed-zones delete example-zone --quiet --project=dns-prod  
  _Why not:_ That deletes the zone.
- D. gcloud compute routes create api --destination-range=203.0.113.10/32 --network=default  
  _Why not:_ That creates a route.

**Why:** `gcloud dns record-sets create` adds a record set, such as an A record, to a managed zone.

Docs: [DNS zones overview](https://docs.cloud.google.com/dns/docs/zones/zones-overview)

## gcp-pcne-270 · 3.5b · concept · medium
What can be changed about a Cloud NAT gateway's port allocation method after creation?

- A. Nothing; the method is fixed forever  
  _Why not:_ It can be changed.
- **B. Switch between static and dynamic**
- C. Only by deleting the whole VPC  
  _Why not:_ The VPC isn't deleted.
- D. It changes automatically each hour  
  _Why not:_ It doesn't change on its own.

**Why:** You choose static or dynamic port allocation when creating a Cloud NAT gateway, and you can change the method afterward.

Docs: [IP addresses and ports](https://docs.cloud.google.com/nat/docs/ports-and-addresses)

## gcp-pcne-271 · 3.5a · scenario · easy
A team doesn't need fixed egress IPs and wants Cloud NAT to add or remove external IPs as the number of VMs and ports changes. Which option fits?

- A. Manual NAT IP address assignment  
  _Why not:_ Manual assignment uses fixed, reserved IPs.
- B. A static route to the internet gateway  
  _Why not:_ A route alone doesn't translate addresses.
- C. An external IP address on every VM  
  _Why not:_ That bypasses NAT.
- **D. Automatic NAT IP address allocation**

**Why:** With automatic allocation, Public NAT adds regional external IPs based on the tier, the number of VMs, and ports per VM, and removes them when no longer needed.

Docs: [IP addresses and ports](https://docs.cloud.google.com/nat/docs/ports-and-addresses)

## gcp-pcne-272 · 3.6e · scenario · medium
Packet Mirroring sends too much traffic to an IDS collector. The team cares only about TCP traffic to a database subnet. What should it configure?

- **A. Mirroring filters by protocol and range**
- B. A larger collector VM, and nothing else  
  _Why not:_ Bigger collectors don't reduce mirrored volume.
- C. Cloud CDN in front of the collector  
  _Why not:_ CDN isn't involved.
- D. A DNS forwarding zone for the subnet  
  _Why not:_ DNS doesn't affect mirroring.

**Why:** Packet Mirroring filters can narrow mirrored traffic, such as by protocol and IP range, reducing bandwidth used by mirrored instances.

Docs: [Packet Mirroring](https://docs.cloud.google.com/vpc/docs/packet-mirroring)
