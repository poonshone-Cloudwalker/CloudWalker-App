# SY0-701 (CompTIA Security+ V7): plan for 100 new questions

## Source (re-read 2026-11-30)

The official CompTIA page is https://www.comptia.org/en-us/certifications/security/v7/. It gives:

- **Exam details:**
  - Exam series code SY0-701, launched November 7, 2023.
  - Maximum of 90 questions, multiple-choice and performance-based.
  - 90 minutes, passing score 750 on a scale of 100–900.
- **Retirement:** English on June 11, 2027; Japanese, Portuguese, Spanish and Thai on August 13, 2027. The page labels V7 the "retiring version". V8 is now the recommended version.
- **Domain weights:** 12 / 22 / 18 / 28 / 20, matching the app's `domain_weights`.
- **Objectives:** the page's "exam objectives summary" lists the topics under each objective. The full objectives PDF is behind a download form and could not be fetched. The plan therefore uses the 28 objective titles already in the bank, which follow CompTIA's 1.1–5.6 numbering, plus the topic lists from that summary.
- **Price:** not shown on the page, so not used.

## Targets

- **Bank today:** 200 built-in questions (`comptia-secplus-001` to `200`). Domains 24 / 44 / 36 / 56 / 40. Correct answers A/B/C/D 50 each.
- **At 300:** 36 / 66 / 54 / 84 / 60, so **+12 / +22 / +18 / +28 / +20 = 100**.
- **New ids:** `comptia-secplus-201` to `comptia-secplus-300`.
- **New pack:** `content-packs/comptia-sy0-701-practice.json`, packId `comptia-sy0-701-practice`.
- **Every new item:** `origin: "generated-practice"`, `reviewStatus: "draft"`.

## Per objective (at least 3 each)

| Obj | Topics drawn from the official summary | Now | New |
|---|---|---|---|
| 1.1 | Control categories and types (technical, managerial, operational, physical; preventive, deterrent, detective, corrective, compensating, directive) | 6 | 3 |
| 1.2 | CIA, non-repudiation, AAA, zero trust (control/data plane), deception and disruption (honeypots, honeytokens) | 6 | 3 |
| 1.3 | Change management: approval, ownership, impact analysis, backout plans, maintenance windows, documentation, version control | 5 | 3 |
| 1.4 | PKI, encryption levels, key exchange, hashing and salting, digital signatures, obfuscation (tokenization, masking, steganography), blockchain | 7 | 3 |
| **D1** | | 24 | **12** |
| 2.1 | Nation-state, unskilled attacker, hacktivist, insider, organized crime, shadow IT; motivations | 7 | 4 |
| 2.2 | Message-based, file-based, voice, removable media, unsecure networks, supply chain, social engineering vectors | 9 | 4 |
| 2.3 | Application, OS, hardware, virtualization, cloud, mobile, web, supply chain, zero-day vulnerabilities | 10 | 5 |
| 2.4 | Malware, physical, network, application, cryptographic and password attacks; indicators | 10 | 5 |
| 2.5 | Segmentation, access control, allow lists, isolation, patching, configuration enforcement, hardening, decommissioning | 8 | 4 |
| **D2** | | 44 | **22** |
| 3.1 | Cloud responsibility, IaC, serverless, microservices, on-premises, virtualization, IoT, ICS/SCADA, RTOS, embedded | 10 | 4 |
| 3.2 | Device placement, security zones, fail-open/closed, jump servers, proxies, WAF, VPN, TLS, SD-WAN, SASE | 10 | 5 |
| 3.3 | Data types and classifications, data states, sovereignty, encryption, hashing, masking, tokenization, segmentation | 8 | 4 |
| 3.4 | High availability, hot/warm/cold sites, geographic dispersion, platform diversity, testing, backups, power | 8 | 5 |
| **D3** | | 36 | **18** |
| 4.1 | Secure baselines, hardening targets, wireless (WPA3, RADIUS), mobile (MDM, deployment models), application security, sandboxing | 7 | 4 |
| 4.2 | Acquisition, assignment and ownership, inventory, disposal (sanitization, destruction, certification), retention | 5 | 3 |
| 4.3 | Identifying (scans, threat feeds, bug bounty), analysis (CVSS, false positives), remediation, validation, reporting | 7 | 3 |
| 4.4 | Log aggregation, alerting, SIEM, SCAP, benchmarks, agents, NetFlow, SNMP traps, alert tuning | 6 | 3 |
| 4.5 | Firewall rules, IDS/IPS signatures, web filtering, DNS filtering, email security (DMARC, DKIM, SPF), DLP, NAC, EDR/XDR | 8 | 3 |
| 4.6 | Provisioning, SSO, federation, MFA, password practices, access models, privileged access (JIT, vaulting) | 8 | 3 |
| 4.7 | Automation use cases, benefits, and considerations (complexity, cost, single point of failure, technical debt) | 4 | 3 |
| 4.8 | IR process, training, tabletop and simulation tests, root cause analysis, threat hunting, forensics (chain of custody, legal hold) | 7 | 3 |
| 4.9 | Log data (firewall, application, endpoint, OS, IPS, network, metadata) and other sources (scans, dashboards, packet captures) | 4 | 3 |
| **D4** | | 56 | **28** |
| 5.1 | Policies, standards, procedures, external considerations, governance structures, data roles (owner, controller, processor, custodian) | 7 | 3 |
| 5.2 | Risk identification, assessment, analysis (SLE, ALE, ARO), register, appetite and tolerance, strategies, BIA (RTO, RPO, MTTR, MTBF) | 9 | 4 |
| 5.3 | Vendor assessment, due diligence, agreements (SLA, MOA, MOU, MSA, NDA, BPA), monitoring, questionnaires, rules of engagement | 6 | 3 |
| 5.4 | Compliance reporting, consequences of non-compliance, monitoring, privacy (data subject, controller vs processor, right to be forgotten) | 6 | 3 |
| 5.5 | Attestation, internal and external audits, penetration testing types and environments | 6 | 3 |
| 5.6 | Phishing campaigns, anomalous behavior recognition, user guidance and training, reporting, monitoring | 6 | 4 |
| **D5** | | 40 | **20** |
| **Total** | | **200** | **100** |

New questions lean toward objectives where the bank is thin (4.7, 4.9, 1.3, 4.2), while every objective gets at least 3.

## Mix (decided 2026-11-30: force the whole exam to target)

The existing 200 are 192 scenario / 8 concept, and 65 easy / 113 medium / 22 hard.

- **Exam at 300:** 75 concept / 225 scenario; 75 easy / 150 medium / 75 hard.
- **So the new 100 are:** 67 concept / 33 scenario; 10 easy / 37 medium / 53 hard.
- **Correct answers:** 25 at each position, keeping 75 / 75 / 75 / 75.

Concept questions still test applied understanding (for example, "which control type", "which metric", "what does X protect against"), not bare definitions alone.

## docLinks (decided: CompTIA + NIST)

- **Every new question:** the confirmed V7 objectives page.
- **Where a NIST publication directly covers the topic:** that publication's official csrc.nist.gov page as well. Each URL is fetched and confirmed before use.

## Batches

- **Batch 1 (34):** D1 12 + D2 22.
- **Batch 2 (32):** D3 18 + D4 4.1–4.4 (14).
- **Batch 3 (34):** D4 4.5–4.9 (14) + D5 20.

After each batch: build, near-duplicate check against all 200 existing stems, app import check, review file, commit and push to the working branch, then report.
