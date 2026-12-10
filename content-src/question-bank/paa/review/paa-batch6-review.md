# PAA batch 6 review: Domain 5, gcp-paa-262 to gcp-paa-300

All drafts (`origin: generated-practice`, `reviewStatus: draft`). Bold = correct answer.

## gcp-paa-262 · 5.1a · concept · easy
In ADK's security guidance, which tool authentication approach ensures that an agent can only perform actions the human user could have performed themselves?

- A. Agent-auth, where every tool uses the agent's own service identity.  
  _Why not:_ Agent-auth uses the agent's own permissions, which may exceed what a given user is allowed.
- B. Hard-coded API keys, shared by every tool that the agent can call.  
  _Why not:_ Shared keys carry no user context and are hard to rotate and audit.
- C. Anonymous access, with filtering applied to the results afterward.  
  _Why not:_ Anonymous access with filtering afterward is not access control.
- **D. User-auth, where the tool acts with the user's OAuth token.**

**Why:** With user-auth, the tool interacts with external systems using the controlling user's identity, typically through OAuth. The agent then only performs actions the user could have performed, which reduces the risk of a user abusing the agent to reach more data.

Docs: [Safety and Security for AI Agents](https://adk.dev/safety/)

## gcp-paa-263 · 5.1a · scenario · medium
An internal reporting agent reads one shared sales dashboard dataset. Every employee who can open the agent is entitled to see exactly the same data. Which tool authentication approach is appropriate and simplest?

- **A. Agent-auth: the tool uses the agent's own identity, authorized for that dataset, with logging.**
- B. User-auth with a separate OAuth consent screen for every single report request.  
  _Why not:_ Per-request consent adds friction without adding protection when access is identical.
- C. A personal access token from the developer who built the agent, kept in the code.  
  _Why not:_ A developer's personal token ties production to one person and leaks with the code.
- D. No authentication, because all employees are trusted to see the dataset anyway.  
  _Why not:_ Skipping authentication exposes the data to anyone who can reach the tool.

**Why:** ADK's guidance says agent-auth, where the tool uses the agent's own identity authorized in the external system, is simple and appropriate when all users share the same level of access. Tools should log actions for attribution.

Docs: [Safety and Security for AI Agents](https://adk.dev/safety/)

## gcp-paa-264 · 5.1a · concept · medium
What does ADK's documentation warn about storing OAuth access tokens, and especially refresh tokens, directly in session state?

- A. It is required, because tools can only read credentials from session state.  
  _Why not:_ Tools can get credentials in other ways, such as through a credential manager.
- **B. It can be a security risk, depending on the session backend and security posture.**
- C. It improves security, because session state is always encrypted with user keys.  
  _Why not:_ Session state is not guaranteed to be protected with user-specific keys.
- D. It is harmless, because refresh tokens expire within a few seconds of use.  
  _Why not:_ Refresh tokens are long-lived, which is why exposing them is risky.

**Why:** ADK warns that storing sensitive credentials such as access tokens and especially refresh tokens directly in session state can pose security risks, depending on the session storage backend, the SessionService implementation, and the application's security posture.

Docs: [Authenticating with tools](https://adk.dev/tools-custom/authentication/)

## gcp-paa-265 · 5.1a · scenario · hard
A scheduling agent acts on users' behalf through OAuth to create calendar events. During review, the team finds the consent request asks for full read and write access to each user's mailbox and drive as well. What should they change?

- A. Keep the broad scopes, because users can always revoke consent later.  
  _Why not:_ Broad scopes expose mail and files if the agent is misused, whether or not users revoke later.
- B. Replace OAuth with the agent's own identity so that no consent is needed.  
  _Why not:_ The agent's own identity would lose the per-user boundary that delegation provides.
- **C. Request only the calendar scopes the agent needs, so delegated access matches the task.**
- D. Ask users to create a separate account that the agent can use without limits.  
  _Why not:_ Unrestricted shared accounts defeat least privilege and accountability.

**Why:** Delegation with OAuth is bounded by the scopes requested. ADK's guidance notes that delegated scopes are often broader than an agent needs, so requesting the minimum scopes keeps delegated access aligned with the task.

Docs: [Safety and Security for AI Agents](https://adk.dev/safety/)

## gcp-paa-266 · 5.1a · scenario · medium
Developers on several teams keep writing their own OAuth handshakes and mTLS certificate rotation for agents that call governed tools. The platform team wants this handled consistently, outside agent code. What does Agent Gateway provide?

- A. It replaces OAuth with shared API keys that it issues to each team.  
  _Why not:_ Shared keys are weaker than identity-based OAuth and mTLS.
- B. It stores each developer's personal credentials for the agents to reuse.  
  _Why not:_ Personal credentials should not back production agents.
- C. It turns off authentication for tools that are registered in Agent Registry.  
  _Why not:_ Registration in Agent Registry does not remove the need to authenticate.
- **D. It terminates mTLS and works with the auth manager to handle OAuth handshakes.**

**Why:** Agent Gateway lets developers focus on agent logic without managing mTLS certificate rotation. It terminates mTLS and integrates with the Agent Identity auth manager to handle OAuth 2.0 handshakes transparently.

Docs: [Agent Gateway overview](https://docs.cloud.google.com/gemini-enterprise-agent-platform/govern/gateways/agent-gateway-overview)

## gcp-paa-267 · 5.1a · scenario · medium
A data agent's SQL tool currently accepts any query text from the model. Security wants to remove, by design, the possibility that the agent queries tables outside an approved set. What does ADK's safety guidance suggest?

- **A. An in-tool guardrail: the tool exposes only approved operations and tables set by the developer.**
- B. An instruction asking the model to stay within the approved tables at all times.  
  _Why not:_ Instructions are guidance that injection or mistakes can bypass.
- C. A larger model, which is less likely to write queries against other tables.  
  _Why not:_ Model size does not enforce boundaries.
- D. A weekly audit of query logs to catch queries against unapproved tables.  
  _Why not:_ Audits find problems after the data has already been accessed.

**Why:** ADK recommends in-tool guardrails: design tools to expose only the actions you want the model to take, with developer-set limits such as allowing queries only on specific tables. This deterministically eliminates classes of rogue actions.

Docs: [Safety and Security for AI Agents](https://adk.dev/safety/)

## gcp-paa-268 · 5.1a · scenario · hard
A nightly agent, started by no user, pulls exchange rates from a partner API that uses OAuth 2.0. The agent acts on its own authority. Which credential approach fits?

- A. A 3-legged OAuth token borrowed from the last user who used the agent.  
  _Why not:_ There is no user in this flow; borrowing a user's token misattributes the action.
- **B. 2-legged OAuth credentials from the Agent Identity auth manager, for the agent itself.**
- C. The partner's admin password stored in the agent's environment variables.  
  _Why not:_ A stored admin password is a long-lived, over-privileged secret.
- D. No credential, because scheduled agents are trusted by the partner's API.  
  _Why not:_ The partner API requires OAuth; being scheduled does not make the agent trusted.

**Why:** On the autonomous egress path, an agent calling machine-to-machine endpoints on its own authority uses its agent identity, with options such as 2-legged OAuth credentials from the auth manager. 3-legged OAuth is for acting on behalf of a user.

Docs: [Identity delegation architecture](https://docs.cloud.google.com/iam/docs/identity-delegation-architecture)

## gcp-paa-269 · 5.1b · concept · easy
What does a Principal Access Boundary (PAB) policy do for agent identities?

- A. It grants agents every permission they might need within the organization.  
  _Why not:_ PAB restricts access; it does not grant permissions.
- B. It encrypts the agent's credentials with customer-managed keys.  
  _Why not:_ Encryption keys are a separate control.
- **C. It limits which resources an agent can access, regardless of its other permissions.**
- D. It records each agent's tool calls for later audit.  
  _Why not:_ Audit logging is separate from PAB.

**Why:** A PAB policy limits the resources an agent can access, regardless of other permissions the agent has. Agents subject to PAB are eligible to access only the resources in those policies.

Docs: [Agent Identity overview](https://docs.cloud.google.com/iam/docs/agent-identity-overview)

## gcp-paa-270 · 5.1b · scenario · medium
A company has two rules for agents. First, no agent anywhere may ever delete a Cloud Storage bucket. Second, agents in the analytics project may only touch resources inside the analytics folder. Which control fits the second rule?

- A. An IAM deny policy that lists the delete permission for all agents.  
  _Why not:_ A deny policy fits the first rule but does not confine agents to a folder.
- B. A Model Armor template that blocks requests mentioning other folders.  
  _Why not:_ Model Armor screens content; it does not control resource access.
- C. A rule in each agent's instructions to stay inside its folder.  
  _Why not:_ Instructions are not an access control.
- **D. A Principal Access Boundary policy for the agents, limited to the analytics folder.**

**Why:** A deny policy blocks specific permissions, which fits the first rule. The second rule restricts which resources agents may reach at all, which is what a Principal Access Boundary policy does: it limits agents to a resource boundary despite other permissions.

Docs: [Use Agent Identity with Agent Runtime](https://docs.cloud.google.com/gemini-enterprise-agent-platform/scale/runtime/agent-identity), [Agent Identity overview](https://docs.cloud.google.com/iam/docs/agent-identity-overview)

## gcp-paa-271 · 5.1b · scenario · hard
An administrator tries to bind a Principal Access Boundary policy to one specific agent's principal and finds this is not supported. The goal is to confine all agents in that project. What should they bind the policy to?

- **A. The principal set of all agent identities in the project.**
- B. The project's default Compute Engine service account.  
  _Why not:_ Agents have their own identities; binding a service account does not confine them.
- C. The group of developers who deploy agents in the project.  
  _Why not:_ Developers are human principals; binding them does not confine the agents.
- D. Each tool that the agents call, one binding per tool.  
  _Why not:_ PAB binds to principals, not to the tools being called.

**Why:** IAM documents that PAB policies don't support individual agent identities, but do support a principal set containing the agent identities in a project.

Docs: [IAM principals](https://docs.cloud.google.com/iam/docs/principals-overview)

## gcp-paa-272 · 5.1b · concept · medium
An agent subject to a PAB policy limited to Folder A is also granted, by a mistaken allow policy, read access to a bucket in Folder B. What happens when the agent tries to read that bucket?

- A. The read succeeds, because the allow policy is more specific than the PAB policy.  
  _Why not:_ An allow policy cannot widen access beyond the PAB boundary.
- **B. The read is denied, because the agent may only access resources inside its PAB boundary.**
- C. The read succeeds once, and then the bucket is added to the PAB boundary.  
  _Why not:_ Boundaries do not expand automatically.
- D. The read is queued until an administrator approves it manually.  
  _Why not:_ PAB enforcement does not queue requests for approval.

**Why:** PAB policies are evaluated on the agent's outbound calls, and agents subject to them may access only the resources the policies specify, regardless of other permissions.

Docs: [Agent Identity overview](https://docs.cloud.google.com/iam/docs/agent-identity-overview)

## gcp-paa-273 · 5.1b · scenario · medium
After a PAB policy confined an agent to Folder A, the agent still gets permission denied when it reads a dataset that is inside Folder A. What is missing?

- A. A second PAB policy covering the same folder again.  
  _Why not:_ Another boundary still grants nothing.
- B. A Model Armor template that allows the dataset's content.  
  _Why not:_ Model Armor screens content; it does not grant access.
- **C. An allow policy that grants the agent read access on that dataset.**
- D. A semantic governance rule that names the dataset.  
  _Why not:_ Semantic governance rules evaluate tool calls; they do not grant IAM permissions.

**Why:** PAB only limits which resources an agent is eligible to access; it does not grant permissions. The agent still needs IAM allow permissions on resources inside the boundary.

Docs: [Agent Identity overview](https://docs.cloud.google.com/iam/docs/agent-identity-overview)

## gcp-paa-274 · 5.1b · scenario · medium
A security team has written new Unified Access Policies for agent egress and is worried they might block legitimate traffic. How does the documentation recommend rolling them out?

- A. Enforce them immediately in production and roll back if users complain.  
  _Why not:_ Enforcing untested policies risks blocking legitimate traffic.
- B. Skip testing, because policy syntax errors are caught at creation time.  
  _Why not:_ Valid syntax does not mean the policy allows the right traffic.
- C. Apply them only to new agents, and never to existing ones.  
  _Why not:_ Existing agents need the same governance.
- **D. Use the gateway's dry-run mode first, which logs violations without blocking.**

**Why:** The recommendation is to configure Agent Gateway in dry-run mode, ideally in staging, to verify policies. In dry-run, disallowed communications are logged to Cloud Audit Logs but not blocked; enforcement is turned on once the policies behave as expected.

Docs: [IAM Unified Access Policies overview](https://docs.cloud.google.com/gemini-enterprise-agent-platform/govern/policies/iam-overview-uap)

## gcp-paa-275 · 5.1b · concept · medium
How do IAM Unified Access Policies (UAPs) for agents differ from standard IAM allow and deny policies?

- **A. A single UAP rule can carry an allow or a deny effect, with CEL conditions, in one policy.**
- B. UAPs can only allow access, while deny policies are needed for every restriction.  
  _Why not:_ UAP rules can deny as well as allow.
- C. UAPs apply only to human users and cannot reference agent principals.  
  _Why not:_ UAPs govern agent principals.
- D. UAPs are evaluated by the model, while IAM policies are evaluated by IAM.  
  _Why not:_ UAPs are enforced through IAP at the gateway, not by a model.

**Why:** UAPs extend the IAM model by supporting multiple rules in one policy, and each rule can have an allow or a deny effect, with conditions in CEL. They govern agent principals' access to destination agents, MCP servers, and endpoints.

Docs: [IAM Unified Access Policies overview](https://docs.cloud.google.com/gemini-enterprise-agent-platform/govern/policies/iam-overview-uap)

## gcp-paa-276 · 5.1c · concept · easy
What are the two governed access paths that Agent Gateway provides?

- A. Read-only access and read-write access.  
  _Why not:_ Access levels are set by policies, not by gateway paths.
- **B. Client-to-Agent and Agent-to-Anywhere.**
- C. Development traffic and production traffic.  
  _Why not:_ Environments are not gateway access paths.
- D. Synchronous calls and asynchronous calls.  
  _Why not:_ Execution style is unrelated to the gateway's access paths.

**Why:** Agent Gateway governs Client-to-Agent traffic, where clients reach agents or MCP tools, and Agent-to-Anywhere traffic, where agents call external tools, MCP servers, SaaS APIs, or other agents.

Docs: [Agent Gateway overview](https://docs.cloud.google.com/gemini-enterprise-agent-platform/govern/gateways/agent-gateway-overview)

## gcp-paa-277 · 5.1c · scenario · hard
A team routes an agent's outbound traffic through a new Agent-to-Anywhere gateway, and immediately every tool and MCP call fails. No authorization policy has been attached yet. Why?

- A. The gateway needs a Model Armor template before it forwards any traffic.  
  _Why not:_ Model Armor is optional content screening, not the reason for a total block.
- B. The gateway must be in a different region from the agent for egress to work.  
  _Why not:_ Egress requires the gateway to be in the same region as the agent.
- **C. Without an authorization policy, an Agent-to-Anywhere gateway denies all outbound traffic.**
- D. The gateway blocks traffic only until its first scheduled maintenance window.  
  _Why not:_ The block is policy-driven, not tied to maintenance.

**Why:** An Agent-to-Anywhere gateway requires an attached authorization policy. Without one, it adopts a default-deny policy and blocks all outbound traffic. Client-to-Agent gateways do not default to deny.

Docs: [Set up Agent Gateway](https://docs.cloud.google.com/gemini-enterprise-agent-platform/govern/gateways/set-up-agent-gateway)

## gcp-paa-278 · 5.1c · scenario · medium
A security team wants to govern the calls that agents make to remote MCP servers, SaaS APIs, and other agents. Which Agent Gateway mode applies?

- A. Client-to-Agent, which handles requests from web apps to agents.  
  _Why not:_ Client-to-Agent covers inbound traffic to agents.
- B. Inspect-only, which logs prompts without forwarding them.  
  _Why not:_ Inspect-only is a Model Armor enforcement type, not a gateway mode.
- C. Dry-run, which forwards traffic without any identity checks.  
  _Why not:_ Dry-run logs policy violations for testing; it is not a traffic mode.
- **D. Agent-to-Anywhere, which governs agents' outbound requests.**

**Why:** Agent-to-Anywhere mode governs outbound requests that agents initiate to external tools, remote MCP servers, SaaS APIs, or downstream agents, enforcing workload identity, registry compliance, IAM policies, and payload sanitization.

Docs: [Agent Gateway overview](https://docs.cloud.google.com/gemini-enterprise-agent-platform/govern/gateways/agent-gateway-overview)

## gcp-paa-279 · 5.1c · scenario · hard
An agent's egress through Agent Gateway must stay within a VPC Service Controls perimeter to prevent data exfiltration. How should the gateway's egress be configured?

- **A. Route egress into the VPC through a Private Service Connect attachment using ALL_TRAFFIC mode.**
- B. Send egress to the public internet, and rely on the perimeter to inspect the traffic.  
  _Why not:_ Public egress does not keep traffic inside the perimeter.
- C. Use PRIVATE_RANGES_ONLY mode, so public destinations bypass the gateway.  
  _Why not:_ PRIVATE_RANGES_ONLY does not meet the VPC Service Controls requirement.
- D. Disable the gateway, because VPC Service Controls cannot work with it.  
  _Why not:_ The gateway supports VPC Service Controls through VPC egress.

**Why:** Gateway egress can be routed into a VPC network through a Private Service Connect network attachment, with PRIVATE_RANGES_ONLY or ALL_TRAFFIC routing. VPC Service Controls requires ALL_TRAFFIC.

Docs: [Agent Gateway overview](https://docs.cloud.google.com/gemini-enterprise-agent-platform/govern/gateways/agent-gateway-overview)

## gcp-paa-280 · 5.1c · scenario · medium
An auditor asks which agents called the payments MCP server last month, and with what result. All agent egress already flows through Agent Gateway. Where should the team look?

- A. In the payments MCP server's source code repository and its history.  
  _Why not:_ Source code shows what the server does, not who called it.
- **B. In the gateway's OpenTelemetry traces and access logs in Cloud Logging and Cloud Trace.**
- C. In each agent's system instructions, which list the servers it may use.  
  _Why not:_ Instructions state intent, not actual traffic.
- D. In the Agent Registry search results for the payments MCP server.  
  _Why not:_ The registry lists components; it is not a traffic log.

**Why:** Agent Gateway captures enriched OpenTelemetry traces and access logs for agent interactions in Cloud Logging and Cloud Trace, supporting complete auditability of which agents reached which destinations.

Docs: [Agent Gateway overview](https://docs.cloud.google.com/gemini-enterprise-agent-platform/govern/gateways/agent-gateway-overview)

## gcp-paa-281 · 5.1c · concept · easy
In Agent Platform governance, which component is the enforcement point that checks permissions before allowing a connection, using the registry of approved destinations?

- A. Agent Identity  
  _Why not:_ Agent Identity identifies the agent; it does not enforce connections.
- B. Memory Bank  
  _Why not:_ Memory Bank stores user memories.
- **C. Agent Gateway**
- D. Model Garden  
  _Why not:_ Model Garden is a model catalog.

**Why:** Agent Identity answers who made the request, Agent Registry lists approved destinations, and Agent Gateway is where policies are enforced: it uses the registry to check permissions before allowing connections.

Docs: [Govern your agents](https://docs.cloud.google.com/gemini-enterprise-agent-platform/govern), [Agent Gateway overview](https://docs.cloud.google.com/gemini-enterprise-agent-platform/govern/gateways/agent-gateway-overview)

## gcp-paa-282 · 5.1c · scenario · hard
A central security project hosts an Agent-to-Anywhere gateway in us-central1. Agents in three other projects, all in us-central1, should send their egress through it. Is this supported?

- A. No, every agent project needs its own egress gateway in the same project.  
  _Why not:_ Egress allows the gateway to be in a different project.
- B. No, egress gateways must be global and cannot be regional.  
  _Why not:_ Gateways are regional; the requirement is the same region.
- C. Only if the agents are first moved into the security project.  
  _Why not:_ Moving the agents is unnecessary.
- **D. Yes, egress gateways can be in a different project if they are in the same region.**

**Why:** For Agent-to-Anywhere egress, the gateway can be in a different project from the agent but must be in the same region. For Client-to-Agent ingress, the agent and gateway must share a project and region.

Docs: [Agent Gateway overview](https://docs.cloud.google.com/gemini-enterprise-agent-platform/govern/gateways/agent-gateway-overview)

## gcp-paa-283 · 5.1d · scenario · medium
A rule says refunds may go only to the original payment method. IAM can let the agent call issue_refund, but it cannot see whether a given call's destination account matches the order. Which control evaluates this at runtime?

- **A. A semantic governance policy that checks each proposed tool call against the rule.**
- B. A Principal Access Boundary policy applied to the refunds database.  
  _Why not:_ PAB limits which resources are reachable, not how a call's arguments relate to the order.
- C. A Model Armor template that blocks any request containing the word "refund".  
  _Why not:_ Blocking a keyword would stop legitimate refunds and miss the real rule.
- D. A larger model that understands the company's refund rules better.  
  _Why not:_ A bigger model is not an enforcement control.

**Why:** Semantic governance policies are natural-language rules enforced at the gateway. The policy engine checks each proposed tool call against the user prompt, conversation, and policies, and blocks calls that violate business rules, which static IAM cannot express.

Docs: [Semantic governance policies overview](https://docs.cloud.google.com/gemini-enterprise-agent-platform/govern/policies/semantic-governance-overview), [Govern your agents](https://docs.cloud.google.com/gemini-enterprise-agent-platform/govern)

## gcp-paa-284 · 5.1d · concept · medium
Semantic governance policies are documented as a generative AI service that uses an LLM to evaluate tool calls. What follows from this for an architect?

- A. Verdicts are deterministic, so semantic policies can replace IAM entirely.  
  _Why not:_ The documentation says verdicts may not be accurate, so they do not replace IAM.
- **B. Verdicts may be inaccurate, so pair them with deterministic controls and test in dry-run.**
- C. Semantic policies can only log activity and can never block a proposed tool call.  
  _Why not:_ Semantic governance can block tool calls that violate policies.
- D. Semantic policies work only for agents that were built in CX Agent Studio.  
  _Why not:_ It applies to agents governed by the gateway, not one builder.

**Why:** The documentation notes that LLMs are probabilistic, so semantic governance verdicts may not be accurate. It adds a layer on top of static controls like IAM, and the guidance is to start in dry-run mode to validate configurations.

Docs: [Semantic governance policies overview](https://docs.cloud.google.com/gemini-enterprise-agent-platform/govern/policies/semantic-governance-overview), [Set up Agent Gateway](https://docs.cloud.google.com/gemini-enterprise-agent-platform/govern/gateways/set-up-agent-gateway)

## gcp-paa-285 · 5.1d · scenario · medium
Project teams create their own Model Armor templates. The security office wants a guarantee that no team can create a template weaker than the organization's minimum prompt injection protection. What should it configure?

- A. A shared document that tells teams which settings to choose.  
  _Why not:_ Guidance documents are not enforced.
- B. A monthly review of every template in the organization.  
  _Why not:_ Reviews find weak templates after they are already in use.
- **C. Model Armor floor settings at the organization or folder level.**
- D. Agent Registry entries that list approved templates.  
  _Why not:_ Agent Registry catalogs agents and tools, not Model Armor templates.

**Why:** Floor settings define minimum filter thresholds so that newly created and updated templates must be at least as restrictive. They let teams build custom templates while guaranteeing conformance to organizational policy.

Docs: [Configure floor settings](https://docs.cloud.google.com/model-armor/configure-floor-settings)

## gcp-paa-286 · 5.1d · scenario · hard
A project uses Gemini models and Google Cloud remote MCP servers in many applications. Security wants Model Armor protection applied to all of them without changing any application code. What should be configured?

- A. A Model Armor API call added to every application before each model request.  
  _Why not:_ Adding calls to every app is the code change the team wants to avoid.
- B. A rule in every agent's instructions to call Model Armor first.  
  _Why not:_ Instructions do not enforce screening.
- C. A separate Model Armor template for each application, attached by developers.  
  _Why not:_ Per-app templates still require developers to wire them in.
- **D. Project-level floor settings with inline enforcement for Gemini models and MCP servers.**

**Why:** Floor settings configured at the project level can apply inline enforcement to supported Gemini models and Google Cloud remote MCP servers, protecting them without altering application code.

Docs: [Configure floor settings](https://docs.cloud.google.com/model-armor/configure-floor-settings)

## gcp-paa-287 · 5.1d · scenario · easy
A governed agent should only ever reach approved tools and endpoints. A developer adds a call to an unregistered external API, and it is blocked. Why is that the intended behavior?

- **A. Connections are denied unless the destination is registered and a policy allows it.**
- B. External APIs are blocked only during business hours, to reduce operational risk.  
  _Why not:_ Blocking is policy-based, not time-based.
- C. The gateway blocks every external API call, whether it is registered or not.  
  _Why not:_ Registered and authorized destinations are allowed.
- D. The agent's model refused to call the unregistered API on its own judgment.  
  _Why not:_ The block comes from gateway enforcement, not the model's judgment.

**Why:** Agent Registry is the directory of approved destinations, and the gateway checks it. IAM Unified Access Policies link an agent's identity to approved destinations, and by default all connections are blocked unless an explicit policy grants access.

Docs: [Govern your agents](https://docs.cloud.google.com/gemini-enterprise-agent-platform/govern), [Agent Gateway overview](https://docs.cloud.google.com/gemini-enterprise-agent-platform/govern/gateways/agent-gateway-overview)

## gcp-paa-288 · 5.1d · concept · easy
Why does semantic governance guidance stress clear, complete descriptions of MCP tools and their parameters?

- A. Descriptions are used to bill each tool call to the right project and team.  
  _Why not:_ Billing does not depend on tool descriptions.
- **B. The policy engine uses descriptions to judge whether a tool call fits the rules.**
- C. Descriptions replace the need for any IAM permissions on the tools themselves.  
  _Why not:_ Descriptions do not grant or replace permissions.
- D. Descriptions are shown to end users as the agent's built-in help text.  
  _Why not:_ Descriptions are for models and policy engines, not user help text.

**Why:** Effective semantic governance relies on accurate, clear, and complete descriptions of tools and parameters; governance layers need more detail than a human would to understand when a tool applies. Overly long descriptions are truncated to set limits.

Docs: [Best practices for using Semantic governance policies](https://docs.cloud.google.com/gemini-enterprise-agent-platform/govern/policies/best-practices)

## gcp-paa-289 · 5.2a · scenario · medium
A team uses one Model Armor template, with identical filters, for both user prompts and model responses. Tuning keeps causing trade-offs between blocking injections and catching data leaks. What does Model Armor guidance recommend?

- A. Remove the response filters, because user prompts are the only real risk.  
  _Why not:_ Responses can leak data or return harmful content, so they need screening too.
- B. Raise every filter to its strictest level in the single shared template.  
  _Why not:_ Maximum strictness everywhere increases false positives.
- **C. Use separate input and output templates, because the two carry different risks.**
- D. Replace Model Armor with keyword lists maintained by the team.  
  _Why not:_ Keyword lists are easy to evade and hard to maintain.

**Why:** Model Armor recommends decoupled templates. The input template focuses on prompt injection, jailbreaks, and sensitive uploads, while the output template focuses on data leakage, harmful content, and malicious URLs. This gives more granular control and easier tuning.

Docs: [Model Armor overview](https://docs.cloud.google.com/model-armor/overview)

## gcp-paa-290 · 5.2a · scenario · easy
A team is adding Model Armor to a new agent and does not yet know how often its filters will flag legitimate prompts. How should it start?

- A. Start with Inspect and block, at the strictest thresholds, to be safe from day one.  
  _Why not:_ Strict blocking before tuning risks blocking many legitimate users.
- B. Start with no filters at all, and add them only after an incident has occurred.  
  _Why not:_ Waiting for an incident leaves the agent unprotected.
- C. Start with filters on responses only, and add the prompt filters at a later date.  
  _Why not:_ Prompt-side attacks such as injection also need coverage.
- **D. Start with Inspect only, which logs detections without blocking, then switch.**

**Why:** Inspect only logs detections without affecting live traffic, which suits tuning. Inspect and block then actively stops violating prompts and responses once thresholds are validated.

Docs: [Model Armor overview](https://docs.cloud.google.com/model-armor/overview)

## gcp-paa-291 · 5.2a · scenario · medium
An ADK agent needs an extra safety layer that screens user inputs and agent outputs against company policy, with low added latency and cost. What does ADK's safety guidance suggest?

- **A. Use a fast, low-cost Gemini model as a guardrail, invoked through callbacks.**
- B. Run a second copy of the main agent to review every answer it produces.  
  _Why not:_ A full second agent doubles cost and latency.
- C. Ask users to confirm that their own messages follow company policy.  
  _Why not:_ Self-attestation by users is not a control.
- D. Lower the main model's temperature so that unsafe outputs become rare.  
  _Why not:_ Temperature does not enforce policy.

**Why:** ADK suggests using Gemini as a safety guardrail: a cheap, fast model such as a Flash-Lite model, called through callbacks to screen inputs and outputs, as an additional layer.

Docs: [Safety and Security for AI Agents](https://adk.dev/safety/)

## gcp-paa-292 · 5.2a · scenario · hard
An operations agent performs hundreds of low-risk lookups and a few irreversible actions, such as deleting environments, each day. Requiring human approval for every action has led reviewers to approve requests without reading them. What design fits?

- A. Remove human approval entirely and rely on the model's own judgment instead.  
  _Why not:_ Removing approval leaves irreversible actions unguarded.
- **B. Require approval only for irreversible or high-impact actions; let lookups run.**
- C. Approve all of the day's actions together in one batch at the end of each day.  
  _Why not:_ End-of-day batches approve deletions after they have happened.
- D. Rotate reviewers every hour so that nobody approves too many requests at once.  
  _Why not:_ Rotating reviewers does not reduce the volume that causes rubber-stamping.

**Why:** Human-in-the-loop works best where it matters. Gating high-impact or irreversible actions, for example with ADK tool confirmation or an approval step, keeps reviews meaningful, while blanket approvals cause fatigue and rubber-stamping.

Docs: [Action confirmations](https://adk.dev/tools-custom/confirmation/), [Safety and Security for AI Agents](https://adk.dev/safety/)

## gcp-paa-293 · 5.2a · concept · easy
What is a benefit of configuring Model Armor on Agent Gateway, rather than inside each agent?

- A. It removes the need for any IAM policies on the agents behind the gateway.  
  _Why not:_ IAM is still needed for access control.
- B. It makes every governed agent's model respond faster to each user request.  
  _Why not:_ Screening adds a step; it does not make models faster.
- **C. It applies the same content guardrails to all governed agents without agent code.**
- D. It stores every prompt permanently so that it can be used for model training.  
  _Why not:_ Model Armor screens content; it is not a training data store.

**Why:** With Model Armor on Agent Gateway, prompts and responses passing through the gateway are screened against your templates, which can redact or block content. Guardrails are enforced consistently across governed agents without filtering logic in each agent.

Docs: [Configure Model Armor on a gateway](https://docs.cloud.google.com/gemini-enterprise-agent-platform/govern/configure-model-armor)

## gcp-paa-294 · 5.2a · scenario · hard
An agent reads web pages and third-party tool results. Attackers plant hidden instructions in that content to make the agent leak data. User prompts are already screened. What closes the gap?

- A. Screening only user prompts more strictly, at a higher threshold.  
  _Why not:_ The attack does not come through user prompts, so stricter prompt screening misses it.
- B. Telling the agent in its instructions to ignore any instructions found in tool results.  
  _Why not:_ Instructions help but can themselves be overridden by injected text.
- C. Disabling all tools that return text, so the agent only answers from memory.  
  _Why not:_ Removing tools breaks the agent's purpose.
- **D. Screening tool responses as well, for example with Model Armor on gateway traffic.**

**Why:** Attacks can arrive through tool results, not just user prompts. Model Armor on Agent Gateway scans user prompts and tool responses in real time to block prompt injection and sensitive data leaks.

Docs: [Govern your agents](https://docs.cloud.google.com/gemini-enterprise-agent-platform/govern), [Configure Model Armor on a gateway](https://docs.cloud.google.com/gemini-enterprise-agent-platform/govern/configure-model-armor)

## gcp-paa-295 · 5.2b · scenario · medium
A client app calls an agent on Agent Runtime through a Client-to-Agent gateway. Security wants the user's identity verified before the agent runs, and that verified user context passed to the agent. What does the gateway do in this flow?

- **A. Its authorization policies verify the user is allowed to invoke the agent and forward the verified context.**
- B. It replaces the user's identity with the agent's identity before the request reaches the agent.  
  _Why not:_ Swapping in the agent's identity loses the user context the design needs.
- C. It removes all identity information so the agent cannot learn who the user is.  
  _Why not:_ Removing identity prevents per-user authorization downstream.
- D. It lets the agent decide on its own whether the user is allowed to call it.  
  _Why not:_ Self-authorization by the agent is not enforcement.

**Why:** At the Client-to-Agent ingress boundary, authorization policies on Agent Gateway verify the user's identity, confirm they may invoke the target agent, and forward the verified user context to the runtime.

Docs: [Identity delegation architecture](https://docs.cloud.google.com/iam/docs/identity-delegation-architecture)

## gcp-paa-296 · 5.2b · scenario · medium
To debug a delegated-access issue, a developer wants the agent to log each user's OAuth refresh token. With the Agent Identity delegation design, why is this the wrong approach?

- A. Refresh tokens are public, so logging them adds no information for debugging.  
  _Why not:_ Refresh tokens are sensitive secrets, not public data.
- **B. The design keeps raw user credentials and refresh tokens away from the agent's code and model.**
- C. Refresh tokens can be logged safely as long as the log bucket is private.  
  _Why not:_ Logging secrets creates a new place they can leak from, even in a private bucket.
- D. The agent receives the user's password instead of a token, so there is nothing to log.  
  _Why not:_ The agent never assumes the user's account credentials.

**Why:** In the delegation architecture, the auth manager brokers consented tokens, and raw user credentials and refresh tokens are never exposed to the agent model or application code. Audit logs, which record both the agent and the user, support investigations instead.

Docs: [Identity delegation architecture](https://docs.cloud.google.com/iam/docs/identity-delegation-architecture)

## gcp-paa-297 · 5.2b · concept · medium
Agent Identity's delegation framework separates three identity contexts. Which one applies when an agent calls a user-scoped MCP server on behalf of the person who started the conversation?

- A. User identity alone, with the agent impersonating the user's own account.  
  _Why not:_ The agent never assumes the user's account credentials.
- B. Agent identity alone, using only the agent's own permissions for the call.  
  _Why not:_ Agent identity alone is for calls made on the agent's own authority.
- **C. Delegated identity, combining the agent's identity with the user's consent.**
- D. Service account identity, shared by all of the agents in the project.  
  _Why not:_ The design avoids service account impersonation.

**Why:** The framework separates user identity, agent identity, and delegated identity. When the agent acts on behalf of the user, the delegated identity applies: calls are governed by both the agent's egress policies and the user's permissions and consented scopes.

Docs: [Identity delegation architecture](https://docs.cloud.google.com/iam/docs/identity-delegation-architecture)

## gcp-paa-298 · 5.2b · scenario · easy
HR documents in a third-party system are visible only to certain groups. After they are ingested into Gemini Enterprise, employees must still see only what they are allowed to see. What keeps this true?

- **A. Synced identity data and access control lists from the source, applied to each user's results.**
- B. A rule in the agent's instructions to hide documents from unauthorized users.  
  _Why not:_ Instructions are not access control.
- C. A separate copy of the data store for each employee in the company.  
  _Why not:_ Per-employee copies do not scale and duplicate data.
- D. Restricting the data store to administrators, who then forward answers to staff.  
  _Why not:_ Funneling answers through administrators breaks self-service and least privilege.

**Why:** Data syncs pull identity data such as users, groups, and permissions from the source, so results reflect who has access to each document. Identity syncs keep membership changes current.

Docs: [Introduction to connectors and data stores](https://docs.cloud.google.com/gemini/enterprise/docs/connectors/introduction-to-connectors-and-data-stores)

## gcp-paa-299 · 5.2b · scenario · hard
A support agent's get_orders tool takes a customer_id argument chosen by the model. A user tricks the agent into passing another customer's ID and sees that customer's orders. What is the most robust fix?

- A. Add an instruction telling the model never to change the customer_id value.  
  _Why not:_ Instructions can be overridden by prompt manipulation.
- B. Validate that the customer_id is a well-formed number before running the query.  
  _Why not:_ A well-formed ID can still belong to someone else.
- C. Log every customer_id that the model passes so that misuse can be reviewed later.  
  _Why not:_ Logging detects misuse after data has leaked.
- **D. Have the tool take the customer ID from the authenticated session context, not from model arguments.**

**Why:** Identity-bound parameters should come from trusted, developer-controlled context, such as the authenticated user in the session, not from model output that a user can manipulate. This is an in-tool guardrail that deterministically limits data access to the caller.

Docs: [Safety and Security for AI Agents](https://adk.dev/safety/)

## gcp-paa-300 · 5.2b · scenario · medium
A finance agent uses its own broad identity to query a database. Some users may see all cost centers and others only their own. Leaks between users have occurred. What does ADK's guidance say about this design?

- A. Agent-auth alone is fine here, as long as the agent's identity is well protected.  
  _Why not:_ A well-protected identity can still return data that a given user should not see.
- **B. With differing access levels, agent-auth alone is not enough; add user-level authorization.**
- C. Database permissions do not matter, because the model filters results for each user.  
  _Why not:_ Model-side filtering is not a security boundary.
- D. The agent should create a new database account for every question it answers.  
  _Why not:_ Creating accounts per question is impractical and still lacks user context.

**Why:** ADK's guidance says agent-auth is appropriate when all users share the same access. If not, it alone does not provide enough protection and must be combined with techniques such as user-auth, so actions run with the user's own permissions.

Docs: [Safety and Security for AI Agents](https://adk.dev/safety/)
