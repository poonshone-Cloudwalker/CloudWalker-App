# SY0-701 batch 3 (4.5-4.9 and Domain 5, comptia-secplus-266..300)

All drafts (`origin: generated-practice`, `reviewStatus: draft`). Bold = correct answer.

## comptia-secplus-266 · 4.5 · concept · hard
What does a valid DKIM signature on an incoming email prove?

- **A. That the signed headers and body weren't altered, and the domain authorized it.**
- B. That the sending server's IP address is listed in the domain's SPF record.  
  _Why not:_ That is what SPF checks.
- C. That the receiving server must reject the message if the other checks fail.  
  _Why not:_ Enforcement policy comes from DMARC.
- D. That the message was encrypted end to end between the sender and recipient.  
  _Why not:_ DKIM signs messages; it doesn't encrypt them.

**Why:** DKIM adds a cryptographic signature, verified with a public key published in the signing domain's DNS. It proves that the signed parts of the message weren't changed and that the domain authorized it.

Docs: [Security+ Certification V7 (Retiring Version)](https://www.comptia.org/en-us/certifications/security/v7/)

## comptia-secplus-267 · 4.5 · scenario · medium
A company wants laptops that are missing current OS patches or have antivirus disabled to be placed on a remediation VLAN when they connect, instead of the corporate network. What provides this?

- A. A DNS sinkhole on the corporate resolvers  
  _Why not:_ A sinkhole redirects lookups for malicious domains.
- **B. Network access control with posture assessment**
- C. A web application firewall in front of the intranet  
  _Why not:_ A WAF protects web apps, not network admission.
- D. File integrity monitoring on each laptop  
  _Why not:_ FIM watches files but doesn't control network access.

**Why:** Network access control can check a device's health, or posture, such as patch level and antivirus status, when it connects, and place non-compliant devices on a restricted remediation network.

Docs: [Security+ Certification V7 (Retiring Version)](https://www.comptia.org/en-us/certifications/security/v7/)

## comptia-secplus-268 · 4.5 · concept · hard
How does extended detection and response (XDR) differ from endpoint detection and response (EDR)?

- A. XDR works only on mobile phones, while EDR works only on servers and desktops.  
  _Why not:_ Neither is limited that way.
- B. XDR replaces network firewalls, while EDR replaces traditional antivirus tools.  
  _Why not:_ Neither replaces those controls.
- **C. XDR correlates endpoint, network, email, and cloud data; EDR covers endpoints.**
- D. XDR is a fully manual process, while EDR is completely automated end to end.  
  _Why not:_ Both use automation.

**Why:** EDR monitors and responds on endpoints. XDR extends detection and response by correlating telemetry from several sources, such as endpoints, network, email, identity, and cloud.

Docs: [Security+ Certification V7 (Retiring Version)](https://www.comptia.org/en-us/certifications/security/v7/)

## comptia-secplus-269 · 4.6 · concept · hard
What security benefit do just-in-time (JIT) permissions provide for administrators?

- A. They give administrators permanent rights, so they never wait for access.  
  _Why not:_ Permanent rights are what JIT avoids.
- **B. They grant elevated rights only when needed, for a limited time.**
- C. They remove the need to log any administrative actions at all.  
  _Why not:_ Logging is still required.
- D. They let administrators share one account to simplify their auditing.  
  _Why not:_ Shared accounts weaken accountability.

**Why:** Just-in-time permissions grant elevated access only when it's needed and only for a limited period, so there are no standing privileged rights for attackers to abuse.

Docs: [Security+ Certification V7 (Retiring Version)](https://www.comptia.org/en-us/certifications/security/v7/)

## comptia-secplus-270 · 4.6 · scenario · easy
A hospital grants access by job function: everyone in the Nurse role gets the same chart permissions, and moving to a different job means changing roles. Which access control model is this?

- A. Mandatory access control  
  _Why not:_ MAC uses classification labels and clearances.
- B. Discretionary access control  
  _Why not:_ DAC lets resource owners decide access.
- **C. Role-based access control**
- D. Rule-based access control  
  _Why not:_ Rule-based control applies conditions such as time or location to everyone.

**Why:** Role-based access control assigns permissions to roles that match job functions, and users get permissions through their role membership.

Docs: [Security+ Certification V7 (Retiring Version)](https://www.comptia.org/en-us/certifications/security/v7/)

## comptia-secplus-271 · 4.6 · concept · hard
A web app already uses OAuth to get delegated access to users' data, but it also needs a standard way to learn who the user is. What adds that identity layer?

- A. LDAP, which stores directory entries in a hierarchy  
  _Why not:_ LDAP is a directory protocol, not a layer on OAuth.
- B. RADIUS, which authenticates network access requests  
  _Why not:_ RADIUS is for network access authentication.
- C. Kerberos, which issues tickets inside a Windows domain  
  _Why not:_ Kerberos is used inside domains, not as an OAuth extension.
- **D. OpenID Connect, which adds authentication on top of OAuth**

**Why:** OAuth is an authorization framework. OpenID Connect builds an authentication layer on top of it, returning an ID token that tells the app who the user is.

Docs: [SP 800-63-4, Digital Identity Guidelines](https://csrc.nist.gov/pubs/sp/800/63/4/final), [Security+ Certification V7 (Retiring Version)](https://www.comptia.org/en-us/certifications/security/v7/)

## comptia-secplus-272 · 4.7 · scenario · medium
A three-person SOC automates enrichment of every alert with threat intelligence, asset owner, and recent log-ins, saving each analyst about two hours a day. Which benefit of automation does this show most directly?

- **A. Acting as a workforce multiplier**
- B. Removing every single point of failure  
  _Why not:_ Automation can introduce single points of failure.
- C. Eliminating the need for human analysts  
  _Why not:_ Analysts are still needed for judgment.
- D. Reducing the cost of the SIEM license  
  _Why not:_ Licensing costs aren't the benefit shown.

**Why:** Automation acts as a workforce multiplier, letting a small team handle more work by removing repetitive tasks and freeing analysts for higher-value analysis.

Docs: [Security+ Certification V7 (Retiring Version)](https://www.comptia.org/en-us/certifications/security/v7/)

## comptia-secplus-273 · 4.7 · concept · hard
Why do teams add automated security tests to the continuous integration pipeline instead of testing only before a yearly release?

- A. Because CI pipelines can't run at all unless security tests are included.  
  _Why not:_ Pipelines can run without them; they're just less safe.
- B. Because automated tests remove any need for peer code reviews afterward.  
  _Why not:_ Reviews still add value.
- C. Because yearly testing is forbidden by most security regulations today.  
  _Why not:_ There's no such general rule.
- **D. Because every change is checked consistently, catching issues early.**

**Why:** Continuous integration and testing is a core automation use case. Running security tests on every change applies checks consistently and catches problems early, when they're easier and cheaper to fix.

Docs: [Security+ Certification V7 (Retiring Version)](https://www.comptia.org/en-us/certifications/security/v7/)

## comptia-secplus-274 · 4.7 · concept · hard
A contractor builds dozens of automation scripts and then leaves. Nobody else understands them, and they start failing after an API change. Which automation consideration was overlooked?

- **A. Ongoing supportability of the automation**
- B. The cost of the cloud storage used by the scripts  
  _Why not:_ Storage cost isn't the problem described.
- C. The speed of the network the scripts run on  
  _Why not:_ Network speed isn't the problem.
- D. The color scheme of the automation dashboard  
  _Why not:_ Dashboards aren't the issue.

**Why:** Automation must be maintained as systems change. Ongoing supportability, through documentation, ownership, and skills, is a key consideration alongside complexity and technical debt.

Docs: [Security+ Certification V7 (Retiring Version)](https://www.comptia.org/en-us/certifications/security/v7/)

## comptia-secplus-275 · 4.8 · concept · hard
During an active ransomware outbreak, responders disconnect infected hosts from the network and block the attacker's command-and-control domains, but they haven't yet removed the malware. Which incident response activity is this?

- A. Eradication  
  _Why not:_ Eradication removes the threat, which hasn't happened yet.
- B. Recovery  
  _Why not:_ Recovery restores systems to normal operation.
- C. Lessons learned  
  _Why not:_ Lessons learned comes after the incident ends.
- **D. Containment**

**Why:** Containment limits the spread and impact of an incident, for example by isolating hosts and blocking attacker infrastructure. Removing the malware comes afterward, in eradication.

Docs: [SP 800-61 Rev. 3, Incident Response Recommendations and Considerations for Cybersecurity Risk Management: A CSF 2.0 Community Profile](https://csrc.nist.gov/pubs/sp/800/61/r3/final), [Security+ Certification V7 (Retiring Version)](https://www.comptia.org/en-us/certifications/security/v7/)

## comptia-secplus-276 · 4.8 · scenario · medium
Unlike last year's discussion-only exercise, the security team now wants staff to respond to a realistic, staged attack on test systems, using their real tools, to see how they actually perform. What kind of test is this?

- A. A tabletop exercise  
  _Why not:_ A tabletop is discussion-only.
- **B. A simulation**
- C. A document review  
  _Why not:_ A document review doesn't test actions.
- D. A lessons-learned meeting  
  _Why not:_ Lessons learned reviews a past incident.

**Why:** A simulation stages a realistic scenario that responders act on with real tools and procedures. A tabletop exercise only talks through the response.

Docs: [SP 800-61 Rev. 3, Incident Response Recommendations and Considerations for Cybersecurity Risk Management: A CSF 2.0 Community Profile](https://csrc.nist.gov/pubs/sp/800/61/r3/final), [Security+ Certification V7 (Retiring Version)](https://www.comptia.org/en-us/certifications/security/v7/)

## comptia-secplus-277 · 4.8 · concept · hard
A responder must collect evidence from a running, compromised server. In which order should these sources be collected?

- A. Disk image, then RAM, then CPU registers and cache  
  _Why not:_ This reverses the order, so volatile data is lost.
- B. Archived backups, then the disk image, then RAM  
  _Why not:_ Backups are the least volatile and come last.
- **C. CPU registers and cache, then RAM, then the disk image**
- D. RAM, then archived backups, then CPU registers  
  _Why not:_ Registers are more volatile than RAM, and backups come last.

**Why:** Evidence is collected in order of volatility, from the most short-lived to the most persistent: CPU registers and cache, then memory, then disk, and archived media last.

Docs: [SP 800-86, Guide to Integrating Forensic Techniques into Incident Response](https://csrc.nist.gov/pubs/sp/800/86/final), [Security+ Certification V7 (Retiring Version)](https://www.comptia.org/en-us/certifications/security/v7/)

## comptia-secplus-278 · 4.9 · scenario · hard
An investigator needs to know whether a compromised workstation attempted connections to an attacker's IP address last Tuesday and whether those connections were allowed. Which data source answers this most directly?

- A. The workstation's application crash logs  
  _Why not:_ Crash logs don't record network connections.
- B. The HR system's badge-access reports  
  _Why not:_ Badge data covers physical access.
- **C. The firewall logs for that day**
- D. The vulnerability scanner's latest report  
  _Why not:_ Scan reports list weaknesses, not traffic.

**Why:** Firewall logs record connection attempts between source and destination addresses and ports, and whether each was allowed or blocked.

Docs: [Security+ Certification V7 (Retiring Version)](https://www.comptia.org/en-us/certifications/security/v7/)

## comptia-secplus-279 · 4.9 · concept · hard
An attacker abused a web application's business logic to change other customers' orders, using valid sessions and normal-looking HTTPS traffic. Which data source is most likely to show what happened?

- A. The network switch's port statistics  
  _Why not:_ Port statistics don't show application actions.
- **B. The application's own logs of user actions**
- C. The data center's power usage logs  
  _Why not:_ Power logs aren't relevant.
- D. The wireless controller's client list  
  _Why not:_ A Wi-Fi client list doesn't show application actions.

**Why:** Application logs record actions within the application, such as which user changed which order and when. Network-level data shows only normal-looking HTTPS.

Docs: [Security+ Certification V7 (Retiring Version)](https://www.comptia.org/en-us/certifications/security/v7/)

## comptia-secplus-280 · 4.9 · concept · medium
Which information does an IPS log typically give an investigator?

- **A. The matched signature or rule, source and destination, and the action**
- B. A full disk image of every host involved in the flagged traffic  
  _Why not:_ IPS logs don't contain disk images.
- C. The employee's performance reviews and completed training records  
  _Why not:_ HR records aren't in IPS logs.
- D. The exact keystrokes typed on each endpoint during the session  
  _Why not:_ Keystrokes aren't captured by an IPS.

**Why:** IPS logs record which signature or rule matched, the traffic's source and destination, and whether the traffic was blocked or allowed.

Docs: [Security+ Certification V7 (Retiring Version)](https://www.comptia.org/en-us/certifications/security/v7/)

## comptia-secplus-281 · 5.1 · concept · hard
Under privacy laws such as GDPR, which role determines why and how personal data is processed?

- A. The data processor  
  _Why not:_ A processor acts on the controller's instructions.
- B. The data custodian  
  _Why not:_ A custodian handles day-to-day technical care of data.
- C. The data subject  
  _Why not:_ The data subject is the person the data is about.
- **D. The data controller**

**Why:** The data controller decides the purposes and means of processing personal data. A processor processes it on the controller's behalf.

Docs: [Security+ Certification V7 (Retiring Version)](https://www.comptia.org/en-us/certifications/security/v7/)

## comptia-secplus-282 · 5.1 · concept · hard
What is the main governance role of a board-level risk or security committee?

- A. Configuring firewalls and reviewing the daily SIEM alerts  
  _Why not:_ That is operational security work.
- **B. Setting direction and overseeing security, holding management to account**
- C. Writing the step-by-step procedures used by the help desk staff  
  _Why not:_ Procedures are written by operational teams.
- D. Running vulnerability scans against the production systems  
  _Why not:_ Scanning is an operational task.

**Why:** Boards and their committees provide governance: they set direction and risk appetite, oversee the security program, and hold management accountable. Operational tasks belong to staff.

Docs: [Security+ Certification V7 (Retiring Version)](https://www.comptia.org/en-us/certifications/security/v7/)

## comptia-secplus-283 · 5.1 · scenario · hard
A company with one global security policy expands into a country whose national law requires reporting certain breaches to a regulator within 72 hours. Its current policy allows 30 days. What should the company do?

- A. Keep the 30-day rule, because the global policy takes precedence over local law.  
  _Why not:_ Internal policy doesn't override law.
- B. Stop reporting breaches anywhere to avoid conflicting rules.  
  _Why not:_ Not reporting violates the law.
- **C. Update its policies and procedures to meet the stricter local requirement where it applies.**
- D. Report breaches only to customers, never to regulators.  
  _Why not:_ The law requires reporting to the regulator.

**Why:** Governance must account for external considerations, including regional, national, and local laws. Where a stricter law applies, policies and procedures must be updated to comply.

Docs: [Security+ Certification V7 (Retiring Version)](https://www.comptia.org/en-us/certifications/security/v7/)

## comptia-secplus-284 · 5.2 · concept · hard
New managers keep confusing risk appetite with risk tolerance. Which statement explains them correctly?

- **A. Appetite is the overall risk the organization will pursue; tolerance is the acceptable variation for a specific risk.**
- B. Appetite covers only IT risks, while tolerance covers only the organization's financial risks.  
  _Why not:_ Neither is limited to one risk type.
- C. Appetite is calculated using ALE, while tolerance is calculated using SLE for each asset.  
  _Why not:_ Neither is defined by those formulas.
- D. They are identical terms that every risk framework uses interchangeably for the same idea.  
  _Why not:_ They are related but distinct.

**Why:** Risk appetite is the overall level of risk an organization is willing to accept in pursuit of its goals. Risk tolerance is the acceptable variation around that for specific risks or objectives.

Docs: [SP 800-30 Rev. 1, Guide for Conducting Risk Assessments](https://csrc.nist.gov/pubs/sp/800/30/r1/final), [Security+ Certification V7 (Retiring Version)](https://www.comptia.org/en-us/certifications/security/v7/)

## comptia-secplus-285 · 5.2 · scenario · hard
A data breach would cost an estimated $400,000 each time it occurs, and is expected once every five years. What is the annualized loss expectancy?

- A. $2,000,000  
  _Why not:_ This multiplies by 5 instead of dividing.
- B. $400,000  
  _Why not:_ This is the single loss expectancy, not the annual figure.
- C. $40,000  
  _Why not:_ This uses an ARO of 0.1, or once every ten years.
- **D. $80,000**

**Why:** The annualized rate of occurrence is 1/5, or 0.2. ALE = SLE x ARO = $400,000 x 0.2 = $80,000.

Docs: [SP 800-30 Rev. 1, Guide for Conducting Risk Assessments](https://csrc.nist.gov/pubs/sp/800/30/r1/final), [Security+ Certification V7 (Retiring Version)](https://www.comptia.org/en-us/certifications/security/v7/)

## comptia-secplus-286 · 5.2 · concept · hard
In a business impact analysis, what does mean time to repair (MTTR) measure?

- A. The average time between failures of a component  
  _Why not:_ That is MTBF.
- **B. The average time it takes to restore a failed component to service**
- C. The maximum amount of data loss the business can accept  
  _Why not:_ That is the recovery point objective.
- D. The longest outage the business can survive  
  _Why not:_ That relates to the recovery time objective or maximum tolerable downtime.

**Why:** MTTR is the average time needed to repair a failed component and return it to service. MTBF measures time between failures; RPO and RTO set data loss and outage limits.

Docs: [Security+ Certification V7 (Retiring Version)](https://www.comptia.org/en-us/certifications/security/v7/)

## comptia-secplus-287 · 5.2 · concept · medium
A legacy system can't support encryption, the cost of replacing it is greater than the expected loss, and management signs a documented exception reviewed every six months. Which risk strategy is this?

- A. Risk avoidance  
  _Why not:_ Avoidance would stop using the system.
- B. Risk transfer  
  _Why not:_ Transfer shifts the impact, for example through insurance.
- **C. Risk acceptance**
- D. Risk mitigation  
  _Why not:_ Mitigation would add controls to reduce the risk.

**Why:** Risk acceptance means knowingly accepting a risk, often through a documented and periodically reviewed exception, when treating it costs more than the potential loss.

Docs: [SP 800-30 Rev. 1, Guide for Conducting Risk Assessments](https://csrc.nist.gov/pubs/sp/800/30/r1/final), [Security+ Certification V7 (Retiring Version)](https://www.comptia.org/en-us/certifications/security/v7/)

## comptia-secplus-288 · 5.3 · concept · hard
Two universities want to record their intention to cooperate on a research network, without creating binding legal obligations yet. Which agreement fits?

- A. A service level agreement  
  _Why not:_ An SLA sets binding service levels.
- B. A master service agreement  
  _Why not:_ An MSA sets binding general terms between a customer and a vendor.
- C. A non-disclosure agreement  
  _Why not:_ An NDA binds parties to confidentiality.
- **D. A memorandum of understanding**

**Why:** A memorandum of understanding records the parties' shared intent and expectations. It's usually not legally binding, unlike an MOA or contract.

Docs: [Security+ Certification V7 (Retiring Version)](https://www.comptia.org/en-us/certifications/security/v7/)

## comptia-secplus-289 · 5.3 · concept · hard
Two companies form a joint venture and need a document that sets out each partner's contributions, responsibilities, and share of profits. Which agreement is this?

- **A. A business partners agreement**
- B. A memorandum of understanding  
  _Why not:_ An MOU records intent but usually isn't binding.
- C. A service level agreement  
  _Why not:_ An SLA defines service performance.
- D. A work order  
  _Why not:_ A work order covers a specific task under an existing agreement.

**Why:** A business partners agreement defines how partners share responsibilities, contributions, and profits, and how decisions are made.

Docs: [Security+ Certification V7 (Retiring Version)](https://www.comptia.org/en-us/certifications/security/v7/)

## comptia-secplus-290 · 5.3 · scenario · medium
Before choosing a cloud backup vendor, a company sends each candidate a standard set of questions about encryption, access control, incident handling, and audits, and compares the answers. What is this activity?

- A. A service level agreement  
  _Why not:_ No one is testing the vendors' systems.
- **B. A master service agreement**
- C. A non-disclosure agreement  
  _Why not:_ These are candidates, not existing vendors.
- D. A memorandum of understanding  
  _Why not:_ Rules of engagement govern testing scope.

**Why:** Vendor questionnaires are part of due diligence during vendor assessment and selection. They gather comparable security information before a contract is signed.

Docs: [Security+ Certification V7 (Retiring Version)](https://www.comptia.org/en-us/certifications/security/v7/)

## comptia-secplus-291 · 5.4 · concept · easy
In privacy regulations, who is the data subject?

- A. The company that collects the data  
  _Why not:_ The collecting company is usually the controller.
- B. The vendor that stores the data  
  _Why not:_ A storage vendor is usually a processor.
- **C. The person whom the personal data is about**
- D. The regulator that enforces the law  
  _Why not:_ Regulators enforce the law.

**Why:** The data subject is the individual whom the personal data identifies or describes.

Docs: [Security+ Certification V7 (Retiring Version)](https://www.comptia.org/en-us/certifications/security/v7/)

## comptia-secplus-292 · 5.4 · concept · hard
How does due diligence differ from due care in security compliance?

- **A. Diligence investigates and verifies risks; care acts responsibly on them.**
- B. Due diligence applies only to vendors, and due care only to employees.  
  _Why not:_ Both apply broadly.
- C. Due diligence is a type of encryption, and due care is a type of backup.  
  _Why not:_ Neither is a technology.
- D. Due diligence happens after a breach, and due care happens before one.  
  _Why not:_ Both are continuous, not tied to a breach.

**Why:** Due diligence means investigating and understanding risks and verifying that controls work. Due care means taking the reasonable actions a prudent organization would take to address them.

Docs: [Security+ Certification V7 (Retiring Version)](https://www.comptia.org/en-us/certifications/security/v7/)

## comptia-secplus-293 · 5.4 · scenario · medium
A software vendor's contract requires it to maintain an independent security certification. The certification lapses, and a major customer invokes a clause allowing it to end the contract early. Which consequence of non-compliance is this?

- A. A criminal sanction  
  _Why not:_ No criminal case is involved.
- B. A loss of license to operate  
  _Why not:_ No operating license was revoked.
- C. A regulatory fine  
  _Why not:_ No regulator imposed a fine.
- **D. A contractual impact**

**Why:** Breaking compliance commitments made in a contract leads to contractual impacts, such as termination rights, penalties, or lost business.

Docs: [Security+ Certification V7 (Retiring Version)](https://www.comptia.org/en-us/certifications/security/v7/)

## comptia-secplus-294 · 5.5 · concept · hard
Why does an internal audit function usually report to the board's audit committee rather than to the IT department it reviews?

- A. To give the audit team access to the IT budget  
  _Why not:_ Budget access isn't the reason.
- **B. To keep the auditors independent of the areas they assess**
- C. To let IT approve the audit findings before they're reported  
  _Why not:_ Letting IT approve findings undermines independence.
- D. To avoid producing any written audit reports  
  _Why not:_ Audits produce written reports.

**Why:** Internal auditors must be independent of the functions they review. Reporting to the audit committee protects their objectivity.

Docs: [Security+ Certification V7 (Retiring Version)](https://www.comptia.org/en-us/certifications/security/v7/)

## comptia-secplus-295 · 5.5 · scenario · hard
A company hires testers to try to enter its data center by tailgating, cloning badges, and talking their way past reception, under signed rules of engagement. What type of assessment is this?

- **A. A physical penetration test**
- B. A vulnerability scan  
  _Why not:_ A vulnerability scan probes systems with software.
- C. A code review  
  _Why not:_ Code reviews examine source code.
- D. A defensive tabletop exercise  
  _Why not:_ A tabletop is a discussion, not an attempt to get in.

**Why:** A physical penetration test attempts to bypass physical security controls, such as doors, badges, and reception staff, under agreed rules of engagement.

Docs: [SP 800-115, Technical Guide to Information Security Testing and Assessment](https://csrc.nist.gov/pubs/sp/800/115/final), [Security+ Certification V7 (Retiring Version)](https://www.comptia.org/en-us/certifications/security/v7/)

## comptia-secplus-296 · 5.5 · concept · medium
Testers receive full network diagrams, source code, and administrator documentation before an engagement, so they can test as deeply as possible in the time available. Which test environment is this?

- A. Unknown environment  
  _Why not:_ Unknown environment testers start with little or no information.
- B. Partially known environment  
  _Why not:_ Partially known testers get only some information.
- **C. Known environment**
- D. Passive environment  
  _Why not:_ Passive isn't one of the environment types.

**Why:** In a known environment test, testers get full information about the systems, which allows a thorough examination in the time available.

Docs: [SP 800-115, Technical Guide to Information Security Testing and Assessment](https://csrc.nist.gov/pubs/sp/800/115/final), [Security+ Certification V7 (Retiring Version)](https://www.comptia.org/en-us/certifications/security/v7/)

## comptia-secplus-297 · 5.6 · concept · hard
Awareness training describes three kinds of anomalous behavior. Which example is risky behavior, rather than unexpected or unintentional behavior?

- A. An employee who normally works days suddenly logs in at 3 a.m. from abroad.  
  _Why not:_ This is unexpected behavior.
- B. An employee mistypes an email address and sends a file to the wrong person.  
  _Why not:_ This is unintentional behavior.
- C. An employee forgets to lock their screen once while stepping away.  
  _Why not:_ This is unintentional behavior.
- **D. An employee knowingly disables antivirus to install unapproved software.**

**Why:** Risky behavior is a deliberate choice that knowingly increases risk, such as disabling security tools. Unexpected behavior departs from normal patterns, and unintentional behavior is a mistake.

Docs: [Security+ Certification V7 (Retiring Version)](https://www.comptia.org/en-us/certifications/security/v7/)

## comptia-secplus-298 · 5.6 · scenario · easy
Staff keep writing passwords on sticky notes because they must remember many different ones. What should awareness guidance recommend?

- A. Use the same password for every system.  
  _Why not:_ Reuse spreads one breach to every account.
- **B. Use an approved password manager.**
- C. Email passwords to yourself for safekeeping.  
  _Why not:_ Email isn't a secure place for passwords.
- D. Share passwords with a trusted coworker.  
  _Why not:_ Sharing passwords breaks accountability.

**Why:** An approved password manager stores unique, strong passwords securely, so users don't have to remember or write them down.

Docs: [Security+ Certification V7 (Retiring Version)](https://www.comptia.org/en-us/certifications/security/v7/)

## comptia-secplus-299 · 5.6 · scenario · easy
An employee receives a suspicious email asking them to confirm their payroll details through a link. What does good awareness training tell them to do?

- A. Use the same strong password for every system.  
  _Why not:_ Clicking may compromise the device or credentials.
- B. Use an approved password manager for passwords.  
  _Why not:_ Replying confirms the address to the attacker.
- **C. Email the passwords to yourself for safekeeping.**
- D. Share the passwords with a trusted coworker.  
  _Why not:_ Forwarding spreads the phishing email.

**Why:** Users should report suspected phishing through the official channel, such as a report button, without clicking links or replying, so the security team can respond.

Docs: [Security+ Certification V7 (Retiring Version)](https://www.comptia.org/en-us/certifications/security/v7/)

## comptia-secplus-300 · 5.6 · concept · hard
An executive reviews a confidential acquisition plan on a laptop during a crowded train ride. Which awareness topic most directly addresses this risk?

- A. Password complexity and rotation rules  
  _Why not:_ Passwords aren't the issue.
- B. Removable media and USB handling  
  _Why not:_ No removable media is involved.
- C. Software license compliance rules  
  _Why not:_ Licensing isn't relevant.
- **D. Situational awareness, such as shoulder surfing**

**Why:** Situational awareness training covers risks from surroundings, such as shoulder surfing in public, and practical defenses such as privacy screens and choosing where to work on sensitive material.

Docs: [Security+ Certification V7 (Retiring Version)](https://www.comptia.org/en-us/certifications/security/v7/)
