# SY0-701 batch 2 (Domain 3 and 4.1-4.4, comptia-secplus-235..265)

All drafts (`origin: generated-practice`, `reviewStatus: draft`). Bold = correct answer.

## comptia-secplus-235 · 3.1 · concept · hard
A company moves a database to a platform-as-a-service (PaaS) offering. Who is typically responsible for patching the database engine and its operating system?

- A. The customer, exactly as it was on premises.  
  _Why not:_ On premises the customer patches everything, but PaaS shifts that layer to the provider.
- **B. The provider, while the customer still secures its data, accounts, and access settings.**
- C. Neither, because PaaS databases never need patching.  
  _Why not:_ All software needs patching; PaaS changes who does it.
- D. The customer's internet service provider, through its network contract.  
  _Why not:_ An ISP has no role in patching the platform.

**Why:** In PaaS, the provider manages the underlying platform, including the operating system and database engine. The customer remains responsible for its data, identities, and how the service is configured.

Docs: [Security+ Certification V7 (Retiring Version)](https://www.comptia.org/en-us/certifications/security/v7/)

## comptia-secplus-236 · 3.1 · scenario · medium
A code review finds a cloud database password written in plain text inside the infrastructure-as-code templates in the team's Git repository. What is the main risk, and the right fix?

- **A. Anyone with repository access can read it; reference the secret from a secrets manager instead.**
- B. The templates will deploy more slowly; split them into smaller files.  
  _Why not:_ Speed isn't the problem.
- C. The password may be too long for the template engine; shorten it to eight characters.  
  _Why not:_ Shortening the password weakens it.
- D. Git will reject the commit; store the templates on a shared drive instead.  
  _Why not:_ Git accepts the commit, and a shared drive doesn't fix the exposure.

**Why:** Secrets in IaC templates are exposed to everyone with repository access and stay in version history. Templates should reference secrets held in a secrets manager or vault.

Docs: [Security+ Certification V7 (Retiring Version)](https://www.comptia.org/en-us/certifications/security/v7/)

## comptia-secplus-237 · 3.1 · concept · hard
Why do industrial control systems and SCADA environments usually prioritize availability and safety over confidentiality?

- A. Because ICS data is always public, so confidentiality has little value there.  
  _Why not:_ ICS data can still be sensitive.
- B. Because ICS devices can never be connected to any kind of network at all.  
  _Why not:_ Many are networked; that's why they need protection.
- **C. Because downtime can halt physical processes and endanger people's safety.**
- D. Because regulators forbid encrypting any traffic on industrial networks.  
  _Why not:_ There's no such blanket rule.

**Why:** ICS and SCADA systems control physical processes such as power, water, and manufacturing. Outages or unsafe behavior have physical and safety consequences, so availability and safety come first, which also makes patching and scanning harder.

Docs: [Security+ Certification V7 (Retiring Version)](https://www.comptia.org/en-us/certifications/security/v7/)

## comptia-secplus-238 · 3.1 · concept · medium
What is a key security trade-off of a centralized architecture compared with a decentralized one?

- A. Centralized designs remove every single point of failure from the system.  
  _Why not:_ Centralization tends to create a single point of failure.
- **B. Centralized designs ease consistent control but create a single point of failure.**
- C. Decentralized designs make policies much easier to apply in a consistent way.  
  _Why not:_ Consistency is harder when control is spread out.
- D. Decentralized designs need no logging or monitoring of any kind at all.  
  _Why not:_ Every architecture needs monitoring.

**Why:** Centralization simplifies consistent management, monitoring, and policy, but concentrates risk in one place. Decentralization spreads risk but makes consistent control harder.

Docs: [Security+ Certification V7 (Retiring Version)](https://www.comptia.org/en-us/certifications/security/v7/)

## comptia-secplus-239 · 3.2 · scenario · medium
A company hosts a public website that must be reachable from the internet, plus an internal HR database that must never be. Where should the web server be placed?

- A. On the internal network, next to the HR database.  
  _Why not:_ A compromised web server there could reach the database.
- B. On the same VLAN as employee workstations.  
  _Why not:_ Workstations shouldn't share a segment with public services.
- C. Directly on the internet, with no firewall in front of it.  
  _Why not:_ An unprotected server is easily attacked.
- **D. In a screened subnet between the internet and the internal network.**

**Why:** A screened subnet (DMZ) holds internet-facing services. Firewalls control traffic from the internet to the DMZ and from the DMZ to the internal network, limiting what a compromised web server can reach.

Docs: [Security+ Certification V7 (Retiring Version)](https://www.comptia.org/en-us/certifications/security/v7/)

## comptia-secplus-240 · 3.2 · concept · medium
What does a reverse proxy do in an enterprise network?

- **A. It accepts inbound client requests and forwards them to internal servers, hiding those servers.**
- B. It sends employees' outbound web requests to the internet and filters the sites they visit.  
  _Why not:_ That describes a forward proxy.
- C. It assigns IP addresses to devices when they join the network.  
  _Why not:_ That describes DHCP.
- D. It translates domain names into IP addresses for internal clients.  
  _Why not:_ That describes DNS.

**Why:** A reverse proxy sits in front of servers, accepting inbound requests and passing them on, which hides the servers and can add TLS termination, caching, and filtering. A forward proxy handles clients' outbound requests.

Docs: [Security+ Certification V7 (Retiring Version)](https://www.comptia.org/en-us/certifications/security/v7/)

## comptia-secplus-241 · 3.2 · concept · hard
A rule must block uploads to a specific file-sharing site while allowing other HTTPS sites. Why can't a Layer 4 firewall alone enforce this?

- A. Layer 4 firewalls can't filter traffic by TCP or UDP port number at all.  
  _Why not:_ Port filtering is exactly what Layer 4 does.
- B. Layer 4 firewalls can only block traffic that starts inside the network.  
  _Why not:_ Layer 4 rules apply in either direction.
- **C. They see addresses and ports, not the application or content in the session.**
- D. Layer 4 firewalls work only with UDP traffic and ignore every TCP session.  
  _Why not:_ Layer 4 firewalls handle TCP and UDP.

**Why:** A Layer 4 firewall decides on IP addresses, protocols, and ports. Telling one HTTPS site or action from another needs Layer 7 inspection of the application, as an NGFW or proxy provides.

Docs: [Security+ Certification V7 (Retiring Version)](https://www.comptia.org/en-us/certifications/security/v7/)

## comptia-secplus-242 · 3.2 · concept · medium
A small business wants firewalling, intrusion prevention, antivirus, and web filtering in one device that a single administrator can manage. What fits?

- A. A load balancer for the web servers  
  _Why not:_ A load balancer spreads traffic across servers.
- B. A jump server for administrators  
  _Why not:_ A jump server is a hardened host for administration.
- C. A network tap on the core switch  
  _Why not:_ A tap copies traffic for monitoring.
- **D. A unified threat management appliance**

**Why:** A UTM appliance combines several security functions, such as firewall, IPS, antivirus, and content filtering, in one device, which suits small organizations, though it can become a bottleneck or single point of failure.

Docs: [Security+ Certification V7 (Retiring Version)](https://www.comptia.org/en-us/certifications/security/v7/)

## comptia-secplus-243 · 3.2 · concept · hard
A company is deciding where to place a database that stores customer records. Where should it go?

- **A. The most restricted internal zone, reachable only from systems that need it.**
- B. The screened subnet, so that customers can reach the database directly.  
  _Why not:_ The DMZ is for internet-facing services, not sensitive data stores.
- C. The guest Wi-Fi network, so that it is isolated from all employee devices.  
  _Why not:_ Guest networks are untrusted.
- D. Any zone at all, since strong database passwords give enough protection.  
  _Why not:_ Passwords alone aren't enough; network placement adds defense in depth.

**Why:** Sensitive data should sit in a highly restricted zone, with access limited to the application tier that needs it. That reduces the attack surface and follows least privilege.

Docs: [Security+ Certification V7 (Retiring Version)](https://www.comptia.org/en-us/certifications/security/v7/)

## comptia-secplus-244 · 3.3 · concept · medium
Why is non-human-readable data, such as a barcode or a binary file, still a data protection concern?

- A. Because it can only ever be stored without encryption.  
  _Why not:_ It can be encrypted.
- **B. Because it can still hold sensitive data that tools decode.**
- C. Because it is always classified as public information.  
  _Why not:_ Its classification depends on content, not format.
- D. Because it can't be backed up like other kinds of data.  
  _Why not:_ It can be backed up.

**Why:** Non-human-readable formats, such as barcodes, QR codes, or binary data, can still contain sensitive information. They need the same protection, and some tools, such as DLP, may need to decode them to inspect them.

Docs: [Security+ Certification V7 (Retiring Version)](https://www.comptia.org/en-us/certifications/security/v7/)

## comptia-secplus-245 · 3.3 · concept · easy
A laptop with full-disk encryption is stolen while powered off. Which data state does the encryption protect in this case?

- A. Data in transit  
  _Why not:_ Data in transit is moving across a network.
- B. Data in use  
  _Why not:_ Data in use is being processed in memory.
- **C. Data at rest**
- D. Data in motion  
  _Why not:_ Data in motion is another name for data in transit.

**Why:** Full-disk encryption protects data at rest, the data stored on the drive while it isn't being used.

Docs: [Security+ Certification V7 (Retiring Version)](https://www.comptia.org/en-us/certifications/security/v7/)

## comptia-secplus-246 · 3.3 · scenario · hard
An employee's laptop has full-disk encryption. While the employee is logged in, malware copies customer files and uploads them over HTTPS. Why didn't full-disk encryption stop this?

- A. Because full-disk encryption works only on servers and never on laptops.  
  _Why not:_ It works on laptops.
- B. Because HTTPS uploads automatically switch off full-disk encryption.  
  _Why not:_ HTTPS doesn't affect disk encryption.
- C. Because the malware first had to break the disk's encryption key.  
  _Why not:_ No key was broken; the disk was already unlocked.
- **D. Because the disk is unlocked while the user is logged in.**

**Why:** Full-disk encryption protects data at rest when the device is off or locked. Once the user is logged in, the disk is unlocked, so processes, including malware, read files normally. Other controls, such as EDR and DLP, are needed.

Docs: [Security+ Certification V7 (Retiring Version)](https://www.comptia.org/en-us/certifications/security/v7/)

## comptia-secplus-247 · 3.3 · scenario · medium
A shared drive holds salary spreadsheets that only HR should open, but every employee currently has read access. Which data protection method fixes this most directly?

- **A. Restricting permissions on the folder to the HR group.**
- B. Compressing the spreadsheets to make them smaller.  
  _Why not:_ Compression doesn't restrict access.
- C. Hashing the spreadsheets so they can't be changed.  
  _Why not:_ Hashing detects changes; it doesn't prevent reading.
- D. Moving the spreadsheets to a different file format.  
  _Why not:_ File format doesn't control access.

**Why:** Permission restrictions, such as file and folder access control lists, limit who can read data. Limiting the folder to the HR group fixes the overexposure.

Docs: [Security+ Certification V7 (Retiring Version)](https://www.comptia.org/en-us/certifications/security/v7/)

## comptia-secplus-248 · 3.4 · concept · easy
Which recovery site is the cheapest to maintain but takes the longest to bring into operation?

- A. A hot site  
  _Why not:_ A hot site is ready almost immediately but costs the most.
- B. A warm site  
  _Why not:_ A warm site is partly equipped and sits between the two.
- C. A mirrored site  
  _Why not:_ A mirrored site is effectively a hot site.
- **D. A cold site**

**Why:** A cold site provides space and basic utilities but little or no equipment or data. It's the cheapest option but takes the longest to make operational.

Docs: [SP 800-34 Rev. 1, Contingency Planning Guide for Federal Information Systems](https://csrc.nist.gov/pubs/sp/800/34/r1/upd1/final), [Security+ Certification V7 (Retiring Version)](https://www.comptia.org/en-us/certifications/security/v7/)

## comptia-secplus-249 · 3.4 · concept · hard
A critical vulnerability in one firewall vendor's operating system could take down every firewall in the company at once. Which resilience strategy reduces this risk?

- **A. Platform diversity, using more than one vendor for critical layers.**
- B. Buying more firewalls from the same vendor to add extra capacity.  
  _Why not:_ More of the same platform shares the same flaw.
- C. Moving all of the firewalls into the same data center for control.  
  _Why not:_ Concentrating equipment adds risk.
- D. Turning off automatic updates on every firewall to avoid changes.  
  _Why not:_ Disabling updates leaves flaws unpatched.

**Why:** Platform diversity uses different vendors, technologies, or operating systems so one flaw or failure doesn't affect every component at once.

Docs: [Security+ Certification V7 (Retiring Version)](https://www.comptia.org/en-us/certifications/security/v7/)

## comptia-secplus-250 · 3.4 · concept · hard
A database must be recoverable to the exact transaction before a failure, but full backups run only nightly. Which backup technique allows this?

- A. Taking a single snapshot of the database each night  
  _Why not:_ A nightly snapshot loses the day's changes.
- B. Replicating the data to a second site once a week  
  _Why not:_ Weekly replication loses even more.
- **C. Journaling every change so it can be replayed after a restore**
- D. Copying the backup files to removable media every month  
  _Why not:_ Monthly media copies don't capture recent transactions.

**Why:** Journaling records each change as it happens. After restoring the last full backup, the journal can be replayed up to the moment before the failure.

Docs: [Security+ Certification V7 (Retiring Version)](https://www.comptia.org/en-us/certifications/security/v7/)

## comptia-secplus-251 · 3.4 · concept · hard
A bank wants to test its recovery site by running real workloads there at the same time as production and comparing the results, without interrupting production. Which test is this?

- A. A tabletop exercise  
  _Why not:_ A tabletop exercise is a discussion, with nothing actually run.
- **B. Parallel processing**
- C. A full failover test  
  _Why not:_ A failover test moves production to the recovery site, which carries disruption risk.
- D. A walkthrough review  
  _Why not:_ A walkthrough reviews plans without running systems.

**Why:** Parallel processing runs workloads on the recovery systems alongside production and compares the outputs. It verifies the recovery site without disrupting live operations.

Docs: [SP 800-34 Rev. 1, Contingency Planning Guide for Federal Information Systems](https://csrc.nist.gov/pubs/sp/800/34/r1/upd1/final), [Security+ Certification V7 (Retiring Version)](https://www.comptia.org/en-us/certifications/security/v7/)

## comptia-secplus-252 · 3.4 · scenario · medium
A company's entire customer platform ran in one cloud provider's region, and a regional outage took it offline for a day. Leadership wants to avoid depending on any single provider. What should it consider?

- A. Moving everything to a single on-premises server.  
  _Why not:_ One server is a bigger single point of failure.
- B. Buying a larger instance size in the same region.  
  _Why not:_ Bigger instances don't help when the region is down.
- C. Disabling monitoring to reduce dependence on the provider's tools.  
  _Why not:_ Monitoring doesn't cause outages.
- **D. A multi-cloud design that can run critical services on more than one provider.**

**Why:** A multi-cloud design avoids depending on one provider, so a provider-wide or regional outage doesn't take all critical services down. It adds cost and complexity that must be weighed.

Docs: [Security+ Certification V7 (Retiring Version)](https://www.comptia.org/en-us/certifications/security/v7/)

## comptia-secplus-253 · 4.1 · scenario · medium
A company built a secure baseline for its web servers two years ago. Since then, new OS versions and threats have appeared, but the baseline has never changed. Which baseline activity is missing?

- A. Establishing the baseline for the very first time  
  _Why not:_ It was established two years ago.
- **B. Maintaining the baseline by reviewing and updating it**
- C. Deploying the baseline to the existing web servers  
  _Why not:_ Deployment happened; the baseline is just outdated.
- D. Deleting the baseline once the servers have been built  
  _Why not:_ Baselines are needed for checking drift and building new servers.

**Why:** Secure baselines must be established, deployed, and maintained. Maintenance means reviewing and updating them as software, threats, and benchmarks change.

Docs: [Security+ Certification V7 (Retiring Version)](https://www.comptia.org/en-us/certifications/security/v7/)

## comptia-secplus-254 · 4.1 · concept · hard
What does WPA3-Personal's Simultaneous Authentication of Equals (SAE) improve over WPA2-Personal's pre-shared key handshake?

- A. It removes the need for any password on the network.  
  _Why not:_ WPA3-Personal still uses a passphrase.
- B. It lets every user sign in with their own directory credentials.  
  _Why not:_ Per-user directory credentials come from WPA3-Enterprise with 802.1X.
- **C. It resists offline dictionary attacks on a captured handshake.**
- D. It encrypts traffic only between access points, not clients.  
  _Why not:_ It protects client traffic.

**Why:** SAE replaces the WPA2-PSK four-way handshake exchange that attackers could capture and attack offline. With SAE, each guess requires interacting with the network, which resists offline dictionary attacks.

Docs: [Security+ Certification V7 (Retiring Version)](https://www.comptia.org/en-us/certifications/security/v7/)

## comptia-secplus-255 · 4.1 · concept · medium
Why does a software vendor sign its installer with a code signing certificate?

- **A. To let users verify the publisher and that the code is unaltered.**
- B. To make the installer run noticeably faster on users' computers.  
  _Why not:_ Signing doesn't affect speed.
- C. To stop anyone from copying the installer to another computer.  
  _Why not:_ Signing doesn't prevent copying.
- D. To encrypt the installer's source code so it can't be read.  
  _Why not:_ Signing doesn't encrypt anything.

**Why:** Code signing lets users and operating systems verify the publisher and confirm the code hasn't been modified since it was signed.

Docs: [Security+ Certification V7 (Retiring Version)](https://www.comptia.org/en-us/certifications/security/v7/)

## comptia-secplus-256 · 4.1 · concept · hard
Which application security practice is the most direct defense against injection attacks, such as SQL injection, at the point where data enters the application?

- A. Running the application on a faster, larger server  
  _Why not:_ Speed doesn't stop injection.
- B. Logging every request sent to the database server  
  _Why not:_ Logging records attacks but doesn't prevent them.
- C. Disabling HTTPS for internal application requests  
  _Why not:_ Removing HTTPS weakens security.
- **D. Server-side input validation and parameterized queries**

**Why:** Server-side input validation rejects malformed input, and parameterized queries keep data separate from SQL commands. Together they stop most injection attacks.

Docs: [Security+ Certification V7 (Retiring Version)](https://www.comptia.org/en-us/certifications/security/v7/)

## comptia-secplus-257 · 4.2 · concept · hard
A company plans to degauss a batch of retired solid-state drives before recycling them. Why is this a problem?

- A. Degaussing solid-state drives is illegal in most countries.  
  _Why not:_ It isn't illegal; it's ineffective.
- B. Degaussing makes the solid-state drives too heavy to recycle.  
  _Why not:_ Weight isn't affected.
- **C. Degaussing uses magnetism, so it doesn't reliably erase flash.**
- D. Degaussing encrypts the stored data instead of removing it.  
  _Why not:_ Degaussing doesn't encrypt anything.

**Why:** Degaussing disrupts magnetic media. SSDs store data in flash memory, so degaussing doesn't reliably sanitize them; they need methods such as cryptographic erase or physical destruction.

Docs: [SP 800-88 Rev. 2, Guidelines for Media Sanitization](https://csrc.nist.gov/pubs/sp/800/88/r2/final), [Security+ Certification V7 (Retiring Version)](https://www.comptia.org/en-us/certifications/security/v7/)

## comptia-secplus-258 · 4.2 · concept · medium
Why should every hardware and software asset have an assigned owner and a classification?

- A. So the asset can be depreciated faster for tax purposes each year.  
  _Why not:_ Tax treatment isn't the security purpose.
- **B. So someone is accountable, and protections match its sensitivity.**
- C. So the asset no longer needs any patching or monitoring afterward.  
  _Why not:_ Owned assets still need patching.
- D. So the asset can move between departments without any approval.  
  _Why not:_ Ownership adds accountability for such moves.

**Why:** An owner is accountable for the asset, and classification shows how sensitive or critical it is, which determines the protection, monitoring, and handling it needs.

Docs: [Security+ Certification V7 (Retiring Version)](https://www.comptia.org/en-us/certifications/security/v7/)

## comptia-secplus-259 · 4.2 · scenario · hard
A critical vulnerability is announced in a remote-access tool. The security team can't say which of 3,000 endpoints have it installed, which delays the response by days. What would have prevented the delay?

- A. A larger help desk team to visit each endpoint in person  
  _Why not:_ Visiting endpoints is slow and doesn't scale.
- **B. An accurate, regularly updated software inventory**
- C. A longer and more complex password policy for all users  
  _Why not:_ Passwords don't show installed software.
- D. A new next-generation firewall at the network perimeter  
  _Why not:_ A firewall doesn't show installed software.

**Why:** An up-to-date software inventory, kept through enumeration and tracking tools, shows exactly where a vulnerable product is installed, so the response can start immediately.

Docs: [Security+ Certification V7 (Retiring Version)](https://www.comptia.org/en-us/certifications/security/v7/)

## comptia-secplus-260 · 4.3 · concept · hard
What is the difference between a CVE entry and a CVSS score?

- A. A CVE is a patch; CVSS is a scanning tool.  
  _Why not:_ Neither is a patch or a tool.
- B. A CVE scores severity; CVSS identifies the vulnerability.  
  _Why not:_ That reverses the two.
- C. A CVE lists threat actors; CVSS lists affected vendors.  
  _Why not:_ Neither is a list of actors or vendors.
- **D. A CVE identifies a specific vulnerability; CVSS rates its severity.**

**Why:** A CVE gives a publicly known vulnerability a unique identifier. CVSS is a scoring system that rates its severity, typically on a scale from 0 to 10.

Docs: [Security+ Certification V7 (Retiring Version)](https://www.comptia.org/en-us/certifications/security/v7/)

## comptia-secplus-261 · 4.3 · concept · hard
A vulnerability scan reports a server as clean, but a penetration tester later exploits a known flaw on it. What did the scan produce?

- **A. A false negative**
- B. A false positive  
  _Why not:_ A false positive reports a flaw that doesn't exist.
- C. A true positive  
  _Why not:_ A true positive would have reported the flaw.
- D. A true negative  
  _Why not:_ A true negative would mean the server really was clean.

**Why:** A false negative means the scanner failed to report a vulnerability that exists. It is more dangerous than a false positive, because it gives false confidence.

Docs: [SP 800-115, Technical Guide to Information Security Testing and Assessment](https://csrc.nist.gov/pubs/sp/800/115/final), [Security+ Certification V7 (Retiring Version)](https://www.comptia.org/en-us/certifications/security/v7/)

## comptia-secplus-262 · 4.3 · scenario · medium
A security team wants early warning when attackers begin actively exploiting a vulnerability in software it uses, so it can raise that item's priority. Which source helps most?

- A. The company's internal organization chart  
  _Why not:_ An org chart says nothing about exploitation.
- B. Last year's external audit report  
  _Why not:_ An old audit is out of date.
- **C. Threat intelligence feeds, including OSINT**
- D. The software vendor's marketing brochure  
  _Why not:_ Marketing material doesn't track exploitation.

**Why:** Threat feeds and open-source intelligence report which vulnerabilities are being actively exploited, which helps prioritize remediation beyond the base severity score.

Docs: [Security+ Certification V7 (Retiring Version)](https://www.comptia.org/en-us/certifications/security/v7/)

## comptia-secplus-263 · 4.4 · concept · medium
How does an SNMP trap differ from regular SNMP polling?

- A. A trap is sent only once a year, while polling is continuous.  
  _Why not:_ Traps are sent whenever events occur.
- **B. A trap is a message the device sends on its own when an event occurs.**
- C. A trap encrypts the device's configuration, while polling doesn't.  
  _Why not:_ Traps are notifications, not encryption.
- D. A trap blocks traffic, while polling only observes it.  
  _Why not:_ Neither blocks traffic.

**Why:** With polling, the management station asks devices for data on a schedule. A trap is an unsolicited message a device sends to the manager when a specific event or threshold occurs.

Docs: [Security+ Certification V7 (Retiring Version)](https://www.comptia.org/en-us/certifications/security/v7/)

## comptia-secplus-264 · 4.4 · concept · hard
Why do organizations archive security logs beyond what the SIEM keeps searchable day to day?

- A. Because archived logs replace the need for real-time alerting.  
  _Why not:_ Real-time alerting is still needed.
- B. Because archiving makes the SIEM's correlation rules run faster.  
  _Why not:_ Archiving isn't about correlation speed.
- C. Because archived logs are automatically deleted after a week.  
  _Why not:_ Archives exist to keep logs longer.
- **D. Because later investigations and compliance may need older logs.**

**Why:** Breaches are often discovered long after they began, and regulations may require keeping logs for set periods. Archiving keeps older logs available for investigations and compliance at lower cost.

Docs: [Security+ Certification V7 (Retiring Version)](https://www.comptia.org/en-us/certifications/security/v7/)

## comptia-secplus-265 · 4.4 · scenario · medium
An endpoint agent alerts that a downloaded file matches a known ransomware signature. Which automated alert response best limits harm while preserving the file for analysis?

- **A. Quarantining the file in an isolated location**
- B. Deleting the alert and taking no action on the file  
  _Why not:_ Ignoring the alert leaves the threat active.
- C. Emailing the file to all staff as a warning  
  _Why not:_ Sending malware to everyone spreads it.
- D. Rebooting every server in the data center  
  _Why not:_ Mass reboots are disruptive and don't address the file.

**Why:** Quarantine moves the suspicious file to an isolated location where it can't run, while keeping it available for analysis.

Docs: [Security+ Certification V7 (Retiring Version)](https://www.comptia.org/en-us/certifications/security/v7/)
