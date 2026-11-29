# PAA plan: 41 → 300 (source: official exam guide PDF, downloaded 2026-11-29)

Weights confirmed against the guide: 13 / 17 / 33 / 22 / 15 (sum 100). Targets unchanged: 39 / 51 / 99 / 66 / 45.
Split rule: each domain's target divided across its guide bullets (objectives) as evenly as possible; existing questions are counted at subsection level.

| Obj | Guide objective (bullet) | New |
|---|---|---:|
| **1.1** | *now 3 → 20* | **+17** |
| 1.1a | State-based workflows (pages, transition routes, event handlers) in Workflow Builder / CX Agent Studio | 9 |
| 1.1b | System instructions and in-console prompt templates (few-shot, chain-of-thought) | 8 |
| **1.2** | *now 2 → 19* | **+17** |
| 1.2a | Securely connect and query enterprise proprietary data (Gemini Enterprise, Agent Search) | 9 |
| 1.2b | Ingest unstructured multimodal data (video, audio, images) into the workflow | 8 |
| **2.1** | *now 4 → 31* | **+27** |
| 2.1a | Configure coding agents with MCP servers, custom skills, tool access (Antigravity, Claude Code on Google Cloud) | 9 |
| 2.1b | Coding agents in secure sandboxes (GKE, Cloud Workstations, Antigravity) | 9 |
| 2.1c | Refactor code, optimize runtimes, patch application-layer vulnerabilities | 9 |
| **2.2** | *now 4 → 20* | **+16** |
| 2.2a | Skills, plugins, extension hooks, rules, subagents in Antigravity | 8 |
| 2.2b | Augment Antigravity with Agents CLI to build, scale, govern, optimize agents | 8 |
| **3.1** | *now 3 → 44* | **+41** |
| 3.1a | Model selection (LLM vs SLM, self-hosted vs SaaS, OSS vs proprietary) on cost, security, architecture | 11 |
| 3.1b | Build custom agents with open-source libraries (ADK) | 10 |
| 3.1c | Sessions and memory (Memory Bank, managed sessions) | 10 |
| 3.1d | Skills via Agents CLI (plugins, agent vs human mode) | 10 |
| **3.2** | *now 6 → 33* | **+27** |
| 3.2a | RAG pipelines and vector retrieval (embeddings, similarity, reranking; Vector Search, Agent Retrieval) | 9 |
| 3.2b | Agent permissions (Agent Identity) | 9 |
| 3.2c | Prebuilt and custom capabilities via Agent Registry, Google Cloud MCP servers, integration layers | 9 |
| **3.3** | *now 4 → 22* | **+18** |
| 3.3a | Orchestration with agentic protocols (MCP, A2A) | 9 |
| 3.3b | Multi-agent handoffs: parallel, sequential, graph (Agent Identity, Registry, Runtime, policies) | 9 |
| **4.1** | *now 4 → 38* | **+34** |
| 4.1a | Test sets: golden data, prompts, edge cases | 9 |
| 4.1b | Continuous evaluation pipelines for tool execution against success criteria | 9 |
| 4.1c | Choosing the framework: ADK evalset, Gen AI evaluation service, custom autoraters | 8 |
| 4.1d | Evaluate against a golden dataset for response and retrieval quality | 8 |
| **4.2** | *now 5 → 28* | **+23** |
| 4.2a | Choose runtime by use case, requirements, cost (Agent Runtime, Cloud Run, GKE) | 8 |
| 4.2b | Troubleshoot drift, tool latency, reasoning loops, system failures | 8 |
| 4.2c | Monitor and optimize for performance, reliability, cost (logic errors, latency, hallucinations) | 7 |
| **5.1** | *now 3 → 30* | **+27** |
| 5.1a | Authentication and secure tool execution (OAuth 2.0 agent-to-tool calls) | 7 |
| 5.1b | Principal Access Boundary policies with Agent Identity | 7 |
| 5.1c | Agent Gateway to monitor traffic and track agents | 7 |
| 5.1d | Governance and policy enforcement (Agent Registry, Model Armor) | 6 |
| **5.2** | *now 3 → 15* | **+12** |
| 5.2a | Safety frameworks and guardrails (Agent Gateway, Model Armor, HITL) | 6 |
| 5.2b | Secure data access and identity propagation (Agent Gateway, Registry) | 6 |
| | **Total new** | **259** |

Domain check: D1 39, D2 51, D3 99, D4 66, D5 45 = 300.

Mix for the 259 new: ~194 scenario / 65 concept; ~65 easy / 130 medium / 64 hard.
Answer positions: existing A11 B10 C10 D10 → new A64 B65 C65 D65 → 75 each at 300.
Ids gcp-paa-042 … gcp-paa-300. Batches of ~37 (7 batches), each validated before the next.
Pack: content-packs/gcp-paa-practice-2.json, packId gcp-paa-practice-2.
