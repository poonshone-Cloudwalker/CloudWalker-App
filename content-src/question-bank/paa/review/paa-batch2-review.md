# PAA batch 2 review: Domain 2, gcp-paa-076 to gcp-paa-118

All drafts (`origin: generated-practice`, `reviewStatus: draft`). Bold = correct answer.

## gcp-paa-076 · 2.1a · concept · easy
In the Antigravity CLI, where should a developer define an MCP server that applies only to one project rather than to every project on the machine?

- **A. In the workspace file <workspace>/.agents/mcp_config.json.**
- B. In the global file ~/.gemini/config/mcp_config.json.  
  _Why not:_ The global file applies to all your projects, which is the opposite of what is needed.
- C. In the project's AGENTS.md file, under a heading named MCP.  
  _Why not:_ AGENTS.md holds rules as plain Markdown; it is not where MCP servers are configured.
- D. In the workspace hooks file .agents/hooks.json.  
  _Why not:_ hooks.json configures lifecycle hooks, not MCP servers.

**Why:** The Antigravity CLI loads MCP server definitions from a global configuration that applies to all projects and a workspace configuration, <workspace>/.agents/mcp_config.json, that applies only to that workspace.

Docs: [MCP](https://antigravity.google/docs/mcp)

## gcp-paa-077 · 2.1a · scenario · medium
A coding agent connects to an internal MCP server that exposes about forty tools, including several that create and delete records. The agent only needs three read tools. How should the team configure the server entry?

- A. Add a rule telling the agent to call only the three read tools and to avoid the others.  
  _Why not:_ A rule is guidance the model may not follow; the write tools would still be available to call.
- **B. Set enabledTools to the three read tools, so every other tool on the server is hidden.**
- C. Set disabled to true on the server so its write tools are suspended for this session.  
  _Why not:_ disabled suspends the whole server connection, including the three tools the agent needs.
- D. Mark the three read tools as eager so the agent sees them first and ignores the rest.  
  _Why not:_ Eager loading only changes when enabled tools are loaded; it does not hide or block the other tools.

**Why:** An MCP server entry can set enabledTools, an allowlist of tool names exposed to the agent; when it is set, all other tools on the server are hidden. That enforces least privilege instead of relying on instructions.

Docs: [MCP](https://antigravity.google/docs/mcp)

## gcp-paa-078 · 2.1a · scenario · medium
A remote MCP server runs a code-analysis tool that legitimately takes several minutes. Calls from the Antigravity CLI keep failing partway through, while short tools on the same server work. What should the developer change?

- A. Convert the tool into a skill so that the agent runs the analysis from a script.  
  _Why not:_ Rewriting the integration as a skill is extra work and does not address the timeout on the existing tool.
- B. Mark the analysis tool as eager so it is loaded at the start of every session.  
  _Why not:_ Eager versus lazy loading controls when tools are loaded, not how long a call may run.
- **C. Raise timeoutSeconds on that server's entry in mcp_config.json for the long-running tool.**
- D. Move the server definition from the workspace configuration to the global configuration.  
  _Why not:_ The configuration scope decides which projects see the server; it does not change call timeouts.

**Why:** A server entry in mcp_config.json can set timeoutSeconds; the documentation shows raising it for long-running tools. Short tools succeeding while the long one fails points to a timeout.

Docs: [MCP](https://antigravity.google/docs/mcp)

## gcp-paa-079 · 2.1a · scenario · medium
A team added a skill folder with a detailed SKILL.md for running database migrations. The agent never uses it unless someone types its slash command. The frontmatter description reads only "Utility." What is the most likely fix?

- A. Rename the skill folder in capital letters so the agent treats it as more important.  
  _Why not:_ Folder name casing does not change how relevance is decided; the description does.
- B. Move the helper scripts into the body of SKILL.md so that the agent can read them.  
  _Why not:_ Scripts are optional resources the agent can run; they do not help the agent discover the skill.
- C. Add trigger: always_on to the skill's frontmatter so it is loaded on every turn.  
  _Why not:_ trigger values belong to rules in .agents/rules, not to skill frontmatter.
- **D. Rewrite the description to state what the skill does and when to use it, with keywords.**

**Why:** On every turn the agent sees each skill's name and description and reads the full SKILL.md only if the skill looks relevant. A vague description gives it nothing to match, so the description must say what the skill does and when it applies.

Docs: [Agent skills](https://antigravity.google/docs/skills)

## gcp-paa-080 · 2.1a · concept · medium
How does an Antigravity agent decide when to use an installed skill?

- **A. It sees each skill's name and description on every turn and reads the full SKILL.md when one looks relevant.**
- B. It loads every skill's full instructions into the system prompt at the start of each session.  
  _Why not:_ Loading every skill in full would waste context; only names and descriptions are shown up front.
- C. It uses a skill only when the user names it with a slash command in the message box.  
  _Why not:_ Slash commands are one way to invoke a skill, but the agent can also choose one on its own.
- D. It runs each skill's scripts once at startup and keeps their output in the context window.  
  _Why not:_ Scripts are optional resources run when needed, not executed at startup.

**Why:** Skills follow progressive disclosure: discovery from names and descriptions on every turn, activation by reading the full SKILL.md when relevant, then execution of its instructions. Users can also invoke a skill explicitly.

Docs: [Agent skills](https://antigravity.google/docs/skills)

## gcp-paa-081 · 2.1a · concept · easy
A team wants a code-review skill that every engineer gets automatically when they clone the repository. Where should the skill live?

- A. In ~/.gemini/config/skills/ on each engineer's machine.  
  _Why not:_ The global folder is per workstation, so each engineer would have to install the skill separately.
- **B. In <workspace-root>/.agents/skills/, committed to version control.**
- C. In a shared drive folder that each engineer links by hand.  
  _Why not:_ Manual linking is error-prone and is not how skills are discovered.
- D. In the global AGENTS.md file in each engineer's home directory.  
  _Why not:_ AGENTS.md holds always-on rules, not skill folders.

**Why:** Workspace skills in <workspace-root>/.agents/skills/ are scoped to the project and committed to version control to share across the team. Global skills in ~/.gemini/config/skills/ apply only to one workstation.

Docs: [Agent skills](https://antigravity.google/docs/skills)

## gcp-paa-082 · 2.1a · scenario · hard
A platform team is rolling out Claude Code through Google Cloud's Agent Platform to several hundred developers. In a pilot, some sessions failed because a model alias resolved to a model version that was not yet enabled in the project. What should the team do before the wider rollout?

- A. Leave the aliases unpinned so that each developer always receives the newest release.  
  _Why not:_ Unpinned aliases are what caused the failures, so leaving them unpinned repeats the problem.
- B. Let each developer pick a model at login and report any errors to the platform team.  
  _Why not:_ Per-developer choices make the rollout inconsistent and push troubleshooting onto every user.
- **C. Pin specific model versions in the deployed settings, matching the models enabled in the project.**
- D. Request more regional quota, because failed sessions indicate the project ran out of capacity.  
  _Why not:_ The failure was a model that was not enabled, not a quota shortfall.

**Why:** The Claude Code documentation recommends pinning model versions when deploying to multiple users. Without pinning, aliases resolve to a built-in default that can lag the newest release and may not be enabled in the project.

Docs: [Claude Code on Google Cloud's Agent Platform - Claude Code Docs](https://code.claude.com/docs/en/google-vertex-ai)

## gcp-paa-083 · 2.1a · scenario · medium
A company wants developers to use Claude Code with usage billed to its Google Cloud project and controlled by its own IAM. What setup achieves this?

- A. Create a Gemini API key in Google AI Studio and give it to Claude Code as its only credential.  
  _Why not:_ A Gemini API key is for Gemini models; it does not grant access to Claude models in the project.
- B. Install Claude Code on Cloud Workstations, which routes its usage to the project automatically.  
  _Why not:_ Where Claude Code runs does not decide how it authenticates or which project is billed.
- C. Give every developer the project Owner role so that Claude Code can call any model in the project.  
  _Why not:_ Owner is far broader than needed and ignores the model-access step in Model Garden.
- **D. Enable the Agent Platform API, request Claude access in Model Garden, and sign in with Google Cloud credentials.**

**Why:** The documented setup is to enable the Agent Platform API, request access to Claude models in Model Garden, and then choose Google Vertex AI at Claude Code's login, authenticating with Application Default Credentials, a service account, or existing credentials.

Docs: [Claude Code on Google Cloud's Agent Platform - Claude Code Docs](https://code.claude.com/docs/en/google-vertex-ai)

## gcp-paa-084 · 2.1a · scenario · hard
A team committed a workspace mcp_config.json that connects to their issue tracker's remote MCP server with one engineer's personal bearer token in the headers. The tracker's MCP server supports OAuth. What should they change?

- **A. Switch the server to OAuth sign-in so each user authenticates as themselves, and remove the token from the repository.**
- B. Keep the token, but make the repository private so that only employees can read the configuration file.  
  _Why not:_ A private repository still exposes the token to everyone with access, and every action runs as one engineer.
- C. Move the token into the project's AGENTS.md file so it is read as a rule instead of a setting.  
  _Why not:_ Rules are injected into the model's context, which exposes the secret even more widely.
- D. Keep the token, and use disabledTools to hide the tracker's write tools from other engineers.  
  _Why not:_ Hiding tools does not remove the leaked credential or fix the shared identity.

**Why:** Antigravity supports OAuth authentication for MCP servers. With OAuth, each user signs in as themselves, so actions are attributed correctly and no shared credential sits in version control.

Docs: [MCP](https://antigravity.google/docs/mcp)

## gcp-paa-085 · 2.1b · scenario · medium
With Antigravity's terminal sandbox on, an agent's dependency install fails because it cannot reach the company's package registry. The team wants installs to work without turning off isolation. What should they do?

- A. Switch the permission preset to Turbo so commands run without prompting.  
  _Why not:_ Turbo turns the sandbox off and runs commands unrestricted, which removes the isolation the team wants to keep.
- **B. Allow the registry's domain with a read_url permission so it joins the sandbox's outbound allowlist.**
- C. Add command(*) to the Allow list so that every command can run outside the sandbox.  
  _Why not:_ Allowing every command outside the sandbox gives it full host privileges, far beyond one registry.
- D. Turn off the sandbox for this project and re-enable it after the install.  
  _Why not:_ Turning the sandbox off, even briefly, removes isolation for every command in that window.

**Why:** Sandboxed commands run without network access by default, and domains allowed under read_url are added to the sandbox's outbound allowlist. That opens exactly the registry while keeping isolation.

Docs: [Terminal sandbox](https://antigravity.google/docs/sandbox)

## gcp-paa-086 · 2.1b · concept · easy
What does Antigravity's terminal sandbox block by default?

- A. Writes to the project folders that the agent is working in.  
  _Why not:_ Project folders are mounted read-write so the agent can do its work.
- B. Read access to system directories such as /usr and /etc.  
  _Why not:_ System directories are readable so normal tools keep working.
- **C. Access to sensitive files such as ~/.ssh and .env.**
- D. Writes to temporary directories and common build caches.  
  _Why not:_ Temp directories and build caches are writable inside the sandbox.

**Why:** Sandboxed commands can write to project folders, temp directories, and common build caches and can read system directories so tools keep working, but sensitive files such as ~/.ssh and .env are blocked.

Docs: [Terminal sandbox](https://antigravity.google/docs/sandbox)

## gcp-paa-087 · 2.1b · scenario · hard
A security team wants agent commands to run without prompts while they stay inside the terminal sandbox, and wants every request to run a command outside the sandbox to pause for a person's approval. Which Antigravity permission preset matches?

- A. Turbo, which allows commands without prompting.  
  _Why not:_ Turbo turns the sandbox off and runs commands unrestricted.
- B. Request Review, which always asks before commands.  
  _Why not:_ Request Review turns the sandbox off and asks before every command, which adds prompts the team wants to avoid.
- C. Auto, which checks commands outside the sandbox automatically.  
  _Why not:_ Auto lets safe, reversible commands run outside the sandbox without prompting, so not every outside request pauses.
- **D. Default, which allows sandboxed commands and asks outside.**

**Why:** With the Default preset, commands run in the sandbox without prompting, and requests to run outside the sandbox always pause for approval unless an explicit command rule covers them.

Docs: [Terminal sandbox](https://antigravity.google/docs/sandbox), [Permissions](https://antigravity.google/docs/permissions)

## gcp-paa-088 · 2.1b · scenario · hard
A developer configured command(*) in the Ask list and command(git) in the Allow list, expecting git commands to run without prompts. Every git command still asks for approval. Why?

- **A. Conflicting rules are evaluated Deny, then Ask, then Allow, so the broad Ask rule wins.**
- B. Allow rules apply only to file operations, so command rules in Allow are ignored.  
  _Why not:_ Allow rules apply to commands as well; command(...) is a supported permission action.
- C. Rules are applied in the order they appear, and the Ask rule was added first.  
  _Why not:_ Precedence depends on the list a rule is in, not the order in which rules were added.
- D. Permission changes take effect only after the developer restarts the machine.  
  _Why not:_ The behavior comes from rule precedence, not from a pending restart.

**Why:** Antigravity evaluates conflicting permission rules in strict priority order: Deny, then Ask, then Allow. The documentation uses this exact example: command(*) in Ask overrides command(git) in Allow.

Docs: [Permissions](https://antigravity.google/docs/permissions)

## gcp-paa-089 · 2.1b · scenario · hard
A SaaS platform lets each customer's AI agent generate and run code on a shared GKE cluster. A container escape must not reach the node's kernel or other tenants' data. What should the platform team use?

- A. Standard Pods in a separate namespace for each customer, with resource quotas.  
  _Why not:_ Namespaces and quotas organize resources but do not isolate code from the node's kernel.
- **B. Agent Sandbox on GKE, giving each agent a dedicated Pod isolated by gVisor or microVMs.**
- C. Privileged containers so the agent can install any tools that the code needs.  
  _Why not:_ Privileged containers widen access to the host, the opposite of isolation.
- D. A larger node pool so that one agent's workload cannot starve the others.  
  _Why not:_ More capacity addresses resource contention, not container escape.

**Why:** Agent Sandbox on GKE gives each agent a dedicated, kernel-isolated Pod, using GKE Sandbox with gVisor or microVMs to isolate untrusted, LLM-generated code from the node's kernel.

Docs: [About Agent Sandbox on GKE](https://docs.cloud.google.com/kubernetes-engine/docs/concepts/machine-learning/agent-sandbox), [GKE Sandbox](https://docs.cloud.google.com/kubernetes-engine/docs/concepts/sandbox-pods)

## gcp-paa-090 · 2.1b · concept · medium
In GKE Sandbox, how does gVisor isolate a workload?

- A. It runs each Pod in a full virtual machine with its own Linux kernel and operating system.  
  _Why not:_ A full kernel in a lightweight VM describes microVMs, the other GKE Sandbox option.
- B. It encrypts the container's memory so the node cannot read it while the workload runs.  
  _Why not:_ Memory encryption is a different technology; gVisor works by intercepting system calls.
- **C. It re-implements most of the Linux kernel API in user space, limiting direct access to the host kernel.**
- D. It blocks all outbound network traffic from the Pod so that code cannot leave the node.  
  _Why not:_ Network policy is separate from gVisor's kernel isolation.

**Why:** gVisor is a user-space re-implementation of the Linux kernel API. It services most system calls on behalf of the host kernel, so direct access to the host kernel is limited.

Docs: [GKE Sandbox](https://docs.cloud.google.com/kubernetes-engine/docs/concepts/sandbox-pods)

## gcp-paa-091 · 2.1b · scenario · medium
A regulated company wants developers to run coding agents only in centrally managed environments on its own network, with a standard tool image, IAM-controlled access, and no source code on laptops. What fits best?

- A. A shared Compute Engine VM that every developer reaches over SSH using one account.  
  _Why not:_ One shared account removes individual accountability and isolation between developers.
- B. Personal laptops with a setup script that each developer runs on their own.  
  _Why not:_ Laptops keep source code locally, which fails the requirement.
- C. Cloud Run jobs that start a fresh container for every editing session a developer opens.  
  _Why not:_ Cloud Run jobs are for batch tasks; they are not interactive development environments.
- **D. Cloud Workstations, with a workstation configuration that defines the image and IAM access.**

**Why:** Cloud Workstations provides managed development environments on Google Cloud. A workstation configuration defines the VM type, container image, and IDE, clusters attach to a VPC network, and IAM grants access to teams or individuals.

Docs: [Cloud Workstations overview](https://docs.cloud.google.com/workstations/docs/overview)

## gcp-paa-092 · 2.1b · scenario · easy
An administrator updates a Cloud Workstations configuration so its container image includes a newer coding-agent CLI. Some developers still have the old version days later. What explains this, and what helps?

- **A. Configuration changes apply when each workstation restarts, so set an idle or running timeout to force restarts.**
- B. Configuration changes apply only to workstations created after the update, so every developer must create a new one.  
  _Why not:_ Existing workstations pick up the change on restart; they do not need to be recreated.
- C. Configuration changes need a support request to take effect, so the administrator must file one.  
  _Why not:_ No support request is involved; the change applies on restart.
- D. Configuration changes apply only to the browser IDE, so developers using local editors keep the old version.  
  _Why not:_ The configuration defines the environment itself, whichever editor connects to it.

**Why:** Updates to a workstation configuration apply to each workstation the next time it starts. Idle or running timeouts make workstations shut down regularly, which also keeps them in sync with configuration changes.

Docs: [Cloud Workstations overview](https://docs.cloud.google.com/workstations/docs/overview)

## gcp-paa-093 · 2.1b · scenario · medium
After adopting GKE Sandbox for agent-generated code, a team proposes moving all workloads into sandboxes, including their own trusted, first-party API services. What should the architect advise?

- A. Sandbox everything, because sandboxing improves the performance of trusted services.  
  _Why not:_ Sandboxing adds isolation, not performance, and trusted services gain little from it.
- **B. Use sandboxes for untrusted or agent-generated code; trusted first-party workloads generally gain little.**
- C. Sandbox only the trusted services, because untrusted code is safe in standard Pods.  
  _Why not:_ This reverses the risk: untrusted code is what needs kernel isolation.
- D. Avoid sandboxes entirely and rely on network policies for every workload.  
  _Why not:_ Network policies do not isolate code from the node's kernel.

**Why:** GKE Sandbox protects the cluster from untrusted or third-party workloads, and the documentation notes there is generally no advantage to sandboxing trusted first-party workloads.

Docs: [GKE Sandbox](https://docs.cloud.google.com/kubernetes-engine/docs/concepts/sandbox-pods)

## gcp-paa-094 · 2.1c · scenario · medium
A team asks a coding agent to split a large module into three services. Before any file is edited, the tech lead wants to see the proposed changes and narrow their scope. What should they use?

- A. Switch the CLI to accept-edits mode so edits apply quickly and can be reverted later.  
  _Why not:_ accept-edits approves edits automatically, which is the opposite of reviewing first.
- B. Run the agent in headless mode and read its final summary once the edits are complete.  
  _Why not:_ Headless mode runs to completion without the interactive review the lead wants.
- **C. Use /plan to get an implementation plan, comment on it to narrow scope, then proceed.**
- D. Switch to the Turbo preset so the agent completes the work without stopping for review.  
  _Why not:_ Turbo removes prompts and sandboxing; it does nothing for plan review.

**Why:** The /plan command produces an implementation plan artifact that the agent asks you to review before making changes. You can comment on the plan, for example to reduce scope, and then proceed.

Docs: [Plan](https://antigravity.google/docs/implementation-plan)

## gcp-paa-095 · 2.1c · scenario · easy
A coding agent patched a vulnerability while the developer also had unrelated uncommitted edits in the same repository. The reviewer wants to see only the files the agent changed in this conversation. Which Review pane option fits?

- A. Uncommitted, which shows staged and unstaged changes.  
  _Why not:_ Uncommitted includes the developer's unrelated edits too.
- B. Branch, which shows all changes since the base branch.  
  _Why not:_ Branch includes every change on the branch, not just the agent's.
- C. The repository's commit history in a terminal window.  
  _Why not:_ Commit history does not show uncommitted agent edits and is harder to filter.
- **D. Agent Edits, which shows files the agent modified.**

**Why:** The Review pane's Agent Edits option shows the files the agent modified in this conversation, whether or not they are committed. Uncommitted and Branch would mix in the developer's own edits.

Docs: [Review changes](https://antigravity.google/docs/review-changes)

## gcp-paa-096 · 2.1c · scenario · medium
A team wants a nightly CI job in which a coding agent proposes patches for flagged dependency vulnerabilities, and a script reads the agent's result to open a pull request for review. How should the agent run?

- **A. Antigravity CLI in headless mode with -p and --output-format json, using credentials set up in advance.**
- B. The interactive Antigravity CLI inside a terminal multiplexer, with an operator answering prompts.  
  _Why not:_ An interactive session needs a person at the terminal, which defeats a nightly job.
- C. The Antigravity App on a developer's laptop, left running overnight with Remote Control enabled.  
  _Why not:_ Depending on a laptop staying on is fragile and is not a CI integration.
- D. Antigravity CLI in headless mode with plain text output, parsed by searching for keywords.  
  _Why not:_ Plain text is meant for people; parsing it by keyword is brittle compared with the json format.

**Why:** Headless mode sends one prompt, returns the response, and exits, which suits CI. The json output format gives a machine-readable envelope, and headless runs use cached credentials, so authentication must be set up first.

Docs: [Headless mode - Antigravity CLI](https://antigravity.google/docs/cli/headless)

## gcp-paa-097 · 2.1c · scenario · hard
A coding agent rewrote a hot code path and says it is now about three times faster. The change touches pricing logic. What should the team require before accepting it?

- A. Accept the change if the agent's explanation of the optimization sounds correct.  
  _Why not:_ An explanation is not evidence; the speedup and the pricing behavior must be measured and tested.
- **B. Benchmark before and after under the same load, run the full test suite, and review the diff.**
- C. Deploy the change to production and watch latency dashboards for a week.  
  _Why not:_ Testing in production risks incorrect prices reaching customers before anyone notices.
- D. Ask the agent to rewrite the code path in a faster language for a larger gain.  
  _Why not:_ A language rewrite adds risk and still leaves the original claim unverified.

**Why:** Performance claims need measurement, and changes to business logic need proof that behavior is unchanged. A before-and-after benchmark, the full test suite, and a reviewed diff verify both before merge.

Docs: [Review changes](https://antigravity.google/docs/review-changes)

## gcp-paa-098 · 2.1c · scenario · medium
A scan finds SQL injection in an order search endpoint that builds queries by joining strings. A coding agent is asked to patch it. Which fix should the reviewer expect?

- A. A WAF rule that blocks requests containing SQL keywords, with no change to the code.  
  _Why not:_ A WAF can help as defense in depth, but it leaves the vulnerable code in place and can be bypassed.
- B. A blocklist that strips quotes and semicolons from the search text before the query runs.  
  _Why not:_ Character blocklists are easy to bypass and can break legitimate searches.
- **C. Parameterized queries in the data-access code, plus a regression test that tries the injection.**
- D. Generic error messages, so attackers cannot see database details when an injection fails.  
  _Why not:_ Hiding errors reduces information leakage but does not fix the injection.

**Why:** Parameterized queries remove the injection at its source by separating data from the SQL command, and a regression test proves the attack no longer works and keeps the fix from regressing.

Docs: _none confirmed for this question_

## gcp-paa-099 · 2.1c · concept · easy
Which Antigravity CLI execution mode approves file edits in the workspace automatically but still asks before running terminal commands?

- A. default mode  
  _Why not:_ default pauses for diff review before modifying files and asks before commands.
- B. plan mode  
  _Why not:_ plan prepends the /plan instruction to outline steps before writing code.
- C. auto mode  
  _Why not:_ auto also runs commands in the sandbox and approves safe commands outside it automatically.
- **D. accept-edits mode**

**Why:** accept-edits automatically approves file creation and edits inside the workspace but still asks before running terminal commands, which suits iterating on trusted code while approving every shell command.

Docs: [Choose an execution mode - Antigravity CLI](https://antigravity.google/docs/cli/modes)

## gcp-paa-100 · 2.1c · scenario · medium
A coding agent will refactor a legacy billing module that has almost no tests. Behavior must not change. What should the agent do first?

- **A. Write characterization tests that capture the current behavior, then refactor and rerun them.**
- B. Refactor the module first, then write tests that match the new structure afterwards.  
  _Why not:_ Tests written after the change describe the new code and cannot detect a behavior change.
- C. Delete the unused-looking functions first, so there is less code left to refactor.  
  _Why not:_ "Unused-looking" code in a legacy module may still be called; deleting it first risks breaking behavior.
- D. Rename every variable to the team's convention first, then decide what to restructure.  
  _Why not:_ Renaming is cosmetic and adds risk without giving any protection against behavior changes.

**Why:** Characterization tests pin down what the code does today, so the refactor can be checked against that baseline. Writing tests only after refactoring would encode any behavior change as correct.

Docs: _none confirmed for this question_

## gcp-paa-101 · 2.1c · scenario · medium
A batch job has become slow, and a developer asks a coding agent to "make it faster." The job has dozens of steps. What should the agent be asked to do first?

- A. Rewrite every step in parallel so that the whole job finishes sooner.  
  _Why not:_ Parallelizing everything adds complexity and may not touch the real bottleneck.
- **B. Profile the job to find which steps take the time, then optimize those steps.**
- C. Increase the machine size so every step gets more CPU and memory immediately.  
  _Why not:_ More hardware may mask the problem at higher cost without finding the cause.
- D. Add caching to every function call to avoid repeated work across the job.  
  _Why not:_ Blanket caching can introduce stale-data bugs and may not address the slow steps.

**Why:** Profiling identifies where time is actually spent, so changes target real bottlenecks. Broad rewrites or blanket caching without measurement add risk and may not help.

Docs: _none confirmed for this question_

## gcp-paa-102 · 2.1c · scenario · medium
A coding agent refactored a web app's checkout page into new components. Unit tests pass, but the team wants evidence that the page still renders and behaves correctly in a browser. Which Antigravity capability helps?

- A. The research subagent, which navigates the codebase and summarizes how files are structured.  
  _Why not:_ The research subagent explores code structure; it does not exercise the rendered page.
- B. A rule set to always_on that reminds the agent to keep the checkout page working correctly.  
  _Why not:_ A reminder rule does not verify anything in a real browser.
- **C. The browser subagent, which opens the page, interacts with it, and captures screenshots and console output.**
- D. A PostInvocation hook that prints the model's latest reply to the terminal after each turn.  
  _Why not:_ Printing model output does not test the page.

**Why:** Antigravity's built-in browser subagent opens and interacts with web pages for UI playtesting, screenshots, and console or network inspection, which gives evidence about the rendered page that unit tests do not.

Docs: [Custom subagents](https://antigravity.google/docs/subagents)

## gcp-paa-103 · 2.2a · scenario · medium
A team's protobuf conventions run to several pages. They should apply only when the agent works with .proto files, so they do not take up context in other tasks. How should the rule be configured?

- A. Put the conventions in AGENTS.md so they are always active in every task.  
  _Why not:_ AGENTS.md content is always on, which puts the conventions into every task's context.
- B. Set trigger: manual so the rule loads only when someone @-mentions it in chat.  
  _Why not:_ Manual rules load only when mentioned, so they would be missed unless someone remembers; the CLI does not support rule mentions.
- C. Turn the conventions into a skill with scripts that the agent runs on demand.  
  _Why not:_ Rules suit constraints and conventions; skills suit multi-step workflows.
- **D. Use a rule in .agents/rules with trigger: glob and globs set to "*.proto".**

**Why:** A glob-triggered rule activates automatically when the agent interacts with files matching its patterns, so the conventions load for .proto work and stay out of other tasks.

Docs: [Rules](https://antigravity.google/docs/rules)

## gcp-paa-104 · 2.2a · scenario · hard
A developer added .agents/rules/security.md with frontmatter "trigger: alwaysOn" and a list of security constraints. The agent behaves as if the rule does not exist, and no error is shown. What is the cause?

- **A. The trigger value must be always_on; unrecognized trigger values are silently discarded.**
- B. Rules in .agents/rules/ are only read after the agent is reinstalled.  
  _Why not:_ Rules are discovered from the filesystem; reinstalling is not required.
- C. Security rules must be placed in a hooks file rather than in a rules file.  
  _Why not:_ Hooks run scripts at lifecycle events; constraints for the agent to follow belong in rules.
- D. A rule file needs a matching skill folder of the same name to load.  
  _Why not:_ Rules and skills are independent; a rule does not need a skill.

**Why:** Every file in .agents/rules/ needs YAML frontmatter with a valid trigger. An unrecognized value such as camelCase alwaysOn causes Antigravity to silently discard the rule; the valid value is always_on.

Docs: [Rules](https://antigravity.google/docs/rules)

## gcp-paa-105 · 2.2a · concept · easy
An architect wants every coding agent session to follow the constraint "Always validate request bodies with zod." Which customization fits best?

- A. A skill that describes how to install and configure zod.  
  _Why not:_ A skill suits a multi-step procedure; a standing constraint belongs in a rule.
- **B. A rule, because it is a constraint that should always hold.**
- C. A subagent that reviews validation after each change.  
  _Why not:_ A reviewing subagent catches problems after the fact instead of guiding the work as it happens.
- D. A hook that prints a reminder before each model call.  
  _Why not:_ Printing a reminder is a workaround; rules are the mechanism for standing constraints.

**Why:** Antigravity's guidance is to write a rule for constraints and invariants, such as always using a given validation library, and a skill for multi-step workflows.

Docs: [Rules](https://antigravity.google/docs/rules)

## gcp-paa-106 · 2.2a · scenario · medium
During refactors, a coding agent occasionally tries to run commands that drop database tables. The platform team wants such commands blocked before they execute, whatever the prompt says. What should they configure?

- A. A PostToolUse hook on run_command that logs destructive commands after they finish.  
  _Why not:_ PostToolUse runs after the tool completes, so the table is already gone.
- B. A rule in AGENTS.md stating that the agent must never drop database tables.  
  _Why not:_ A rule is guidance the model can fail to follow; it does not block execution.
- **C. A PreToolUse hook on run_command that inspects the command and returns a deny decision.**
- D. A SessionStart hook that prints a warning about destructive commands at startup.  
  _Why not:_ A startup warning cannot stop a later command.

**Why:** PreToolUse hooks fire before a tool executes and can return a decision; deny hard-blocks execution immediately. Matching run_command targets shell commands.

Docs: [Hooks](https://antigravity.google/docs/hooks)

## gcp-paa-107 · 2.2a · scenario · medium
A main agent delegates three features to parallel subagents in the same repository. Their edits keep colliding in shared files. What should the parent use when invoking the subagents?

- A. The inherit workspace option, so every subagent sees the same files immediately.  
  _Why not:_ Inheriting the same workspace is what causes the collisions.
- B. The share workspace option, so the subagents can coordinate through common storage.  
  _Why not:_ Sharing directory storage still lets the subagents write to the same files.
- C. No subagents, with the main agent implementing the three features one after another.  
  _Why not:_ Working sequentially avoids collisions but gives up the parallelism the team wants.
- **D. The branch workspace option, which gives each subagent an isolated Git worktree.**

**Why:** When invoking a subagent, the parent can choose an isolated Git worktree (branch) instead of inheriting or sharing the workspace. Separate worktrees keep parallel edits from colliding.

Docs: [Custom subagents](https://antigravity.google/docs/subagents)

## gcp-paa-108 · 2.2a · scenario · hard
A team defines a custom security-review subagent. It must be able to read and search code but must never edit files or run shell commands, even if a prompt asks it to. How should they define it?

- **A. List only read and search tools, such as view_file and grep_search, in the subagent's tools frontmatter.**
- B. State in the subagent's system prompt that it must never edit files or run any commands.  
  _Why not:_ A system prompt is guidance, not enforcement; the tools would still be available.
- C. Set the subagent's model to the flash tier so it is less likely to attempt any edits.  
  _Why not:_ The model tier changes capability and cost, not which tools the subagent may use.
- D. Set mainAgent to false so the subagent can only run in the background of a session.  
  _Why not:_ mainAgent controls whether the agent can be the primary session agent, not its tool access.

**Why:** Custom subagents take an explicit tools list in their YAML frontmatter. Listing only read and search tools enforces the restriction, whatever the prompt says.

Docs: [Custom subagents](https://antigravity.google/docs/subagents)

## gcp-paa-109 · 2.2a · scenario · medium
A developer installs the company's internal plugin with the Antigravity CLI. Its skills appear, but the bundled MCP tools are not available, and the plugin shows as disabled. The plugin declares a required API token variable. What should the developer do?

- A. Reinstall the plugin from the Marketplace, because CLI installs never include MCP servers.  
  _Why not:_ CLI installs do include the plugin's MCP servers; the plugin is waiting for configuration.
- **B. Turn the plugin on, which opens a setup dialog to supply the required configuration variables.**
- C. Copy the plugin's MCP server entry into AGENTS.md so that the agent can find the tools.  
  _Why not:_ AGENTS.md holds rules, not MCP configuration.
- D. Add the API token to the plugin's SKILL.md files so every skill can authenticate on its own.  
  _Why not:_ Putting a secret in skill files exposes it in the model's context and in source control.

**Why:** If a plugin declares required configuration variables, a CLI install leaves it disabled until it is configured. Toggling it on opens a setup dialog that asks for each variable.

Docs: [Plugins](https://antigravity.google/docs/plugins)

## gcp-paa-110 · 2.2a · concept · medium
When an Antigravity agent invokes a subagent, what conversation context does the subagent start with?

- A. The parent's full conversation history, so it already knows everything discussed.  
  _Why not:_ Subagents do not inherit the parent's context window.
- B. The most recent ten turns of the parent's conversation history.  
  _Why not:_ There is no partial history window; the subagent starts with none of the parent's history.
- **C. A clean slate: it does not inherit the parent's history, so the task prompt must carry what it needs.**
- D. Only the parent's tool outputs, without the user's messages.  
  _Why not:_ No part of the parent's history, including tool outputs, is passed automatically.

**Why:** A subagent runs with the model tier specified but does not inherit the parent's conversation history; it starts with a clean slate. The invocation prompt therefore has to include the context the subagent needs.

Docs: [Custom subagents](https://antigravity.google/docs/subagents)

## gcp-paa-111 · 2.2b · scenario · easy
A team uses coding agents such as the Antigravity CLI and Claude Code. They want those coding agents to know how to scaffold, evaluate, deploy, and observe ADK agents on Google Cloud. What should they install?

- A. A custom MCP server that wraps the gcloud CLI for the coding agents to call.  
  _Why not:_ A gcloud wrapper gives raw access but none of the lifecycle guidance the skills provide.
- B. A copy of the ADK documentation pasted into each project's AGENTS.md file.  
  _Why not:_ Pasting documentation into always-on rules is hard to maintain and wastes context on every turn.
- C. A Workflow Builder workflow that walks developers through each step.  
  _Why not:_ Workflow Builder automates business workflows; it does not teach coding agents how to develop agents.
- **D. Agents CLI, whose setup installs the CLI and its skills into the coding agents.**

**Why:** Agents CLI is a CLI plus a set of skills for building, evaluating, and deploying agents on Google Cloud. Its setup installs the agents-cli command and skills into the coding agents it detects.

Docs: [Getting started](https://google.github.io/agents-cli/guide/getting-started/)

## gcp-paa-112 · 2.2b · scenario · medium
A security-conscious team wants to try Agents CLI in one repository only, without installing its skills globally for every coding agent on the machine. Which setup option fits?

- **A. Run setup with --workspace, which installs the skills relative to the current directory.**
- B. Run setup with --dry-run, which installs the skills into the current project only.  
  _Why not:_ --dry-run previews the commands and changes nothing; it does not install anything.
- C. Run setup with --skip-auth, which keeps the skills out of global locations.  
  _Why not:_ --skip-auth skips the authentication step; it does not change where skills are installed.
- D. Run setup normally and delete the global skill folders afterwards.  
  _Why not:_ Installing globally and cleaning up by hand is error-prone and leaves links behind.

**Why:** setup --workspace installs the skills relative to the current directory instead of globally and skips the Antigravity links. --dry-run only prints what setup would do and changes nothing.

Docs: [Security and trust](https://google.github.io/agents-cli/guide/security/)

## gcp-paa-113 · 2.2b · scenario · hard
Two developers installed the same Agents CLI version a week apart, but their coding agents follow slightly different guidance from the skills. The team needs reproducible setups. What explains this, and what should they do?

- A. The CLI updates its installed skills automatically every night, so they should turn off automatic updates.  
  _Why not:_ Skills are fetched when setup runs, not updated nightly; the difference comes from when each developer ran setup.
- **B. Skills come from the default branch at setup time; pin the CLI version and point --skills-source at its tag.**
- C. Each coding agent gradually rewrites its installed skills over time, so they should reinstall them daily.  
  _Why not:_ Coding agents read skills; they do not rewrite them.
- D. Skills differ by operating system, so every developer should move to the same operating system.  
  _Why not:_ The difference comes from the skill source at setup time, not the operating system.

**Why:** By default, setup fetches the skills from the default branch of the Agents CLI repository at the time it runs, not from the copy bundled with the installed CLI. Pinning the CLI version and pointing --skills-source at the matching tag fixes both.

Docs: [Security and trust](https://google.github.io/agents-cli/guide/security/)

## gcp-paa-114 · 2.2b · scenario · medium
An organization requires a compliance check to run before every agent deployment from any project, including in CI. Teams use agents-cli deploy and should not have to change their commands. What should the platform team provide?

- A. A fork of Agents CLI with the compliance check added into its deploy command.  
  _Why not:_ Forking means maintaining a separate tool; extensions exist so you do not have to fork.
- B. A rule in each project's AGENTS.md telling coding agents to run the check first.  
  _Why not:_ A rule depends on a coding agent being involved and following it; CI runs would skip it.
- **C. An agents-cli-extension.yaml that overrides deploy to run the check, then the built-in deploy.**
- D. A wiki page that asks developers to run the check manually before each deploy.  
  _Why not:_ Manual steps are easy to skip and are not enforced.

**Why:** An Agents CLI extension can override a command such as deploy to run a program instead, with the user's arguments passed through. Committed at the project root, it loads automatically for everyone, including CI, and the script can then call the built-in deploy.

Docs: [Extensions](https://google.github.io/agents-cli/guide/extensions/)

## gcp-paa-115 · 2.2b · concept · easy
Which deployment targets does agents-cli deploy support?

- A. App Engine, Cloud Functions, and Compute Engine.  
  _Why not:_ These are not among the documented deployment targets.
- B. Cloud Run only, because agents must be containerized.  
  _Why not:_ Cloud Run is one option, but Agent Runtime and GKE are also supported.
- C. Agent Runtime only, because it is the managed agent service.  
  _Why not:_ Agent Runtime is one option, but Cloud Run and GKE are also supported.
- **D. Agent Runtime, Cloud Run, and GKE.**

**Why:** The deployment_target setting can be agent_runtime (Agent Runtime, fully managed), cloud_run, or gke, and agents-cli deploy dispatches to the matching flow.

Docs: [Deployment](https://google.github.io/agents-cli/guide/deployment/)

## gcp-paa-116 · 2.2b · scenario · medium
A project was created with Agents CLI targeting Agent Runtime. The team now needs it to deploy to Cloud Run by default. What is the documented way to change this?

- **A. Run agents-cli scaffold enhance -d cloud_run to change the project's deployment target.**
- B. Delete the project and scaffold a new one from scratch with a different template.  
  _Why not:_ Rescaffolding throws away existing work when a supported command changes the target.
- C. Edit the Dockerfile so Agent Runtime forwards its traffic to a Cloud Run service.  
  _Why not:_ Forwarding traffic adds a layer and does not change where the project deploys.
- D. Run agents-cli publish gemini, which moves the deployed agent onto Cloud Run.  
  _Why not:_ publish gemini registers a deployed agent with Gemini; it does not change the deployment target.

**Why:** The deployment target is set at create time and stored in the project manifest. To change it for an existing project, use scaffold enhance with the new target; a single deploy can also override it with -d.

Docs: [Deployment](https://google.github.io/agents-cli/guide/deployment/)

## gcp-paa-117 · 2.2b · scenario · hard
A team wants every agent change tested on pull request, deployed to staging on merge, and promoted to production only after approval, using separate staging and production projects. Which Agents CLI capability sets this up?

- A. agents-cli deploy --no-wait, run by hand from each developer's machine after each merge.  
  _Why not:_ Manual deploys from laptops provide no testing pipeline or approval gate.
- **B. agents-cli infra cicd, which provisions GitHub Actions or Cloud Build pipelines with staging and prod.**
- C. agents-cli playground, with its local URL shared with approvers for sign-off before release.  
  _Why not:_ The playground is for local testing, not for release approval.
- D. agents-cli lint --fix, run on every commit so that only clean code reaches production.  
  _Why not:_ Linting improves code quality, but it is not a deployment pipeline.

**Why:** infra cicd sets up CI/CD pipelines and Terraform infrastructure, with GitHub Actions or Cloud Build pipelines across staging and production projects. The documented CI/CD flow tests on pull request, deploys to staging on merge, and promotes behind an approval gate.

Docs: [CLI reference](https://google.github.io/agents-cli/cli/), [Deployment](https://google.github.io/agents-cli/guide/deployment/)

## gcp-paa-118 · 2.2b · concept · easy
After deploying an agent with Agents CLI, which command registers it so Gemini Enterprise users can use it?

- A. agents-cli deploy --list  
  _Why not:_ deploy --list lists deployments; it does not register anything.
- B. agents-cli eval submit  
  _Why not:_ eval submit belongs to evaluation, not publishing.
- **C. agents-cli publish gemini**
- D. agents-cli scaffold upgrade  
  _Why not:_ scaffold upgrade updates the project template; it does not publish the agent.

**Why:** agents-cli publish gemini registers a deployed agent with Gemini. Publish is the lifecycle phase that makes the agent available to the Gemini app's users.

Docs: [CLI reference](https://google.github.io/agents-cli/cli/), [The lifecycle](https://google.github.io/agents-cli/guide/lifecycle/)
