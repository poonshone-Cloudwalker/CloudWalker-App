# AIF-C01 (AWS Certified AI Practitioner): plan for 100 new questions

## Source (re-read 2026-12-02)

- **Exam guide:** https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01.html, version 1.2, published October 29, 2026. Earlier versions: 1.0 (March 26, 2026) and 1.1 (April 30, 2026).
- **Certification page:** https://aws.amazon.com/certification/certified-ai-practitioner/
- **Exam facts:**
  - 90 minutes, 65 questions: 50 scored and 15 unscored.
  - 100 USD.
  - Scaled score from 100 to 1,000; 700 to pass.
  - Pearson VUE test centre or online proctored.
  - The Italian and German versions retire after October 15, 2026.
- **Question formats:** multiple choice and multiple response. The app's packs hold single-answer questions only.
- **Domains and weights:** 20 / 24 / 28 / 14 / 14. These match the app's `domain_weights`.
- **Structure:** the guide's 14 task statements match the app's 14 subsections word for word, so no structural decision is needed.

## Targets

| Domain | Existing | Target | New |
|---|---|---|---|
| 1. Fundamentals of AI and ML | 40 | 60 | **+20** |
| 2. Fundamentals of GenAI | 48 | 72 | **+24** |
| 3. Applications of Foundation Models | 56 | 84 | **+28** |
| 4. Guidelines for Responsible AI | 28 | 42 | **+14** |
| 5. Security, Compliance, and Governance for AI Solutions | 28 | 42 | **+14** |
| **Total** | **200** | **300** | **100** |

## Per task statement (new or thin in the bank first)

The bank barely covers several guide topics. Counted across the 200 existing questions:

| Topic | Existing questions |
|---|---|
| Context engineering, jailbreaking, prompt hijacking, continued pre-training, confidence scoring | 0 each |
| Kiro, diffusion models, RLHF, ROUGE/BLEU, Neptune/Aurora as vector stores | 1 each |
| Agentic AI, MCP, Strands Agents, Amazon Quick, LLM-as-a-judge | about 2 each |

| Task | Focus | New |
|---|---|---|
| 1.1 Basic AI concepts | agentic AI vs GenAI vs ML, inference types (batch, real-time, asynchronous, serverless), data types, learning types | 7 |
| 1.2 Practical use cases | when AI/ML is not appropriate, traditional ML vs FMs (regulation, explainability, operational limits), managed AI services | 6 |
| 1.3 AI/ML lifecycle | pipeline components, model sources, managed vs self-hosted APIs, Amazon Quick and Kiro by stage, MLOps, model and business metrics | 7 |
| 2.1 GenAI concepts | context engineering, token pricing, chunking and embeddings, diffusion and multi-modal models; agentic: MCP, multi-agent patterns, memory, tool use, orchestration | 9 |
| 2.2 Capabilities and limitations | nondeterminism, interpretability, model selection factors, business metrics | 6 |
| 2.3 AWS GenAI infrastructure | Strands Agents, Bedrock AgentCore, Amazon Quick, Kiro, JumpStart; cost tradeoffs (provisioned throughput, Regional coverage, custom models) | 9 |
| 3.1 FM application design | prompt caching, inference parameters, Knowledge Bases, vector stores (OpenSearch, Aurora, Neptune, RDS for PostgreSQL), customization cost incl. distillation, agents | 8 |
| 3.2 Prompt engineering | chain-of-thought and few-shot, negative prompts, poisoning, hijacking and jailbreaking, Bedrock Prompt Management versioning | 7 |
| 3.3 Training and fine-tuning | continued pre-training, instruction tuning, transfer learning, distillation, data preparation, RLHF | 6 |
| 3.4 FM evaluation | Bedrock Model Evaluation, human review, ROUGE / BLEU / BERTScore, LLM-as-a-judge, evaluating RAG and agents, task completion and cost per interaction | 7 |
| 4.1 Responsible AI | Guardrails, sustainability in model choice, legal risks, dataset traits, bias vs variance, subgroup analysis and human audits | 8 |
| 4.2 Transparency and explainability | transparent vs opaque models, SageMaker Model Cards, open models and licensing, safety vs transparency tradeoffs, human-centred design | 6 |
| 5.1 Securing AI systems | AgentCore Identity, Policy in AgentCore, PrivateLink, Macie, prompt injection, output filtering, audit logging, grounding and confidence scoring | 8 |
| 5.2 Governance and compliance | Config, Inspector, Artifact, CloudTrail, Trusted Advisor; residency and retention; Generative AI Security Scoping Matrix; review cadence | 6 |
| **Total** | | **100** |

Every task gets at least 3.

## Mix (forced to target, as for the other foundational exams)

The existing 200 are:
- 161 scenario / 39 concept
- 33 easy / 114 medium / 53 hard
- answers A50 B50 C50 D50

| | New questions | Exam at 300 |
|---|---|---|
| Concept / scenario | 36 / 64 | 75 / 225 (25/75) |
| Easy / medium / hard | 42 / 36 / 22 | 75 / 150 / 75 (25/50/25) |
| Correct answers (A/B/C/D) | 25 each | 75 each |

## docLinks

Confirmed official AWS pages only (docs.aws.amazon.com, aws.amazon.com), each fetched before use.

## Pack and batches

- **New pack:** `content-packs/aws-aif-c01-practice-2.json`, packId `aws-aif-c01-practice-2`. The existing 200 questions and the AIF-C01 exam profile live in the published pack `aws-aif-c01-practice.json`, which stays unchanged.
- **New ids:** `aws-aif-c01-201` to `aws-aif-c01-300`.
- **Every new item:** `origin: "generated-practice"`, `reviewStatus: "draft"`.
- **Tags:** each item gets a `skill-<task>-<n>` tag, where n is the objective's position in the guide's list for that task.
- **Batch 1 (44):** Domains 1 + 2.
- **Batch 2 (28):** Domain 3.
- **Batch 3 (28):** Domains 4 + 5.
