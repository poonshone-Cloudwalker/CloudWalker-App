# AIB-C01 (AWS Certified AI Business Strategist): plan for 100 new questions

## Source (re-read 2026-12-01)

The official exam guide is at https://docs.aws.amazon.com/aws-certification/latest/ai-business-strategist-01/ai-business-strategist-01.html. Domain pages, in-scope services, and technologies and concepts were all read.

- **Domain weights:** 24 / 28 / 24 / 24, matching the app's `domain_weights`.
- **Exam details:**
  - 130 minutes.
  - Scaled score 100–1,000, minimum passing score 700, compensatory scoring.
  - Question types: multiple choice and multiple response. The app's packs carry single-answer questions only, so all new questions are multiple choice.
- **Not stated in the guide:** the question count and the price, so neither is used.
- **The exam prioritizes strategic decisions over technical implementation.** Coding, tuning, pipelines and configuring services are out of scope, and the questions stay at a business level.
- **In-scope services:**
  - Amazon Bedrock, Amazon SageMaker AI and Amazon Quick (basic application only).
  - AWS CAF and the shared responsibility model.
  - AWS AI pricing structures, AWS Cost Explorer, AWS Marketplace and AWS Pricing Calculator.

## Structure mismatch found

The guide is organized as 4 domains, 14 tasks and 58 skills. The 200 existing questions use 20 subsection labels, such as "1.3 AI agents" and "2.4 Business value, ROI, and cost", which are not in the guide. The domain names do match. The directive says not to rewrite existing questions, so they stay as they are.

**Decided 2026-12-01:** new questions use the official task wording as their subsection, for example "1.2 Identify and select appropriate AI solution types". Relabeling the existing 200 would be a separate change, made only with approval.

## Targets

- **Bank today:** 200 built-in questions (`aws-aib-001` to `200`). Domains 48 / 56 / 48 / 48. Correct answers A48 B53 C52 D47.
- **At 300:** 72 / 84 / 72 / 72, so **+24 / +28 / +24 / +24 = 100**.
- **New ids:** `aws-aib-201` to `aws-aib-300`.
- **New pack:** `content-packs/aws-aib-c01-practice.json`, packId `aws-aib-c01-practice`.
- **Every new item:** `origin: "generated-practice"`, `reviewStatus: "draft"`.
- **Correct answers:** new A27 B22 C23 D28, so the exam ends at 75 / 75 / 75 / 75.

## Per task (at least 3 each, and every one of the 58 skills covered at least once)

| Task | Skills (from the guide) | New |
|---|---|---|
| 1.1 Describe core AI concepts and define terminology | 1.1.1–1.1.6: concepts in business terms, AI vs ML vs GenAI, structured vs unstructured data, data quality, training on historical data, ISO/IEC 23053 and 42001 | 10 |
| 1.2 Identify and select appropriate AI solution types | 1.2.1–1.2.4: rules vs AI, AI agents (autonomy, tool use, agent-to-agent, orchestration), monitoring for drift, classifying tools to curb shadow AI | 8 |
| 1.3 Apply GenAI concepts and techniques | 1.3.1–1.3.3: prompt engineering, token and context limits, RAG vs fine-tuning | 6 |
| **D1** | | **24** |
| 2.1 Develop AI strategies that align with business objectives | 2.1.1–2.1.5: high-impact use cases, build-buy-partner, scale/pause/terminate prioritization, when AI is not the answer, transition considerations | 11 |
| 2.2 Measure and demonstrate AI business value | 2.2.1–2.2.5: tangible and intangible KPIs, baselines, ROI frameworks, leading indicators, cost controls (pricing models, Savings Plans, Pricing Calculator, Cost Explorer) | 11 |
| 2.3 Position AI for competitive advantage | 2.3.1–2.3.4: competitive landscape, business model transformation, sustainable advantage, investment level by maturity | 6 |
| **D2** | | **28** |
| 3.1 Apply responsible AI principles to business decisions | 3.1.1–3.1.4: principles in scenarios, tradeoffs, governance by design, human oversight and safeguards | 8 |
| 3.2 Establish AI governance structures and ensure regulatory compliance | 3.2.1–3.2.4: cross-functional governance, regulatory risks, access control and data security, risk classification | 8 |
| 3.3 Identify enterprise AI risks and direct mitigation strategies | 3.3.1–3.3.4: production controls and monitoring, bias across the lifecycle and bias drift, harmful content and IP, reliability (hallucinations, degradation, drift) | 8 |
| **D3** | | **24** |
| 4.1 Assess AI business readiness and maturity | 4.1.1–4.1.4: readiness dimensions, maturity models, gaps across people, process, technology and governance, investment pathways | 5 |
| 4.2 Establish data and infrastructure foundations for AI | 4.2.1–4.2.3: data readiness and silos, data strategy and ownership, infrastructure | 4 |
| 4.3 Lead enterprise-wide change and build AI-ready workforce capabilities | 4.3.1–4.3.6: sponsorship and champions, cross-functional teams, communication, cultural barriers, literacy programs, human-AI role balance | 8 |
| 4.4 Scale AI from pilots to enterprise-wide deployments | 4.4.1–4.4.6: envision, experiment, launch, scale; quick wins; CoE; feedback and metrics; pilot to production; continuity while scaling | 7 |
| **D4** | | **24** |

Every new question carries a skill tag (for example `skill-2-2-3`), so coverage can be checked skill by skill.

## Mix

The existing 200 are 52 concept / 148 scenario, and 39 easy / 139 medium / 22 hard.

- **Concept / scenario:** reaching 25 / 75 across the exam needs 23 concept and 77 scenario among the new 100. That also suits a scenario-led business exam.
- **Difficulty:** reaching 25 / 50 / 25 across the exam needs 36 easy / 11 medium / 53 hard. Applying 25 / 50 / 25 to the new 100 only would end the exam at 21 / 55 / 24. **Decided 2026-12-01: force the whole exam to target.** The new 100 are 23 concept / 77 scenario and 36 easy / 11 medium / 53 hard, ending the exam at 75 / 225 and 75 / 150 / 75.

## docLinks

- **Use:** confirmed official AWS pages only, such as the exam guide, the Amazon Bedrock Guardrails and Knowledge Bases documentation, AWS CAF, the shared responsibility model, the Well-Architected Responsible AI Lens, AWS Pricing Calculator, Cost Explorer and Marketplace. Each URL is fetched before use.
- **Not linked:** ISO/IEC 23053 and 42001, because iso.org is not reachable from this environment.

## Batches

- **Batch 1 (24):** Domain 1.
- **Batch 2 (28):** Domain 2.
- **Batch 3 (24):** Domain 3.
- **Batch 4 (24):** Domain 4.
