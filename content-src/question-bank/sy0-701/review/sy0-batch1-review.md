# SY0-701 batch 1 (Domains 1-2, comptia-secplus-201..234)

All drafts (`origin: generated-practice`, `reviewStatus: draft`). Bold = correct answer.

## comptia-secplus-201 · 1.1 · concept · medium
An organization replaces a network IDS with an inline IPS that drops matching traffic. How does the primary control type change?

- **A. From detective to preventive, because the IPS stops traffic instead of only alerting.**
- B. From preventive to corrective, because the IPS restores systems after an attack.  
  _Why not:_ Neither device restores systems after an incident.
- C. From deterrent to directive, because the IPS tells users which traffic is allowed.  
  _Why not:_ Neither device discourages attackers or instructs users.
- D. It does not change, because both devices are compensating controls by design.  
  _Why not:_ Both are standard controls, not stand-ins for a missing control.

**Why:** An IDS detects and alerts, which makes it a detective control. An inline IPS blocks matching traffic before it reaches the target, which makes it a preventive control.

Docs: [Security+ Certification V7 (Retiring Version)](https://www.comptia.org/en-us/certifications/security/v7/)

## comptia-secplus-202 · 1.1 · concept · easy
Steel bollards are installed in front of a data center's glass entrance to stop vehicles from ramming it. Which category and type best describe them?

- A. Managerial and detective  
  _Why not:_ Managerial controls are policies and risk processes, and bollards detect nothing.
- B. Technical and corrective  
  _Why not:_ Technical controls are implemented in systems, and bollards don't fix damage.
- **C. Physical and preventive**
- D. Operational and directive  
  _Why not:_ Operational controls are carried out by people, and bollards don't give instructions.

**Why:** Bollards are tangible barriers, a physical control, and they stop a vehicle attack before it happens, a preventive control.

Docs: [Security+ Certification V7 (Retiring Version)](https://www.comptia.org/en-us/certifications/security/v7/)

## comptia-secplus-203 · 1.1 · scenario · hard
Every Monday, a security analyst follows a written procedure to review the previous week's privileged-account log-ins in the SIEM and opens a ticket for anything unexplained. Which category and type best describe this control?

- A. Technical and preventive  
  _Why not:_ The review doesn't block anything, and it is performed by a person, not a system.
- B. Managerial and corrective  
  _Why not:_ Managerial controls set policy and assess risk; reviewing logs doesn't fix anything.
- C. Physical and deterrent  
  _Why not:_ Nothing physical is involved, and a weekly review deters no one.
- **D. Operational and detective**

**Why:** The review is performed by a person following a procedure, which is an operational control. It identifies suspicious activity after it occurs, which is a detective control. The SIEM is the tool; the control is the human review.

Docs: [Security+ Certification V7 (Retiring Version)](https://www.comptia.org/en-us/certifications/security/v7/)

## comptia-secplus-204 · 1.2 · concept · easy
A distributed denial-of-service attack takes an online booking site offline for six hours, but no data is stolen or altered. Which element of the CIA triad was affected?

- A. Confidentiality  
  _Why not:_ No data was disclosed.
- **B. Availability**
- C. Integrity  
  _Why not:_ No data was changed.
- D. Non-repudiation  
  _Why not:_ Non-repudiation is about proving who performed an action, and it's not part of the CIA triad.

**Why:** Availability means authorized users can reach systems and data when needed. A DDoS attack that makes the site unreachable affects availability.

Docs: [Security+ Certification V7 (Retiring Version)](https://www.comptia.org/en-us/certifications/security/v7/)

## comptia-secplus-205 · 1.2 · concept · hard
In a zero trust architecture, which component sits in the data plane and actually enables, monitors, and terminates the connection between a subject and a resource?

- **A. The policy enforcement point**
- B. The policy administrator  
  _Why not:_ The policy administrator is a control plane component that signals the enforcement point.
- C. The policy engine  
  _Why not:_ The policy engine makes the access decision but doesn't sit in the data path.
- D. The certificate authority  
  _Why not:_ A certificate authority issues certificates; it isn't a zero trust logical component.

**Why:** NIST SP 800-207 describes the policy enforcement point as the data plane component that enables, monitors, and terminates connections. The policy engine decides and the policy administrator carries out that decision; both are control plane components.

Docs: [SP 800-207, Zero Trust Architecture](https://csrc.nist.gov/pubs/sp/800/207/final), [Security+ Certification V7 (Retiring Version)](https://www.comptia.org/en-us/certifications/security/v7/)

## comptia-secplus-206 · 1.2 · scenario · medium
A security team embeds a fake cloud access key, which works for nothing, in a private code repository. Any attempt to use the key raises an alert. What is this deception technique called?

- A. A honeynet  
  _Why not:_ A honeynet is a network of decoy systems, not a single planted credential.
- B. A DNS sinkhole  
  _Why not:_ A DNS sinkhole redirects lookups for malicious domains.
- **C. A honeytoken**
- D. A tarpit  
  _Why not:_ A tarpit deliberately slows down connections; it doesn't plant fake data.

**Why:** A honeytoken is a fake piece of data, such as a credential or key, whose only purpose is to raise an alert when someone uses it.

Docs: [Security+ Certification V7 (Retiring Version)](https://www.comptia.org/en-us/certifications/security/v7/)

## comptia-secplus-207 · 1.3 · concept · medium
In a change management process, what is the main responsibility of the change owner?

- A. Approving every change made by any department in the organization.  
  _Why not:_ Approval is usually done by a change advisory board, not by one owner for everything.
- B. Running the vulnerability scan that follows every change.  
  _Why not:_ Scanning may follow a change, but it isn't what ownership means.
- C. Signing the vendor contract for the software being changed.  
  _Why not:_ Contracts are a procurement task.
- **D. Being accountable for the change, from the request through to its outcome.**

**Why:** Ownership means a named person or team is accountable for a change, including its planning, implementation, and result. Approval is a separate step, usually by a change advisory board.

Docs: [Security+ Certification V7 (Retiring Version)](https://www.comptia.org/en-us/certifications/security/v7/)

## comptia-secplus-208 · 1.3 · scenario · hard
A change request to tighten TLS settings on a public web server is submitted to the change advisory board. The board approves it without any test results, and after deployment older partner integrations stop working. Which change management step was skipped?

- **A. Testing the change, and reviewing the results before approval.**
- B. Scheduling the change for the end of the business quarter.  
  _Why not:_ Quarter-end scheduling doesn't reveal compatibility problems.
- C. Notifying the marketing team after the change is in production.  
  _Why not:_ Notifying another team after the fact doesn't prevent the outage.
- D. Assigning the change a lower priority than other requests.  
  _Why not:_ Priority doesn't affect whether problems are found.

**Why:** Testing a change and reviewing the results before approval reveals technical implications, such as legacy clients that can't negotiate the new settings, before they cause an outage.

Docs: [Security+ Certification V7 (Retiring Version)](https://www.comptia.org/en-us/certifications/security/v7/)

## comptia-secplus-209 · 1.3 · concept · medium
After a firewall migration changes which subnets can reach the database tier, why should the network diagrams and related policies be updated as part of the change?

- A. Because the vendor's licensing costs are calculated from the current diagrams.  
  _Why not:_ Licensing isn't the reason for updating diagrams.
- **B. So the documentation matches the environment that later changes and audits rely on.**
- C. Because the firewall won't enforce new rules until the diagram has been updated.  
  _Why not:_ Firewalls enforce their configuration regardless of diagrams.
- D. So the change record can be deleted from the change log once diagrams are current.  
  _Why not:_ Change records should be kept, not deleted.

**Why:** Updating diagrams, policies, and procedures keeps documentation accurate. Out-of-date documentation leads to bad decisions in later changes, audits, and incident response.

Docs: [Security+ Certification V7 (Retiring Version)](https://www.comptia.org/en-us/certifications/security/v7/)

## comptia-secplus-210 · 1.4 · concept · medium
Why does a password storage system use a key stretching algorithm, such as PBKDF2 or bcrypt, instead of a single fast hash?

- A. It lets the system decrypt passwords when users forget them.  
  _Why not:_ Hashes are one-way; they can't be decrypted.
- B. It shortens the stored hashes so the database uses less space.  
  _Why not:_ Saving space isn't the goal.
- **C. It makes each guess slow to compute, which hampers brute-force attacks.**
- D. It removes the need to store a salt alongside each password.  
  _Why not:_ Stretching is used together with salting, not instead of it.

**Why:** Key stretching applies many iterations of hashing, which makes every password guess expensive and slows down brute-force and dictionary attacks.

Docs: [SP 800-63-4, Digital Identity Guidelines](https://csrc.nist.gov/pubs/sp/800/63/4/final), [Security+ Certification V7 (Retiring Version)](https://www.comptia.org/en-us/certifications/security/v7/)

## comptia-secplus-211 · 1.4 · concept · hard
A company enables full-disk encryption on its laptops and wants the encryption key bound to each laptop's hardware, so the drive can't be read if it is moved to another computer. What provides this?

- A. A key escrow service run by a third-party provider  
  _Why not:_ Key escrow stores copies of keys for recovery; it doesn't bind them to hardware.
- B. A wildcard certificate installed on each laptop  
  _Why not:_ Certificates identify servers; they don't protect disk keys.
- C. A hardware security module in the corporate data center  
  _Why not:_ An HSM protects keys centrally, not on each laptop.
- **D. A Trusted Platform Module on each laptop's motherboard**

**Why:** A Trusted Platform Module is a chip on the device that can protect keys and release them only to that hardware in a known state, which binds full-disk encryption to the machine.

Docs: [SP 800-57 Part 1 Rev. 5, Recommendation for Key Management: Part 1 – General](https://csrc.nist.gov/pubs/sp/800/57/pt1/r5/final), [Security+ Certification V7 (Retiring Version)](https://www.comptia.org/en-us/certifications/security/v7/)

## comptia-secplus-212 · 1.4 · concept · hard
Which statement correctly describes how a digital signature on a document is created and checked?

- A. The sender signs a hash with the recipient's public key; the recipient checks it with their private key.  
  _Why not:_ That pattern describes encrypting for confidentiality, not signing.
- **B. The sender signs a hash with their private key; anyone checks it with the sender's public key.**
- C. Both parties use the same shared secret key to create and check the signature.  
  _Why not:_ A shared secret can't prove which party signed, so it gives no non-repudiation.
- D. The sender encrypts the whole document with their public key; the recipient decrypts it.  
  _Why not:_ Encrypting with your own public key is not a signature.

**Why:** The sender signs a hash of the document with their own private key. Anyone with the sender's public key can verify it, which proves integrity and origin and supports non-repudiation.

Docs: [SP 800-57 Part 1 Rev. 5, Recommendation for Key Management: Part 1 – General](https://csrc.nist.gov/pubs/sp/800/57/pt1/r5/final), [Security+ Certification V7 (Retiring Version)](https://www.comptia.org/en-us/certifications/security/v7/)

## comptia-secplus-213 · 2.1 · concept · medium
Which pair of attributes most clearly separates a nation-state actor from an unskilled attacker?

- A. Nation-states are always internal; unskilled attackers are always external.  
  _Why not:_ Both are typically external actors.
- B. Nation-states attack only governments; unskilled attackers attack only companies.  
  _Why not:_ Nation-states also target companies, for example in their supply chains.
- C. Nation-states use only phishing; unskilled attackers use only malware.  
  _Why not:_ Neither is limited to one technique.
- **D. Nation-states have far more resources and funding, and a much higher level of sophistication.**

**Why:** Threat actors are compared by attributes such as internal or external, resources and funding, and level of sophistication. Nation-states are well funded and highly sophisticated; unskilled attackers rely on tools written by others.

Docs: [Security+ Certification V7 (Retiring Version)](https://www.comptia.org/en-us/certifications/security/v7/)

## comptia-secplus-214 · 2.1 · scenario · hard
An intruder in an aerospace firm's network has spent months quietly copying design documents for a new engine. No ransom has been demanded, nothing has been damaged, and the stolen files have not appeared for sale. What is the most likely motivation?

- **A. Espionage**
- B. Financial gain  
  _Why not:_ There's no ransom or sale, so direct financial gain is unlikely.
- C. Service disruption  
  _Why not:_ Nothing has been disrupted.
- D. Revenge  
  _Why not:_ Revenge usually involves visible damage or embarrassment.

**Why:** Quietly collecting intellectual property over a long period, with no ransom, sale, or damage, points to espionage: gathering information for a competitive or strategic advantage.

Docs: [Security+ Certification V7 (Retiring Version)](https://www.comptia.org/en-us/certifications/security/v7/)

## comptia-secplus-215 · 2.1 · concept · medium
Which motivation is most typical of organized crime groups?

- A. Political or philosophical beliefs  
  _Why not:_ Political and philosophical beliefs typically drive hacktivists.
- **B. Financial gain from fraud and extortion**
- C. Ethical disclosure of vulnerabilities  
  _Why not:_ Ethical disclosure is not a criminal motivation.
- D. Curiosity about how systems work  
  _Why not:_ Curiosity doesn't fit a profit-driven criminal group.

**Why:** Organized crime groups are driven mainly by financial gain, through activities such as ransomware, fraud, and selling stolen data.

Docs: [Security+ Certification V7 (Retiring Version)](https://www.comptia.org/en-us/certifications/security/v7/)

## comptia-secplus-216 · 2.1 · scenario · hard
A well-meaning engineer copies a production customer database to a personal cloud drive so they can keep working over the weekend. The drive is later found to be publicly shared. How is this threat best classified?

- A. An external hacktivist with political motivation  
  _Why not:_ No outside group was involved.
- B. A nation-state actor seeking strategic advantage  
  _Why not:_ No foreign government was involved.
- **C. An unintentional insider threat that caused data exposure**
- D. An organized crime group seeking financial gain  
  _Why not:_ There was no criminal profit motive.

**Why:** The engineer has legitimate internal access and meant no harm, yet the action exposed data. This is an unintentional insider threat.

Docs: [Security+ Certification V7 (Retiring Version)](https://www.comptia.org/en-us/certifications/security/v7/)

## comptia-secplus-217 · 2.2 · concept · easy
An attacker phones employees while pretending to be from their bank's fraud team, asking them to confirm card details. What is this attack called?

- A. Smishing  
  _Why not:_ Smishing uses text messages.
- B. Typosquatting  
  _Why not:_ Typosquatting relies on misspelled domain names.
- C. Watering hole  
  _Why not:_ A watering hole compromises a website the targets visit.
- **D. Vishing**

**Why:** Vishing (voice phishing) uses phone calls to trick people into revealing information.

Docs: [Security+ Certification V7 (Retiring Version)](https://www.comptia.org/en-us/certifications/security/v7/)

## comptia-secplus-218 · 2.2 · scenario · medium
Staff receive an invoice as a spreadsheet attachment. When it is opened, a banner asks them to "enable content", which runs embedded code that downloads malware. Which threat vector is being used?

- **A. A file-based vector, using a macro in a document**
- B. An unsecure network vector, using open Wi-Fi  
  _Why not:_ No wireless network is involved.
- C. A voice call vector, using a spoofed caller ID  
  _Why not:_ No phone call is involved.
- D. A removable media vector, using a USB drive  
  _Why not:_ No USB or other removable media is involved.

**Why:** This is a file-based vector: a document carrying a malicious macro, delivered by email, which runs when the user enables content.

Docs: [Security+ Certification V7 (Retiring Version)](https://www.comptia.org/en-us/certifications/security/v7/)

## comptia-secplus-219 · 2.2 · concept · medium
An external scan shows that a web server exposes SSH, Telnet, SMB, and a database port to the internet, although only HTTPS is needed. Why does this matter?

- A. Open ports only matter for internal networks, not internet-facing servers.  
  _Why not:_ Internet-facing ports are the most exposed of all.
- **B. Each unneeded open service port widens the attack surface.**
- C. More open ports make the web server respond faster to users.  
  _Why not:_ Open ports don't improve performance.
- D. Open ports are harmless as long as the server has antivirus installed.  
  _Why not:_ Antivirus doesn't remove the risk of exposed network services.

**Why:** Every exposed service is something an attacker can probe and exploit. Unneeded open service ports enlarge the attack surface and should be closed.

Docs: [Security+ Certification V7 (Retiring Version)](https://www.comptia.org/en-us/certifications/security/v7/)

## comptia-secplus-220 · 2.2 · scenario · hard
Attackers compromise a managed service provider's remote management tool and use it to push ransomware to dozens of the provider's customers at once. Which attack surface did they exploit?

- A. Each customer's public Wi-Fi network  
  _Why not:_ Wi-Fi wasn't the route.
- B. Default credentials on each customer's printers  
  _Why not:_ Printers weren't the route.
- **C. The supply chain, through a trusted managed service provider**
- D. A typosquatted domain impersonating each customer  
  _Why not:_ No look-alike domains were used.

**Why:** Managed service providers are part of the supply chain. Their trusted, privileged access to many customers makes them a high-value route to all of those customers at once.

Docs: [Security+ Certification V7 (Retiring Version)](https://www.comptia.org/en-us/certifications/security/v7/)

## comptia-secplus-221 · 2.3 · concept · hard
Malware forces a legitimate, signed process to load a malicious DLL, so that the malicious code runs inside that trusted process. Which vulnerability type does this exploit?

- **A. Memory injection**
- B. SQL injection  
  _Why not:_ SQL injection targets database queries.
- C. Resource reuse  
  _Why not:_ Resource reuse involves leftover data in shared virtual resources.
- D. Side loading  
  _Why not:_ Side loading means installing apps from unofficial sources.

**Why:** Memory injection, such as DLL injection, places malicious code into the address space of another process, so it runs with that process's identity and trust.

Docs: [Security+ Certification V7 (Retiring Version)](https://www.comptia.org/en-us/certifications/security/v7/)

## comptia-secplus-222 · 2.3 · concept · hard
In a virtualized environment, a new virtual machine can read fragments of another tenant's data from memory or disk that was not cleared before being reassigned. What is this vulnerability?

- A. VM sprawl  
  _Why not:_ VM sprawl is unmanaged growth in the number of VMs.
- B. Virtual machine escape  
  _Why not:_ Escape means code breaking out of a guest to reach the hypervisor.
- **C. Resource reuse**
- D. Jailbreaking  
  _Why not:_ Jailbreaking removes restrictions on mobile devices.

**Why:** Resource reuse is a virtualization vulnerability in which memory or storage reassigned between workloads isn't cleared, leaking one tenant's data to another.

Docs: [Security+ Certification V7 (Retiring Version)](https://www.comptia.org/en-us/certifications/security/v7/)

## comptia-secplus-223 · 2.3 · concept · medium
Why is a jailbroken phone a security concern for a company that allows it on the corporate network?

- A. Firmware vulnerabilities can be exploited only by someone with physical access.  
  _Why not:_ It doesn't automatically install ransomware.
- B. Firmware is encrypted, so vulnerability scanners can never detect its version.  
  _Why not:_ It doesn't stop calls.
- C. Fixes depend on the vendor and often need reboots or special tools.  
  _Why not:_ It doesn't encrypt the device.
- **D. The operating system automatically fixes firmware vulnerabilities at boot.**

**Why:** Jailbreaking removes restrictions the operating system enforces, such as app sandboxing and store-only installs, which lets untrusted code run and weakens the device's protections.

Docs: [Security+ Certification V7 (Retiring Version)](https://www.comptia.org/en-us/certifications/security/v7/)

## comptia-secplus-224 · 2.3 · scenario · hard
A company's web application has no flaws in its own code, but a scanner flags a critical remote code execution vulnerability in an open-source logging library the application bundles. Which vulnerability category is this?

- A. A misconfiguration of the web server's directory listing  
  _Why not:_ The issue isn't a server setting.
- **B. A software supply chain vulnerability in a third-party component**
- C. A hardware vulnerability in the server's firmware  
  _Why not:_ The flaw is in software, not firmware.
- D. A zero-day in the company's own source code  
  _Why not:_ The flaw isn't in the company's own code, and it is already known.

**Why:** Vulnerabilities in third-party libraries and dependencies that an application includes are software supply chain vulnerabilities, even when the application's own code is sound.

Docs: [Security+ Certification V7 (Retiring Version)](https://www.comptia.org/en-us/certifications/security/v7/)

## comptia-secplus-225 · 2.3 · concept · medium
Why is a vulnerability in a device's firmware often harder to remediate than an application vulnerability?

- A. Firmware vulnerabilities can be exploited only with physical access to the device.  
  _Why not:_ Many firmware flaws can be exploited remotely.
- B. Firmware is encrypted, so scanners cannot ever detect its vulnerabilities.  
  _Why not:_ Scanners can detect many firmware versions.
- **C. Firmware updates often depend on the vendor, and may require reboots or special tools.**
- D. Firmware vulnerabilities are fixed automatically by the operating system.  
  _Why not:_ The operating system doesn't patch firmware on its own.

**Why:** Firmware runs below the operating system. Fixes depend on the hardware vendor and often need reboots, downtime, or special flashing tools, and end-of-life devices may never get fixes.

Docs: [Security+ Certification V7 (Retiring Version)](https://www.comptia.org/en-us/certifications/security/v7/)

## comptia-secplus-226 · 2.4 · concept · hard
An attacker crafts two different contracts that produce the same hash value, so a signature on the harmless one also validates the fraudulent one. Which attack does this describe?

- A. A replay attack using captured traffic  
  _Why not:_ Replay resends captured valid traffic.
- B. A downgrade attack on the protocol  
  _Why not:_ Downgrade forces weaker protocol versions.
- C. A pass-the-hash attack on log-ins  
  _Why not:_ Pass-the-hash reuses captured password hashes for authentication.
- **D. A collision attack, such as a birthday attack**

**Why:** A collision attack finds two inputs with the same hash. The birthday attack is a technique for finding collisions, which is why weak hash functions such as MD5 are unsafe for signatures.

Docs: [Security+ Certification V7 (Retiring Version)](https://www.comptia.org/en-us/certifications/security/v7/)

## comptia-secplus-227 · 2.4 · scenario · medium
Badge-access logs show an employee's card being used at the server room door at 2 a.m., while the employee was verifiably at home with their badge. Shortly before, a visitor had stood close to that employee in the lobby. What is the likely cause?

- **A. RFID cloning of the employee's badge**
- B. A brute-force attack on the badge reader  
  _Why not:_ Badge readers aren't usually brute-forced, and the log shows that specific badge.
- C. Tailgating behind the employee  
  _Why not:_ Tailgating requires the employee to be present, but they weren't.
- D. Environmental damage to the badge reader  
  _Why not:_ Environmental damage wouldn't produce a valid badge event.

**Why:** A badge can be copied by reading its RFID signal at close range. Using the copy while the real badge is elsewhere matches RFID cloning.

Docs: [Security+ Certification V7 (Retiring Version)](https://www.comptia.org/en-us/certifications/security/v7/)

## comptia-secplus-228 · 2.4 · concept · hard
A logged-in banking user visits a malicious page that silently submits a transfer request to the bank, and the user's browser automatically sends their session cookie with it. What is this attack?

- A. Stored cross-site scripting  
  _Why not:_ XSS injects script into a trusted site; this attack forges a request from another site.
- **B. Cross-site request forgery**
- C. Directory traversal  
  _Why not:_ Directory traversal accesses files outside the intended path.
- D. Privilege escalation  
  _Why not:_ The attacker doesn't gain higher privileges; they borrow the user's session.

**Why:** Cross-site request forgery tricks an authenticated user's browser into sending an unwanted request, which the site trusts because the session cookie is included.

Docs: [Security+ Certification V7 (Retiring Version)](https://www.comptia.org/en-us/certifications/security/v7/)

## comptia-secplus-229 · 2.4 · concept · medium
A user's passwords to several unrelated sites are stolen within days, though the sites weren't breached and the user hasn't reused passwords. EDR finds a program recording keystrokes. Which malware type is this?

- A. Logic bomb  
  _Why not:_ A logic bomb triggers on a condition; it doesn't record keystrokes.
- B. Worm  
  _Why not:_ A worm self-propagates across networks.
- **C. Keylogger**
- D. Bloatware  
  _Why not:_ Bloatware is unwanted preinstalled software.

**Why:** A keylogger records keystrokes, which captures every password typed, so unique passwords are stolen too.

Docs: [Security+ Certification V7 (Retiring Version)](https://www.comptia.org/en-us/certifications/security/v7/)

## comptia-secplus-230 · 2.4 · scenario · medium
On Monday morning, the help desk receives dozens of calls from staff whose accounts are locked out, though the staff say they typed nothing wrong. What should an analyst suspect first?

- A. Fix known vulnerabilities before attackers can exploit them.  
  _Why not:_ Disk failure wouldn't lock specific accounts.
- B. Increase the network bandwidth available to every server.  
  _Why not:_ Certificates don't cause account lockouts.
- C. Replace the need for regular backups of business data.  
  _Why not:_ Printer queues don't affect authentication.
- **D. Remove all of the user accounts that are no longer needed.**

**Why:** Widespread lockouts that users didn't cause are an indicator of malicious activity, typically repeated failed log-in attempts from a password attack.

Docs: [SP 800-63-4, Digital Identity Guidelines](https://csrc.nist.gov/pubs/sp/800/63/4/final), [Security+ Certification V7 (Retiring Version)](https://www.comptia.org/en-us/certifications/security/v7/)

## comptia-secplus-231 · 2.5 · concept · easy
What is the main purpose of regular patching as a mitigation technique?

- **A. To fix known vulnerabilities before attackers can exploit them.**
- B. To increase the network bandwidth available to servers.  
  _Why not:_ Patches aren't for bandwidth.
- C. To replace the need for backups.  
  _Why not:_ Backups are still needed.
- D. To remove all user accounts that are no longer needed.  
  _Why not:_ Account cleanup is a separate task.

**Why:** Patching applies vendor fixes for known vulnerabilities, closing weaknesses before attackers can exploit them.

Docs: [SP 800-40 Rev. 4, Guide to Enterprise Patch Management Planning: Preventive Maintenance for Technology](https://csrc.nist.gov/pubs/sp/800/40/r4/final), [Security+ Certification V7 (Retiring Version)](https://www.comptia.org/en-us/certifications/security/v7/)

## comptia-secplus-232 · 2.5 · scenario · hard
Only the payroll application server should reach the payroll database on TCP 1433, yet any host on the server VLAN can currently connect. Which mitigation directly addresses this?

- A. Enabling full-disk encryption on the database server  
  _Why not:_ Encryption protects data at rest, not network access.
- **B. An access control list allowing only the application server to TCP 1433**
- C. Increasing the database server's log retention period  
  _Why not:_ Logs record access but don't restrict it.
- D. Running a vulnerability scan against the server VLAN weekly  
  _Why not:_ Scanning finds issues but doesn't restrict access.

**Why:** An access control list on the firewall or router can allow only the application server's address to reach TCP 1433 and deny everyone else.

Docs: [Security+ Certification V7 (Retiring Version)](https://www.comptia.org/en-us/certifications/security/v7/)

## comptia-secplus-233 · 2.5 · concept · medium
Which hardening measure watches a server for malicious behavior, such as unexpected changes to system files, and can block it on the server itself?

- A. A network load balancer in front of the server  
  _Why not:_ A load balancer distributes traffic.
- B. A content delivery network for its web pages  
  _Why not:_ A CDN caches content near users.
- **C. A host-based intrusion prevention system**
- D. A forward web proxy for its outbound traffic  
  _Why not:_ A web proxy filters web traffic on the network, not host activity.

**Why:** A host-based intrusion prevention system runs on the endpoint, monitors activity such as file and registry changes, and can block malicious behavior there.

Docs: [Security+ Certification V7 (Retiring Version)](https://www.comptia.org/en-us/certifications/security/v7/)

## comptia-secplus-234 · 2.5 · scenario · hard
A company deploys 50 new network switches. Before connecting them to production, which hardening step most directly prevents attackers from logging in with publicly documented credentials?

- **A. Changing the default administrator passwords on every switch**
- B. Enabling each switch's power-saving mode before it ships  
  _Why not:_ Power settings don't affect log-in security.
- C. Labeling each switch with its rack location and owner  
  _Why not:_ Labels help asset management, not authentication.
- D. Upgrading every uplink cable from copper to fiber  
  _Why not:_ Cabling doesn't affect credentials.

**Why:** Default credentials are published in vendor manuals and are among the first things attackers try. Changing default passwords is a basic hardening step.

Docs: [Security+ Certification V7 (Retiring Version)](https://www.comptia.org/en-us/certifications/security/v7/)
