# CDL batch 5 (Domain 5, gcp-cdl-255..285)

All drafts (`origin: generated-practice`, `reviewStatus: draft`). Bold = correct answer.

## gcp-cdl-255 · 5.1a · scenario · medium
A company's cloud bill suddenly triples. Investigation shows attackers used stolen credentials to run large numbers of VMs mining cryptocurrency. What is this threat called?

- A. Phishing  
  _Why not:_ Phishing may have stolen the credentials, but the attack is cryptomining.
- **B. Cryptomining (cryptojacking)**
- C. Physical damage  
  _Why not:_ No physical damage occurred.
- D. Data residency violation  
  _Why not:_ Data location isn't the issue.

**Why:** Cryptomining attacks hijack computing resources to mine cryptocurrency, driving up costs for the victim.

Docs: [Security Command Center overview](https://docs.cloud.google.com/security-command-center/docs/security-command-center-overview)

## gcp-cdl-256 · 5.1a · scenario · easy
Employees receive an email that looks like it's from IT, asking them to "verify" their password on a linked web page. What kind of threat is this?

- **A. Phishing**
- B. A DDoS attack  
  _Why not:_ DDoS floods systems with traffic.
- C. Cryptomining  
  _Why not:_ Cryptomining abuses computing resources.
- D. A misconfiguration  
  _Why not:_ Misconfiguration is an accidental setting error.

**Why:** Phishing uses deceptive messages to trick people into revealing credentials or other sensitive information.

Docs: [What is Zero Trust?](https://cloud.google.com/learn/what-is-zero-trust)

## gcp-cdl-257 · 5.1a · scenario · hard
Attackers breach a company through a small marketing vendor that had a connection into the company's network and weak security. Which threat category does this illustrate?

- A. Physical damage to a data center  
  _Why not:_ Nothing physical happened.
- B. An LLM prompt attack  
  _Why not:_ No AI system was attacked.
- **C. An unsecured third-party system**
- D. A denial-of-service attack  
  _Why not:_ The service wasn't flooded.

**Why:** Unsecured third-party systems with access to a company's environment can become a path for attackers.

Docs: [What is Zero Trust?](https://cloud.google.com/learn/what-is-zero-trust)

## gcp-cdl-258 · 5.1a · scenario · medium
A regional flood damages a company's only data center, and its systems are offline for a week. How can using a cloud provider's multiple locations reduce this kind of risk?

- A. By making floods impossible near any data centers  
  _Why not:_ Floods can't be prevented.
- B. By removing the need for any backups of business data  
  _Why not:_ Backups are still needed.
- C. By keeping all equipment in one larger, stronger building  
  _Why not:_ One building is still a single point of failure.
- **D. By running across several locations so one site's loss isn't fatal**

**Why:** Physical damage is a real threat. Cloud providers run many facilities, so workloads spread across zones or regions can keep running when one site is damaged.

Docs: [Google infrastructure security design overview](https://docs.cloud.google.com/docs/security/infrastructure/design)

## gcp-cdl-259 · 5.1b · concept · medium
How does security responsibility on premises differ from security in the cloud?

- A. On premises the provider secures hardware; in the cloud, the customer does  
  _Why not:_ This reverses the responsibilities.
- B. There is no difference at all in who secures which layers  
  _Why not:_ Responsibility is shared in the cloud.
- C. In the cloud, the customer has no security responsibilities left  
  _Why not:_ Customers keep important responsibilities.
- **D. On premises it secures every layer; in the cloud, it shares that**

**Why:** On premises, an organization is responsible for every layer. In the cloud, the provider secures the underlying infrastructure, and the customer secures its data, access, and configurations.

Docs: [Google infrastructure security design overview](https://docs.cloud.google.com/docs/security/infrastructure/design)

## gcp-cdl-260 · 5.1c · concept · medium
In a cloud security model, what does "control" mean for a customer?

- A. Physical ownership of the provider's data centers  
  _Why not:_ Customers don't own provider facilities.
- B. The right to block the provider's security patches  
  _Why not:_ Patching protects customers.
- C. Removing the need for any security audits  
  _Why not:_ Audits remain important.
- **D. Deciding who can access its data and how it's protected**

**Why:** Control means the customer decides how its data is accessed and protected, for example through IAM policies, encryption keys, and location choices.

Docs: [IAM overview](https://docs.cloud.google.com/iam/docs/overview)

## gcp-cdl-261 · 5.1d · scenario · medium
A company wants to stop employees from accidentally emailing files that contain customer credit card numbers outside the organization. Which security concept addresses this?

- A. Load balancing  
  _Why not:_ Load balancing spreads traffic.
- **B. Data loss prevention**
- C. Autoscaling  
  _Why not:_ Autoscaling adjusts capacity.
- D. Domain name service  
  _Why not:_ DNS resolves names.

**Why:** Data loss prevention detects sensitive data, such as card numbers, and prevents it from leaving the organization inappropriately.

Docs: [Sensitive Data Protection overview](https://docs.cloud.google.com/sensitive-data-protection/docs/sensitive-data-protection-overview)

## gcp-cdl-262 · 5.1d · scenario · medium
A few administrators have permanent full rights to change any system. Auditors flag this as a major risk. Which term describes these powerful accounts?

- A. Guest access  
  _Why not:_ Guest access is limited.
- B. Read-only access  
  _Why not:_ Read-only can't change systems.
- **C. Privileged access**
- D. Anonymous access  
  _Why not:_ Anonymous access has no identity.

**Why:** Privileged access means elevated rights to change systems or data. It's a prime target for attackers, so it should be tightly limited and monitored.

Docs: [IAM overview](https://docs.cloud.google.com/iam/docs/overview)

## gcp-cdl-263 · 5.1d · concept · medium
What does an organization's security posture describe?

- A. The physical layout of its offices  
  _Why not:_ Office layout isn't posture.
- B. The number of employees working in IT  
  _Why not:_ Headcount isn't posture.
- C. Its marketing message about safety  
  _Why not:_ Marketing isn't posture.
- **D. Its overall security strength and readiness**

**Why:** Security posture is the overall status of an organization's security, including its controls, configurations, and ability to detect and respond to threats.

Docs: [Security Command Center overview](https://docs.cloud.google.com/security-command-center/docs/security-command-center-overview)

## gcp-cdl-264 · 5.1d · concept · hard
How does cyber resilience differ from simply preventing attacks?

- A. It focuses only on blocking attacks at the firewall  
  _Why not:_ That's prevention only.
- **B. It is the ability to keep operating and recover after attacks**
- C. It means never storing any business data online  
  _Why not:_ Avoiding data storage isn't realistic.
- D. It removes the need for any incident response plan  
  _Why not:_ Incident response is part of resilience.

**Why:** Cyber resilience is the ability to anticipate, withstand, recover from, and adapt to attacks, not only to prevent them.

Docs: [Google infrastructure security design overview](https://docs.cloud.google.com/docs/security/infrastructure/design)

## gcp-cdl-265 · 5.1e · scenario · easy
A customer asks whether data stored in Google Cloud is encrypted even if it hasn't configured anything. What is the answer?

- A. No, each customer must build encryption itself  
  _Why not:_ Encryption at rest is on by default.
- B. Only for data that is written on weekends  
  _Why not:_ Encryption isn't time-based.
- **C. Yes, data at rest is encrypted by default**
- D. Only if each file is smaller than 1 GB  
  _Why not:_ Size doesn't matter.

**Why:** Google Cloud encrypts customer content at rest by default, without any action from the customer.

Docs: [Default encryption at rest](https://docs.cloud.google.com/docs/security/encryption/default-encryption)

## gcp-cdl-266 · 5.1e · concept · medium
Why does protecting encryption keys matter as much as encrypting the data itself?

- **A. Because anyone with the key can decrypt the data**
- B. Because keys make data larger  
  _Why not:_ Key handling isn't about data size.
- C. Because keys are needed only for backups  
  _Why not:_ Keys protect all encrypted data.
- D. Because encrypted data can't ever be decrypted  
  _Why not:_ Authorized key holders can decrypt it.

**Why:** Encryption turns data into unreadable ciphertext, and decryption with the right key turns it back. Whoever holds the key can read the data, so keys must be protected.

Docs: [Default encryption at rest](https://docs.cloud.google.com/docs/security/encryption/default-encryption)

## gcp-cdl-267 · 5.1f · scenario · medium
After a data change nobody expected, a manager needs to know which user changed the setting and when. Which security function answers this?

- A. Authentication  
  _Why not:_ Authentication verifies identity at sign-in.
- B. Authorization  
  _Why not:_ Authorization decides what someone may do.
- C. Encryption  
  _Why not:_ Encryption protects data contents.
- **D. Auditing**

**Why:** Auditing records who did what and when, through logs, so actions can be reviewed and investigated.

Docs: [Cloud Logging overview](https://docs.cloud.google.com/logging/docs/overview)

## gcp-cdl-268 · 5.1f · concept · easy
What does two-step verification (2SV) add to a password sign-in?

- **A. A second check, like a phone code**
- B. A longer minimum password length  
  _Why not:_ Length rules aren't 2SV.
- C. Permission to access every system  
  _Why not:_ 2SV verifies identity; it doesn't grant access.
- D. Automatic encryption of all files  
  _Why not:_ It doesn't encrypt files.

**Why:** Two-step verification adds a second step, such as a code or security key, so a stolen password alone isn't enough to sign in.

Docs: [What is Zero Trust?](https://cloud.google.com/learn/what-is-zero-trust)

## gcp-cdl-269 · 5.1g · scenario · medium
An analyst confirms that a server is compromised, then isolates it, blocks the attacker's addresses, and restores clean systems. Which SecOps activity is this?

- A. Threat intelligence  
  _Why not:_ Threat intelligence gathers information about threats.
- B. Security posture review  
  _Why not:_ Posture review assesses overall security.
- **C. Threat response**
- D. Compliance reporting  
  _Why not:_ Compliance reporting documents adherence to rules.

**Why:** Threat response covers the actions taken to contain, remove, and recover from a detected threat.

Docs: [Google Security Operations](https://cloud.google.com/security/products/security-operations)

## gcp-cdl-270 · 5.2a · concept · hard
Which list matches the layers of the AI stack that Google Cloud secures?

- A. Only the user interface and nothing else  
  _Why not:_ Security covers far more than the UI.
- **B. Infrastructure, data, models, platform, and agents**
- C. Only the billing account and invoices  
  _Why not:_ Billing isn't the AI stack.
- D. Only the office network and printers  
  _Why not:_ Office equipment isn't the AI stack.

**Why:** Google Cloud describes securing every layer of the AI stack: the infrastructure, data, models, platform, and agents.

Docs: [Securing AI](https://cloud.google.com/security/securing-ai)

## gcp-cdl-271 · 5.2b · concept · medium
Which source gives Google Threat Intelligence frontline knowledge from responding to real breaches?

- A. VirusTotal's crowdsourced file scans  
  _Why not:_ VirusTotal provides crowdsourced detection, not incident response.
- B. Customers' marketing surveys  
  _Why not:_ Marketing surveys aren't threat sources.
- **C. Mandiant's incident response expertise**
- D. Public weather forecasts  
  _Why not:_ Weather isn't threat intelligence.

**Why:** Google Threat Intelligence draws on Mandiant's frontline incident response expertise, alongside Google's global visibility and VirusTotal's crowdsourced detection.

Docs: [Google Threat Intelligence - know who's targeting you](https://cloud.google.com/security/products/threat-intelligence)

## gcp-cdl-272 · 5.2b · concept · medium
What does VirusTotal contribute to Google Threat Intelligence?

- **A. Crowdsourced detection from files and URLs worldwide**
- B. Physical security guards for Google's data centers  
  _Why not:_ It isn't physical security.
- C. Legal advice on new data protection regulations  
  _Why not:_ It doesn't provide legal advice.
- D. Monthly cloud billing reports for each customer  
  _Why not:_ It isn't a billing tool.

**Why:** VirusTotal contributes crowdsourced threat detection, based on files and URLs analyzed from submissions around the world.

Docs: [Google Threat Intelligence - know who's targeting you](https://cloud.google.com/security/products/threat-intelligence)

## gcp-cdl-273 · 5.2c · scenario · hard
A security team has thousands of findings and can't fix them all at once. What does Security Command Center offer to help?

- A. A way to hide findings so that the list looks shorter  
  _Why not:_ Hiding findings doesn't reduce risk.
- B. A guarantee that all of the findings are false alarms  
  _Why not:_ Findings aren't assumed false.
- C. Automatic deletion of all of the affected resources  
  _Why not:_ Deleting resources would disrupt the business.
- **D. Prioritizing risks so the most critical are fixed first**

**Why:** Security Command Center helps teams discover, prioritize, and remediate risks and misconfigurations, focusing effort on the issues that matter most.

Docs: [Security Command Center overview](https://docs.cloud.google.com/security-command-center/docs/security-command-center-overview)

## gcp-cdl-274 · 5.2d · scenario · hard
Analysts repeat the same steps for every phishing alert: checking the sender, quarantining emails, and resetting passwords. How can Google Security Operations speed this up?

- A. By removing the need for any alerts  
  _Why not:_ Alerts are still needed.
- B. By forwarding every alert to all employees  
  _Why not:_ Forwarding alerts creates noise.
- C. By turning off email filtering  
  _Why not:_ Disabling filtering increases risk.
- **D. By automating response steps with playbooks**

**Why:** Google Security Operations brings telemetry together and supports automated playbooks, accelerating detection and response for repetitive work.

Docs: [Google Security Operations](https://cloud.google.com/security/products/security-operations)

## gcp-cdl-275 · 5.2e · concept · medium
Which practice is part of Google's secure-by-design infrastructure?

- A. Buying standard servers and using them unchanged  
  _Why not:_ Google designs custom hardware.
- **B. Custom hardware, including chips that verify boot**
- C. Letting customers walk into data centers freely  
  _Why not:_ Data center access is tightly controlled.
- D. Relying only on passwords for every system  
  _Why not:_ Google uses many layers beyond passwords.

**Why:** Google designs its own servers and network equipment, including a custom security chip, to establish a hardware root of trust and verify that machines run trusted code.

Docs: [Google infrastructure security design overview](https://docs.cloud.google.com/docs/security/infrastructure/design)

## gcp-cdl-276 · 5.2f · scenario · medium
A company worries its AI assistant could reveal sensitive customer information in its responses. Which Google Cloud offering screens responses for this?

- A. Cloud CDN  
  _Why not:_ Cloud CDN caches content.
- B. Cloud DNS  
  _Why not:_ Cloud DNS resolves names.
- **C. Model Armor**
- D. Cloud Interconnect  
  _Why not:_ Interconnect is private connectivity.

**Why:** Model Armor screens both prompts and responses, and can detect and redact sensitive information to prevent leakage.

Docs: [Model Armor overview](https://docs.cloud.google.com/model-armor/overview)

## gcp-cdl-277 · 5.2g · scenario · easy
A small company needs its office network linked to its Google Cloud network through encrypted tunnels over the internet, without a dedicated line. Which product fits?

- **A. Cloud VPN**
- B. Cloud Interconnect  
  _Why not:_ Interconnect uses dedicated or partner connections.
- C. Cloud Logging  
  _Why not:_ Logging records events.
- D. Looker  
  _Why not:_ Looker is for BI.

**Why:** Cloud VPN connects networks securely through encrypted tunnels over the public internet, without dedicated physical connections.

Docs: [Cloud VPN overview](https://docs.cloud.google.com/network-connectivity/docs/vpn/concepts/overview)

## gcp-cdl-278 · 5.2g · scenario · easy
A company wants only its web servers to accept traffic on the web port, and to block all other inbound traffic to them. What should it configure?

- A. Cloud Storage classes  
  _Why not:_ Storage classes don't control traffic.
- B. A Looker dashboard  
  _Why not:_ Dashboards don't control traffic.
- C. A billing budget  
  _Why not:_ Budgets don't control traffic.
- **D. Firewall rules**

**Why:** Firewall rules allow or deny traffic based on settings such as source, destination, and port.

Docs: [VPC firewall rules](https://docs.cloud.google.com/vpc/docs/firewalls)

## gcp-cdl-279 · 5.2g · scenario · medium
A company's websites keep going down when their TLS certificates expire unnoticed. Which Google Cloud product helps acquire and manage these certificates?

- A. Pub/Sub messaging  
  _Why not:_ Pub/Sub is messaging.
- **B. Certificate Manager**
- C. Spot VMs for compute  
  _Why not:_ Spot VMs are discounted compute.
- D. BigQuery ML models  
  _Why not:_ BigQuery ML builds models.

**Why:** Certificate Manager helps acquire, deploy, and manage TLS certificates, reducing outages from expired certificates.

Docs: [Certificate Manager overview](https://docs.cloud.google.com/certificate-manager/docs/overview)

## gcp-cdl-280 · 5.2g · scenario · hard
A healthcare analytics firm must protect patient data even while it is being processed in memory, not just when stored or sent. Which Google Cloud offering addresses this?

- A. Cloud Storage Archive class  
  _Why not:_ Archive storage protects data at rest.
- B. Cloud CDN  
  _Why not:_ CDN caches content.
- **C. Confidential Computing**
- D. Cloud DNS  
  _Why not:_ DNS resolves names.

**Why:** Confidential Computing protects data in use by encrypting it in memory while it is processed.

Docs: [Confidential Computing overview](https://docs.cloud.google.com/confidential-computing/docs/confidential-computing-overview)

## gcp-cdl-281 · 5.2g · scenario · medium
A security team needs to collect and search logs from its Google Cloud resources to investigate incidents. Which product provides this?

- **A. Cloud Logging**
- B. Apigee  
  _Why not:_ Apigee manages APIs.
- C. AlloyDB  
  _Why not:_ AlloyDB is a database.
- D. Cloud Run functions  
  _Why not:_ Functions run code.

**Why:** Cloud Logging collects, stores, and lets teams search and analyze logs from Google Cloud and other sources.

Docs: [Cloud Logging overview](https://docs.cloud.google.com/logging/docs/overview)

## gcp-cdl-282 · 5.2g · scenario · easy
A manager wants contractors to view project reports but not change or delete any resources. Which Google Cloud service controls this?

- A. Cloud CDN caching  
  _Why not:_ CDN caches content.
- B. Cloud VPN tunnels  
  _Why not:_ VPN connects networks.
- C. Bigtable databases  
  _Why not:_ Bigtable is a database.
- **D. Cloud IAM roles**

**Why:** IAM controls who can do what on which resources, for example granting view-only roles.

Docs: [IAM overview](https://docs.cloud.google.com/iam/docs/overview)

## gcp-cdl-283 · 5.2h · concept · medium
How do transparency reports help Google Cloud earn customer trust?

- **A. By publishing data such as government requests**
- B. By hiding how customer data is being handled  
  _Why not:_ Hiding information erodes trust.
- C. By advertising new product discounts each month  
  _Why not:_ Discounts aren't transparency.
- D. By listing employees' personal contact details  
  _Why not:_ Personal details aren't published.

**Why:** Transparency reports publish information, such as data on government requests, so customers can see how their data is handled.

Docs: [Cloud compliance and regulations resources](https://cloud.google.com/security/compliance)

## gcp-cdl-284 · 5.2h · scenario · medium
A bank's risk team wants independent evidence that Google Cloud's controls meet recognized standards before approving it. What can Google Cloud provide?

- A. A verbal promise from a salesperson  
  _Why not:_ A promise isn't evidence.
- **B. Third-party audit reports and certifications**
- C. Access to Google's internal source code  
  _Why not:_ Source code isn't shared.
- D. A tour of its marketing office  
  _Why not:_ A tour isn't evidence.

**Why:** Google Cloud provides independent third-party audit reports and certifications against recognized standards through its compliance resources.

Docs: [Cloud compliance and regulations resources](https://cloud.google.com/security/compliance)

## gcp-cdl-285 · 5.2h · scenario · hard
A government contractor must run workloads under specific regulatory controls, such as data location and personnel access restrictions. Which Google Cloud offering helps apply these controls?

- A. Cloud CDN  
  _Why not:_ CDN caches content.
- **B. Assured Workloads**
- C. Spot VMs  
  _Why not:_ Spot VMs are discounted compute.
- D. Cloud Run functions  
  _Why not:_ Functions run code.

**Why:** Assured Workloads helps organizations meet regulatory requirements by applying controls such as data residency and personnel access restrictions to workloads.

Docs: [Overview of Assured Workloads](https://docs.cloud.google.com/assured-workloads/docs/overview), [Sovereign Cloud from Google](https://cloud.google.com/sovereign-cloud)
