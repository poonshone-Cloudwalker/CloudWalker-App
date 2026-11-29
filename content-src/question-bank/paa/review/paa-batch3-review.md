# PAA batch 3 review: objective 3.1, gcp-paa-119 to gcp-paa-159

All drafts (`origin: generated-practice`, `reviewStatus: draft`). Bold = correct answer.

## gcp-paa-119 · 3.1a · scenario · easy
A startup is prototyping an agent on an open model. Traffic is unpredictable and bursty, and the team wants to focus on application logic, not GPUs or scaling. Which serving option fits?

- A. Self-deploy the model from Model Garden on dedicated H100 GPUs in the team's own VPC.  
  _Why not:_ Dedicated GPUs suit predictable, high-volume workloads and add the infrastructure work the team wants to avoid.
- B. Build a custom vLLM container and run it on a GKE cluster that the team operates itself.  
  _Why not:_ A custom container on GKE gives the most control but the most operational effort.
- C. Buy a self-deployed partner model license and run it on Compute Engine reservations.  
  _Why not:_ Partner-model licensing and reservations add cost and management that a prototype does not need.
- **D. Use the open model through Model as a Service (MaaS), a serverless managed API.**

**Why:** MaaS serves open models through serverless managed APIs, with Google handling provisioning, scaling, and maintenance. The documentation recommends it for rapid prototyping, minimal operational overhead, and variable or bursty traffic.

Docs: [Open models overview](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/open-models/choose-serving-option)

## gcp-paa-120 · 3.1a · scenario · medium
A team fine-tuned an open model on its own support transcripts and now needs to serve that tuned version for its agent. Which serving approach fits?

- **A. Self-deploy the fine-tuned model from Model Garden with custom weights in the team's project.**
- B. Call the base model through MaaS and paste a few transcripts into every prompt instead.  
  _Why not:_ The base model loses the tuning, and pasting transcripts into every prompt adds cost and latency.
- C. Use the MaaS API, which serves fine-tuned custom weights uploaded by any customer.  
  _Why not:_ MaaS serves standard, non-customized foundation models, not customer-uploaded weights.
- D. Switch to a proprietary SaaS model and discard the fine-tuned weights.  
  _Why not:_ Discarding the tuned model throws away the work that motivated the choice.

**Why:** Self-deployment is the documented choice when an application needs custom weights or a fine-tuned version of a model; MaaS is for standard, non-customized models.

Docs: [Open models overview](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/open-models/choose-serving-option), [Overview of self-deployed models](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/model-garden/self-deployed-models)

## gcp-paa-121 · 3.1a · scenario · hard
A bank's regulator prohibits sending customer data to a multi-tenant managed model service. The bank still wants an open model for its agent and full control of the data path. Which option meets the requirement?

- A. Use MaaS, because it includes Google Cloud's enterprise security and compliance features.  
  _Why not:_ MaaS has strong security features, but it is a managed multi-tenant service, which the regulator rules out.
- **B. Self-deploy the open model in the bank's own Google Cloud project and VPC network.**
- C. Use MaaS through a VPN connection so that traffic does not cross the public internet.  
  _Why not:_ A private network path does not change the fact that the model service is multi-tenant.
- D. Run the model on developer laptops so data never leaves the bank's premises.  
  _Why not:_ Laptops do not give a controlled, auditable, scalable serving environment.

**Why:** Self-deployment supports applications that must follow regulations prohibiting a multi-tenant managed service. It runs the model in your own project and VPC network, giving complete control over the data path.

Docs: [Open models overview](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/open-models/choose-serving-option), [Overview of self-deployed models](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/model-garden/self-deployed-models)

## gcp-paa-122 · 3.1a · concept · hard
For which workload profile does the documentation describe self-deploying an open model as potentially lowering total cost of ownership compared with MaaS?

- A. Short experiments that have unpredictable and bursty traffic patterns.  
  _Why not:_ Bursty, experimental traffic is the case where pay-as-you-go MaaS fits better.
- B. Early prototypes that need the fastest possible time to market.  
  _Why not:_ Fast prototyping is a MaaS strength; self-deployment needs more upfront investment.
- **C. Predictable, high-volume production traffic over the application's lifetime.**
- D. Occasional internal tools that are used by only a handful of people.  
  _Why not:_ Low, occasional usage rarely justifies dedicated infrastructure.

**Why:** Self-deployment needs more upfront engineering but can lower total cost of ownership for predictable, high-volume production traffic, through optimized per-token costs at scale.

Docs: [Open models overview](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/open-models/choose-serving-option)

## gcp-paa-123 · 3.1a · concept · medium
What is true of a self-deployed partner (proprietary) model from Model Garden?

- A. Its weights can be exported so that it can run on any other cloud provider.  
  _Why not:_ Weight export is not available for self-deployed partner models.
- B. It is billed only for infrastructure, because the model itself is free to use.  
  _Why not:_ Billing covers model usage as well as infrastructure.
- C. It runs as MaaS, so there is no deployment for the team to manage at all.  
  _Why not:_ Self-deployed models run in your project; MaaS is the serverless alternative.
- **D. Its weights cannot be exported, and both model usage and infrastructure are billed.**

**Why:** With self-deployed partner models, you are billed for both the model usage and the underlying infrastructure, and unlike some open models, you cannot export their weights.

Docs: [Overview of self-deployed models](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/model-garden/self-deployed-models)

## gcp-paa-124 · 3.1a · scenario · medium
A multi-agent app has a front agent that only routes each request to one of four specialists, plus a main agent that does complex reasoning. All agents use the same large model, and costs are high. What change should the architect evaluate?

- **A. Run the routing agent on a cheaper model such as Flash-Lite, and keep the main agent on a stronger one.**
- B. Remove the routing agent and let the main agent handle all of the routing as well as the reasoning.  
  _Why not:_ Folding routing into the main agent puts every request through the expensive model, which raises cost.
- C. Move every agent to the cheapest model available, including the main agent that does the reasoning.  
  _Why not:_ A small model for complex reasoning risks quality where it matters most.
- D. Keep the same model everywhere and lower the output token limit on every agent in the app.  
  _Why not:_ Truncating output can break answers and does not address the over-sized routing model.

**Why:** Each agent in a multi-agent app can use its own model, so a simple routing or summarizing agent can run on a Flash-Lite model while the main agent stays on Flash or Pro. Evals then confirm that quality holds.

Docs: [Control cost](https://google.github.io/agents-cli/guide/cost/)

## gcp-paa-125 · 3.1a · scenario · medium
A team must choose among three current Gemini models for a new agent. Opinions differ, and the decision should rest on evidence about quality and cost. What process does the Agents CLI guidance recommend?

- A. Pick the newest model, because newer models always score higher on every task.  
  _Why not:_ Newer is not always better for a specific task or budget; evals show it.
- **B. Run the same eval dataset against each model and compare scores against token usage.**
- C. Choose the model that answered a few hand-typed test prompts most convincingly.  
  _Why not:_ A few hand-picked prompts are not a representative or repeatable comparison.
- D. Use the largest model in production and switch to a smaller one if the bill grows.  
  _Why not:_ Waiting for the bill to react ignores the evidence that is available before launch.

**Why:** The guidance is to let evals decide: run the same dataset against several models, compare results, and weigh scores against measured token usage to find the best balance for the task.

Docs: [Control cost](https://google.github.io/agents-cli/guide/cost/)

## gcp-paa-126 · 3.1a · scenario · hard
An ADK agent must use an open-source model the company already serves with vLLM on its own GKE cluster, for privacy and cost reasons. How should the developer connect the agent to that model?

- A. Rewrite the agent in another framework, because ADK works only with Gemini models.  
  _Why not:_ ADK is model-agnostic and supports non-Google and self-hosted models.
- B. Upload the model to MaaS first, because ADK can call only Google-managed endpoints.  
  _Why not:_ ADK can call self-hosted endpoints directly; MaaS is not required.
- **C. Use the LiteLlm wrapper as the agent's model, pointed at the self-hosted vLLM server.**
- D. Call the vLLM server from a function tool and leave Gemini as the agent's model.  
  _Why not:_ Wrapping the model as a tool keeps Gemini doing the reasoning, which fails the privacy and cost goals.

**Why:** ADK integrates with LiteLLM, and the LiteLlm wrapper can be set as an LlmAgent's model and pointed at a locally or self-hosted server such as vLLM. The ADK docs cite operational control, cost savings, and privacy as reasons to self-host.

Docs: [LiteLLM](https://adk.dev/agents/models/litellm/)

## gcp-paa-127 · 3.1a · concept · easy
What is the difference between an open weight model and an open source model, as Model Garden documentation describes them?

- A. Open weight models can only be used through MaaS, while open source models must be self-deployed.  
  _Why not:_ Serving method is independent of how a model is licensed or released.
- B. Open weight models are always larger than open source models.  
  _Why not:_ Size is unrelated to whether a model is open weight or open source.
- C. Open source models cannot be tuned, while open weight models can.  
  _Why not:_ Open source models can generally be tuned too; the difference is how much is published.
- **D. Open weight models release their weights, while open source models typically also publish code and training details.**

**Why:** Open weight models release their trained parameters for inference and tuning, but not necessarily the dataset or training code. Open source models typically make the full codebase, including training scripts and data, publicly available.

Docs: [Overview of self-deployed models](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/model-garden/self-deployed-models)

## gcp-paa-128 · 3.1a · scenario · medium
A multi-turn ADK agent sends the same long product manual as context on every turn, and input token costs are high. Quality is fine. Which ADK feature targets this cost?

- **A. Context caching for the long, stable context through the app's cache configuration.**
- B. A smaller model for every turn, even though quality is currently fine.  
  _Why not:_ Downsizing the model risks quality, while the waste here is repeated input context.
- C. Turning off the session service so that earlier turns are not stored.  
  _Why not:_ Dropping sessions breaks the conversation and still resends the manual.
- D. A higher temperature so that the model produces shorter answers.  
  _Why not:_ Temperature affects randomness, not input tokens.

**Why:** ADK context caching caches long, stable context so it is not paid for in full on every request. Caching starts on the second turn, so it helps multi-turn sessions like this one.

Docs: [Model context caching](https://adk.dev/context/caching/), [Control cost](https://google.github.io/agents-cli/guide/cost/)

## gcp-paa-129 · 3.1a · scenario · hard
An infrastructure agent plans multi-step remediations and must check that each planned action is safe before calling tools. It sometimes acts on its first idea. Which model configuration best supports a plan, verify, then execute loop?

- A. Turn off function calling so the model can only describe actions in text.  
  _Why not:_ Without function calling, the agent cannot act at all, so it no longer does its job.
- **B. Enable Gemini thinking with the thinking configuration so the agent reasons before tool calls.**
- C. Lower the maximum output tokens so the agent's plans become shorter and simpler.  
  _Why not:_ Shorter output does not make the agent check its plan before acting.
- D. Raise the temperature so the agent explores more alternative plans per request.  
  _Why not:_ More randomness increases variety, not verification.

**Why:** Agents use Gemini thinking capabilities, configured with thinking_config, to reason internally before acting. This supports plan, verify, then execute loops that check actions before tools are invoked.

Docs: [System instructions and prompt engineering for agentic AI](https://docs.cloud.google.com/gemini/docs/discover/engineer-agentic-prompts)

## gcp-paa-130 · 3.1b · scenario · medium
An ADK agent often calls a Python function tool with missing or wrong arguments. The function has no docstring, and its parameters have no type hints. What should the developer fix first?

- A. Rename the function to something shorter so that the model can find it faster.  
  _Why not:_ A shorter name gives the model less information, not more.
- B. Wrap the function in a second tool that keeps retrying until the arguments work.  
  _Why not:_ Retries treat the symptom and add latency; the schema is still unclear.
- **C. Add a clear docstring and type hints, because ADK builds the tool schema from the signature.**
- D. Move the function's logic into the agent's instructions as plain text the model can follow.  
  _Why not:_ Instructions cannot execute the function, and they do not define its arguments.

**Why:** ADK inspects a Python function's name, docstring, parameters, type hints, and defaults to generate the schema the model sees. A clear docstring and typed parameters tell the model what each argument means and which ones are required.

Docs: [Function tools](https://adk.dev/tools-custom/function-tools/)

## gcp-paa-131 · 3.1b · concept · easy
In an ADK multi-agent system, what is an LlmAgent's description field mainly used for?

- A. It is shown to end users as the agent's welcome message.  
  _Why not:_ The description is for routing decisions, not a user-facing greeting.
- B. It sets the agent's system instructions for each conversation.  
  _Why not:_ Instructions define behavior; the description is a capability summary.
- C. It names the model that the agent should call by default.  
  _Why not:_ The model is set with the model parameter, not the description.
- **D. It helps other LLM agents decide whether to route a task to this agent.**

**Why:** The description summarizes an agent's capabilities and is primarily used by other LLM agents to decide whether to delegate a task to it. Behavior itself is defined by the instruction.

Docs: [Simple agents (LLM agents)](https://adk.dev/agents/llm-agents/)

## gcp-paa-132 · 3.1b · scenario · medium
An ADK agent must refuse any request that contains a payment card number before the request ever reaches the model, and reply with a fixed safe message. Where should this check go?

- **A. A before_model_callback that inspects the request and returns an LlmResponse when a card number is found.**
- B. An after_model_callback that removes card numbers from the model's answer after it is generated.  
  _Why not:_ An after-model callback runs after the model has already received the card number.
- C. An instruction asking the model to ignore any card numbers it sees in a request.  
  _Why not:_ Instructions do not stop the data from reaching the model.
- D. An after_tool_callback attached to every tool that the agent is able to call.  
  _Why not:_ Tool callbacks run around tool calls, not around the model request.

**Why:** A before-model callback can inspect the request; if it returns an LlmResponse, the model call is skipped and that response is used. This blocks the request before the model sees it.

Docs: [Types of callbacks](https://adk.dev/callbacks/types-of-callbacks/)

## gcp-paa-133 · 3.1b · scenario · medium
An ADK agent's delete_account tool may run only for users whose session state marks them as administrators. For anyone else, the agent should receive an error result instead of the tool running. How should this be implemented?

- A. An instruction telling the model to call delete_account only for administrators.  
  _Why not:_ Instructions are not enforcement; the model could still call the tool.
- **B. A before_tool_callback that checks state and returns an error dictionary for non-admins, skipping the tool.**
- C. An after_tool_callback that undoes the deletion if the user turns out to be a non-admin.  
  _Why not:_ Undoing after the fact risks irreversible damage before the check runs.
- D. A separate agent for administrators that is identical except that it has the tool.  
  _Why not:_ Duplicating agents adds maintenance and still needs an enforced check on who reaches which agent.

**Why:** A before-tool callback can perform authorization checks. If it returns a dictionary, the tool's execution is skipped and the dictionary is used as the tool result, so non-admins get an error result.

Docs: [Types of callbacks](https://adk.dev/callbacks/types-of-callbacks/)

## gcp-paa-134 · 3.1b · scenario · hard
A developer's before_tool_callback is meant to log every tool call and let the tool run. It ends with "return {}". Afterwards, every tool returns an empty result and never runs. What explains this?

- A. Tool callbacks are not supported in Python, so ADK disables the tools.  
  _Why not:_ Tool callbacks are supported in Python.
- B. The callback must be registered on the runner, not on the agent.  
  _Why not:_ Callbacks are configured on the agent; the issue is the return value.
- **C. ADK treats any returned dict, even an empty one, as an override, so the tool is skipped.**
- D. Logging inside a callback blocks the event loop and times out every tool.  
  _Why not:_ Logging does not cause tools to be skipped; the empty dict does.

**Why:** ADK compares the callback's return value against None. An empty dict counts as an override: the tool is skipped and {} becomes the result. The callback should return None to let the tool execute.

Docs: [Types of callbacks](https://adk.dev/callbacks/types-of-callbacks/)

## gcp-paa-135 · 3.1b · scenario · medium
A platform team wants one security policy, a check on which tools each user may call, applied consistently across every agent in a large ADK application, without editing each agent. What does ADK recommend?

- A. Copy the same callback function onto every agent and tool in the app.  
  _Why not:_ Copying callbacks onto every agent is error-prone and easy to miss on new agents.
- B. Add the policy to each agent's instructions so the models enforce it themselves.  
  _Why not:_ Instructions are not enforcement.
- C. Create a separate deployment of the app for each user role.  
  _Why not:_ Per-role deployments multiply operational work and do not express the policy in one place.
- **D. Implement the policy as an ADK Plugin registered once for the whole app.**

**Why:** ADK Plugins run callback hooks across the whole agent workflow and suit cross-cutting concerns such as policy enforcement. The ADK documentation recommends Plugins over individual callbacks for security guardrails because they are more modular.

Docs: [Plugins](https://adk.dev/plugins/)

## gcp-paa-136 · 3.1b · scenario · medium
An ADK agent has an issue_refund tool. The business wants the tool to pause and get a yes or no from a person before any refund is issued. Which ADK feature fits?

- **A. Tool Confirmation, configured on the tool so it pauses for a yes or no response.**
- B. Context compaction, so the refund conversation stays short and easy to review.  
  _Why not:_ Compaction shortens context; it does not pause for approval.
- C. An output_key on the agent so that its refund decision is saved into state.  
  _Why not:_ Saving a decision to state does not make anyone approve it.
- D. A loop of retries on the tool until a person happens to notice the refund.  
  _Why not:_ Retries do not create an approval step.

**Why:** ADK Tool Confirmation lets a tool pause and ask a user or supervising system for confirmation before it proceeds; boolean confirmation covers a simple yes or no.

Docs: [Action confirmations](https://adk.dev/tools-custom/confirmation/)

## gcp-paa-137 · 3.1b · scenario · easy
In an ADK pipeline, a drafting agent writes a summary that the next agent must read from session state. What is the simplest way to save the drafting agent's final text response into state?

- A. Have the next agent search the session's event list for the most recent text.  
  _Why not:_ Searching events by hand is fragile compared with a named state key.
- **B. Set output_key on the drafting agent so its final response is stored under that key.**
- C. Write the response to a file and pass the file path through the instructions.  
  _Why not:_ Files add I/O and a second channel for something state already handles.
- D. Modify the state dictionary on a session object fetched from the session service.  
  _Why not:_ Changing state on a fetched session object bypasses event tracking, which the docs advise against.

**Why:** Setting output_key on an LlmAgent saves its final text response into session state under that key, as part of the event that records the response.

Docs: [State](https://adk.dev/sessions/state/)

## gcp-paa-138 · 3.1b · scenario · medium
A support agent's sessions often run to a hundred or more turns, and users sometimes paste very large logs. Latency and cost grow as sessions lengthen. Which ADK feature addresses this while keeping recent context?

- A. Context caching with a long time to live for every session.  
  _Why not:_ Caching reduces the cost of repeated stable context; it does not shrink a growing history.
- B. A rule that the agent ends the session after twenty turns.  
  _Why not:_ Ending sessions early breaks the user's conversation instead of managing context.
- **C. Context compaction, using token-based compaction for unpredictable large inputs.**
- D. Moving the session history into the agent's system instructions.  
  _Why not:_ System instructions should not hold dynamic history, and the context would still grow.

**Why:** ADK context compaction summarizes older session history to keep the context window compact, which reduces latency and cost. Token-based compaction is the documented safety net for unpredictable workloads such as very large pasted inputs.

Docs: [Context compression](https://adk.dev/context/compaction/)

## gcp-paa-139 · 3.1b · concept · medium
How does an ADK agent load a skill's content?

- A. It loads every file in the skill directory into its context when the agent starts.  
  _Why not:_ Loading everything up front would waste context; only metadata is used for discovery.
- B. It requires the user to paste the SKILL.md text into the conversation first.  
  _Why not:_ Skills are loaded by the agent, not pasted by users.
- C. It reads the skill only after a developer restarts the agent's running process.  
  _Why not:_ Skills are triggered during a run, not loaded only on restart.
- **D. It uses the SKILL.md metadata for discovery and loads the instructions when the skill is triggered.**

**Why:** ADK skills are layered: L1 metadata in the SKILL.md frontmatter supports discovery, and L2 instructions in the body are loaded when the agent triggers the skill.

Docs: [Skills for ADK agents](https://adk.dev/skills/)

## gcp-paa-140 · 3.1c · scenario · easy
An ADK agent works in testing, but in production users lose their conversation every time the service restarts. It uses InMemorySessionService. What should change?

- **A. Use a persistent session service, such as Agent Platform Sessions, for production.**
- B. Increase the container's memory so that the sessions fit and survive the restart.  
  _Why not:_ More memory does not survive a restart; the data lives only in the process.
- C. Store each conversation inside the agent's system instructions after every turn.  
  _Why not:_ Instructions are not a session store and would leak one user's history into others.
- D. Turn on context compaction so that the sessions are smaller and survive restarts.  
  _Why not:_ Compaction shrinks context but does not add persistence.

**Why:** InMemorySessionService has no persistence; all conversation data is lost when the application restarts. A persistent service such as Agent Platform Sessions (VertexAiSessionService in ADK) keeps history across restarts.

Docs: [Session: Tracking individual conversations](https://adk.dev/sessions/session/), [Agent Platform Sessions overview](https://docs.cloud.google.com/gemini-enterprise-agent-platform/scale/sessions)

## gcp-paa-141 · 3.1c · concept · medium
In Agent Platform Sessions terminology, which statement correctly distinguishes state from memory?

- A. State and memory are the same data, stored by the platform under two different names.  
  _Why not:_ They are distinct concepts with different lifetimes.
- **B. State is temporary data for the current conversation; memory is personalized information across sessions.**
- C. State persists across all of a user's sessions, while memory lasts only for a single turn.  
  _Why not:_ This reverses the two lifetimes.
- D. State stores the model's weights for the agent, while memory stores the conversation itself.  
  _Why not:_ Neither concept refers to model weights.

**Why:** State holds temporary data relevant only during the current conversation. Memory is personalized information that can be accessed across multiple sessions for a particular user.

Docs: [Agent Platform Sessions overview](https://docs.cloud.google.com/gemini-enterprise-agent-platform/scale/sessions)

## gcp-paa-142 · 3.1c · scenario · easy
An ADK agent should remember a user's preferred language across all of that user's future sessions with the app, not just the current one. Which state key fits?

- A. temp:preferred_language  
  _Why not:_ temp: state lasts only for the current invocation.
- B. app:preferred_language  
  _Why not:_ app: state is shared by every user of the app.
- **C. user:preferred_language**
- D. preferred_language  
  _Why not:_ A key with no prefix belongs to the current session only.

**Why:** The user: prefix scopes state to the user across sessions, which suits preferences. No prefix is session-only, app: is shared by all users of the app, and temp: lasts only for the current invocation.

Docs: [State](https://adk.dev/sessions/state/)

## gcp-paa-143 · 3.1c · scenario · medium
During one invocation, a parent agent fetches a large raw API response that two sub-agents need. The data should not be kept in the session after the invocation ends. Which state key prefix fits?

- A. user:, so the data is available to that user in later sessions.  
  _Why not:_ user: state persists across that user's sessions, which is not wanted.
- B. app:, so all sub-agents across the app can read the data later.  
  _Why not:_ app: state is shared across all users and persists.
- C. No prefix, so the data persists for the rest of the session.  
  _Why not:_ Unprefixed state persists for the session, longer than needed.
- **D. temp:, which is shared across the invocation and not kept afterwards.**

**Why:** The temp: prefix holds temporary invocation state. When a parent calls sub-agents, they share the same invocation ID and so the same temp: state, which is not kept after the invocation.

Docs: [State](https://adk.dev/sessions/state/)

## gcp-paa-144 · 3.1c · scenario · hard
A developer updates state by fetching a session from the session service and setting session.state["plan"] = "premium" directly. The value is sometimes missing in later turns. What does ADK recommend instead?

- **A. Update state through the context passed to a callback or tool, so the change is recorded with an event.**
- B. Fetch the session again after every write to make sure that the value was actually kept.  
  _Why not:_ Re-reading does not fix the bypassed persistence path.
- C. Store the value in a global variable that is shared by all sessions in the process.  
  _Why not:_ A global variable mixes users' data and is lost on restart.
- D. Write the value into the agent's instructions so that it is present on every single turn.  
  _Why not:_ Instructions are not a state store and would apply to every user.

**Why:** ADK says to change state through the Context provided to your function, so the change is part of an event appended to the session. Modifying state on a session object retrieved from the service bypasses event tracking and persistence.

Docs: [State](https://adk.dev/sessions/state/)

## gcp-paa-145 · 3.1c · scenario · hard
A company runs two ADK apps, a travel assistant and an HR assistant, against the same Memory Bank, with the same user IDs. The travel assistant never sees memories created by the HR assistant for the same user. Why?

- A. Memory Bank deletes memories that one app creates whenever another app connects to it.  
  _Why not:_ Memories are not deleted when other apps connect; they are isolated by scope.
- B. Memory Bank stores memories only for apps deployed on Cloud Run.  
  _Why not:_ Memory Bank works across deployment environments, including Agent Runtime and local runs.
- **C. With ADK, memories are scoped to the user ID and the app name, so each app sees only its own.**
- D. Memories are visible only within the session that created them.  
  _Why not:_ Memories persist across sessions; that is their purpose.

**Why:** Memory Bank keeps an isolated collection of memories per scope. Through ADK, each memory is scoped to {user_id, app_name}, so only requests with the same user ID and app name retrieve those memories.

Docs: [Use Memory Bank with ADK](https://docs.cloud.google.com/gemini-enterprise-agent-platform/scale/memory-bank/use-with-adk), [Agent Platform Memory Bank](https://docs.cloud.google.com/gemini-enterprise-agent-platform/scale/memory-bank)

## gcp-paa-146 · 3.1c · scenario · medium
An ADK concierge agent should always start each turn knowing the user's stored preferences, such as dietary needs, without the model having to decide to look them up. Which memory retrieval tool fits?

- A. LoadMemoryTool, which retrieves memories when the model decides they are needed.  
  _Why not:_ LoadMemoryTool leaves retrieval to the model, which the requirement rules out.
- B. A custom function tool that the model calls when its description seems relevant.  
  _Why not:_ A custom tool is also called at the model's discretion.
- C. No retrieval tool; the memory callback alone adds memories to every prompt.  
  _Why not:_ The memory callback writes events to Memory Bank; it does not retrieve memories.
- **D. PreloadMemoryTool, which injects memories into the request at the start of every turn.**

**Why:** PreloadMemoryTool retrieves memories at the start of every turn and injects them into the model request, establishing baseline context. LoadMemoryTool retrieves only when the model decides memories are needed.

Docs: [Use Memory Bank with ADK](https://docs.cloud.google.com/gemini-enterprise-agent-platform/scale/memory-bank/use-with-adk)

## gcp-paa-147 · 3.1c · scenario · hard
An ADK agent calls add_session_to_memory after every turn. Memory Bank keeps reprocessing the whole conversation each time, which raises cost. What does the documentation recommend?

- A. Stop generating memories and rely on the session history alone for all personalization.  
  _Why not:_ Dropping memory removes cross-session personalization, which is the reason it is there.
- **B. Use add_events_to_memory each turn for recent events, or call add_session_to_memory once at the end.**
- C. Call add_session_to_memory twice per turn so that memory consolidation finishes faster.  
  _Why not:_ Calling it more often multiplies the duplicate processing.
- D. Copy the conversation into the agent's instructions so that Memory Bank has less to read.  
  _Why not:_ Instructions are not an input to Memory Bank and would bloat every request.

**Why:** add_events_to_memory sends a selected subset of events and is recommended for incremental processing, such as after each turn. add_session_to_memory sends all events and should be called once at the end, so the same events are not processed repeatedly.

Docs: [Use Memory Bank with ADK](https://docs.cloud.google.com/gemini-enterprise-agent-platform/scale/memory-bank/use-with-adk)

## gcp-paa-148 · 3.1c · scenario · medium
A fitness coaching agent's Memory Bank stores many trivial facts, while users' injury history, which coaches care about most, is often missing. How should the team change what gets persisted?

- **A. Configure memory topics, with few-shot examples, that define injury history as meaningful.**
- B. Call memory generation more often so that more facts of every kind are stored.  
  _Why not:_ More frequent generation does not change what counts as meaningful.
- C. Store every message verbatim as a memory so that nothing is ever left out.  
  _Why not:_ Storing everything defeats extraction and floods retrieval with noise.
- D. Disable consolidation so that new facts never replace older ones.  
  _Why not:_ Disabling consolidation leaves duplicates and contradictions; it does not capture injuries.

**Why:** Memory topics define what Memory Bank treats as meaningful; only information matching at least one topic is persisted. Extraction can be customized with specific topics and few-shot examples.

Docs: [Generate memories](https://docs.cloud.google.com/gemini-enterprise-agent-platform/scale/memory-bank/generate-memories), [Agent Platform Memory Bank](https://docs.cloud.google.com/gemini-enterprise-agent-platform/scale/memory-bank)

## gcp-paa-149 · 3.1c · scenario · medium
A retailer's shopping assistant remembers temporary facts such as "is shopping for a gift this week." Months later the agent still acts on them. The team wants such memories removed automatically after a set period. What should they configure?

- A. A nightly job that deletes the whole Memory Bank and rebuilds it from scratch.  
  _Why not:_ Wiping everything also deletes long-lived preferences the agent should keep.
- B. A rule in the agent's instructions to ignore memories older than a month.  
  _Why not:_ Instructions do not delete data, and the model may not apply the rule reliably.
- **C. A time to live (TTL) on memories in the Memory Bank configuration.**
- D. A separate Memory Bank instance for each month of the year.  
  _Why not:_ Monthly instances fragment memory and complicate retrieval.

**Why:** Memory Bank supports automatic expiration: a time to live can be applied to inserted or generated memories so stale information is deleted automatically.

Docs: [Agent Platform Memory Bank](https://docs.cloud.google.com/gemini-enterprise-agent-platform/scale/memory-bank)

## gcp-paa-150 · 3.1d · scenario · hard
A coding agent runs agents-cli create on a developer's behalf, but the command keeps stopping at prompts the coding agent cannot answer. A colleague who runs it by hand wants to be guided through each choice. How should each run the command?

- A. Both should use --interactive, so that every missing value is asked for along the way.  
  _Why not:_ Interactive prompts are what stall the coding agent.
- B. Both should run it without flags, because the CLI detects who is calling it.  
  _Why not:_ The CLI does not decide by caller; the flags choose the mode.
- C. The coding agent should use --skip-checks, and the colleague should use --debug.  
  _Why not:_ --skip-checks skips verification and --debug adds logging; neither chooses the interaction mode.
- **D. The coding agent should pass the values as flags or use --yes; the colleague should use --interactive.**

**Why:** Agents CLI commands take --interactive (-i) for prompts meant for human use, and --yes (-y) for non-interactive runs that skip prompts and use defaults. Programmatic callers such as coding agents supply values as flags.

Docs: [CLI reference](https://google.github.io/agents-cli/cli/)

## gcp-paa-151 · 3.1d · scenario · medium
In a CI pipeline, agents-cli publish gemini fails because required values are missing, and nobody is there to answer prompts. What does the CLI reference say about this mode?

- **A. In programmatic mode, all required parameters must be supplied as flags.**
- B. The command reads missing values from the agent's system instructions.  
  _Why not:_ The CLI does not read parameters from agent instructions.
- C. The command can only be run from the Antigravity App, not from CI.  
  _Why not:_ The CLI runs anywhere, including CI; it just needs the flags.
- D. Missing values are filled in with random defaults when no terminal is attached.  
  _Why not:_ The CLI does not invent values; it requires them.

**Why:** For publish gemini, all required parameters must be supplied as flags in programmatic mode; --interactive guides a person through missing values instead.

Docs: [CLI reference](https://google.github.io/agents-cli/cli/)

## gcp-paa-152 · 3.1d · scenario · easy
A team scaffolds a production ADK agent with agents-cli create and wants conversation history stored in the platform's managed session service. Which --session-type value fits?

- A. in_memory  
  _Why not:_ in_memory sessions are lost when the service restarts.
- B. cloud_sql  
  _Why not:_ cloud_sql is persistent but means operating a database rather than using the managed session service.
- C. none  
  _Why not:_ none is not a valid session type for this flag.
- **D. agent_platform_sessions**

**Why:** agents-cli create accepts --session-type with in_memory, cloud_sql, or agent_platform_sessions. agent_platform_sessions uses the managed session service.

Docs: [CLI reference](https://google.github.io/agents-cli/cli/)

## gcp-paa-153 · 3.1d · scenario · medium
A team scaffolds an agent from the Claude Agent SDK template and wants it to remember each user across conversations. Which agents-cli create option is documented for this?

- A. --session-type in_memory, which keeps every conversation in memory indefinitely.  
  _Why not:_ In-memory sessions are lost on restart and are not long-term memory.
- **B. --memory-bank, which gives the agent long-term memory of each user in Memory Bank.**
- C. --bq-analytics, which stores each user's history in BigQuery for later recall.  
  _Why not:_ The BigQuery plugin is for analytics on agent events, not memory the agent recalls.
- D. --prototype, which adds memory support to minimal projects.  
  _Why not:_ --prototype creates a minimal project without CI/CD or Terraform; it does not add memory.

**Why:** The --memory-bank option gives the agent long-term memory of each user in Memory Bank, for templates that support it, such as the Claude Agent SDK template.

Docs: [CLI reference](https://google.github.io/agents-cli/cli/)

## gcp-paa-154 · 3.1d · scenario · hard
Product analysts want to query detailed agent events, such as tool calls and token usage, with SQL over months of history. The team already has Cloud Trace telemetry. What should they add when scaffolding the ADK Python agent?

- A. A second Cloud Trace exporter, so that traces are stored twice for analysis.  
  _Why not:_ Duplicating traces does not give analysts structured tables to query with SQL.
- B. A Memory Bank instance, so that analysts can query the agent's memories.  
  _Why not:_ Memories are personalization data, not an event log.
- **C. The BigQuery Agent Analytics plugin, using the --bq-analytics option.**
- D. A rule telling the agent to print its events to standard output for analysts.  
  _Why not:_ Printing to standard output is unstructured and unreliable for analytics.

**Why:** The BigQuery Agent Analytics plugin is opt-in and logs detailed agent events to BigQuery for SQL analysis over time. --bq-analytics adds it at scaffold time; compared with always-on Cloud Trace, it records more granular data in structured tables.

Docs: [BigQuery Agent Analytics plugin](https://google.github.io/agents-cli/guide/observability/bq-agent-analytics/), [CLI reference](https://google.github.io/agents-cli/cli/)

## gcp-paa-155 · 3.1d · scenario · easy
A developer wants to try an agent idea quickly with agents-cli create, without generating CI/CD pipelines or Terraform. Which option fits?

- **A. --prototype, which creates a minimal project without CI/CD or Terraform.**
- B. --cicd-runner github_actions, which skips Terraform during creation.  
  _Why not:_ Choosing a CI/CD runner adds a pipeline rather than skipping infrastructure.
- C. --deployment-target gke, which uses a smaller set of project files.  
  _Why not:_ A GKE target adds deployment infrastructure, not less.
- D. --agent-gateway, which removes the infrastructure files after creation.  
  _Why not:_ --agent-gateway prepares the Dockerfile for Agent Gateway; it does not remove infrastructure.

**Why:** The --prototype option creates a minimal project without CI/CD or Terraform infrastructure.

Docs: [CLI reference](https://google.github.io/agents-cli/cli/)

## gcp-paa-156 · 3.1d · scenario · medium
A team that uses Claude Code scaffolds projects with agents-cli create. They want the generated agent-guidance file to be one that Claude Code reads, instead of the default. Which option should they set?

- A. --agent with the value claude, which switches the guidance file automatically.  
  _Why not:_ --agent selects the template, not the guidance filename.
- **B. --agent-guidance-filename CLAUDE.md, which names the guidance file.**
- C. --root-agent-name claude, which renames the guidance file to match.  
  _Why not:_ --root-agent-name sets the ADK name of the root agent.
- D. --base-template claude_code, which adds a guidance file for Claude.  
  _Why not:_ --base-template overrides the base template for remote templates; it does not name the guidance file.

**Why:** agents-cli create has an --agent-guidance-filename option (for example GEMINI.md, CLAUDE.md, or AGENTS.md) with GEMINI.md as the default.

Docs: [CLI reference](https://google.github.io/agents-cli/cli/)

## gcp-paa-157 · 3.1d · scenario · medium
A security architect wants a new Cloud Run agent created with Agents CLI to run as its own Agent Identity principal rather than as a shared service account. What does the CLI do by default for new projects?

- A. It always uses the Compute Engine default service account for new projects.  
  _Why not:_ The default for new projects is agent_identity, not the default service account.
- B. It requires a service account key file before the project can be created.  
  _Why not:_ No key file is required to choose the identity type.
- **C. It defaults new projects to agent_identity, and a flag can choose service_account instead.**
- D. It runs the agent with the developer's personal credentials in production.  
  _Why not:_ Personal credentials are not the runtime identity for deployed agents.

**Why:** agents-cli create has --cloud-run-identity-default and --agent-runtime-identity-default options with agent_identity or service_account; new projects use agent_identity.

Docs: [CLI reference](https://google.github.io/agents-cli/cli/)

## gcp-paa-158 · 3.1d · concept · medium
Which of the skills installed by Agents CLI is always active and provides the full lifecycle workflow, code-preservation rules, and model-selection guidance?

- A. google-agents-cli-scaffold  
  _Why not:_ The scaffold skill covers create, enhance, and upgrade commands.
- B. google-agents-cli-eval  
  _Why not:_ The eval skill covers metrics, datasets, and judging.
- C. google-agents-cli-deploy  
  _Why not:_ The deploy skill covers deployment workflows and infrastructure.
- **D. google-agents-cli-workflow**

**Why:** google-agents-cli-workflow is always active and provides the full workflow (scaffold, build, evaluate, deploy, publish, observe), code-preservation rules, and model-selection guidance. The other skills cover single phases.

Docs: [Skills reference](https://google.github.io/agents-cli/reference/skills/)

## gcp-paa-159 · 3.1d · scenario · easy
A new Agents CLI release adds guidance to its skills, and a team wants the skills installed in their coding agents refreshed. Which command reinstalls or updates the skills?

- A. agents-cli lint --fix  
  _Why not:_ lint runs code-quality checks on the project.
- B. agents-cli scaffold upgrade  
  _Why not:_ scaffold upgrade updates a generated project, not the coding agent's skills.
- **C. agents-cli update**
- D. agents-cli extension list  
  _Why not:_ extension list shows installed extensions.

**Why:** The skills reference lists agents-cli setup to install all skills and agents-cli update to reinstall or update them.

Docs: [Skills reference](https://google.github.io/agents-cli/reference/skills/)
