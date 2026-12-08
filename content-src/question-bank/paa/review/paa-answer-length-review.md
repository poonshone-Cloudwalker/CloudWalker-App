# Answer-length re-authoring review — PAA

Pack file: `content-packs/gcp-paa-practice.json`  
Pack version: 2026.12.08  
Checksum: `612a556823b4a5439dd80789a7531232323251de731c15b7394df2c8d112a56c`

This batch re-authors 31 questions whose correct answer was a length giveaway. Over-long correct options are shortened to a concise but complete form (key decision preserved); `correct_index`, rationales and docLinks are unchanged, so answer-letter counts and the supported facts are preserved.

---
### gcp-paa-001

- **Domain:** 1. Building agents using low-code tools (D1) — 1.1 Configuring agentic workflows and behavior using low-code tools
- **Type / difficulty:** scenario / easy

**Stem:** A support team wants a conversational agent with clear stages: verify the customer, look up the order, then offer a refund or replacement. The conversation must move between stages based on what the customer says, and a timeout or unexpected input must be handled gracefully. The team has no developers available. Which approach fits best?

- [x] Build a state-based workflow with pages, transition routes, and event handlers in a low-code tool.
- [ ] Write one long system prompt and hope the model follows the stages in order.
- [ ] Build a custom agent in code with an open-source library and host it on a self-managed cluster.
- [ ] Fine-tune a model on past support transcripts so it learns the stages.

**Correct rationale:** State-based workflows use pages for stages, transition routes to move between them, and event handlers for unexpected events. That structure is what the exam guide describes for low-code agentic workflows, and it needs no code.

**Why distractors are wrong:**
- A single prompt has no explicit state, so stage order and error handling are not enforced.
- Custom code works, but the team has no developers and the need is met by low-code tooling.
- Fine-tuning changes model behavior in general; it does not give explicit stages, routes, or event handling.

---
### gcp-paa-002

- **Domain:** 1. Building agents using low-code tools (D1) — 1.1 Configuring agentic workflows and behavior using low-code tools
- **Type / difficulty:** scenario / medium

**Stem:** An agent built in a low-code console labels incoming messages as billing, technical, or sales. Its labels are correct but the output format changes from reply to reply, which breaks the downstream system. The builder wants to fix this without writing code. What should the builder do?

- [ ] Add a second agent to reformat the first agent's replies every time.
- [x] Add few-shot examples to the prompt that show the exact output format.
- [ ] Remove the system instructions so the model is not over-constrained.
- [ ] Switch to a larger model and keep the instructions as they are.

**Correct rationale:** Few-shot examples in the system instructions or an in-console prompt template show the model the exact format to follow. That is a low-code way to make output more consistent.

**Why distractors are wrong:**
- A second agent adds cost and latency and treats a prompt problem as an architecture problem.
- Removing instructions makes format drift more likely, not less.
- A larger model may still vary its format; the instructions do not show the target format.

---
### gcp-paa-004

- **Domain:** 1. Building agents using low-code tools (D1) — 1.2 Connecting enterprise data to Gemini Enterprise
- **Type / difficulty:** scenario / medium

**Stem:** A company wants an agent to answer employee questions from internal HR policy documents. The documents are proprietary and access is limited by group. What is the best way to give the agent this knowledge?

- [ ] Paste all the policy text into the agent's system prompt.
- [ ] Train a new foundation model from scratch on the documents.
- [ ] Publish the documents on a public website so the agent can read them.
- [x] Connect the agent to the documents through Gemini Enterprise and Agent Search.

**Correct rationale:** The guide describes configuring agents to connect to and query enterprise proprietary data securely, for example through Gemini Enterprise and Agent Search. This keeps the data in its source and lets access controls apply.

**Why distractors are wrong:**
- A prompt has size limits, goes stale, and exposes every document to every user.
- Training a model from scratch is costly and does not honor per-group access or keep answers current.
- Publishing proprietary policies publicly breaks the access requirement.

---
### gcp-paa-005

- **Domain:** 1. Building agents using low-code tools (D1) — 1.2 Connecting enterprise data to Gemini Enterprise
- **Type / difficulty:** scenario / medium

**Stem:** A training team has product demo videos, recorded support calls, and diagrams. They want their agent to use this content as well as their written manuals. Which approach meets the need?

- [x] Ingest the video, audio, and image content with multimodal handling, alongside text.
- [ ] Ignore non-text files because agents can only read text.
- [ ] Ask staff to retype everything into documents before using the agent.
- [ ] Store the files in the agent's system prompt as raw bytes.

**Correct rationale:** The guide includes ingesting and processing unstructured multimodal data such as videos, audio, and images into the agentic workflow. Multimodal models and processing make that content usable.

**Why distractors are wrong:**
- Agents can work with multimodal content, so ignoring it throws away useful knowledge.
- Manual retyping is slow and loses information that the media carries.
- Raw bytes in a prompt are not a practical or supported ingestion path.

---
### gcp-paa-006

- **Domain:** 2. Using coding agents for application development (D2) — 2.1 Using coding agents effectively
- **Type / difficulty:** scenario / medium

**Stem:** A development team wants its coding agent to read tickets from the internal tracker and follow the team's coding conventions when it writes changes. What should the team configure?

- [ ] A separate human reviewer for every keystroke.
- [x] An MCP server for ticketing and a custom skill for the conventions.
- [ ] A new programming language that the agent already knows.
- [ ] A bigger context window and nothing else.

**Correct rationale:** The guide lists configuring coding agents with Model Context Protocol (MCP) servers, custom skills, and tool access. MCP connects the agent to the tracker, and a skill captures repeatable conventions.

**Why distractors are wrong:**
- Reviewing every keystroke removes the point of the agent; targeted review of changes is the usual control.
- Changing languages does not address tool access or conventions.
- Context size does not connect the agent to the tracker or capture conventions.

---
### gcp-paa-007

- **Domain:** 2. Using coding agents for application development (D2) — 2.1 Using coding agents effectively
- **Type / difficulty:** scenario / medium

**Stem:** A coding agent will run commands and execute generated code against a repository. Security requires that mistakes cannot damage production systems or leak credentials. Where should the agent run?

- [ ] Anywhere, as long as the prompt says to be careful.
- [ ] Directly on a production server so it sees real conditions.
- [x] Run it in a secure sandbox like GKE or Antigravity, with limited access.
- [ ] On a developer laptop that holds production credentials.

**Correct rationale:** The guide calls for using coding agents in secure sandboxes, and names GKE, Cloud Workstations, and Antigravity as examples. A sandbox limits what generated code and commands can reach.

**Why distractors are wrong:**
- A prompt instruction is not a technical control.
- Running on production risks outages and data exposure.
- Production credentials on a laptop give the agent far more access than it needs.

---
### gcp-paa-008

- **Domain:** 2. Using coding agents for application development (D2) — 2.1 Using coding agents effectively
- **Type / difficulty:** scenario / hard

**Stem:** A team uses a coding agent to refactor a legacy module, speed up a slow function, and patch a known vulnerability in application code. What practice best reduces the risk of bad changes reaching production?

- [ ] Let the agent merge directly to the main branch to save time.
- [ ] Disable tests because they slow the agent down.
- [ ] Ask the agent to explain the change and accept the explanation as proof.
- [x] Have the agent propose changes, run tests, and send them to a person for review.

**Correct rationale:** Using agents for refactoring, runtime optimization, and vulnerability patching is in scope, and a sound practice keeps tests and human review around the change. The agent speeds up the work without becoming the only control.

**Why distractors are wrong:**
- Direct merges remove the review step that catches mistakes.
- Tests are how regressions in refactors and fixes get caught.
- An explanation is not evidence; running the tests and reviewing the diff are.

---
### gcp-paa-009

- **Domain:** 2. Using coding agents for application development (D2) — 2.2 Customizing coding agents for enterprise workflows
- **Type / difficulty:** scenario / medium

**Stem:** An enterprise wants every developer's coding agent to follow the same security rules and to run a lint check automatically after each file edit. Which customizations match these needs?

- [x] Rules for instructions and hooks for the check.
- [ ] Subagents only, since they replace rules.
- [ ] A larger model for each developer.
- [ ] A plugin that renames the agent.

**Correct rationale:** The guide lists rules and hooks among the ways to customize coding agents in Antigravity. Rules carry standing guidance, and hooks run automatically at defined points such as after an edit.

**Why distractors are wrong:**
- Subagents split work among specialists; they do not replace standing rules or event-triggered checks.
- Model size does not enforce a shared policy.
- Renaming the agent does not enforce security rules or lint checks.

---
### gcp-paa-010

- **Domain:** 2. Using coding agents for application development (D2) — 2.2 Customizing coding agents for enterprise workflows
- **Type / difficulty:** scenario / medium

**Stem:** A large change needs separate focus areas: one specialist reviews security, another writes tests, and another updates documentation. The main coding agent should delegate to each. What should be created?

- [ ] One huge prompt covering every role.
- [x] Subagents, each with its own role.
- [ ] A new cloud project for each role.
- [ ] A spreadsheet that lists the roles.

**Correct rationale:** Subagents are listed in the guide as a customization for coding agents. Each has a focused role, so the main agent can delegate security review, testing, and documentation to separate specialists.

**Why distractors are wrong:**
- One giant prompt blurs roles and is harder to maintain.
- Projects are a billing and permission boundary, not a way to delegate tasks.
- A spreadsheet does not run or delegate work.

---
### gcp-paa-011

- **Domain:** 2. Using coding agents for application development (D2) — 2.2 Customizing coding agents for enterprise workflows
- **Type / difficulty:** scenario / medium

**Stem:** The release team follows the same 12-step checklist for every release. They want the coding agent to load and follow it whenever someone asks for release help, and they want other teams to reuse it. What should they create?

- [ ] A separate repository with no connection to the agent.
- [ ] A one-time chat message that each person pastes in.
- [x] A custom skill that holds the release procedure.
- [ ] A hardcoded change to the agent's model weights.

**Correct rationale:** Skills and plugins are listed in the guide for customizing coding agents. A skill captures a repeatable procedure the agent loads when relevant, and a plugin can package it for reuse across teams.

**Why distractors are wrong:**
- An unconnected repository is never loaded by the agent.
- Pasting a message by hand is not reusable or reliable.
- Model weights are not something a team edits for a procedure.

---
### gcp-paa-013

- **Domain:** 2. Using coding agents for application development (D2) — 2.1 Using coding agents effectively
- **Type / difficulty:** scenario / hard

**Stem:** A team connects a coding agent to a database MCP server so it can inspect schemas while it writes code. A reviewer worries about accidental data changes. What is the best design?

- [x] Give the MCP server a read-only, least-privilege credential.
- [ ] Give the MCP server an administrator account so nothing is ever blocked.
- [ ] Share a developer's personal credentials with the agent.
- [ ] Let the agent create its own credentials as needed.

**Correct rationale:** Tool access for coding agents should follow least privilege. A read-only scoped credential lets the agent inspect schemas without being able to change data.

**Why distractors are wrong:**
- An administrator account allows destructive changes.
- Personal credentials give the agent a person's full access and blur accountability.
- Self-issued credentials undermine access control.

---
### gcp-paa-014

- **Domain:** 3. Developing custom agents (D3) — 3.1 Designing and building agentic workflows in code
- **Type / difficulty:** scenario / hard

**Stem:** An agent classifies millions of short support tickets a day into a few fixed categories. Cost and latency matter, and the data must stay in a tightly controlled environment. Complex reasoning is rarely needed. Which model choice should the architect evaluate first?

- [ ] Use no model and write rules for every possible ticket.
- [x] Evaluate a smaller model for the narrow task.
- [ ] Always use the largest proprietary model, since bigger is safest.
- [ ] Skip evaluation and choose by brand.

**Correct rationale:** The guide asks architects to weigh LLM versus SLM, self-hosted versus SaaS, and open-source versus proprietary models against cost, security, and agent architecture. A narrow, high-volume task often suits a smaller model, with a larger model for hard cases.

**Why distractors are wrong:**
- Rules for every ticket do not scale and cannot handle varied language.
- The largest model costs more and adds latency for a simple task.
- Choosing without evaluation ignores cost, security, and quality tradeoffs.

---
### gcp-paa-016

- **Domain:** 3. Developing custom agents (D3) — 3.1 Designing and building agentic workflows in code
- **Type / difficulty:** scenario / medium

**Stem:** A custom assistant should remember a user's stated preferences, such as preferred language and units, the next time that person starts a new conversation. Which capability is the best fit?

- [ ] Increase the model's output length.
- [ ] Store preferences in the system prompt for all users.
- [ ] Clear all history after each message.
- [x] Configure long-term memory, such as a Memory Bank.

**Correct rationale:** The guide lists configuring sessions and memory, with Agent Platform Memory Bank as an example. Managed sessions hold the state of one conversation, while a memory capability persists information across conversations.

**Why distractors are wrong:**
- Output length has nothing to do with remembering across conversations.
- A shared system prompt would apply one person's preferences to everyone.
- Clearing history guarantees the assistant forgets.

---
### gcp-paa-017

- **Domain:** 3. Developing custom agents (D3) — 3.2 Integrating enterprise domain knowledge
- **Type / difficulty:** scenario / medium

**Stem:** An agent invents details about the company's internal product specifications. The specifications change monthly and are stored in documents. What is the best fix?

- [x] Add a RAG pipeline that retrieves current spec passages.
- [ ] Retrain the base model every month.
- [ ] Tell the model never to be wrong.
- [ ] Raise the temperature so answers are more creative.

**Correct rationale:** RAG pipelines retrieve relevant, current passages and ground the answer in them, which reduces invented details and handles frequently changing content. The guide lists designing and managing RAG pipelines and vector retrieval.

**Why distractors are wrong:**
- Monthly retraining is slow and costly compared with retrieving current documents.
- An instruction does not give the model facts it does not have.
- Higher temperature increases randomness and makes invented details more likely.

---
### gcp-paa-018

- **Domain:** 3. Developing custom agents (D3) — 3.2 Integrating enterprise domain knowledge
- **Type / difficulty:** scenario / hard

**Stem:** A RAG agent returns several loosely related passages, and the best passage is often not at the top, so answers are vague. Recall is fine. What should the architect add?

- [ ] A smaller embedding dimension to speed up search.
- [x] A reranking step that reorders passages by relevance.
- [ ] More unrelated documents to widen the search.
- [ ] A rule that deletes all long passages.

**Correct rationale:** Reranking reorders retrieved candidates by relevance so the most useful passages go to the model first. The guide lists reranking alongside embeddings and similarity scoring as parts of retrieval design.

**Why distractors are wrong:**
- A smaller embedding does not fix ordering and can hurt quality.
- More unrelated documents add noise.
- Deleting long passages removes useful content without improving ranking.

---
### gcp-paa-020

- **Domain:** 3. Developing custom agents (D3) — 3.2 Integrating enterprise domain knowledge
- **Type / difficulty:** scenario / hard

**Stem:** A custom agent will read from one Cloud Storage bucket and write to one database. Security wants an audit trail that shows what the agent itself did, and wants its permissions limited to those two resources. What should the architect configure?

- [ ] Allow anonymous access to the resources.
- [ ] Run it as the developer who built it.
- [ ] Run the agent with a broad shared administrator account.
- [x] Give the agent its own Agent Identity.

**Correct rationale:** Configuring agent permissions with Agent Identity gives the agent its own principal, so access can be limited to what it needs and actions can be attributed to it.

**Why distractors are wrong:**
- Anonymous access removes accountability and control.
- A developer's identity mixes agent actions with a person's and carries that person's access.
- A shared administrator account is far broader than needed and blurs attribution.

---
### gcp-paa-021

- **Domain:** 3. Developing custom agents (D3) — 3.2 Integrating enterprise domain knowledge
- **Type / difficulty:** scenario / medium

**Stem:** An agent must call a third-party SaaS tool and an internal inventory API. The team wants a standard, reusable way to expose these as tools that other agents can also use. What should they use?

- [x] Expose the capabilities through MCP servers.
- [ ] Give the agent a person's browser session.
- [ ] Hardcode each API call inside the prompt text.
- [ ] Copy API responses into a spreadsheet by hand.

**Correct rationale:** The guide describes using Google Cloud tools such as Agent Registry and MCP servers to configure prebuilt and custom capabilities, including servers that connect agents to third-party SaaS tools and remote servers.

**Why distractors are wrong:**
- A person's browser session is not a controlled or auditable way to give tool access.
- Prompt text cannot call APIs and cannot be reused cleanly.
- Manual copying is not an integration.

---
### gcp-paa-023

- **Domain:** 3. Developing custom agents (D3) — 3.3 Orchestrating and coordinating agentic workflows
- **Type / difficulty:** scenario / medium

**Stem:** A research assistant must summarize five independent documents and then combine the summaries. The five summaries do not depend on each other and total time matters. Which multi-agent pattern fits the summarization step?

- [ ] Sequential agents, one document after another.
- [ ] A single agent with no delegation.
- [x] Parallel agents, one per document, running at once.
- [ ] A manual process using email.

**Correct rationale:** Independent subtasks can run at the same time, which cuts total time. The guide lists parallel, sequential, and graph workflows as ways to coordinate multiagent work.

**Why distractors are wrong:**
- Sequential execution makes the total time the sum of all five.
- A single agent can work, but it does not use the independence of the tasks to reduce latency.
- Email is not an orchestration pattern.

---
### gcp-paa-025

- **Domain:** 3. Developing custom agents (D3) — 3.3 Orchestrating and coordinating agentic workflows
- **Type / difficulty:** scenario / medium

**Stem:** Several teams have built agents, and nobody can tell which ones exist, who owns them, or which are approved for use. Which capability addresses discovery and governance of agents?

- [x] Agent Registry, to register and discover agents.
- [ ] Disabling all agent deployment.
- [ ] A shared spreadsheet that is updated occasionally.
- [ ] Cloud Storage lifecycle rules.

**Correct rationale:** The guide lists Agent Registry among the tools for coordinating agents and for governance. A registry gives one place to see which agents exist and apply policy.

**Why distractors are wrong:**
- Blocking deployment stops the business need instead of governing it.
- A manually maintained spreadsheet goes stale and enforces nothing.
- Lifecycle rules manage object storage retention.

---
### gcp-paa-026

- **Domain:** 3. Developing custom agents (D3) — 3.2 Integrating enterprise domain knowledge
- **Type / difficulty:** scenario / hard

**Stem:** An agent needs to look up customer orders in a managed database. The team wants to avoid giving the agent a raw database credential with broad rights. What is the better design?

- [ ] Give the agent the database administrator password.
- [x] Build a custom MCP server that exposes only the order lookups.
- [ ] Export the whole database into the prompt.
- [ ] Disable authentication on the database for the agent.

**Correct rationale:** The guide describes custom integration layers for managed databases. Exposing narrow, purpose-built operations through a tool layer limits what the agent can do and keeps credentials out of the agent.

**Why distractors are wrong:**
- An administrator password gives the agent unlimited access.
- A full export in the prompt is impractical and exposes all data.
- Disabling authentication removes protection for everyone.

---
### gcp-paa-027

- **Domain:** 4. Evaluating and deploying agentic workflows (D4) — 4.1 Evaluating agents in development and in production
- **Type / difficulty:** scenario / medium

**Stem:** A team is about to release an agent and wants a repeatable way to tell whether a change makes it better or worse. What should they build first?

- [ ] A list of competitor agents.
- [ ] A larger production budget.
- [x] A test set of prompts with outcomes.
- [ ] A slide deck describing the agent.

**Correct rationale:** The guide includes creating test sets for agent evaluation, such as golden data, prompts, and edge cases. A fixed test set makes results comparable from one change to the next.

**Why distractors are wrong:**
- Competitor lists do not test your agent.
- Budget does not tell you whether the agent improved.
- A deck does not measure behavior.

---
### gcp-paa-028

- **Domain:** 4. Evaluating and deploying agentic workflows (D4) — 4.1 Evaluating agents in development and in production
- **Type / difficulty:** scenario / hard

**Stem:** After a prompt change, an agent silently began calling the wrong tool for some requests, and nobody noticed for weeks. How should the team catch this kind of regression earlier?

- [ ] Review a few conversations by hand each quarter.
- [ ] Stop changing prompts forever.
- [ ] Ask users to report problems when they see them.
- [x] Create a continuous evaluation pipeline for tool execution.

**Correct rationale:** The guide lists continuous evaluation pipelines that assess an agent's tool execution against established success criteria. Running them on each change catches regressions like wrong tool calls before release.

**Why distractors are wrong:**
- Occasional manual review misses most regressions.
- Freezing prompts blocks improvement and does not address drift in other parts.
- Waiting for user reports finds problems late and unevenly.

---
### gcp-paa-030

- **Domain:** 4. Evaluating and deploying agentic workflows (D4) — 4.1 Evaluating agents in development and in production
- **Type / difficulty:** scenario / hard

**Stem:** A company wants to judge whether its agent's answers follow a specific brand voice and escalation policy. Generic quality metrics do not capture this. What evaluation approach fits?

- [ ] Rely only on response length.
- [x] Build a custom autorater for the company criteria.
- [ ] Evaluate only latency.
- [ ] Skip evaluation because the criteria are subjective.

**Correct rationale:** When quality depends on organization-specific criteria, a custom autorater can score outputs against those criteria. The guide lists custom autoraters alongside ADK evaluation tooling and the Gen AI evaluation service.

**Why distractors are wrong:**
- Length says nothing about voice or policy.
- Latency is a different property from answer quality.
- Subjective criteria can still be evaluated with a well-defined rubric.

---
### gcp-paa-033

- **Domain:** 4. Evaluating and deploying agentic workflows (D4) — 4.2 Deploying and scaling production workloads
- **Type / difficulty:** scenario / hard

**Stem:** In production, some requests never finish. Traces show the agent calling the same search tool repeatedly with almost identical queries. What problem is this, and what is a good first response?

- [x] A reasoning loop; add a step limit.
- [ ] A network outage; buy more bandwidth.
- [ ] A billing error; close the account.
- [ ] Data drift; delete the logs.

**Correct rationale:** Repeated near-identical tool calls with no progress are a reasoning loop, which the guide lists as an issue to troubleshoot. Stop conditions and clearer tool and instruction design usually break the loop.

**Why distractors are wrong:**
- A network outage would show errors or timeouts, not repeated reasoning calls.
- Closing the account would end the service.
- Deleting logs removes the evidence and does not fix the behavior.

---
### gcp-paa-034

- **Domain:** 4. Evaluating and deploying agentic workflows (D4) — 4.2 Deploying and scaling production workloads
- **Type / difficulty:** scenario / medium

**Stem:** Users complain that an agent is slow. The agent reasons, calls several tools, and then answers. The team does not know which step is responsible. What should they use?

- [ ] Guesswork about which tool is slowest.
- [x] Tracing, such as Cloud Trace, to see time per call.
- [ ] Ask the agent to describe its own latency.
- [ ] Randomly replace the model.

**Correct rationale:** Distributed tracing shows where time goes across model calls and tool invocations, which lets the team find latency bottlenecks. The guide lists Cloud Logging and Cloud Trace for observability and troubleshooting tool invocation latency.

**Why distractors are wrong:**
- Guessing wastes effort and may fix the wrong thing.
- The agent has no reliable view of its own infrastructure timing.
- Replacing the model without data may not change the bottleneck.

---
### gcp-paa-035

- **Domain:** 4. Evaluating and deploying agentic workflows (D4) — 4.2 Deploying and scaling production workloads
- **Type / difficulty:** scenario / hard

**Stem:** Several months after launch, an agent's answers seem to be getting less accurate as the company's products and data change. How should the team monitor for this?

- [ ] Assume the agent will stay accurate forever.
- [ ] Turn off logging to reduce cost.
- [x] Continuously evaluate interactions against criteria.
- [ ] Wait until the annual audit.

**Correct rationale:** Agents drift as data, tools, and usage change. The guide includes monitoring and optimizing agents for performance, reliability, and cost, including finding logic errors, latency bottlenecks, and hallucinations. Ongoing evaluation of production samples plus logs and traces catches this.

**Why distractors are wrong:**
- Accuracy is not guaranteed over time.
- Turning off logging removes the signals needed to monitor.
- Annual checks are too slow for gradual decline.

---
### gcp-paa-036

- **Domain:** 5. Securing and governing agentic workflows (D5) — 5.1 Configuring agent security and governance
- **Type / difficulty:** scenario / hard

**Stem:** An agent must create calendar events on a user's behalf in a third-party service. The team wants the user to grant limited access, and wants no long-lived shared secret embedded in the agent. Which authentication approach fits?

- [ ] A single administrator token for all users.
- [ ] No authentication, since the agent is internal.
- [ ] A shared password stored in the prompt.
- [x] OAuth 2.0 delegated authorization for the agent API calls.

**Correct rationale:** The guide lists authentication and secure tool execution, with OAuth 2.0 for agent-to-tool API calls as an example. OAuth lets a user grant scoped access without sharing credentials.

**Why distractors are wrong:**
- An administrator token for all users violates least privilege.
- Unauthenticated calls give no control or audit.
- Secrets in a prompt can leak and are broad and long-lived.

---
### gcp-paa-037

- **Domain:** 5. Securing and governing agentic workflows (D5) — 5.1 Configuring agent security and governance
- **Type / difficulty:** scenario / hard

**Stem:** A security team wants an organization-level guardrail that limits which resources agent identities can ever access, even if a project owner grants broader permissions by mistake. What should they configure?

- [x] Principal Access Boundary policies.
- [ ] Larger machine types for agents.
- [ ] A banner on the agent's chat window.
- [ ] A longer password policy for human users.

**Correct rationale:** The guide lists configuring Principal Access Boundary policies using Agent Identity. A boundary caps what a principal can access, regardless of other grants.

**Why distractors are wrong:**
- Machine size has no effect on access control.
- A banner is a notice, not a control.
- Human password rules do not limit what agent identities can reach.

---
### gcp-paa-039

- **Domain:** 5. Securing and governing agentic workflows (D5) — 5.2 Implementing secure agent behavior and execution
- **Type / difficulty:** scenario / medium

**Stem:** A public-facing agent might receive prompts that try to override its instructions, and it must not return harmful or sensitive content. What should the architect add to screen inputs and outputs?

- [ ] A longer model name.
- [ ] A faster internet connection.
- [x] Model Armor and guardrails for prompts.
- [ ] More agents answering the same question.

**Correct rationale:** The guide lists safety frameworks and guardrails, naming Model Armor, Agent Gateway, and human-in-the-loop as examples. Model Armor screens prompts and responses for risks such as prompt injection and unsafe content.

**Why distractors are wrong:**
- A model's name has no effect on safety.
- Bandwidth does not screen content.
- More agents do not add screening.

---
### gcp-paa-040

- **Domain:** 5. Securing and governing agentic workflows (D5) — 5.2 Implementing secure agent behavior and execution
- **Type / difficulty:** scenario / medium

**Stem:** An agent can issue refunds. The company wants any refund above a set amount, and any deletion of customer data, to be approved by a person before it happens. What control is this?

- [ ] A longer system prompt with no checks.
- [ ] Removing logging.
- [ ] Increased model temperature.
- [x] HITL approval for high-impact actions.

**Correct rationale:** The guide lists human-in-the-loop as a safety control. Requiring a person to approve high-impact actions limits the harm an agent can cause by mistake or manipulation.

**Why distractors are wrong:**
- A prompt alone does not enforce approval.
- Removing logging reduces auditability.
- Temperature does not add approval.

---
### gcp-paa-041

- **Domain:** 5. Securing and governing agentic workflows (D5) — 5.2 Implementing secure agent behavior and execution
- **Type / difficulty:** scenario / hard

**Stem:** A manager's agent answers questions from company data. An employee asks it for salary data they are not allowed to see, and the agent returns it because the agent's own account has broad access. What design change prevents this?

- [x] Configure identity propagation for the agent.
- [ ] Give the agent an even broader account.
- [ ] Hide the question in a log.
- [ ] Tell users not to ask.

**Correct rationale:** The guide lists secure access to data and identity propagation, with Agent Gateway and Agent Registry as examples. Passing the user's identity through lets existing permissions decide what the agent may return.

**Why distractors are wrong:**
- A broader account makes the problem worse.
- Hiding a log entry does not stop data exposure.
- Telling users not to ask is not a control.
