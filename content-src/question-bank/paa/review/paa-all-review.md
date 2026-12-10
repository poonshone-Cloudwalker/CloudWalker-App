# PAA practice pack 2: all 259 new questions (gcp-paa-042 to gcp-paa-300)

All drafts (`origin: generated-practice`, `reviewStatus: draft`). Bold = correct answer.

## gcp-paa-042 · 1.1a · scenario · medium
An insurance claims agent has six pages: policy lookup, incident date, location, photos, damage description, and review. On every one of those pages a caller must be able to say "talk to a person" or "cancel my claim" and be handled the same way. The designer wants the least maintenance when those two behaviors change. What should the designer do?

- A. Copy the two intent routes onto each of the six pages and keep the copies in sync by hand.  
  _Why not:_ Copying the routes works, but every change must be repeated on six pages, which is the duplicated work route groups remove.
- B. Add flow-level condition routes, with no intent, that check a session parameter for those two requests.  
  _Why not:_ Flow-level routes without an intent requirement are only in scope on the flow's start page, so they would not fire on the other pages.
- C. Describe the two behaviors in the agent's system instructions and remove the routes.  
  _Why not:_ Instructions alone do not give a deterministic route for escalation or cancellation, which is what the state-based design is for.
- **D. Define the two intent routes once in a route group and reference that group from each of the six pages.**

**Why:** Route groups exist for exactly this case: many pages share a common set of routes, so you define the routes once and reference the group on each relevant page. A change is then made in one place.

Docs: [State handlers](https://docs.cloud.google.com/dialogflow/cx/docs/concept/handler)

## gcp-paa-043 · 1.1a · scenario · easy
On the page that collects an appointment date, some callers stay silent and others say something unrelated. The business wants the agent to re-prompt once and then offer a transfer. Which configuration handles this?

- **A. Event handlers on that page for the built-in no-input and no-match events, with a re-prompt and then a transfer.**
- B. An intent route trained on phrases such as "silence" and "nothing" so the agent can match quiet callers.  
  _Why not:_ Silence produces no input to match, so an intent route cannot detect it; that is what the built-in event is for.
- C. A higher model temperature so the agent improvises a reply when it does not understand the caller.  
  _Why not:_ Temperature changes sampling randomness; it does not give a controlled re-prompt and transfer.
- D. A webhook that checks the conversation every few seconds and resets the page when no date is present.  
  _Why not:_ Polling with a webhook adds latency and complexity, and it duplicates what built-in events already provide.

**Why:** Event handlers are called when an event is invoked, and built-in events fire when unexpected end-user input is received, such as no input or no match. Handlers on the page are in scope while that page is active.

Docs: [State handlers](https://docs.cloud.google.com/dialogflow/cx/docs/concept/handler)

## gcp-paa-044 · 1.1a · concept · easy
In a state-based conversational agent, what does a page represent?

- A. A separate deployment of the agent that runs in its own region.  
  _Why not:_ Pages are parts of one agent's conversation design, not separate deployments.
- **B. One state of the conversation, configured to collect the information relevant to that state.**
- C. A web page that the end user is redirected to when the agent needs input.  
  _Why not:_ A page is a conversational state, not a web page shown to the user.
- D. A list of training phrases that the agent uses to recognize a single intent.  
  _Why not:_ Training phrases belong to intents; a page can use intents in its routes but is not one.

**Why:** A session can be described as a state machine whose states are represented by pages. Exactly one page is current at a time, and each page is configured to collect the information relevant to its state.

Docs: [Pages](https://docs.cloud.google.com/dialogflow/cx/docs/concept/page)

## gcp-paa-045 · 1.1a · scenario · medium
An order-status page calls a webhook to the order system. Occasionally the order system is down and the call fails, and callers hear nothing useful. The team wants an apology and a move to a fallback page that offers a callback. What should they add?

- A. A condition route set to true on the page so the conversation always moves to the fallback page.  
  _Why not:_ A condition that is always true forces the transition every time, including when the webhook succeeds.
- B. An instruction asking the model to retry the order system until it answers.  
  _Why not:_ Retrying through instructions is not a controlled error path, and it can leave the caller waiting with no response.
- **C. An event handler for the built-in webhook error event, with an apology and a transition to the fallback page.**
- D. A hard-coded order status in the page's entry fulfillment so the webhook is no longer needed.  
  _Why not:_ A hard-coded status is wrong for every real order and removes the live lookup the page exists for.

**Why:** Built-in events are triggered when a webhook error occurs, so an event handler for that event can respond with an apology and set a transition target to the fallback page only when the call fails.

Docs: [State handlers](https://docs.cloud.google.com/dialogflow/cx/docs/concept/handler)

## gcp-paa-046 · 1.1a · scenario · hard
A route on a page in the Billing flow should send callers straight to the Confirm address page, which lives in the separate Shipping flow. The designer tries to set Confirm address as the route's transition target, but it cannot be selected. Which design gets callers to that page without duplicating it?

- A. Add a custom event from a webhook that jumps the session to the Confirm address page directly.  
  _Why not:_ Events do not lift the target rule: a handler's transition target still has to be a flow start page or a page in the active flow.
- B. Copy the Confirm address page into the Billing flow and keep both versions maintained.  
  _Why not:_ A copy in Billing works, but two versions of the page will drift apart, which the question rules out.
- C. Turn the Billing route into a condition route, because condition routes can target any page in the agent.  
  _Why not:_ The target rule applies to all handlers, so a condition route cannot target a page inside another flow either.
- **D. Target the Shipping flow, and give that flow a route with the same intent whose target is Confirm address.**

**Why:** A transition target can only be a flow start page or a page in the currently active flow. Targeting the Shipping flow and giving it a route with the same intent lets the intent match propagate, so both routes are called and the session lands on Confirm address.

Docs: [State handlers](https://docs.cloud.google.com/dialogflow/cx/docs/concept/handler)

## gcp-paa-047 · 1.1a · scenario · medium
HR wants an agent that runs whenever a new-hire record appears: it should schedule orientation invites, send a welcome email, and then wait for the hiring manager to sign off before requesting system access. HR staff will build it without code. What should they build?

- **A. A Workflow Builder workflow with an event trigger, steps for invites and email, and an Approval step before access.**
- B. A chat agent in Workflow Builder that HR staff open each morning and ask to process yesterday's new hires.  
  _Why not:_ Chat agents are for conversational, user-driven tasks; a defined sequence that must start on an event is a workflow.
- C. A scheduled chat agent that asks each manager, in a chat session, whether access should be requested.  
  _Why not:_ A scheduled chat session does not start on the new-hire event and does not gate the access step on a recorded approval.
- D. A Gemini Agent step with instructions telling it to remember to ask the manager before requesting access.  
  _Why not:_ An instruction is not a guaranteed pause; the Approval step is what blocks downstream steps until a person signs off.

**Why:** Workflows run a sequence of steps from a configured trigger and combine AI automation with human intervention. An event trigger starts the run when data changes, and an Approval step pauses for human sign-off before downstream steps execute.

Docs: [Workflow Builder overview](https://docs.cloud.google.com/gemini/enterprise/docs/workflow-builder), [Workflows overview](https://docs.cloud.google.com/gemini/enterprise/docs/workflow-builder/workflows), [Use human-in-the-loop steps](https://docs.cloud.google.com/gemini/enterprise/docs/workflow-builder/use-hitl-steps)

## gcp-paa-048 · 1.1a · scenario · easy
A purchase-request workflow sometimes reaches a step where the cost center is missing. The workflow should pause and ask the requester for the cost center, then continue. Which step type fits?

- A. An Approval step that shows the draft request to a manager for sign-off.  
  _Why not:_ Approval pauses for review and sign-off of outputs; it is not designed to collect a missing field from the requester.
- **B. A Request info step that pauses the run and asks the user for the missing value.**
- C. A condition step that ends the run with an error whenever the cost center is empty.  
  _Why not:_ Ending the run forces the requester to start over instead of supplying the one missing value.
- D. A Gemini Agent step instructed to infer a likely cost center from the request text.  
  _Why not:_ Guessing a cost center risks charging the wrong budget; the requester is the source of truth.

**Why:** A Request info step pauses the workflow and asks the user one or more questions when the workflow needs more information to proceed. Approval is for reviewing outputs, not collecting missing data.

Docs: [Use human-in-the-loop steps](https://docs.cloud.google.com/gemini/enterprise/docs/workflow-builder/use-hitl-steps)

## gcp-paa-049 · 1.1a · scenario · hard
Sales operations wants a workflow that sends each new lead to a regional team based on region and deal budget, and then drafts a personalized intro email. Auditors require the routing decision to be predictable and explainable for every lead. How should the builder design it?

- A. One Gemini Agent step whose instructions describe the routing table and also draft the email.  
  _Why not:_ A model-made routing decision can vary between runs, which fails the predictability requirement.
- B. A chat agent that sales reps ask, lead by lead, which team should take each new opportunity.  
  _Why not:_ A chat agent makes routing depend on each conversation and on reps remembering to ask.
- **C. Conditional branching on the region and budget values, with a Gemini Agent step used only to draft the email.**
- D. A separate workflow per region that reps start manually after deciding where each lead belongs.  
  _Why not:_ Manual starts move the routing decision back to people and lose the automation the team wants.

**Why:** Flow control steps add conditional branching, so routing on region and budget is deterministic and traceable. AI is then used where judgment helps, drafting the email, rather than for a rule that must be auditable.

Docs: [Workflows overview](https://docs.cloud.google.com/gemini/enterprise/docs/workflow-builder/workflows)

## gcp-paa-050 · 1.1a · concept · medium
In CX Agent Studio, when is the asynchronous (non-blocking) execution type the better choice for a tool?

- A. When the tool returns in well under a second and the agent cannot answer without its result.  
  _Why not:_ A fast tool whose result is needed before replying is the synchronous case, which blocks response generation until the result is available.
- B. When the tool writes data, because asynchronous tools are the only ones allowed to modify records.  
  _Why not:_ The execution type is about latency and conversation flow, not about whether the tool reads or writes.
- C. When the tool is a Python code tool, because code tools cannot run in synchronous mode.  
  _Why not:_ The execution type is a setting in the tool's configuration; it is not tied to the tool being a Python code tool.
- **D. When the tool takes tens of seconds and the agent should keep talking while the result is fetched.**

**Why:** Asynchronous tools return a pending response immediately, so the agent can keep talking with the user while the result is fetched, and the result is added to context when it arrives. The docs position this for tools with longer response latencies, while synchronous suits low-latency tools.

Docs: [Tools](https://docs.cloud.google.com/gemini-enterprise-cx/cx-agent-studio/tool)

## gcp-paa-051 · 1.1b · scenario · medium
A builder added five few-shot examples to a triage agent's prompt template. Every example happened to be a hardware issue, and now the agent labels almost everything as hardware and reuses phrases from the examples. What change best fixes this?

- **A. Keep clear written instructions alongside the examples, and use varied examples that share one consistent format.**
- B. Delete the written instructions so that the model learns the task only from the five examples.  
  _Why not:_ Removing instructions makes the model rely even more on the unintended pattern in the examples.
- C. Add many more hardware examples so that the model sees the labeling pattern more clearly.  
  _Why not:_ More examples of the same kind reinforce the bias and risk overfitting to the examples.
- D. Remove both the examples and the format specification, and rely on a zero-shot prompt instead.  
  _Why not:_ Dropping both examples and format guidance trades one problem for inconsistent output.

**Why:** Few-shot examples should be specific and varied, use consistent formatting, and always be paired with clear instructions; without them, models can pick up unintended patterns from the examples.

Docs: [Include few-shot examples](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/prompts/few-shot-examples)

## gcp-paa-052 · 1.1b · concept · easy
An architect is writing system instructions for an operations agent. Which item belongs in the per-turn content instead of the system instructions?

- A. The agent's role, for example "You are a database administrator agent."  
  _Why not:_ The agent's role is baseline identity, which is what system instructions are for.
- B. A rule that no write operation runs without human approval.  
  _Why not:_ Safety rules such as requiring approval for writes are behavioral rules that belong in system instructions.
- **C. The text of the log file that the user attached to this request.**
- D. A requirement that results are always returned as JSON.  
  _Why not:_ Output format requirements are a standard use of system instructions.

**Why:** System instructions define baseline identity, behavioral rules, and tool guidelines that stay the same across turns. Dynamic runtime inputs such as user questions, file contents, or tool logs belong in the content sent with each turn.

Docs: [System instructions and prompt engineering for agentic AI](https://docs.cloud.google.com/gemini/docs/discover/engineer-agentic-prompts), [Use system instructions](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/prompts/system-instructions)

## gcp-paa-053 · 1.1b · scenario · medium
An agent's instructions are three pages of hand-written prose that mix its persona, refund rules, and when to call each tool. Over long conversations it starts applying tool guidance as if it were a refund rule. What is the most direct improvement?

- A. Rewrite everything as one paragraph in capital letters so the model treats it as more important.  
  _Why not:_ Capital letters do not separate types of guidance, and one block of text makes the mixing worse.
- **B. Structure the instructions into separate XML-style sections for role, rules, and tool usage.**
- C. Move the refund rules out of the instructions and into a single few-shot example.  
  _Why not:_ A single example cannot carry the full set of refund rules and may introduce unintended patterns.
- D. Raise the maximum output length so the model has room to consider every rule.  
  _Why not:_ Output length does not change how the model reads mixed instructions.

**Why:** Structuring instructions with XML-style tags such as role, rules, and tool usage helps the model separate types of guidance and reduces instruction drift. CX Agent Studio also offers a feature that restructures hand-written instructions into an XML structure.

Docs: [System instructions and prompt engineering for agentic AI](https://docs.cloud.google.com/gemini/docs/discover/engineer-agentic-prompts), [CX Agent Studio](https://docs.cloud.google.com/gemini-enterprise-cx/cx-agent-studio)

## gcp-paa-054 · 1.1b · scenario · hard
A team plans to put a partner's API key and an internal escalation phone list into a customer-facing agent's system instructions, reasoning that users never see system instructions. What should the architect advise?

- A. Add an instruction telling the model never to reveal the key or the phone list under any request.  
  _Why not:_ A "never reveal" rule is still just guidance that a jailbreak can bypass; the secret would remain in the model's context.
- B. Base64-encode the key and the list in the instructions so that a leak would not be readable.  
  _Why not:_ Encoding is not protection; anyone who extracts the text can decode it.
- C. Place the key inside a few-shot example, where users are less likely to ask about it.  
  _Why not:_ Few-shot examples are part of the prompt too, so the secret is exposed in the same way.
- **D. Keep secrets out of the instructions and hold credentials in the tool or connector configuration.**

**Why:** System instructions help guide behavior but do not fully prevent jailbreaks or leaks, so sensitive information should not be placed in them. Credentials belong with the tool or connector that uses them, outside the model's context.

Docs: [Use system instructions](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/prompts/system-instructions)

## gcp-paa-055 · 1.1b · scenario · medium
A low-code agent decides whether a return is eligible under a policy with five conditions: purchase date, receipt, item category, condition, and membership tier. It often approves returns that fail one condition. Which prompt change most directly targets this?

- **A. Instruct the agent to check each policy condition in turn and state the result before giving its decision.**
- B. Add examples that show only the final yes or no answer for several past return requests.  
  _Why not:_ Answer-only examples show the outcome but not the reasoning, so a skipped condition stays hidden.
- C. Set the temperature to zero and leave the existing instructions exactly as they are.  
  _Why not:_ Lower temperature makes output more consistent, but consistently skipping a condition is still wrong.
- D. Shorten the instructions to a single sentence so that the model is not confused by detail.  
  _Why not:_ Removing the policy detail makes missed conditions more likely, not less.

**Why:** Chain-of-thought prompting asks the model to work through intermediate steps before answering. Requiring a check of each condition before the decision addresses the missed-condition failure directly.

Docs: [System instructions and prompt engineering for agentic AI](https://docs.cloud.google.com/gemini/docs/discover/engineer-agentic-prompts)

## gcp-paa-056 · 1.1b · scenario · easy
A manager typed "Create an agent for sales emails" into Workflow Builder and got a generic agent that drafts bland messages. What is the best next step?

- A. Give the agent a longer, more descriptive name so that its purpose is clearer to the model.  
  _Why not:_ The name is not the instruction; a vague purpose stays vague.
- **B. Rewrite the prompt with the specific task, limits on tone and length, and a request for clarifying questions.**
- C. Upload every past sales email as a knowledge file and leave the original prompt as it is.  
  _Why not:_ Extra files do not fix an unclear objective, and they add context the agent must process on every turn.
- D. Rebuild it as a scheduled workflow, because chat agents are not able to draft emails.  
  _Why not:_ Chat agents can draft emails; the problem is the vague prompt, not the agent type.

**Why:** Workflow Builder guidance is to provide enough context to remove ambiguity, set boundaries on the output such as tone and length, and prompt Gemini to ask questions so the resulting agent plan meets your needs.

Docs: [Create a chat agent](https://docs.cloud.google.com/gemini/enterprise/docs/workflow-builder/create-chat-agent)

## gcp-paa-057 · 1.1b · concept · medium
What is a documented risk of putting too many few-shot examples into a prompt?

- A. The prompt is treated as zero-shot, so the examples have no effect on the output.  
  _Why not:_ A prompt with examples is a few-shot prompt by definition; more examples do not turn it into zero-shot.
- B. The model ignores the system instructions for the rest of the session.  
  _Why not:_ The documented risk is overfitting to the examples, not the model discarding system instructions.
- **C. The model may overfit its responses to the examples.**
- D. Examples wrapped in XML-like tags are skipped once there are more than a few.  
  _Why not:_ XML-like markup is the recommended way to separate examples; it does not cause them to be skipped.

**Why:** Guidance on few-shot prompting notes that too few examples may not change behavior, while too many can cause the model to overfit its responses to the examples, so the number should be tuned by experiment.

Docs: [Include few-shot examples](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/prompts/few-shot-examples)

## gcp-paa-058 · 1.1b · scenario · hard
A Gemini Agent step summarizes support tickets for a downstream parser that expects exactly three headings: Issue, Impact, Next step. Summaries sometimes use other headings, and some include the customer's email address, which must never be passed on. What should the builder change?

- A. Add a second Gemini Agent step that rewrites each summary again with the same instructions.  
  _Why not:_ Repeating the same instructions in a second step repeats the same failures and adds latency.
- B. Ask support staff to write tickets in a standard format so the summaries come out consistently.  
  _Why not:_ Input style is outside the builder's control, and the model still lacks the required format and the privacy rule.
- C. Add an Approval step so a person fixes the headings and removes emails before each handoff.  
  _Why not:_ Human review could catch errors, but making people fix every summary removes the automation; prompt rules fix it at the source.
- **D. State the three exact headings and a rule to exclude personal data, with one example in that format.**

**Why:** Instructions should set boundaries on output format and on what to exclude, and a consistently formatted example shows the target. That fixes both the heading drift and the personal-data leak at the source.

Docs: [Create a chat agent](https://docs.cloud.google.com/gemini/enterprise/docs/workflow-builder/create-chat-agent), [Include few-shot examples](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/prompts/few-shot-examples)

## gcp-paa-059 · 1.2a · concept · easy
When connecting a data source to Gemini Enterprise, what is the main trade-off of data ingestion (indexing) compared with data federation?

- A. Ingestion sends each query to the third-party system, while federation keeps queries inside Google Cloud.  
  _Why not:_ This reverses the two: with federation, the query string is sent to the third-party backends.
- **B. Ingestion copies data into the index, which can improve search quality but uses more storage and time.**
- C. Ingestion only works for Google data sources, while federation is required for third-party sources.  
  _Why not:_ Both methods exist for supported connectors; if a connector supports both, you choose one.
- D. Ingestion ignores the source's permissions, while federation enforces them.  
  _Why not:_ Ingested third-party data stores use synced identity data and access control lists, so permissions still apply.

**Why:** Ingestion copies data into the Gemini Enterprise index, which can improve search quality but consumes more storage and time. Federation retrieves directly from the source without copying, but because data is not indexed, search quality might be lower.

Docs: [Introduction to connectors and data stores](https://docs.cloud.google.com/gemini/enterprise/docs/connectors/introduction-to-connectors-and-data-stores)

## gcp-paa-060 · 1.2a · scenario · hard
Legal reviews a plan to connect a third-party document system to Gemini Enterprise. Their requirement: employees' queries and conversation history must not be sent to that third-party system. The connector supports both federation and ingestion. Which choice meets the requirement?

- **A. Ingest (index) the data into Gemini Enterprise rather than using federation for this source.**
- B. Use federation, but limit employees to short keyword queries so less text is sent out.  
  _Why not:_ Short queries still leave Google Cloud and reach the third party, so the requirement is not met.
- C. Use federation, and protect the data store with customer-managed encryption keys.  
  _Why not:_ Encryption keys protect stored data; they do not stop federated queries from being sent out.
- D. Use federation, and pause all data syncs so nothing moves between the systems.  
  _Why not:_ Federation does not depend on syncs, so pausing them does not stop queries from being sent.

**Why:** With federated search, the query string is sent to the enabled third-party search backends and may contain parts of the request and conversation history; once there, the third party's terms apply. Ingesting the data avoids sending queries to that system at search time.

Docs: [Introduction to connectors and data stores](https://docs.cloud.google.com/gemini/enterprise/docs/connectors/introduction-to-connectors-and-data-stores)

## gcp-paa-061 · 1.2a · scenario · medium
An employee was removed from a restricted group in an ingested third-party source, but Gemini Enterprise kept showing them that group's documents for hours. Entity data refreshes on an incremental sync every few hours. What should the administrator change?

- A. Increase the frequency of incremental syncs, which refresh both content and permissions.  
  _Why not:_ Incremental syncs capture added or updated entity data only, so they never pick up the membership change.
- B. Switch off access control lists on the data store so results no longer depend on group membership.  
  _Why not:_ Turning off access control would expose restricted documents to everyone, the opposite of the goal.
- **C. Schedule full identity syncs on their own, more frequent schedule.**
- D. Create one data store per employee so that each person's access is isolated.  
  _Why not:_ Per-user data stores do not scale and still depend on syncing identity data.

**Why:** Group membership is identity data, and an incremental sync does not sync identity data. Identity data can be fully synced on its own schedule, separately from entity data, so permission changes are picked up sooner.

Docs: [Introduction to connectors and data stores](https://docs.cloud.google.com/gemini/enterprise/docs/connectors/introduction-to-connectors-and-data-stores)

## gcp-paa-062 · 1.2a · scenario · medium
Pages deleted from an ingested wiki still appear in an agent's search results. The data store currently runs only incremental syncs. What fixes this?

- A. Run incremental syncs more often so the deletions are picked up sooner.  
  _Why not:_ Incremental syncs do not sync deletions, however often they run.
- B. Turn on the layout parser so deleted pages are detected during parsing.  
  _Why not:_ Parsing settings control how content is extracted, not whether deleted sources are removed.
- C. Reduce the chunk size so that stale chunks age out of the index faster.  
  _Why not:_ Chunk size affects retrieval granularity; chunks do not expire on their own.
- **D. Schedule regular full entity syncs, which capture additions, updates, and deletions.**

**Why:** A full sync captures the entire state of the source, including deletions, and replaces the data store's contents. An incremental sync captures only added or updated entity data and does not sync deletions.

Docs: [Introduction to connectors and data stores](https://docs.cloud.google.com/gemini/enterprise/docs/connectors/introduction-to-connectors-and-data-stores)

## gcp-paa-063 · 1.2a · scenario · hard
One project holds a Finance app and an HR app. The Confidential Payroll data store should be visible only to the payroll team, so the admin set resource-level bindings on it. An analyst outside payroll can still get payroll answers. The analyst holds the Gemini Enterprise User role at the project level. What should the admin do?

- A. Add a second resource-level binding on the payroll data store that lists only the payroll team members.  
  _Why not:_ More resource-level bindings do not help while the project-level predefined role grants access to everything.
- **B. Replace the analyst's project-level predefined role with a custom role, then grant per-app and per-data-store access.**
- C. Remove the payroll data store from the HR app and leave the analyst's existing roles unchanged.  
  _Why not:_ The analyst's project-level role still reaches the data store through any app, so moving it does not restrict access.
- D. Ask the payroll system owner to remove the analyst from groups in the source application.  
  _Why not:_ The analyst's access comes from the IAM role in Google Cloud, not from source-system groups, so this does not close the gap.

**Why:** Project-level predefined roles override resource-level policies, so a user with one can reach every app and data store in the project. Resource-level control requires a custom project-level role plus predefined roles granted on the specific app and data store.

Docs: [Configure granular access controls for apps and data stores](https://docs.cloud.google.com/gemini/enterprise/docs/iam-policy-for-apps-and-data-stores)

## gcp-paa-064 · 1.2a · concept · medium
With resource-level access controls in Gemini Enterprise, what must a user be granted to receive answers from a specific data store inside a specific app?

- **A. Permissions on both the app and the data store, because each is evaluated independently.**
- B. Permissions on the app only, because the app grants access to every data store linked to it.  
  _Why not:_ App access alone is not enough; the data store binding is evaluated separately.
- C. Permissions on the data store only, because apps are just a user interface layer.  
  _Why not:_ Data store access alone is not enough; the app binding is also required.
- D. The project Owner role, because resource-level bindings apply only to administrators.  
  _Why not:_ A broad project role defeats the purpose of resource-level control, which works for end users too.

**Why:** Permissions are evaluated independently: to receive answers from a data store in an app, a user must be granted permissions on both the target app and the target data store.

Docs: [Configure granular access controls for apps and data stores](https://docs.cloud.google.com/gemini/enterprise/docs/iam-policy-for-apps-and-data-stores)

## gcp-paa-065 · 1.2a · scenario · medium
A company builds a custom connector for an in-house document system. That system identifies people by legacy usernames, not email addresses, and each document has its own reader list. Document-level access must be enforced in Gemini Enterprise. What should the team use?

- A. Publish all documents to the whole organization and rely on employees to open only their own.  
  _Why not:_ Removing access control fails the document-level requirement.
- B. Use pure access control lists that list the legacy usernames directly on each document.  
  _Why not:_ Pure ACLs expect identities Google Cloud recognizes, such as emails, so legacy usernames would not resolve.
- **C. An identity mapping store that maps the external usernames to Google Cloud users and groups.**
- D. Grant every reader a project-level role so they can see all documents in the data store.  
  _Why not:_ A project-level role grants broad access and ignores each document's reader list.

**Why:** Pure ACLs are used when the source uses email identities that Google Cloud recognizes. When a source uses usernames, legacy IDs, or another external identity system, an identity mapping store maps those identities to users and groups.

Docs: [Create custom connector](https://docs.cloud.google.com/gemini/enterprise/docs/connectors/create-custom-connector)

## gcp-paa-066 · 1.2a · scenario · easy
An HR chat agent must answer from a library of long policy manuals, several over 100 pages. The builder plans to upload all of them to the agent's Knowledge section. What does the documentation recommend instead?

- A. Upload the manuals in smaller batches so each upload stays under the file-size limit.  
  _Why not:_ Batching uploads still loads all the content into context on every turn.
- B. Paste the most important sections of each manual into the agent's instructions.  
  _Why not:_ Pasting text into instructions goes stale and runs into the same context limits.
- C. Split the manuals across several chat agents so each one holds only a few files.  
  _Why not:_ Splitting knowledge across agents makes users guess which agent to ask, and it still loads files per turn.
- **D. Ingest the manuals into a connected data store and enable it under Manage your data.**

**Why:** Files uploaded to an agent's Knowledge section are loaded into the model's context window on every turn. For large static libraries or dense PDFs, the guidance is to ingest them into a connected data store and enable it rather than uploading them directly.

Docs: [Create a chat agent](https://docs.cloud.google.com/gemini/enterprise/docs/workflow-builder/create-chat-agent)

## gcp-paa-067 · 1.2a · scenario · hard
A Gemini Agent step should search only one Drive folder of approved templates, but it also needs to write status updates to a Drive document. The builder selected the folder under Knowledge and also enabled the full Drive tool on the same step. Results now include files from all over Drive. What is the recommended fix?

- A. Add an instruction telling the agent to search only the approved templates folder.  
  _Why not:_ An instruction does not override the tool's precedence, so the step can still search all of Drive.
- **B. Use two Gemini Agent steps: one with the restricted folder for search, one with the full Drive tool for writing.**
- C. Remove the folder from Knowledge and rely on the full Drive tool for both search and writing.  
  _Why not:_ This removes the restriction entirely, which is the opposite of the goal.
- D. Share the templates folder with all employees so the broad search finds it first.  
  _Why not:_ Wider sharing changes who can see the folder, not what the agent searches.

**Why:** When the full Drive tool is enabled on the same agent node, it takes precedence and grants unrestricted search. The documented workaround is two separate nodes: one using restricted knowledge for search, and one using the full tool for other actions such as writing.

Docs: [Workflows overview](https://docs.cloud.google.com/gemini/enterprise/docs/workflow-builder/workflows)

## gcp-paa-068 · 1.2b · scenario · medium
A manufacturer will ground an agent on thousands of scanned maintenance manuals. The scans contain headings, numbered lists, and parts tables that answers depend on. Which Agent Search configuration fits best?

- A. The digital parser, which is on by default and reads machine-readable text.  
  _Why not:_ The digital parser extracts machine-readable text and does not detect tables, lists, or headings, so scanned images give it little to work with.
- B. Convert the scans to TXT files first, then use the default parser.  
  _Why not:_ Converting to TXT discards the table and heading structure the answers need.
- **C. The layout parser with document chunking turned on.**
- D. The OCR parser for PDFs, because the documents are scanned.  
  _Why not:_ The OCR parser reads text from scans but detects only paragraph elements, not the tables and headings required here.

**Why:** The layout parser is recommended for RAG when documents have structure such as headings, lists, and tables, and it can perform optical character recognition on images and scanned documents. It works with document chunking for RAG.

Docs: [Parse and chunk documents](https://docs.cloud.google.com/generative-ai-app-builder/docs/parse-chunk-documents)

## gcp-paa-069 · 1.2b · scenario · medium
An archive of scanned PDF letters contains plain paragraphs of text only, with no tables or images that matter. The team needs the text searchable at the lowest parsing cost. Which parser should they choose?

- **A. The OCR parser for PDFs, applied to the scanned letters.**
- B. The layout parser with Gemini layout parsing turned on.  
  _Why not:_ Gemini layout parsing adds table recognition and reading-order improvements that plain letters do not need; the OCR parser is the documented lower-cost option.
- C. The digital parser, which is offered without charge.  
  _Why not:_ The digital parser extracts only machine-readable text, so it cannot read text that exists only as an image in a scan.
- D. Bring-your-own parsed documents from another platform.  
  _Why not:_ Bringing your own parsed documents means building and running a separate parser, which adds work without adding value here.

**Why:** The OCR parser for PDFs is the lower-cost alternative to the layout parser for scanned PDFs or PDFs with text inside images. Plain paragraphs need no layout detection.

Docs: [Parse and chunk documents](https://docs.cloud.google.com/generative-ai-app-builder/docs/parse-chunk-documents)

## gcp-paa-070 · 1.2b · scenario · medium
Product guides hold wiring diagrams that contain the answers to many support questions, and the text around the diagrams says little. The agent already uses the layout parser. What should the team enable so diagram content can be retrieved?

- A. Table annotation, so that each diagram is converted into rows and columns.  
  _Why not:_ Table annotation describes tables, not diagrams.
- B. The digital parser as the default, so images are kept in their original form.  
  _Why not:_ The digital parser does not detect image elements at all.
- C. Exclusion of HTML content, so navigation text does not crowd out the diagrams.  
  _Why not:_ Excluding HTML content removes unwanted page parts; it does not make images searchable.
- **D. Image annotation, so each detected image and its description are assigned to a chunk.**

**Why:** With image annotation, when an image is detected, a description of the image and the image itself are assigned to a chunk. The annotation decides whether the chunk is returned and can be a source for generated answers.

Docs: [Parse and chunk documents](https://docs.cloud.google.com/generative-ai-app-builder/docs/parse-chunk-documents)

## gcp-paa-071 · 1.2b · concept · easy
A data store's default parser is the layout parser, and a batch of TXT files is uploaded. Which parser processes those TXT files?

- A. The layout parser, with OCR applied to the plain text.  
  _Why not:_ The layout parser does not support TXT files, so it is not applied to them.
- **B. The digital parser.**
- C. The OCR parser for PDFs.  
  _Why not:_ The OCR parser applies to PDFs, not to text files.
- D. Gemini layout parsing.  
  _Why not:_ Gemini layout parsing is an add-on for PDF files, not TXT.

**Why:** The digital parser is used when the specified parser does not support an uploaded file type. The layout parser does not support TXT files, so the digital parser processes them.

Docs: [Parse and chunk documents](https://docs.cloud.google.com/generative-ai-app-builder/docs/parse-chunk-documents)

## gcp-paa-072 · 1.2b · scenario · medium
A support organization keeps thousands of recorded customer calls as audio files in Cloud Storage. Managers want an agent that answers questions such as "What problems did customers report about the new router?" Which approach makes the recordings usable?

- A. Attach every audio file to the model request each time a manager asks a question.  
  _Why not:_ Sending the whole archive on every question is slow and costly, and it runs into per-request limits.
- B. Ingest the audio files directly into an Agent Search data store with the layout parser.  
  _Why not:_ The layout parser handles document formats such as PDF and HTML, not audio files.
- **C. Use Gemini audio understanding to transcribe and summarize each call, then index the text with call metadata.**
- D. Have analysts listen to the calls and write a weekly summary for the agent's instructions.  
  _Why not:_ Manual summaries are slow, lose detail, and go stale between weeks.

**Why:** Gemini can take audio in requests for tasks such as transcription and summarization. Processing each call once at ingestion and indexing the text with metadata lets the agent retrieve relevant calls at question time.

Docs: [Audio understanding (speech only)](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/capabilities/audio-understanding)

## gcp-paa-073 · 1.2b · scenario · hard
A training team has several hundred product demo videos with narration. The agent should answer how-to questions and point users to the right video. Which ingestion design is most practical?

- **A. Process each video once with a multimodal Gemini model into indexed descriptions and transcripts linked to the source video.**
- B. Send all of the demo videos to the model with every user question so that it can search through them live.  
  _Why not:_ Per-question processing of hundreds of videos is slow and costly and exceeds per-prompt video limits.
- C. Index only the video file names and titles, because models are unable to interpret the content of video.  
  _Why not:_ Gemini can understand video content, so titles alone throw away most of the information.
- D. Run the videos through the digital parser so that their frames are turned into searchable text documents.  
  _Why not:_ The digital parser extracts text from documents; it does not process video.

**Why:** Gemini models accept video, including its audio, as input. Processing each video once at ingestion turns it into searchable text, and keeping a link to the source lets the agent point users to the right video.

Docs: [Video understanding](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/capabilities/video-understanding)

## gcp-paa-074 · 1.2b · scenario · medium
Field technicians attach photos of damaged equipment to service tickets. Operations wants a workflow that classifies the type of damage from each photo and writes the result back to the ticket. Which approach fits?

- A. Run the photos through the OCR parser and classify the type of damage from the extracted text.  
  _Why not:_ OCR extracts text, and photos of damage usually contain little or no text to classify.
- **B. Pass each photo to a multimodal Gemini model in an agent step and write its structured result to the ticket.**
- C. Require technicians to type a description of the damage on each ticket and ignore the photos.  
  _Why not:_ Typed descriptions add work for technicians and ignore the information the photo carries.
- D. Store the photos in a data store with the digital parser and search them by their file names.  
  _Why not:_ File names carry no information about damage, and the digital parser does not interpret images.

**Why:** Gemini supports image understanding, so an agent step can take the photo as input, classify the damage, and return a structured result that a later step writes back to the ticket.

Docs: [Image understanding](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/capabilities/image-understanding)

## gcp-paa-075 · 1.2b · scenario · hard
A knowledge base mixes PDFs with tables and diagrams, DOCX procedures, and recorded audio briefings. Users want one agent that can answer from all of it. Which design fits best?

- A. Use the layout parser for every file, including audio, so one parser configuration covers the whole corpus.  
  _Why not:_ The layout parser supports document formats such as PDF, DOCX, and HTML, not audio files.
- B. Upload every file to the agent's Knowledge section so the model reads all of it on each turn.  
  _Why not:_ Knowledge uploads are loaded into context on every turn and do not suit a large mixed corpus.
- C. Build one agent per file type and ask users to choose the right agent for each question.  
  _Why not:_ Splitting by file type pushes routing onto users and prevents answers that combine sources.
- **D. Use the layout parser with table and image annotation for documents, transcribe audio with Gemini, and index both in one data store.**

**Why:** The layout parser with table and image annotation handles structured documents, while audio is not a supported parser input and should be converted to text with Gemini audio understanding. Indexing everything in one data store gives one retrieval point for the agent.

Docs: [Parse and chunk documents](https://docs.cloud.google.com/generative-ai-app-builder/docs/parse-chunk-documents), [Audio understanding (speech only)](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/capabilities/audio-understanding)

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

## gcp-paa-160 · 3.2a · concept · medium
A RAG system embeds both its documents and users' questions with the same generic settings, and retrieval quality is weak, because questions and their answers are not semantically similar statements. Which embeddings feature addresses this directly?

- **A. Embed documents with the RETRIEVAL_DOCUMENT task type and questions with RETRIEVAL_QUERY.**
- B. Embed questions and documents twice each and average the two vectors before searching.  
  _Why not:_ Averaging repeated embeddings of the same text does not address the question-answer gap.
- C. Use a larger output dimension so more meaning fits into each embedding vector.  
  _Why not:_ Dimension size is not the documented fix for the mismatch between questions and answers.
- D. Translate every document into questions by hand before generating its embeddings.  
  _Why not:_ Hand-writing questions is costly; task types solve the problem without manual work.

**Why:** Task types optimize embeddings for an intended use. For retrieval, documents are embedded with RETRIEVAL_DOCUMENT and queries with RETRIEVAL_QUERY, which brings questions and their answers closer in the embedding space.

Docs: [Choose an embeddings task type](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/embeddings/task-types)

## gcp-paa-161 · 3.2a · scenario · hard
A parts-support agent uses semantic vector search. It handles everyday wording well but often misses documents when users type exact part numbers such as "XR-4471-B" or brand-new internal codenames. What should the architect add?

- A. A larger embedding model, so that the part numbers are understood semantically.  
  _Why not:_ A bigger model still has not seen arbitrary SKUs or new codenames in training.
- **B. Hybrid search that combines semantic search with token-based keyword search.**
- C. A higher similarity threshold, so only very close semantic matches are returned.  
  _Why not:_ A stricter threshold returns fewer results; it does not find exact identifiers.
- D. A rule telling the agent to ask users to describe parts in plain words instead.  
  _Why not:_ Pushing users to rephrase works around the problem instead of fixing retrieval.

**Why:** Semantic search can only find data the embedding model understands. Arbitrary product numbers, new product names, and internal codenames are out-of-domain, so hybrid search adds token-based search to semantic search for higher quality.

Docs: [About hybrid search](https://docs.cloud.google.com/gemini-enterprise-agent-platform/build/vector-search/about-hybrid-search)

## gcp-paa-162 · 3.2a · scenario · medium
A voice agent's RAG pipeline needs reranking to put the best chunks first, but the latency budget for retrieval is tight, well under a second. Which reranker fits RAG Engine best?

- A. The LLM reranker, which calls Gemini separately to judge each chunk's relevance.  
  _Why not:_ The LLM reranker's latency of about 1 to 2 seconds breaks the budget.
- B. No reranker; return the top chunks in their original vector-similarity order.  
  _Why not:_ Skipping reranking leaves the ordering problem unsolved.
- **C. The Agent Platform ranking API, a semantic reranker with very low latency.**
- D. A second full vector search with a different embedding model on every query.  
  _Why not:_ A second search adds latency and cost and does not score relevance to the question.

**Why:** RAG Engine offers two rerankers. The Agent Platform ranking API is a standalone semantic reranker with very low latency (under 100 milliseconds). The LLM reranker makes a separate Gemini call and has high latency (1 to 2 seconds).

Docs: [Reranking for RAG Engine on Gemini Enterprise Agent Platform](https://docs.cloud.google.com/gemini-enterprise-agent-platform/build/rag-engine/retrieval-and-ranking)

## gcp-paa-163 · 3.2a · concept · easy
What must a team do before calling the ranking API to rerank candidate documents retrieved from Vector Search?

- A. Index all the documents in an Agent Search data store first.  
  _Why not:_ Indexing is not required, because the API is stateless.
- B. Train a custom ranking model on the team's labeled data.  
  _Why not:_ The API uses Google's ranking models; no training is required.
- C. Convert the documents into embeddings with the same model.  
  _Why not:_ The ranking API scores text directly; you do not supply embeddings.
- **D. Nothing beyond passing the query and the candidate documents.**

**Why:** The ranking API is stateless, so there is no need to index documents first. You pass the query and the documents, which makes it well suited to reranking results from Vector Search and other search systems.

Docs: [Improve search and RAG quality with ranking API](https://docs.cloud.google.com/generative-ai-app-builder/docs/ranking)

## gcp-paa-164 · 3.2a · scenario · medium
In a RAG app over long policy manuals, retrieved chunks often read like fragments, such as "must be approved within 5 days", with no clue which policy section they came from. Which Agent Search chunking option helps?

- **A. Include ancestor headings in layout-based chunks so each chunk carries its section context.**
- B. Turn off chunking and return whole documents so that no context is ever lost.  
  _Why not:_ Whole documents overload the model's context and reduce retrieval precision.
- C. Reduce the chunk size to its minimum so each chunk holds a single sentence.  
  _Why not:_ Smaller chunks lose even more context.
- D. Switch to the digital parser, which keeps every chunk within a single page.  
  _Why not:_ The digital parser does not detect headings, so it cannot add section context.

**Why:** With layout-based chunking, Agent Search can include ancestor headings in each chunk, so a fragment carries the titles of the sections it belongs to.

Docs: [Parse and chunk documents](https://docs.cloud.google.com/generative-ai-app-builder/docs/parse-chunk-documents)

## gcp-paa-165 · 3.2a · scenario · medium
A RAG agent retrieves the top 3 chunks by vector similarity. The right chunk is often in positions 4 to 15 and is never seen by the model. What change addresses this?

- A. Raise the temperature so the model considers a wider range of possible answers.  
  _Why not:_ Temperature affects generation, not which chunks the model sees.
- **B. Retrieve a larger candidate set, such as the top 10 to 20, then rerank and pass the best few.**
- C. Lower the number retrieved to 1 so that only the most similar chunk is used.  
  _Why not:_ Retrieving fewer chunks makes the recall problem worse.
- D. Add more documents to the corpus so the right chunk ranks higher by chance.  
  _Why not:_ More documents add noise and do not fix the ordering.

**Why:** Retrieving a wider candidate set improves recall, and a reranker then scores each candidate for how well it answers the query, so the best few reach the model. RAG Engine configures this with top_k plus a ranking config.

Docs: [Reranking for RAG Engine on Gemini Enterprise Agent Platform](https://docs.cloud.google.com/gemini-enterprise-agent-platform/build/rag-engine/retrieval-and-ranking)

## gcp-paa-166 · 3.2a · concept · medium
Why does a reranking step with the ranking API often improve on ordering results by embedding similarity alone?

- A. Embeddings are cheaper to compute, so they always produce the better final ordering.  
  _Why not:_ Cheaper does not mean better ordering; the two measure different things.
- B. The ranking API replaces retrieval entirely and searches across the whole corpus itself.  
  _Why not:_ The ranking API reorders a candidate set; it does not search the corpus.
- **C. Embeddings measure similarity; the ranking API scores how well each document answers the query.**
- D. The ranking API translates each document into the query's language before it searches.  
  _Why not:_ Translation is not what the ranking API does.

**Why:** Embeddings look only at the semantic similarity of a document and a query. The ranking API gives precise scores for how well a document answers a given query, which improves the ordering of the candidates retrieved first.

Docs: [Improve search and RAG quality with ranking API](https://docs.cloud.google.com/generative-ai-app-builder/docs/ranking)

## gcp-paa-167 · 3.2a · scenario · hard
An HR agent's corpus holds both the 2025 and 2026 versions of the leave policy. The agent sometimes quotes the superseded 2025 rule. What is the most robust fix?

- A. Tell the agent in its instructions to always prefer the newest policy version it can find.  
  _Why not:_ An instruction cannot reliably tell versions apart when both appear in the context.
- B. Raise the number of retrieved chunks so that the 2026 version is always in the context.  
  _Why not:_ Retrieving more chunks still includes the outdated rule alongside the new one.
- C. Increase the reranker's weighting so that longer and more detailed passages rank higher.  
  _Why not:_ Passage length has nothing to do with which policy is current.
- **D. Archive superseded versions from the index and filter retrieval on effective-date metadata.**

**Why:** Retrieval can only be as current as the corpus it searches. Removing superseded documents, and filtering on metadata such as effective date, stops outdated text from reaching the model, instead of hoping the model picks the right version.

Docs: _none confirmed for this question_

## gcp-paa-168 · 3.2a · scenario · easy
A small team needs RAG over a set of documents for its ADK agent and wants Google Cloud to manage the corpus, retrieval, and reranking configuration instead of building its own pipeline. What should it use?

- **A. RAG Engine on Gemini Enterprise Agent Platform.**
- B. A Cloud SQL table with a full-text index.  
  _Why not:_ Full-text search in a database is keyword-only and leaves the pipeline to the team.
- C. A Memorystore cache of the full documents.  
  _Why not:_ A cache stores data but provides no retrieval or ranking.
- D. A long system prompt with all the document text.  
  _Why not:_ Stuffing documents into the prompt does not scale and is not retrieval.

**Why:** RAG Engine manages RAG corpora and retrieval for agents, including retrieval configuration with top_k and a ranking setup for reranking, so the team does not build the pipeline itself.

Docs: [Reranking for RAG Engine on Gemini Enterprise Agent Platform](https://docs.cloud.google.com/gemini-enterprise-agent-platform/build/rag-engine/retrieval-and-ranking)

## gcp-paa-169 · 3.2b · concept · easy
Which description matches an agent identity in Google Cloud IAM?

- A. A shared service account key that every agent deployed in the project uses.  
  _Why not:_ Shared keys are what agent identities are designed to replace.
- **B. A Google-managed, attested identity that is tied to the agent's lifecycle.**
- C. The personal Google account of the developer who deployed the agent last.  
  _Why not:_ Developer accounts are human identities, not workload identities.
- D. An API key stored in the agent's environment variables at deployment time.  
  _Why not:_ API keys are static secrets, not attested identities.

**Why:** An agent identity is a Google-managed identity for agentic workloads. It is attested and tied to the agent's lifecycle, and each agent is provisioned with one automatically, which is more secure than using service accounts.

Docs: [IAM principals](https://docs.cloud.google.com/iam/docs/principals-overview)

## gcp-paa-170 · 3.2b · scenario · medium
A team deploys an ADK agent to Agent Runtime. It must read one Cloud Storage bucket, and security forbids downloading service account keys. How should the team give the agent access?

- A. Create a service account key, store it in Secret Manager, and load it when the agent starts.  
  _Why not:_ Any downloaded key is the long-lived credential the policy forbids, wherever it is stored.
- B. Run the agent with the deploying developer's credentials, since they already have access.  
  _Why not:_ Personal credentials blur accountability and usually carry far more access than needed.
- **C. Use the agent's Agent Identity and grant that principal read access on the one bucket.**
- D. Make the bucket publicly readable so the agent needs no credentials at all.  
  _Why not:_ A public bucket exposes the data to everyone.

**Why:** Agent Identity provisions a managed identity for agents deployed to Agent Runtime, so the agent can authenticate to Google Cloud services without manual credential management. You grant that principal only the access it needs.

Docs: [Create and deploy an agent with Agent CLI and Agent Identity](https://docs.cloud.google.com/iam/docs/create-and-deploy-agent), [IAM principals](https://docs.cloud.google.com/iam/docs/principals-overview)

## gcp-paa-171 · 3.2b · scenario · hard
An assistant agent must read each user's own documents through a user-scoped MCP server. Actions must be limited to what that user may access, the audit trail must show both the agent and the user, and the agent must never handle the user's raw tokens. Which approach fits?

- A. Store each user's refresh token in the agent's session state and reuse it on every call.  
  _Why not:_ Keeping refresh tokens in state exposes raw credentials to the agent.
- B. Give the agent's own identity read access to every user's documents, then filter results in code.  
  _Why not:_ Broad agent access ignores each user's permissions and relies on code to filter.
- C. Have the agent impersonate a service account that can read all of the users' documents.  
  _Why not:_ Service account impersonation loses the user context and over-grants access.
- **D. Use a delegated identity: the auth manager brokers a consented 3-legged OAuth token for that user.**

**Why:** In the delegation architecture, the Agent Identity auth manager brokers a consented 3LO user token. Calls are governed by both the agent's policies and the user's permissions, audit logs record both identities, and raw user credentials are never exposed to the agent model or code.

Docs: [Identity delegation architecture](https://docs.cloud.google.com/iam/docs/identity-delegation-architecture)

## gcp-paa-172 · 3.2b · scenario · medium
A nightly agent compacts tables in BigQuery on its own schedule. No user starts it. Which identity should its BigQuery calls use, and how is access decided?

- **A. Its own agent identity, with IAM policies evaluated against that agent principal.**
- B. A delegated user identity borrowed from whoever deployed the agent most recently.  
  _Why not:_ There is no user in this flow, and borrowing a deployer's identity breaks accountability.
- C. An anonymous identity, because scheduled jobs do not need any authentication.  
  _Why not:_ Google Cloud APIs require authentication.
- D. The project's default Compute Engine service account, with broad project roles.  
  _Why not:_ Default service accounts often carry broad roles and do not identify the agent.

**Why:** On the autonomous path, the agent calls Google Cloud APIs on its own authority with its agent identity. IAM allow and deny policies, Principal Access Boundary policies, and Context-Aware Access evaluate the request against that agent identity.

Docs: [Identity delegation architecture](https://docs.cloud.google.com/iam/docs/identity-delegation-architecture)

## gcp-paa-173 · 3.2b · scenario · hard
A security team wants to grant one read-only role to every agent deployed in a particular project, including agents created later, without adding each agent one by one. What should they grant the role to?

- A. Each agent's individual principal, updated by a script whenever a new agent is deployed.  
  _Why not:_ Per-agent grants work but need constant upkeep and can miss new agents.
- B. The project's default service account, which all agents in the project share.  
  _Why not:_ Agents have their own identities; a shared service account removes per-agent accountability.
- **C. A principal set covering the agent identities in that project.**
- D. The group of developers who deploy agents into the project.  
  _Why not:_ Granting developers does not give the agents themselves access.

**Why:** Agent identity principals support scopes beyond a single instance, including project-wide and organization-wide principal sets. Granting to a principal set covers every matching agent, including future ones.

Docs: [IAM principals](https://docs.cloud.google.com/iam/docs/principals-overview), [Key concepts](https://docs.cloud.google.com/agent-registry/concepts)

## gcp-paa-174 · 3.2b · concept · medium
What is the role of the Agent Identity auth manager?

- A. It trains the agent's model to recognize which users are allowed to chat with it.  
  _Why not:_ It does not train models.
- B. It replaces IAM by storing every permission inside the agent's code.  
  _Why not:_ IAM still governs access; the auth manager handles credentials.
- **C. It brokers and stores credentials for external tools, for the agent itself or on behalf of a user.**
- D. It encrypts the agent's conversation history at rest.  
  _Why not:_ Encrypting session data is a separate concern, such as CMEK on Sessions.

**Why:** The auth manager is an authentication broker and credential vault. Agents use it to get credentials for external tools and services, acting as themselves or on behalf of a user, with credential configurations stored as auth providers and access audited.

Docs: [Agent Identity Auth Manager for ADK](https://adk.dev/integrations/agent-identity/), [Identity delegation architecture](https://docs.cloud.google.com/iam/docs/identity-delegation-architecture)

## gcp-paa-175 · 3.2b · scenario · medium
An ADK agent calls a third-party CRM API that uses OAuth. The current code keeps the CRM client secret in an environment variable and builds tokens by hand. What should the team move to?

- A. Hard-code the secret in agent.py so that it is versioned together with the agent's code.  
  _Why not:_ Hard-coding a secret leaks it to everyone with source access.
- B. Put the secret into the system instructions so that the model can pass it to the API.  
  _Why not:_ Instructions are model context; secrets there can leak.
- C. Keep the environment variable as it is and rotate the secret once every year.  
  _Why not:_ Yearly rotation still leaves custom token handling and a long-lived secret in the runtime.
- **D. Configure an auth provider in the Agent Identity auth manager and let it handle the OAuth flow.**

**Why:** The auth manager stores credential configurations as auth providers, handles the OAuth flow and token storage, and audits access, which removes the custom credential handling from the agent's code.

Docs: [Agent Identity Auth Manager for ADK](https://adk.dev/integrations/agent-identity/)

## gcp-paa-176 · 3.2b · scenario · hard
Agents running on GKE currently use Workload Identity Federation for GKE. Security worries that a stolen access token could be replayed from outside the Pod. What does Agent Identity for GKE add that addresses this?

- **A. Tokens bound to a per-Pod X.509 certificate that need mTLS and fail outside the original Pod.**
- B. Tokens that never expire, so there is no window in which they are refreshed.  
  _Why not:_ Non-expiring tokens would increase the risk, not reduce it.
- C. Tokens with custom narrow scopes chosen for each API the agent calls.  
  _Why not:_ Bound agent identity tokens use the cloud-platform scope; custom scopes are not offered for them.
- D. Tokens stored in a Kubernetes Secret instead of in the Pod's memory.  
  _Why not:_ Storing tokens in a Secret does not prevent replay of a stolen token.

**Why:** Agent Identity access tokens can be cryptographically bound to per-Pod X.509 certificates. A bound token needs an mTLS connection and does not work outside the original Pod, unlike federated tokens.

Docs: [About Agent Identity for GKE](https://docs.cloud.google.com/kubernetes-engine/security/about-agent-identity)

## gcp-paa-177 · 3.2b · concept · medium
How does Agent Platform protect an agent identity's credentials when the agent calls Google Cloud APIs on its own authority?

- A. It sends a static password with every request.  
  _Why not:_ Static passwords are what managed, attested identities avoid.
- **B. It uses short-lived certificates and certificate-bound tokens enforced with mTLS and DPoP.**
- C. It relies only on the agent's IP address being inside the VPC.  
  _Why not:_ Network location alone is not authentication.
- D. It shares one token across all agents to reduce the number of credentials.  
  _Why not:_ Shared tokens destroy per-agent accountability.

**Why:** Agent identities use an auto-rotated, short-lived X.509 certificate, and on the autonomous path they authenticate with certificate-bound tokens enforced by mTLS and Demonstrating Proof of Possession (DPoP). Context-Aware Access enforces this by default.

Docs: [Identity delegation architecture](https://docs.cloud.google.com/iam/docs/identity-delegation-architecture), [Govern your agents](https://docs.cloud.google.com/gemini-enterprise-agent-platform/govern)

## gcp-paa-178 · 3.2c · scenario · easy
A team enables the Compute Engine API in its governance project and wants its orchestrator agents to discover the Compute Engine MCP server's tools in Agent Registry. What must the team do to register them?

- A. Write and upload a toolspec.json file listing every Compute Engine tool.  
  _Why not:_ Tool specifications are needed only for custom MCP servers that the registry cannot inspect.
- B. Deploy its own copy of the Compute Engine MCP server on Cloud Run.  
  _Why not:_ Google already hosts the remote MCP server; a copy adds work.
- **C. Nothing more; Google Cloud remote MCP servers are registered automatically.**
- D. File a request with Google to add the server to the registry.  
  _Why not:_ No request is needed; registration is automatic.

**Why:** Google and Google Cloud remote MCP servers are registered in Agent Registry automatically. When an API with MCP support is enabled, its MCP server and tools are immediately available for discovery, without uploading tool specifications.

Docs: [Register MCP servers](https://docs.cloud.google.com/agent-registry/register-mcp-servers)

## gcp-paa-179 · 3.2c · scenario · medium
A team registers its own MCP server, hosted at a partner data center, in Agent Registry. The server appears in the registry, but developers cannot see which tools it offers. What was missed?

- A. The server must move to Google Cloud before the registry can list any of its tools.  
  _Why not:_ External and other-cloud servers can be registered manually; they do not have to move.
- **B. The tool specifications, uploaded as a toolspec.json file during registration.**
- C. An A2A Agent Card, which the registry needs before it can list a server's tools.  
  _Why not:_ Agent Cards describe A2A agents, not MCP server tools.
- D. A Memory Bank instance linked to the server to record which tools it exposes.  
  _Why not:_ Memory Bank stores user memories and has nothing to do with tool discovery.

**Why:** For custom external MCP servers, Agent Registry registers the endpoint but does not inspect the server for tools. To make the tools discoverable, you provide the tool specifications as a toolspec.json file during registration.

Docs: [Register MCP servers](https://docs.cloud.google.com/agent-registry/register-mcp-servers)

## gcp-paa-180 · 3.2c · scenario · medium
An analytics agent will use the BigQuery remote MCP server to answer questions from sales data. It must never modify data. Which configuration fits best?

- **A. Use execute_sql_readonly and grant MCP Tool User, BigQuery Job User, and BigQuery Data Viewer.**
- B. Use execute_sql and grant BigQuery Admin so that no query ever fails for permissions.  
  _Why not:_ BigQuery Admin is far broader than needed and allows changes.
- C. Use execute_sql and add an instruction that the agent should only run SELECT queries.  
  _Why not:_ An instruction is not enforcement; execute_sql can still change data.
- D. Copy the sales data to Cloud Storage and let the agent read the files instead.  
  _Why not:_ Copying data out adds staleness and work without improving safety.

**Why:** execute_sql_readonly allows only read-only operations; DML, DDL, and Python UDFs are not supported, and the docs recommend preferring it. The documented roles are MCP Tool User for tool calls, BigQuery Job User to run jobs, and BigQuery Data Viewer to read data.

Docs: [Use the BigQuery MCP server](https://docs.cloud.google.com/bigquery/docs/use-bigquery-mcp)

## gcp-paa-181 · 3.2c · scenario · hard
An agent uses the BigQuery MCP server's execute_sql_readonly tool. A request to list all 2 million transactions from last year returns only part of the data, and some long scans are canceled. What should the design change?

- A. Retry the same query several times until the full result set eventually comes back.  
  _Why not:_ Retrying hits the same limits every time.
- **B. Have the agent aggregate in SQL and return summaries, and use another path for bulk exports.**
- C. Switch to execute_sql, which has no row or time limits on the results it returns.  
  _Why not:_ execute_sql has the same time and row limits.
- D. Ask users to wait longer, because the tool eventually returns every single row.  
  _Why not:_ Waiting does not help; the limits are enforced.

**Why:** The BigQuery MCP query tools cancel queries after three minutes by default and cap results at 3,000 rows. Agents should push aggregation into SQL and return summaries; large extracts need a different path.

Docs: [Use the BigQuery MCP server](https://docs.cloud.google.com/bigquery/docs/use-bigquery-mcp)

## gcp-paa-182 · 3.2c · concept · easy
How does a remote MCP server, such as those Google Cloud provides, differ from a local MCP server?

- A. A remote server runs only on the developer's laptop and uses no authentication at all.  
  _Why not:_ That describes neither type correctly; remote servers are hosted, and Google Cloud's use IAM.
- B. A remote server can expose only data resources to agents and never any callable tools.  
  _Why not:_ Remote servers expose tools; BigQuery's server, for example, runs SQL.
- C. A remote server needs the agent and server to be written in the same programming language.  
  _Why not:_ MCP is language-neutral; client and server can be in any language.
- **D. A remote server is hosted by the service behind an HTTP endpoint; a local one typically uses stdio.**

**Why:** Local MCP servers usually run on your machine and communicate over standard input and output (stdio). Remote MCP servers run on the service's infrastructure and offer an HTTP endpoint.

Docs: [Configure MCP in an AI application](https://docs.cloud.google.com/mcp/configure-mcp-ai-application)

## gcp-paa-183 · 3.2c · scenario · medium
An ADK agent connects to a file-system MCP server with McpToolset. The server offers read, write, move, and delete tools, but the agent should only list directories and read files. What should the developer configure?

- A. Nothing; the model will choose the safe tools by itself.  
  _Why not:_ Relying on the model to avoid tools is not a control.
- B. A description on the agent saying it is read-only.  
  _Why not:_ A description guides routing; it does not remove tools.
- C. A second MCP server that wraps the first one's tools.  
  _Why not:_ An extra wrapper server adds work that tool_filter already covers.
- **D. A tool_filter on McpToolset that lists only the two read tools.**

**Why:** The ADK guidance is to always supply tool_filter in McpToolset to expose only the necessary actions to the model. Listing just the directory-listing and file-reading tools enforces least privilege.

Docs: [Model Context Protocol tools](https://adk.dev/tools-custom/mcp-tools/)

## gcp-paa-184 · 3.2c · scenario · medium
A developer wants to find out whether any team has already built an agent or MCP tool that can "issue partial refunds for damaged goods", but does not know any names. How should they search Agent Registry?

- **A. Use semantic search, which matches intent against descriptions, tool schemas, and skill instructions.**
- B. Use prefix search, which matches the first letters of every component's identifier.  
  _Why not:_ Prefix search needs a known name, which the developer does not have.
- C. Search the list of registered endpoints, which describes every agent's capabilities.  
  _Why not:_ Endpoints cannot be found with search queries; they are listed and filtered by metadata.
- D. Read every registered agent's source code to see which ones handle refunds.  
  _Why not:_ The registry exists so developers do not have to read code to find capabilities.

**Why:** Agent Registry supports keyword, prefix, and semantic search. Semantic search finds conceptually related capabilities based on intent across descriptions, tool schemas, and skill instructions.

Docs: [Search for agents, tools, and skills](https://docs.cloud.google.com/agent-registry/search-agents-and-tools)

## gcp-paa-185 · 3.2c · scenario · hard
An administrator queries the automatically registered Compute Engine MCP server in Agent Registry with --location=us-central1 and gets NOT_FOUND, although the server is in use. What explains this?

- A. The server has been unregistered, because no agent has called it in the past week.  
  _Why not:_ Registration does not lapse with inactivity.
- **B. Automatically registered Google Cloud MCP servers exist only in the global location.**
- C. The administrator needs the MCP Tool User role before the registry shows any servers.  
  _Why not:_ A missing permission would return a permission error, not NOT_FOUND for a region.
- D. Regional queries require the server to be re-imported from a toolspec.json file first.  
  _Why not:_ Automatically registered servers do not use toolspec.json.

**Why:** When Agent Registry automatically registers a Google Cloud remote MCP server, it creates the resource only in the global location and lists regional URLs in its interfaces. Queries and IAP policies must use global; for regional data residency, register manually in the region.

Docs: [Register MCP servers](https://docs.cloud.google.com/agent-registry/register-mcp-servers)

## gcp-paa-186 · 3.2c · scenario · medium
An ADK orchestrator hard-codes the URLs of six MCP servers and two remote agents. When teams move or re-version them, the orchestrator breaks. What should the developer use instead?

- A. A configuration file of URLs that operators update by hand after every change.  
  _Why not:_ A hand-edited file has the same drift problem as hard-coding.
- B. A DNS alias for each server, edited whenever a team moves or re-versions one.  
  _Why not:_ DNS aliases still need manual upkeep and carry no governance.
- **C. The ADK Agent Registry client to look up agent and MCP server endpoints at runtime.**
- D. A rule in the orchestrator's instructions listing the latest URLs for each target.  
  _Why not:_ Instructions cannot reliably supply connection details.

**Why:** The ADK Agent Registry client discovers and looks up agents and MCP servers cataloged in Agent Registry, so endpoints can be resolved at runtime, using governed, registered components.

Docs: [Google Cloud Agent Registry](https://adk.dev/integrations/agent-registry/), [Agent Registry](https://docs.cloud.google.com/gemini-enterprise-agent-platform/govern/agent-registry)

## gcp-paa-187 · 3.3a · concept · easy
Which statement best describes how MCP and A2A divide responsibilities in an agentic system?

- A. MCP replaces A2A in new systems, so the two should not be combined.  
  _Why not:_ They are complementary and are commonly used together.
- B. MCP is for user interfaces, while A2A is for storing memory across sessions.  
  _Why not:_ Neither protocol is a user-interface or memory standard.
- C. Both protocols do the same job and differ only in their data format.  
  _Why not:_ They solve different problems: tool access versus agent collaboration.
- **D. MCP connects agents to tools and data; A2A lets independent agents communicate with each other.**

**Why:** MCP defines how tools, data resources, and prompts are exposed by servers and used by clients such as agents. A2A is the standard for agents to communicate with other agents, often across services and teams.

Docs: [Model Context Protocol tools](https://adk.dev/tools-custom/mcp-tools/), [Introduction to A2A](https://adk.dev/a2a/intro/)

## gcp-paa-188 · 3.3a · scenario · medium
A Python ADK customer-service agent needs pricing quotes from a pricing agent that another team maintains as a separate Java service. Which integration fits?

- **A. Call the pricing agent over A2A, because it is a separate service from another team.**
- B. Copy the pricing agent's code into the Python app and run it as a local sub-agent.  
  _Why not:_ Copying code creates a fork that drifts from the pricing team's version.
- C. Share one database table that both agents read and write to exchange messages.  
  _Why not:_ A shared table is an improvised protocol with no formal contract.
- D. Ask the pricing team to rewrite their agent in Python so it can be a sub-agent.  
  _Why not:_ A rewrite is costly and unnecessary when A2A bridges languages.

**Why:** ADK recommends A2A when the other agent is a separate, standalone service, is maintained by a different team, or uses a different language or framework. Local sub-agents are for agents in the same process.

Docs: [Introduction to A2A](https://adk.dev/a2a/intro/)

## gcp-paa-189 · 3.3a · concept · medium
In ADK, which component lets a root agent use a remote agent that is exposed over A2A as if it were a local agent?

- A. McpToolset  
  _Why not:_ McpToolset connects to MCP servers, not A2A agents.
- **B. RemoteA2aAgent**
- C. InMemorySessionService  
  _Why not:_ InMemorySessionService stores sessions in memory.
- D. VertexAiMemoryBankService  
  _Why not:_ VertexAiMemoryBankService connects to Memory Bank.

**Why:** When consuming a remote agent, ADK uses RemoteA2aAgent, a client-side proxy that handles communication with the remote agent over A2A.

Docs: [Introduction to A2A](https://adk.dev/a2a/intro/)

## gcp-paa-190 · 3.3a · scenario · medium
An orchestrator agent must decide, at runtime, whether a remote travel agent can rebook flights and how to call it. Where does A2A expect that information to be described?

- A. In the remote agent's system instructions, which the orchestrator reads directly.  
  _Why not:_ System instructions are private to the agent and are not a published contract.
- B. In a shared spreadsheet that each team maintains by hand for the others.  
  _Why not:_ A spreadsheet is not machine-readable at runtime and drifts.
- **C. In the A2A skills listed in the remote agent's Agent Card.**
- D. In the remote agent's Memory Bank, which is queried before each call.  
  _Why not:_ Memory Bank stores user memories, not capability descriptions.

**Why:** An A2A skill is a capability description listed in an agent's Agent Card. It describes the tasks the agent can perform and its interfaces so other agents know when and how to delegate work to it.

Docs: [Key concepts](https://docs.cloud.google.com/agent-registry/concepts)

## gcp-paa-191 · 3.3a · scenario · hard
A team built a contract-review agent with ADK. Teams using other frameworks and languages want to call it under a formal contract, and the platform group wants it discoverable and governed. What should the team do?

- A. Publish the agent's Python package so that each team imports it into its own code.  
  _Why not:_ A Python package only helps Python callers and spreads copies.
- B. Give each team read access to the agent's session store so they can see results.  
  _Why not:_ Session data is not an interface, and sharing it is a privacy risk.
- C. Wrap the agent in a single REST endpoint with no published schema or registration.  
  _Why not:_ An undocumented endpoint gives no formal contract or discovery.
- **D. Expose the agent through an A2A server and register it in Agent Registry.**

**Why:** Exposing the agent as an A2A service gives a standard, formal contract that works across languages and frameworks. Registering it in Agent Registry makes it discoverable and brings it under central governance.

Docs: [Introduction to A2A](https://adk.dev/a2a/intro/), [Agent Registry](https://docs.cloud.google.com/gemini-enterprise-agent-platform/govern/agent-registry)

## gcp-paa-192 · 3.3a · scenario · medium
Two capabilities must be added to an orchestrator: a deterministic lookup that returns a shipment's status by ID, and a returns specialist that plans multi-step resolutions on its own. Which design fits?

- **A. Expose the status lookup as an MCP tool and the returns specialist as an A2A agent.**
- B. Expose both as A2A agents, because every capability should be an agent.  
  _Why not:_ Making a simple lookup an agent adds latency and nondeterminism for no gain.
- C. Expose both as MCP tools and put the returns planning logic in the orchestrator.  
  _Why not:_ Moving the specialist's planning into the orchestrator loses the separation of responsibilities.
- D. Build both into the orchestrator's instructions so it needs no integrations.  
  _Why not:_ Instructions cannot call systems; the capabilities still need integrations.

**Why:** A deterministic function with a defined input and output fits an MCP tool. An autonomous specialist that plans and reasons is an agent, and A2A is the protocol for agent-to-agent collaboration.

Docs: [Model Context Protocol tools](https://adk.dev/tools-custom/mcp-tools/), [Introduction to A2A](https://adk.dev/a2a/intro/)

## gcp-paa-193 · 3.3a · scenario · medium
A contact-center agent built in CX Agent Studio must hand complex billing disputes to a billing agent that another team built with ADK and exposes over A2A. What is the most direct integration in CX Agent Studio?

- A. Rebuild the billing agent inside CX Agent Studio as another sub-agent.  
  _Why not:_ Rebuilding duplicates another team's work and splits ownership.
- **B. Add an A2A Protocol tool that connects the CX agent to the external billing agent.**
- C. Export the conversation to a file that the billing team processes in batches.  
  _Why not:_ Batch file exchange cannot support a live handoff.
- D. Use a data store tool that indexes the billing agent's documentation.  
  _Why not:_ A data store tool answers from documents; it does not delegate to an agent.

**Why:** CX Agent Studio offers an A2A Protocol tool (Preview) that connects your agent to external agents using the A2A messaging standard.

Docs: [Tools](https://docs.cloud.google.com/gemini-enterprise-cx/cx-agent-studio/tool)

## gcp-paa-194 · 3.3a · scenario · hard
An ADK agent creates its McpToolset in an async startup function. It works with the local runner, but after deployment to production its MCP tools are missing. What does the ADK MCP guidance say?

- A. MCP tools are not supported in deployed agents and must be rewritten as function tools.  
  _Why not:_ MCP tools are supported in deployed agents when defined correctly.
- B. The MCP server must be moved into the same container as the agent before deployment.  
  _Why not:_ Remote MCP servers do not need to share a container with the agent.
- **C. Agents deployed to production must define McpToolset synchronously in agent.py.**
- D. The agent needs a tool_filter, without which deployed agents load no MCP tools.  
  _Why not:_ tool_filter limits which tools are exposed; it is not needed for tools to load.

**Why:** The ADK MCP documentation states that agents deployed to production must define McpToolset synchronously in agent.py. Dynamic asynchronous initialization is supported only for local debugging or custom standalone runners.

Docs: [Model Context Protocol tools](https://adk.dev/tools-custom/mcp-tools/)

## gcp-paa-195 · 3.3a · scenario · medium
The platform team must record, in a governed way, that the order orchestrator is allowed to call the inventory MCP server using credentials from a specific auth provider. Which Agent Registry concept represents this?

- A. An A2A skill added to the Agent Card of the inventory MCP server by its team.  
  _Why not:_ A2A skills describe an agent's capabilities; MCP servers do not have Agent Cards.
- B. A management boundary that spans the orchestrator's project and its neighbors.  
  _Why not:_ A management boundary groups projects for discovery; it does not authorize a specific connection.
- C. A data resource that the inventory MCP server exposes to connected agents.  
  _Why not:_ A data resource is data an MCP server exposes, not a permission to call it.
- **D. A binding from the orchestrator to the MCP server, associated with the auth provider.**

**Why:** A binding is a directed connection between a source agent and a target resource, such as an MCP server. Bindings set explicit delegation pathways and associate an agent with an auth provider for delegated permissions.

Docs: [Key concepts](https://docs.cloud.google.com/agent-registry/concepts)

## gcp-paa-196 · 3.3b · scenario · medium
A help-desk app has a coordinator agent and two specialists, Billing and Support. Users write free-form messages, and the coordinator should hand each one to the right specialist. What does the ADK coordinator pattern rely on?

- **A. Clear descriptions on the specialists, so the coordinator's model can transfer to the right one.**
- B. A fixed sequence that sends every message to Billing first and then to Support.  
  _Why not:_ A fixed order wastes a step on every message and cannot route by meaning.
- C. A parallel run of both specialists on every message, keeping the longer reply.  
  _Why not:_ Running both doubles the cost and picks answers by length, not by fit.
- D. A regular expression in the coordinator that matches billing keywords only.  
  _Why not:_ Keyword rules are brittle against free-form text.

**Why:** In the coordinator pattern, a central LlmAgent uses LLM-driven delegation (transfer_to_agent) to route requests. This depends on clear descriptions on the sub-agents and appropriate instructions on the coordinator.

Docs: [Workflow patterns](https://adk.dev/workflows/patterns/)

## gcp-paa-197 · 3.3b · scenario · medium
A research agent must call a web-search specialist and a summarizer, get their results back, and combine them into its own answer. It should stay in control of the conversation throughout. Which ADK mechanism fits?

- A. transfer_to_agent, so each specialist takes over the conversation in turn.  
  _Why not:_ Transfer passes control of the conversation, which the requirement rules out.
- **B. Wrap each specialist with AgentTool, so the parent invokes it and receives its result.**
- C. A separate deployment for each specialist, with the user switching between them.  
  _Why not:_ Asking users to switch agents pushes orchestration onto them.
- D. Shared temp: state, without any calls between the agents.  
  _Why not:_ State can carry data, but something still has to invoke the specialists.

**Why:** Explicit invocation with AgentTool lets a parent call a sub-agent like a tool and receive its result, so the parent keeps control and combines the outputs. Transfer hands the conversation to the other agent instead.

Docs: [Workflow patterns](https://adk.dev/workflows/patterns/)

## gcp-paa-198 · 3.3b · scenario · hard
A new ADK Python project needs a flight-upgrade process: check eligibility in code, branch on the result, ask a person for approval, call a booking tool, and retry on failure. The process must be predictable. Which approach does current ADK guidance favor?

- A. SequentialAgent and LoopAgent template workflows, which are the current recommended classes.  
  _Why not:_ Those template workflow agents are deprecated in ADK Python and scheduled for removal.
- B. A single LlmAgent with a long prompt that describes every step in order.  
  _Why not:_ One long prompt makes branching, retries, and approval unpredictable.
- **C. A graph-based workflow of nodes and edges that combines code, tools, human input, and LLM steps.**
- D. A coordinator that transfers to a new sub-agent for each step of the process.  
  _Why not:_ LLM-driven transfer makes each step depend on model routing, which reduces predictability.

**Why:** ADK graph-based workflows define logic as nodes and edges with explicit routing, branching, and human input, combining deterministic code and tools with AI reasoning. In ADK Python, the template workflow agents are deprecated in favor of graph-based workflows.

Docs: [Graph-based agent workflows](https://adk.dev/graphs/), [Workflow patterns](https://adk.dev/workflows/patterns/)

## gcp-paa-199 · 3.3b · scenario · medium
A marketing agent drafts copy, a reviewer agent critiques it against brand rules, and the draft is revised until the reviewer approves or a maximum number of rounds is reached. Which pattern is this?

- A. Parallel fan-out and gather.  
  _Why not:_ Fan-out runs independent tasks at once; here each round depends on the previous one.
- B. Coordinator routing with transfer.  
  _Why not:_ Coordinator routing picks one specialist per request; it does not iterate.
- C. A single-pass sequential pipeline.  
  _Why not:_ A single pass cannot repeat until approval.
- **D. Iterative refinement in a loop.**

**Why:** A generate, critique, and revise cycle that repeats until a condition is met, with a cap on the number of rounds, is iterative refinement implemented as a loop.

Docs: [Workflow patterns](https://adk.dev/workflows/patterns/)

## gcp-paa-200 · 3.3b · concept · medium
Which advantage of ADK graph-based workflows helps cut cost and latency in multi-step agent processes?

- **A. They can run chains of functions and tools without invoking a generative AI model.**
- B. They remove the need for any session service anywhere in the application.  
  _Why not:_ Workflows still use sessions and state.
- C. They let one single model call replace all of the tools in the workflow.  
  _Why not:_ Graphs combine model steps with tools; they do not replace tools with one call.
- D. They make every step in the workflow run in parallel by default.  
  _Why not:_ Edges define the order; steps are not parallel by default.

**Why:** Graph-based workflows can call tools and your own code without invoking a generative AI model, so deterministic steps avoid model cost and latency while AI is used only where reasoning is needed.

Docs: [Graph-based agent workflows](https://adk.dev/graphs/)

## gcp-paa-201 · 3.3b · scenario · hard
An orchestration must recursively break a research question into subquestions, decide at each level how many to spawn, and loop until confidence is high enough. A static graph is becoming unwieldy. Which ADK approach is designed for this?

- A. A larger static graph with a node for every possible depth of the recursion.  
  _Why not:_ Enumerating every depth as nodes is the unwieldy approach being replaced.
- **B. A dynamic workflow that orchestrates agents in code with loops, conditionals, and recursion.**
- C. A single LlmAgent with a higher maximum output length for its responses.  
  _Why not:_ Output length does not provide structured recursion.
- D. A Workflow Builder workflow built in the Gemini Enterprise web application.  
  _Why not:_ Workflow Builder is a low-code tool for business workflows, not code-level recursive orchestration.

**Why:** ADK dynamic workflows let you orchestrate in your own code with loops, conditionals, and recursion. They are the documented alternative when control flow is too complex or iterative for a graph.

Docs: [Dynamic workflows](https://adk.dev/graphs/dynamic/), [Graph-based agent workflows](https://adk.dev/graphs/)

## gcp-paa-202 · 3.3b · scenario · hard
An orchestrator on Agent Runtime, governed by Agent Gateway, tries to hand work to a newly registered remote fraud-check agent. The call is blocked although the fraud agent is up and registered. What is the most likely missing piece?

- A. The fraud agent needs a Memory Bank instance before it can accept calls.  
  _Why not:_ Memory Bank is unrelated to whether a call is allowed.
- B. The orchestrator must be redeployed to Cloud Run before it can call other agents.  
  _Why not:_ The runtime is not the issue; the missing grant is.
- **C. An explicit IAM policy granting the orchestrator's identity access to the registered fraud agent.**
- D. A longer timeout on the orchestrator's model so the handoff has time to finish.  
  _Why not:_ A timeout does not cause a policy block.

**Why:** In Agent Platform governance, IAM policies link an agent's identity to approved agents, tools, and endpoints in Agent Registry, and connections are blocked by default unless an explicit policy grants access. Egress to registered resources is granted with roles such as IAP Egressor.

Docs: [Govern your agents](https://docs.cloud.google.com/gemini-enterprise-agent-platform/govern), [Agent Registry](https://docs.cloud.google.com/gemini-enterprise-agent-platform/govern/agent-registry)

## gcp-paa-203 · 3.3b · scenario · medium
Partway through an ADK graph workflow, a person must enter an approval code before the next node runs. The team wants this step to be predictable and not depend on a model. What should they add?

- A. A prompt asking the model to collect the code if it thinks one is needed.  
  _Why not:_ Leaving it to the model makes the approval step optional and unpredictable.
- B. A parallel branch that guesses the code while the workflow keeps running.  
  _Why not:_ Guessing an approval code defeats the approval.
- C. A callback that fills in a default code when none is supplied by a person.  
  _Why not:_ A default code bypasses the human approval entirely.
- **D. A human input node, using RequestInput, that pauses for the person's response.**

**Why:** Graph-based workflows can include human-in-the-loop nodes, implemented with RequestInput, that collect input from a person. These nodes do not require an AI model, which makes the step predictable.

Docs: [Human input](https://adk.dev/graphs/human-input/)

## gcp-paa-204 · 3.3b · scenario · easy
An invoice pipeline always runs the same three steps in the same order: extract fields, validate them, then store the record. Which orchestration approach fits?

- **A. A deterministic sequence of steps, such as a graph with fixed edges.**
- B. An LLM coordinator that decides which step to run each time.  
  _Why not:_ LLM routing adds cost and unpredictability where the order never changes.
- C. Parallel execution of all three steps at once.  
  _Why not:_ Validation and storage depend on extraction, so they cannot run in parallel.
- D. A loop that repeats extraction until the model stops.  
  _Why not:_ Repeating extraction does not perform validation and storage.

**Why:** When steps always run in a fixed order, a deterministic flow is predictable and avoids spending a model call on routing. ADK graph workflows express fixed ordering with explicit edges.

Docs: [Graph-based agent workflows](https://adk.dev/graphs/)

## gcp-paa-205 · 4.1a · scenario · easy
A team's first eval set for a banking agent contains forty polite, well-formed balance questions, and the agent passes every one. In production it struggles. What is the biggest gap in the test set?

- A. It needs to be rerun more often so the scores become more stable.  
  _Why not:_ Rerunning the same narrow cases does not uncover new failure modes.
- **B. It lacks edge cases such as ambiguous, out-of-scope, and adversarial requests.**
- C. It should use a larger model as the agent during evaluation runs.  
  _Why not:_ Changing the model under test does not fix what the test set fails to cover.
- D. It should drop the expected answers so the judge is not biased.  
  _Why not:_ Removing expected answers weakens the evaluation rather than broadening it.

**Why:** A useful test set covers the critical tasks plus edge cases: ambiguous inputs, out-of-scope requests, and attempts to misuse the agent. Only testing the happy path hides the failures users actually hit.

Docs: [Why evaluate agents](https://adk.dev/evaluate/), [Evaluation guide](https://google.github.io/agents-cli/guide/evaluation/)

## gcp-paa-206 · 4.1a · concept · easy
In agent evaluation, what is a golden dataset?

- A. A log of every production conversation, stored without review.  
  _Why not:_ Raw logs are unreviewed and carry no agreed-correct reference.
- B. A list of the most expensive prompts, kept to test cost limits.  
  _Why not:_ Cost limits are a different concern from correctness references.
- **C. A curated set of inputs with agreed reference answers or expected tool calls.**
- D. The training data that was used to build the underlying model.  
  _Why not:_ Model training data is unrelated to evaluating your agent's behavior.

**Why:** A golden dataset is a curated set of eval cases with known-good references, such as expected final responses and expected tool-call trajectories, against which the agent's behavior is compared.

Docs: [Why evaluate agents](https://adk.dev/evaluate/)

## gcp-paa-207 · 4.1a · scenario · easy
A customer reports that an agent gave a wrong refund amount for a specific request. After the team fixes it, they want to make sure that the bug never returns unnoticed. What should they do with the failing prompt?

- **A. Save it as an eval case in the dataset so every future eval run checks it.**
- B. Add it to the agent's instructions as an example of what not to do.  
  _Why not:_ Putting the case in instructions does not test it and may bias the model.
- C. Delete it from the logs so that it does not skew production metrics.  
  _Why not:_ Deleting evidence removes the chance to prevent a repeat.
- D. Email it to the team as a reminder to test it by hand before releases.  
  _Why not:_ Manual reminders are easy to skip; an eval case runs automatically.

**Why:** The documented debugging loop is to reproduce the failure, save it as an eval case, grade it, read the trace, then rerun and compare. Once in the dataset, the case runs on every evaluation.

Docs: [Debug a failing agent](https://google.github.io/agents-cli/guide/debugging/)

## gcp-paa-208 · 4.1a · scenario · medium
A booking agent needs a date and a party size, but it may ask for them together or one at a time. A fixed script of user turns keeps breaking because the agent's questions vary. How should the team test multi-turn conversations?

- A. Write a separate fixed script for every possible order of the agent's questions.  
  _Why not:_ Enumerating every order does not scale and still breaks on new phrasings.
- B. Test only single-turn prompts that include both values at once.  
  _Why not:_ Single-turn prompts skip the multi-turn behavior that needs testing.
- C. Disable the agent's ability to ask follow-up questions during evaluation.  
  _Why not:_ Changing the agent for testing means you no longer test the real agent.
- **D. Use user simulation with a conversation scenario: a starting prompt, a plan, and a persona.**

**Why:** ADK user simulation generates user turns dynamically with a model, guided by a ConversationScenario: a starting prompt, a conversation plan describing the user's goals, and an optional persona. This handles agents whose questions vary.

Docs: [User simulation](https://adk.dev/evaluate/user-sim/)

## gcp-paa-209 · 4.1a · concept · medium
ADK supports test files (*.test.json) and evalset files. How does the documentation position them?

- A. Test files are meant for production monitoring, while evalsets are meant for unit tests.  
  _Why not:_ This misstates the roles; neither format is specifically for production monitoring.
- **B. Test files are unit-style checks during development; evalsets hold many sessions for larger runs.**
- C. Test files require an LLM judge, while evalsets can only use exact-match scoring.  
  _Why not:_ Metric choice is separate from the file format.
- D. They are identical formats, and the two names can be used interchangeably.  
  _Why not:_ They have different purposes and structure.

**Why:** Test files each represent a simple session and work like unit tests during active development. Evalsets contain multiple evals, each a distinct session, and suit larger and more complex evaluations.

Docs: [Why evaluate agents](https://adk.dev/evaluate/)

## gcp-paa-210 · 4.1a · scenario · hard
A team wants eval cases showing how its agent behaves when the payments API returns HTTP 503 errors or responds slowly. Tests must not touch the real payments backend, and the agent's code must not change. What should they use?

- A. Point the agent at production and wait for real outages to occur during the eval runs.  
  _Why not:_ Waiting for outages is unreliable and touches production.
- B. Add if-statements to the agent's tools that fake errors when an environment variable is set.  
  _Why not:_ Test-only branches change the agent's code, which the requirement forbids.
- **C. Environment simulation, which intercepts the tool calls and injects mocked responses and errors.**
- D. Remove the payments tool from the agent during evaluation so that it can never fail.  
  _Why not:_ Removing the tool means you no longer test how the agent handles its failures.

**Why:** Environment simulation intercepts tool calls during evaluation and replaces them with controlled responses, including simulated errors such as 503s or latency spikes. It hooks in through callbacks or plugins, so the agent code does not change.

Docs: [Environment simulation](https://adk.dev/evaluate/environment_simulation/), [Agent evaluation](https://docs.cloud.google.com/gemini-enterprise-agent-platform/optimize/evaluation/agent-evaluation)

## gcp-paa-211 · 4.1a · scenario · medium
A team is launching a brand-new agent and has no historical conversations to build a test set from. They want to start evaluating right away. What capability helps?

- A. Wait until the agent has served real users for several months before evaluating.  
  _Why not:_ Waiting for production data delays catching problems until after launch.
- B. Copy test sets from another company's public benchmark for a similar domain.  
  _Why not:_ Another company's benchmark will not match this agent's tasks and tools.
- C. Evaluate only the final responses, because trajectories need historical data.  
  _Why not:_ Trajectory evaluation does not depend on historical data.
- **D. Generate synthetic scenarios from the agent's instructions and tool definitions.**

**Why:** Agent evaluation can generate diverse, multi-turn synthetic test scenarios from an agent's instructions and tool definitions, so testing can start without hand-written cases.

Docs: [Agent evaluation](https://docs.cloud.google.com/gemini-enterprise-agent-platform/optimize/evaluation/agent-evaluation)

## gcp-paa-212 · 4.1a · concept · easy
Which elements can an ADK eval turn specify, in addition to the user's query?

- **A. Expected tool trajectory, intermediate responses, and the final response.**
- B. The model's temperature and the GPU type to run the evaluation on.  
  _Why not:_ Sampling settings and hardware are not part of an eval turn.
- C. The user's password and payment details for test transactions.  
  _Why not:_ Credentials do not belong in eval cases.
- D. The deployment region and the service account for the agent.  
  _Why not:_ Deployment settings are not part of an eval turn.

**Why:** Each ADK eval turn includes the user content and can include the expected tool-use trajectory, expected intermediate agent responses, and the expected final response.

Docs: [Why evaluate agents](https://adk.dev/evaluate/)

## gcp-paa-213 · 4.1a · scenario · easy
A team plans to write 300 eval cases before running evaluation even once. What does the Agents CLI evaluation guide recommend instead?

- A. Write all 300 cases first, so that the first run gives a complete picture.  
  _Why not:_ A large untested set delays feedback, and many cases may need rewriting after the first run.
- **B. Start with one or two core cases, iterate until they pass, then add edge cases.**
- C. Skip writing cases and rely on the default metrics against random prompts.  
  _Why not:_ Random prompts do not test the behavior that matters most.
- D. Run evaluation only once, just before the production release.  
  _Why not:_ A single run before release finds problems too late.

**Why:** The guide's loop is to write one or two core cases, run, fix, and rerun, then add edge cases and new scenarios once the core cases pass. It expects several cycles before the agent passes consistently.

Docs: [Evaluation guide](https://google.github.io/agents-cli/guide/evaluation/)

## gcp-paa-214 · 4.1b · scenario · easy
A team wants every pull request that changes an agent's prompt or tools to be blocked if tool-use quality drops below an agreed threshold. Where should the evaluation run?

- A. Only against the production agent, once a month, by the operations team.  
  _Why not:_ Monthly checks on production catch regressions far too late.
- B. Only on a developer's laptop, whenever someone remembers to run it.  
  _Why not:_ Manual local runs are skipped easily and are not enforced.
- **C. In the CI pipeline on every pull request, failing the check below a threshold.**
- D. Only after release, once users start reporting problems to support.  
  _Why not:_ Waiting for user reports is the failure mode continuous evaluation prevents.

**Why:** Continuous evaluation runs the eval suite automatically on every change, such as in the CI pipeline on each pull request, and fails the check when scores fall below the success criteria.

Docs: [CI/CD and production](https://google.github.io/agents-cli/guide/cicd/), [Evaluation guide](https://google.github.io/agents-cli/guide/evaluation/)

## gcp-paa-215 · 4.1b · concept · medium
ADK's tool_trajectory_avg_score supports EXACT, IN_ORDER, and ANY_ORDER matching. Which one requires the expected calls to appear in the same order but allows other tool calls in between?

- A. EXACT  
  _Why not:_ EXACT fails on any extra, missing, or reordered call.
- B. ANY_ORDER  
  _Why not:_ ANY_ORDER does not enforce order.
- C. Reference-free matching  
  _Why not:_ This criterion is reference-based; there is no reference-free match type.
- **D. IN_ORDER**

**Why:** IN_ORDER requires every expected tool call to appear in the actual list in the same order while allowing other calls in between. EXACT allows no extra or missing calls, and ANY_ORDER ignores order.

Docs: [Evaluation criteria](https://adk.dev/evaluate/criteria/)

## gcp-paa-216 · 4.1b · scenario · hard
A payments agent must call verify_identity, then check_limits, then submit_payment, with no other calls and in that exact order, because any deviation risks an incorrect payment. Which trajectory match type should the eval use?

- **A. EXACT, so any extra, missing, or reordered call fails.**
- B. IN_ORDER, so other calls may appear between the three.  
  _Why not:_ IN_ORDER allows extra calls, which the requirement forbids.
- C. ANY_ORDER, so the three calls may occur in any order.  
  _Why not:_ ANY_ORDER ignores order, which is critical here.
- D. None; judge only the final response text instead.  
  _Why not:_ A correct-looking final message can hide a wrong or unsafe sequence of calls.

**Why:** EXACT enforces a specific tool execution path and treats any deviation in name, arguments, or order as a failure, which suits high-precision workflows.

Docs: [Evaluation criteria](https://adk.dev/evaluate/criteria/)

## gcp-paa-217 · 4.1b · scenario · hard
A research agent must always call search_catalog and check_inventory for a product question, but it may issue several searches in varying order and sometimes calls other helper tools. Which trajectory match type avoids false failures?

- A. EXACT, which requires a perfect match of every call made.  
  _Why not:_ EXACT would fail on the extra and reordered calls.
- B. IN_ORDER, which requires the two calls in a fixed order.  
  _Why not:_ IN_ORDER would fail whenever the order changes, which is acceptable here.
- **C. ANY_ORDER, which requires both calls in any order and allows extras.**
- D. No trajectory metric; tool calls cannot be evaluated.  
  _Why not:_ Tool trajectories can be evaluated; ADK provides metrics for them.

**Why:** ANY_ORDER requires all expected calls to be present in any order and allows other calls in between, which fits agents that issue several related calls in a varying sequence.

Docs: [Evaluation criteria](https://adk.dev/evaluate/criteria/)

## gcp-paa-218 · 4.1b · scenario · easy
After changing a tool description, a developer reran evaluations and wants a side-by-side view of how each metric moved compared with the previous run. Which Agents CLI command fits?

- A. agents-cli eval analyze --eval-result <after>.json  
  _Why not:_ eval analyze clusters the failures in one result file; it does not compare two runs.
- **B. agents-cli eval compare <before>.json <after>.json**
- C. agents-cli eval run --dataset <dataset>.json  
  _Why not:_ eval run executes another evaluation; it does not compare runs.
- D. agents-cli eval metric list  
  _Why not:_ metric list shows the available metrics; it does not compare runs.

**Why:** The evaluation loop is to rerun agents-cli eval run and then check the change with agents-cli eval compare, passing the earlier and later result files.

Docs: [Evaluation guide](https://google.github.io/agents-cli/guide/evaluation/)

## gcp-paa-219 · 4.1b · scenario · medium
A team added a new metric and wants to grade last week's saved traces with it, without running the agent again and incurring model costs. What does Agents CLI support?

- A. Rerun agents-cli eval run, which always regenerates the traces.  
  _Why not:_ eval run executes the agent again, which is what the team wants to avoid.
- B. Delete the old traces and start over with the new metric.  
  _Why not:_ Deleting traces throws away the data to be graded.
- C. Copy the traces into the agent's instructions for it to grade itself.  
  _Why not:_ Self-grading through instructions is not an evaluation method.
- **D. Run agents-cli eval grade on the saved traces with the new metric.**

**Why:** Evaluation can be split: eval generate produces traces, and eval grade grades existing traces, so you can re-grade without re-running the agent.

Docs: [Evaluation guide](https://google.github.io/agents-cli/guide/evaluation/)

## gcp-paa-220 · 4.1b · concept · easy
Why does agent evaluation look at the trajectory, meaning the sequence of tool calls, and not only at the final answer?

- **A. A plausible final answer can still come from wrong, unsafe, or wasteful steps.**
- B. The final answer cannot be measured reliably with any automated metric.  
  _Why not:_ Final responses can be evaluated with many automated metrics.
- C. Trajectories are cheaper to store and process than final answers.  
  _Why not:_ Storage cost is not the reason for trajectory evaluation.
- D. Models never produce a final answer unless they have called a tool.  
  _Why not:_ Agents can answer without tools; trajectory still matters when tools are used.

**Why:** Agent evaluation assesses both the final response and the trajectory, because the decision-making process matters: an agent can reach a plausible answer through incorrect tool choices or inefficient steps.

Docs: [Why evaluate agents](https://adk.dev/evaluate/)

## gcp-paa-221 · 4.1b · scenario · easy
A team wants its nightly evaluation to run against the agent already deployed on Cloud Run rather than a local copy, so it tests exactly what users get. What should they use?

- A. agents-cli playground, then manually type each test case.  
  _Why not:_ Typing cases by hand is neither automated nor repeatable.
- **B. agents-cli eval run with --url pointing at the deployed agent.**
- C. agents-cli scaffold enhance, which runs evals against deployments.  
  _Why not:_ scaffold enhance changes project scaffolding; it does not evaluate.
- D. agents-cli publish gemini, which evaluates as it publishes.  
  _Why not:_ publish gemini registers an agent; it does not run evaluations.

**Why:** agents-cli eval run can evaluate a deployed agent instead of a local one by passing --url (and the app name), so the evaluation exercises the deployed service.

Docs: [Evaluation guide](https://google.github.io/agents-cli/guide/evaluation/)

## gcp-paa-222 · 4.1b · scenario · hard
A prompt change kept answer quality the same, but the agent now makes many more tool and model calls per request, and costs rose. Which ADK evaluation criteria would have flagged this in CI?

- A. response_match_score, which compares wording with the reference answers.  
  _Why not:_ Wording similarity would stay the same when quality is unchanged.
- B. safety_v1, which checks responses for harmful content.  
  _Why not:_ Safety scores do not measure the number of calls.
- **C. The efficiency criteria: tool_call_count_v1, inference_call_count_v1, and token_usage_v1.**
- D. final_response_match_v2, which judges semantic equivalence.  
  _Why not:_ Semantic equivalence would also stay the same here.

**Why:** ADK provides efficiency criteria that report tool calls, model calls, and token usage per invocation. Tracking them in CI catches regressions where quality holds but cost grows.

Docs: [Evaluation criteria](https://adk.dev/evaluate/criteria/)

## gcp-paa-223 · 4.1c · scenario · easy
A team scaffolded its agent with Agents CLI from the LangChain template, not ADK. Can it still use the Agents CLI evaluation commands?

- A. No, the evaluation commands work only with ADK agents.  
  _Why not:_ The commands are documented as framework-agnostic.
- B. No, it must rewrite the agent in ADK before evaluating.  
  _Why not:_ No rewrite is needed.
- C. Only by exporting its traces to a spreadsheet first.  
  _Why not:_ A spreadsheet step is unnecessary.
- **D. Yes, eval run, grade, compare, and analyze are framework-agnostic.**

**Why:** Agents CLI evaluation works with any framework template: eval run, eval grade, eval compare, and eval analyze are framework-agnostic, and a template only changes how traces are generated.

Docs: [Evaluation guide](https://google.github.io/agents-cli/guide/evaluation/)

## gcp-paa-224 · 4.1c · concept · medium
What distinguishes a reference-based metric, such as Exact Match, from a reference-free metric, such as Helpfulness?

- **A. Reference-based ones need a reference answer in the case; reference-free ones judge the trace alone.**
- B. Reference-based metrics always use an LLM judge, while reference-free metrics never do.  
  _Why not:_ Whether a judge model is used is independent of needing a reference.
- C. Reference-free metrics only work on production traffic and never on prepared test cases.  
  _Why not:_ Reference-free metrics work on test cases and production traces alike.
- D. There is no real difference; both terms describe the same scoring method.  
  _Why not:_ The two require different inputs.

**Why:** Some metrics, like Exact Match, are reference-based and need an eval case with a reference answer. Others, like Helpfulness, are reference-free and evaluate the trace on its own, which also lets them score production traces.

Docs: [Agent evaluation](https://docs.cloud.google.com/gemini-enterprise-agent-platform/optimize/evaluation/agent-evaluation)

## gcp-paa-225 · 4.1c · scenario · medium
A claims agent must always check policy coverage before it approves a payout, but the exact tools and their order vary by claim type, so a fixed reference trajectory does not fit. Which ADK criterion fits best?

- A. response_match_score, which compares the final text with a reference.  
  _Why not:_ Final-text similarity does not examine tool usage at all.
- **B. rubric_based_tool_use_quality_v1, with a rubric that coverage is checked first.**
- C. tool_trajectory_avg_score with EXACT matching against one fixed path.  
  _Why not:_ A single exact path would fail legitimate variations between claim types.
- D. safety_v1, which checks whether each response is harmful or unsafe.  
  _Why not:_ Safety scoring does not check business rules on tool use.

**Why:** rubric_based_tool_use_quality_v1 uses an LLM judge to assess tool usage against custom rubrics. It needs no fixed reference trajectory, so it fits rules like checking coverage before approving.

Docs: [Evaluation criteria](https://adk.dev/evaluate/criteria/)

## gcp-paa-226 · 4.1c · scenario · medium
A team is setting up evaluation for a RAG agent whose eval cases include the retrieved context. Which starting metrics does the Agents CLI evaluation guide suggest for this agent type?

- A. multi_turn_task_success and multi_turn_trajectory_quality  
  _Why not:_ Those metrics are for multi-turn, goal-oriented agents.
- B. tool_use_quality, final_response_quality, and general_quality  
  _Why not:_ tool_use_quality and final_response_quality suit single-turn tool-calling agents, and general_quality suits conversational agents.
- **C. hallucination and safety, plus grounding when a case has context**
- D. instruction_following, text_quality, and general_quality  
  _Why not:_ Those are the suggested starting metrics for single-turn conversational agents.

**Why:** For RAG agents, the guide suggests starting with hallucination and safety, and grounding when the eval case has a context field.

Docs: [Evaluation guide](https://google.github.io/agents-cli/guide/evaluation/)

## gcp-paa-227 · 4.1c · scenario · hard
A team grades multi-turn conversation traces with final_response_quality, and the grader rejects the traces. What is the cause?

- A. The traces are too long and must first be split into one file per turn.  
  _Why not:_ Splitting files does not change metric compatibility.
- B. The traces need a reference answer before any metric at all can run.  
  _Why not:_ Only some metrics, such as final_response_match, need a reference.
- C. final_response_quality runs only on traces taken from deployed agents.  
  _Why not:_ Metrics apply to local and deployed traces alike.
- **D. Only the multi_turn_* metrics accept multi-turn traces; others reject them.**

**Why:** Only the three multi_turn_* metrics accept multi-turn traces, and the other built-in metrics reject them. Multi-turn, goal-oriented agents should use multi_turn_task_success, multi_turn_trajectory_quality, and multi_turn_tool_use_quality.

Docs: [Evaluation guide](https://google.github.io/agents-cli/guide/evaluation/)

## gcp-paa-228 · 4.1c · scenario · medium
A team requires every response to stay under 500 characters. They want a cheap, deterministic check in their evaluations, not an LLM judge. How should they implement it in Agents CLI?

- **A. A custom_function metric in eval_config.yaml that checks the length and scores it.**
- B. An LLM-judged rubric that asks the judge whether the response feels short enough.  
  _Why not:_ An LLM judge adds cost and variability for a rule that code can check exactly.
- C. A rule in the agent's instructions, with no evaluation check of the output at all.  
  _Why not:_ Instructions guide the agent but do not verify compliance.
- D. The built-in safety metric, which also enforces a limit on response length.  
  _Why not:_ Safety scoring does not measure length.

**Why:** eval_config.yaml can define custom metrics, including a custom_function that computes a score in code. A length check is deterministic and cheap, with no judge model needed.

Docs: [Evaluation guide](https://google.github.io/agents-cli/guide/evaluation/)

## gcp-paa-229 · 4.1c · concept · medium
How do ADK's rubric-based, LLM-judged criteria reduce the effect of a judge model's randomness on scores?

- A. They set the judge model's temperature to its maximum allowed value.  
  _Why not:_ Maximum temperature increases randomness.
- **B. They sample the judge several times and take a majority vote per rubric.**
- C. They ask the agent under test to grade each of its own responses.  
  _Why not:_ Self-grading by the agent under test is not how the criteria work.
- D. They score only the first sentence of each response to keep it simple.  
  _Why not:_ Scoring a fragment would make the evaluation less accurate.

**Why:** Rubric-based criteria have the LLM judge return a yes or no verdict for each rubric, sample the judge multiple times per invocation, and use a majority vote to set each rubric's score.

Docs: [Evaluation criteria](https://adk.dev/evaluate/criteria/)

## gcp-paa-230 · 4.1c · scenario · hard
Evaluations show an agent repeatedly missing a business rule that its instructions never state. The team wants a systematic, eval-driven way to propose instruction changes and confirm they help. What fits?

- A. Ask several team members to rewrite the instructions and pick the longest version.  
  _Why not:_ Length is not a measure of quality, and ad hoc rewrites are not verified.
- B. Switch to a larger model, which will infer the missing business rule from context.  
  _Why not:_ A larger model cannot reliably infer an unstated business rule.
- **C. Run agent optimization, such as adk optimize, and confirm the changes by rerunning evals.**
- D. Remove the failing cases from the eval set so that the overall scores recover.  
  _Why not:_ Deleting failing cases hides the problem.

**Why:** ADK's optimization framework and the evaluation service's prompt optimization analyze evaluation results, propose targeted instruction changes, and rerun evaluation to verify the gains.

Docs: [Optimize agents](https://adk.dev/optimize/), [Agent evaluation](https://docs.cloud.google.com/gemini-enterprise-agent-platform/optimize/evaluation/agent-evaluation)

## gcp-paa-231 · 4.1d · scenario · medium
Golden reference answers are written in a fixed style, while the agent gives correct answers in different words. ROUGE-based scores are low even when answers are right. Which ADK criterion better reflects correctness?

- A. response_match_score, with a lower passing threshold.  
  _Why not:_ Lowering the threshold also lets wrong answers with similar words pass.
- B. tool_trajectory_avg_score with ANY_ORDER matching.  
  _Why not:_ Trajectory matching checks tool calls, not answer meaning.
- C. safety_v1, which checks the content of each answer.  
  _Why not:_ Safety does not measure correctness.
- **D. final_response_match_v2, an LLM-judged semantic match.**

**Why:** response_match_score measures ROUGE-1 word overlap, which penalizes correct answers phrased differently. final_response_match_v2 uses an LLM judge to assess semantic match with the reference.

Docs: [Evaluation criteria](https://adk.dev/evaluate/criteria/)

## gcp-paa-232 · 4.1d · concept · easy
What does ADK's response_match_score measure?

- **A. ROUGE-1 similarity between the agent's response and the reference response.**
- B. Whether the agent's tool calls match the expected trajectory.  
  _Why not:_ Tool-call matching is tool_trajectory_avg_score.
- C. Whether the response is grounded in the retrieved context.  
  _Why not:_ Groundedness is measured by hallucinations_v1.
- D. How many tokens the agent used to produce the response.  
  _Why not:_ Token usage is reported by token_usage_v1.

**Why:** response_match_score is a reference-based criterion that computes ROUGE-1 similarity between the agent's response and the reference response.

Docs: [Evaluation criteria](https://adk.dev/evaluate/criteria/)

## gcp-paa-233 · 4.1d · scenario · hard
A RAG agent's answers are often incomplete. The team cannot tell whether retrieval misses the right passages or the model ignores them. How should they build the golden dataset to tell these apart?

- A. Store only the final reference answers and compare the agent's wording against them.  
  _Why not:_ Answer-only references cannot show whether retrieval or generation failed.
- **B. Record the passages each question should retrieve, and score retrieval separately from answers.**
- C. Use only the questions that the agent already answers correctly today as cases.  
  _Why not:_ Testing only known-good questions hides the failures being investigated.
- D. Measure only latency, since slow retrieval is what causes incomplete answers.  
  _Why not:_ Latency does not explain missing content.

**Why:** To separate retrieval failures from generation failures, golden cases need the expected sources as well as the expected answer. Then retrieval quality (were the right passages found?) and response quality (was the answer correct and grounded?) can be scored independently.

Docs: [Why evaluate agents](https://adk.dev/evaluate/)

## gcp-paa-234 · 4.1d · scenario · hard
Six months after launch, an agent passes its golden dataset at 98 percent, yet users report new failure types that the dataset does not cover. What practice does the Agents CLI lifecycle recommend?

- A. Freeze the dataset, because changing it makes scores incomparable over time.  
  _Why not:_ A frozen dataset drifts away from real usage and stops catching new failures.
- B. Raise the pass threshold to 99 percent so the remaining failures are caught.  
  _Why not:_ A higher threshold on the same cases still misses failure types the cases do not cover.
- C. Replace the golden dataset entirely with random production logs.  
  _Why not:_ Unreviewed logs have no agreed references and lose the curated cases.
- **D. Add real production cases to the dataset during the observe phase and re-run evals.**

**Why:** In the lifecycle's observe phase, the team uses Cloud Trace and BigQuery analytics and adds production cases to the dataset before re-running evaluations, so the golden set keeps up with real usage.

Docs: [The lifecycle](https://google.github.io/agents-cli/guide/lifecycle/)

## gcp-paa-235 · 4.1d · concept · medium
A RAG agent's answers read fluently but sometimes include facts that are not in the retrieved documents. Which ADK criterion is designed to measure this?

- A. response_match_score  
  _Why not:_ ROUGE overlap with a reference does not check grounding in context.
- B. tool_trajectory_avg_score  
  _Why not:_ Trajectory scores check tool calls, not grounding.
- **C. hallucinations_v1**
- D. inference_call_count_v1  
  _Why not:_ This counts model calls; it does not assess content.

**Why:** hallucinations_v1 is an LLM-judged criterion that measures how well the agent's response is grounded in the provided context.

Docs: [Evaluation criteria](https://adk.dev/evaluate/criteria/)

## gcp-paa-236 · 4.1d · scenario · easy
A team's golden dataset has eight cases, all about one product line, although the agent serves five product lines and several languages. What should they improve first?

- **A. Coverage, so cases reflect the product lines, languages, and requests the agent handles.**
- B. The judge model, so that the existing eight cases are scored more strictly.  
  _Why not:_ Stricter scoring of an unrepresentative set still misses most behavior.
- C. The run frequency, so that the existing eight cases run every hour instead.  
  _Why not:_ Running a narrow set more often adds no coverage.
- D. The output format of the results report that the evaluation produces.  
  _Why not:_ Report format does not affect what is tested.

**Why:** A golden dataset should represent the critical tasks and the real distribution of requests. Eight cases from one product line cannot show how the agent performs on the rest.

Docs: [Why evaluate agents](https://adk.dev/evaluate/)

## gcp-paa-237 · 4.1d · concept · medium
Why should golden evaluation cases be kept separate from the few-shot examples placed in an agent's prompt?

- A. Few-shot examples must always be written in a different language from eval cases.  
  _Why not:_ Language is not the issue; overlap is.
- **B. Cases that copy prompt examples inflate scores and hide how the agent handles new inputs.**
- C. The evaluation service rejects any eval case that also appears in a prompt.  
  _Why not:_ This is about valid measurement, not a service restriction.
- D. Prompt examples are stored in a different region from the evaluation data.  
  _Why not:_ Storage location does not cause the problem.

**Why:** If eval cases mirror the examples in the prompt, the agent is effectively shown the answers, so scores overstate real performance. Separate cases measure how the agent generalizes.

Docs: _none confirmed for this question_

## gcp-paa-238 · 4.1d · scenario · medium
Engineers wrote the golden answers for a tax-guidance agent, and auditors question whether some references are actually correct. What should the team change about how the dataset is maintained?

- A. Generate the reference answers with the agent itself so that they always match its output.  
  _Why not:_ References generated by the agent under test make the evaluation circular.
- B. Delete any case that the auditors question until the overall scores improve.  
  _Why not:_ Removing questioned cases hides problems instead of fixing them.
- **C. Have tax experts review the references and version the dataset so changes are traceable.**
- D. Hide the golden answers from the auditors to avoid any further disputes about them.  
  _Why not:_ Hiding references undermines trust in the evaluation.

**Why:** Golden references define what counts as correct, so domain experts should validate them, and the dataset should be versioned so every change to the ground truth is reviewable.

Docs: _none confirmed for this question_

## gcp-paa-239 · 4.2a · scenario · easy
A team wants to deploy its agent application and two custom tools as scalable HTTP endpoints without managing infrastructure. It already keeps conversation context in an external store. Which runtime fits?

- A. A self-managed Compute Engine VM fleet behind a load balancer.  
  _Why not:_ Managing VMs adds the infrastructure work the team wants to avoid.
- B. A GKE cluster with custom node pools and GPUs.  
  _Why not:_ GKE gives fine control but more to operate, and GPUs are not needed.
- C. Cloud Workstations, one per agent.  
  _Why not:_ Workstations are developer environments, not production hosting.
- **D. Cloud Run, which runs each component as a scalable, stateless HTTP service.**

**Why:** Cloud Run is ideal for deploying the whole agent application, individual components, or custom tools as scalable HTTP endpoints without managing infrastructure. Because it is stateless, context needs an external store, which the team already has.

Docs: [Choose your agentic AI architecture components](https://docs.cloud.google.com/architecture/choose-agentic-ai-architecture-components)

## gcp-paa-240 · 4.2a · concept · medium
An agent on Cloud Run runs a multi-step workflow across several requests. What does Cloud Run's stateless model require?

- A. Nothing extra; Cloud Run keeps each user's context in instance memory indefinitely.  
  _Why not:_ Instance memory is not persistent across requests or instances.
- B. Running the agent on a single instance so that its memory is always shared.  
  _Why not:_ Pinning one instance removes scaling and still loses state on restart.
- **C. A storage service such as Agent Platform Sessions, Firestore, or Memorystore for context.**
- D. Moving the workflow state into the model's system instructions for each request.  
  _Why not:_ Instructions are static and cannot hold per-user workflow state.

**Why:** Cloud Run runs stateless containers, so a multi-step workflow needs a storage service to manage context. Options include Agent Platform Sessions, Memorystore, Firestore, and ADK's database session service.

Docs: [Choose your agentic AI architecture components](https://docs.cloud.google.com/architecture/choose-agentic-ai-architecture-components)

## gcp-paa-241 · 4.2a · scenario · medium
A team built its agent with an open-source framework that has no managed template on Agent Platform. It wants managed hosting with built-in agent integrations. Can it use Agent Runtime?

- A. No, Agent Runtime can only run agents that are written with ADK in Python or Go.  
  _Why not:_ ADK has the deepest integration, but other frameworks are supported.
- **B. Yes, by containerizing it to the runtime contract and deploying the image or a Dockerfile.**
- C. Only after the team converts the agent into a Workflow Builder workflow in Gemini Enterprise.  
  _Why not:_ Workflow Builder is a separate low-code tool, not a requirement.
- D. Only if the agent's code runs entirely inside a Cloud Function that Agent Runtime calls.  
  _Why not:_ Cloud Functions are not part of Agent Runtime deployment.

**Why:** Agent Runtime supports agents in any language and framework that can be containerized and conform to the runtime contract, deployed from a container image in Artifact Registry or from a Dockerfile.

Docs: [Agent Runtime](https://docs.cloud.google.com/gemini-enterprise-agent-platform/build/runtime)

## gcp-paa-242 · 4.2a · scenario · hard
A company serves a fine-tuned open model on GPUs and needs its agent colocated with that model for minimal latency, with granular control over the serving environment. Which runtime fits best?

- A. Agent Runtime, because it is the most managed option for agents.  
  _Why not:_ Agent Runtime abstracts infrastructure, which limits hardware-level control and colocation.
- B. Cloud Run, because it scales to many requests without configuration.  
  _Why not:_ Cloud Run is great for stateless endpoints but not for this degree of control over the serving environment.
- **C. GKE, which supports specialized hardware, colocation, and granular control.**
- D. Cloud Workstations, because each developer can tune the environment.  
  _Why not:_ Workstations are developer environments, not production serving.

**Why:** GKE is the documented choice when you need to run models on specialized hardware, colocate them with applications for minimal latency, or require granular control over every aspect of the serving environment.

Docs: [Choose your agentic AI architecture components](https://docs.cloud.google.com/architecture/choose-agentic-ai-architecture-components)

## gcp-paa-243 · 4.2a · scenario · medium
A platform team will run thousands of stateful, CPU-based agents on GKE that spend most of their time idle and frequently suspend and resume. Which GKE orchestration model is recommended?

- A. Agent Sandbox, giving each agent its own continuously running Pod.  
  _Why not:_ A dedicated, always-on Pod per agent wastes resources for mostly idle agents.
- B. A standard Deployment with no sandboxing and one replica per agent.  
  _Why not:_ No sandboxing leaves agent-generated code without isolation, and one replica per agent wastes resources.
- C. A DaemonSet so that every node runs a copy of each agent.  
  _Why not:_ DaemonSets run one Pod per node and do not fit per-agent sessions.
- **D. Agent Substrate, which shares warm worker Pods and restores sessions quickly.**

**Why:** Agent Substrate on GKE is recommended for most agent workloads, especially stateful, CPU-based agents that frequently suspend and resume. Sessions share a pool of warm worker Pods and can be restored quickly. Agent Sandbox suits agents that need a dedicated Pod, GPUs or TPUs, or a full PodSpec.

Docs: [Plan an architecture for AI agent workloads on GKE](https://docs.cloud.google.com/kubernetes-engine/docs/concepts/machine-learning/agent-workloads)

## gcp-paa-244 · 4.2a · scenario · medium
An organization already runs most of its services on Cloud Run with mature CI/CD, monitoring, and on-call processes. Its first production agent has no special hardware needs. What does the architecture guidance suggest weighing?

- **A. Using the platform the team already operates, to simplify operations.**
- B. Always moving to GKE, because agents require Kubernetes.  
  _Why not:_ Agents do not require Kubernetes; Cloud Run and Agent Runtime are also options.
- C. Running the agent on developer laptops until traffic grows.  
  _Why not:_ Laptops are not a production environment.
- D. Building a new platform from scratch dedicated to agents.  
  _Why not:_ A new platform adds cost and operational burden without a stated need.

**Why:** The architecture guidance notes that if you already manage applications on Cloud Run or GKE, using the same platform for your agentic workload can accelerate development and simplify long-term operations.

Docs: [Choose your agentic AI architecture components](https://docs.cloud.google.com/architecture/choose-agentic-ai-architecture-components)

## gcp-paa-245 · 4.2a · concept · easy
In the Agent Platform API reference, deployed Agent Runtime agents appear under a resource name that differs from the product name. What is it, and why?

- A. AgentBuilder, because the product was split into two services.  
  _Why not:_ AgentBuilder is not the resource name used.
- **B. ReasoningEngine, kept for backward compatibility after the product was renamed.**
- C. CloudFunction, because agents run as functions behind the scenes.  
  _Why not:_ Agents are not modeled as Cloud Functions.
- D. WorkflowAgent, because every agent is modeled as a workflow.  
  _Why not:_ WorkflowAgent is not the API resource name.

**Why:** Because Agent Runtime's name changed over time, its resource in the API reference is ReasoningEngine, kept for backward compatibility.

Docs: [Agent Runtime](https://docs.cloud.google.com/gemini-enterprise-agent-platform/build/runtime)

## gcp-paa-246 · 4.2a · scenario · medium
A team's release pipeline already builds and scans a container image for its agent and pushes it to Artifact Registry. It wants to deploy that exact scanned image to Agent Runtime. What is the documented option?

- A. Rebuild from source on a developer laptop so Agent Runtime gets a fresh image.  
  _Why not:_ Rebuilding produces a different, unscanned artifact.
- B. Convert the image into a Python package and upload it with the SDK instead.  
  _Why not:_ Repackaging throws away the scanned image.
- **C. Deploy directly from the container image in Artifact Registry.**
- D. Copy the image's files into a Cloud Storage bucket for Agent Runtime to read.  
  _Why not:_ Cloud Storage is not a deployment source for container images.

**Why:** Agent Runtime can deploy an agent from a container image in Artifact Registry, or from a Dockerfile that it builds. Deploying the scanned image keeps the artifact that passed checks.

Docs: [Agent Runtime](https://docs.cloud.google.com/gemini-enterprise-agent-platform/build/runtime)

## gcp-paa-247 · 4.2b · concept · hard
What does the max_llm_calls setting in ADK's RunConfig do, and what does the documentation say about turning it off in production?

- A. It caps model calls per user per day and should be raised for production.  
  _Why not:_ The cap is per run, not per user per day.
- B. It sets how many models the agent may choose between, and 0 selects the default.  
  _Why not:_ It does not choose between models.
- C. It limits tokens per response, and turning it off improves answer quality.  
  _Why not:_ It limits calls, not tokens per response.
- **D. It caps the total model calls per run; unlimited (0 or negative) is not recommended for production.**

**Why:** max_llm_calls caps the total number of LLM calls per run (default 500). Setting it to 0 or a negative number allows unlimited calls, which the documentation says is not recommended for production because it removes a safeguard against runaway loops.

Docs: [Runtime Config](https://adk.dev/runtime/runconfig/)

## gcp-paa-248 · 4.2b · scenario · hard
An ADK Python agent calls three independent tools, each taking about two seconds, for every request. Traces show the calls running one after another, for about six seconds in total. What change lets them run in parallel?

- A. Combine all three tools into one tool that calls each API in turn.  
  _Why not:_ Combining them keeps the calls sequential inside one tool.
- **B. Implement the tools as async functions, because a synchronous tool blocks parallel execution.**
- C. Increase the model's maximum output tokens so it requests all three tools at once.  
  _Why not:_ Output length does not control how tools execute.
- D. Lower max_llm_calls so the agent finishes before the tools are called.  
  _Why not:_ Lowering max_llm_calls caps model calls; it does not speed up tools.

**Why:** ADK Python attempts to run requested function tools in parallel, but tools must be asynchronous (async def with await) to benefit. A synchronous tool blocks other tools in the set from running in parallel.

Docs: [Tool performance](https://adk.dev/tools-custom/performance/)

## gcp-paa-249 · 4.2b · scenario · medium
One prompt makes an agent return a wrong answer. A developer wants to see every tool call and intermediate step for that prompt locally. Which Agents CLI command shows this?

- A. agents-cli deploy --list  
  _Why not:_ deploy --list lists deployments.
- B. agents-cli eval metric list  
  _Why not:_ metric list shows the available metrics.
- **C. agents-cli run "<prompt>" -v**
- D. agents-cli setup --dry-run  
  _Why not:_ setup --dry-run previews the setup steps.

**Why:** The debugging guide reproduces a failure with agents-cli run and the failing prompt, adding -v to print the full JSON event payloads, which show tool calls and intermediate steps.

Docs: [Debug a failing agent](https://google.github.io/agents-cli/guide/debugging/)

## gcp-paa-250 · 4.2b · scenario · easy
A failure appears only on the third turn of a conversation. Using agents-cli run locally with an ADK template, how can a developer reproduce it across several turns?

- **A. Keep the server up with --start-server and reuse the same --session-id each time.**
- B. Put all three turns into a single prompt and send it to the agent once.  
  _Why not:_ One combined prompt is not the same as three turns of conversation.
- C. Restart the server between turns so that each turn starts from a clean state.  
  _Why not:_ Restarting the server loses the in-memory session.
- D. Use a different --session-id for each turn so that the turns do not interfere.  
  _Why not:_ Different session IDs start separate conversations.

**Why:** For multi-turn failures, the guide says to keep the local server alive with --start-server and pass the same --session-id on each run, because a local session lives in the server's memory.

Docs: [Debug a failing agent](https://google.github.io/agents-cli/guide/debugging/)

## gcp-paa-251 · 4.2b · scenario · hard
An agent's behavior changed overnight although nobody deployed code. The team learns that the model alias it uses now points to a newer model version. How should they prevent this kind of drift?

- A. Switch to the newest alias, so the agent is always on the latest model.  
  _Why not:_ Following the newest alias is what caused the unplanned change.
- **B. Pin the model version, and run the eval suite on any new version before switching.**
- C. Restart the agent every night so that it reloads its configuration.  
  _Why not:_ Restarting does not stop an alias from resolving to a new model.
- D. Remove all tools so behavior depends only on the model.  
  _Why not:_ Removing tools breaks the agent and does not address the model change.

**Why:** Moving aliases can change behavior without a code change. Pinning a specific model version and promoting a new version only after it passes the eval suite turns upgrades into tested changes.

Docs: [Control cost](https://google.github.io/agents-cli/guide/cost/)

## gcp-paa-252 · 4.2b · scenario · medium
A third-party API that an agent's tool calls renamed a response field. The agent silently gave wrong answers until users complained. What does the Agents CLI lifecycle say would catch this earlier?

- A. A larger model, which would adapt automatically to the renamed field.  
  _Why not:_ A model cannot reliably compensate for missing or renamed data.
- B. Monthly manual reviews of the third-party tool's published documentation.  
  _Why not:_ Manual reviews are infrequent and easy to miss.
- C. Raising the max_llm_calls limit so that the agent has room to retry.  
  _Why not:_ More retries do not fix the wrong field.
- **D. A CI integration test against the tool's API that catches schema drift.**

**Why:** The lifecycle guide contrasts a silent 2 AM break with a CI integration test that catches the schema drift. Integration tests against tool APIs detect contract changes before users do.

Docs: [The lifecycle](https://google.github.io/agents-cli/guide/lifecycle/)

## gcp-paa-253 · 4.2b · scenario · easy
An agent often calls get_order_info when it should call get_order_status. The two tools have vague names and one-line descriptions that look almost identical. What is the first fix to try?

- **A. Meaningful tool names and clear descriptions of what each does and when to use it.**
- B. Remove one of the two tools so the agent can no longer choose the wrong one.  
  _Why not:_ Removing a needed tool breaks the features that depend on it.
- C. Raise the temperature so that the agent experiments with both tools more often.  
  _Why not:_ Randomness makes tool choice less reliable.
- D. Retry each request automatically until the agent happens to pick the right tool.  
  _Why not:_ Retries waste calls without fixing the ambiguity.

**Why:** Models choose tools from their names and descriptions. The documented best practice is semantically meaningful tool names and high-quality descriptions of what each tool does and when to use it.

Docs: [Tools](https://docs.cloud.google.com/gemini-enterprise-cx/cx-agent-studio/tool)

## gcp-paa-254 · 4.2b · scenario · medium
An agent's inventory tool calls a backend that occasionally returns HTTP 503. When that happens, the agent crashes the whole request. What is the best improvement?

- A. Remove the inventory tool and answer stock questions from the model's own knowledge.  
  _Why not:_ Answering from model knowledge produces made-up stock levels.
- B. Increase the request timeout so that the backend has more time to recover each time.  
  _Why not:_ A longer timeout does not handle an error response.
- **C. Retry briefly in the tool, return a structured error, and test it with simulated 503s.**
- D. Warn users in the agent's greeting that stock answers may sometimes fail.  
  _Why not:_ Warning users does not fix the crash.

**Why:** Tools should handle expected failures: retry transient errors with limits, and return a structured error the agent can explain, instead of crashing. Environment simulation can inject 503s to verify the behavior.

Docs: [Environment simulation](https://adk.dev/evaluate/environment_simulation/)

## gcp-paa-255 · 4.2c · concept · easy
What observability does a project scaffolded by Agents CLI include by default?

- A. None; teams must add and configure tracing libraries themselves.  
  _Why not:_ Tracing is included by default.
- B. Only console logging, printed on the developer's own machine.  
  _Why not:_ Traces go to Cloud Trace, not just the local console.
- C. A weekly email summary of the agent's activity and errors.  
  _Why not:_ No email summary is part of the default setup.
- **D. OpenTelemetry instrumentation exporting traces to Cloud Trace.**

**Why:** Every project Agents CLI scaffolds ships with OpenTelemetry instrumentation that automatically exports traces to Cloud Trace, giving distributed tracing, latency analysis, and error visibility with no configuration.

Docs: [Observability](https://google.github.io/agents-cli/guide/observability/)

## gcp-paa-256 · 4.2c · scenario · medium
A security reviewer asks whether full user prompts and model responses appear in Cloud Trace spans for an ADK Python agent deployed with Agents CLI's Terraform setup. What is the default behavior?

- **A. No content in traces by default; full prompts and responses go to logs in Cloud Storage and BigQuery.**
- B. Traces carry the full prompts and responses, and nothing is logged anywhere else at all.  
  _Why not:_ The default keeps content out of traces, and full content goes to the logging tier.
- C. Neither the traces nor any log store ever record prompts or responses, in any setup.  
  _Why not:_ Prompt-response logging records full content when a logs bucket is configured.
- D. Prompts are kept in the traces, but responses are deleted at the end of each request.  
  _Why not:_ Responses are not handled differently from prompts in this way.

**Why:** By default, content is kept out of trace spans (NO_CONTENT). With a logs bucket configured, which the Terraform-provisioned setup does, prompt-response logging uploads full prompts and responses to Cloud Storage and a BigQuery table.

Docs: [Observability](https://google.github.io/agents-cli/guide/observability/)

## gcp-paa-257 · 4.2c · concept · easy
Where can a team see token usage per model call for an ADK agent?

- A. Only on the monthly invoice, which shows totals without any per-call detail.  
  _Why not:_ Billing shows totals, not per-call detail for diagnosis.
- **B. In Cloud Trace attributes on each model-call span, or in BigQuery Agent Analytics views.**
- C. In the agent's system instructions, which are updated after each response.  
  _Why not:_ Instructions do not record usage.
- D. In the Cloud Storage bucket that holds the agent's source code and assets.  
  _Why not:_ Source code storage holds no usage data.

**Why:** ADK exports a span for each model call carrying input and output token counts, and the BigQuery Agent Analytics views expose token usage fields that can be summed per agent and model.

Docs: [Control cost](https://google.github.io/agents-cli/guide/cost/)

## gcp-paa-258 · 4.2c · scenario · hard
Agent costs doubled this week with no rise in traffic. The team suspects one tool is being called repeatedly in some conversations. What gives the fastest evidence?

- A. Wait for next month's bill to arrive and see which of the line items grew the most.  
  _Why not:_ The bill is slow and lacks per-tool detail.
- B. Ask the model in production to report how many tool calls it made each time.  
  _Why not:_ The model's self-report is unreliable.
- **C. Per-tool span counts in traces, then efficiency criteria in evals to prevent a repeat.**
- D. Turn off tracing to reduce costs while the team investigates the spike.  
  _Why not:_ Turning off tracing removes the evidence.

**Why:** The lifecycle guide notes that per-tool span counts in traces reveal a chatty tool within hours instead of on next month's bill. Efficiency criteria in evals, such as tool-call counts, then catch the regression before release.

Docs: [The lifecycle](https://google.github.io/agents-cli/guide/lifecycle/), [Evaluation criteria](https://adk.dev/evaluate/criteria/)

## gcp-paa-259 · 4.2c · scenario · medium
A team wants an ongoing signal of hallucination rates in production, where real conversations have no reference answers. How can it measure this?

- A. It cannot; hallucinations can only be measured with reference answers.  
  _Why not:_ Reference-free raters work without reference answers.
- B. Ask users to rate every answer and treat unrated answers as correct.  
  _Why not:_ Most users do not rate answers, and treating silence as correct biases the signal.
- C. Re-run the golden dataset every hour and treat its score as the production rate.  
  _Why not:_ The golden set measures fixed cases, not live traffic.
- **D. Score sampled production traces with reference-free raters, such as groundedness and safety.**

**Why:** Reference-free metrics evaluate a trace on its own, so automated evaluation can score traces captured from production traffic. Sampling production traces and scoring groundedness gives an ongoing hallucination signal.

Docs: [Agent evaluation](https://docs.cloud.google.com/gemini-enterprise-agent-platform/optimize/evaluation/agent-evaluation)

## gcp-paa-260 · 4.2c · scenario · easy
An evaluation run has dozens of failing cases with no obvious pattern. The team wants the failures grouped into likely causes before deciding what to fix. Which Agents CLI command helps?

- **A. agents-cli eval analyze, which clusters failures from a results file.**
- B. agents-cli deploy, which removes the failing cases.  
  _Why not:_ Deploying does not analyze or remove failures.
- C. agents-cli playground, which reruns only the passing cases.  
  _Why not:_ The playground is for interactive testing.
- D. agents-cli update, which refreshes the installed skills.  
  _Why not:_ update refreshes skills, not evaluation results.

**Why:** agents-cli eval analyze (experimental) analyzes failure clusters from an evaluation result file, helping identify common causes.

Docs: [CLI reference](https://google.github.io/agents-cli/cli/)

## gcp-paa-261 · 4.2c · scenario · medium
A team wants production releases to be reliable: each change should be load tested in staging, and the exact same commit should go to production only after someone approves it. What does the Agents CLI CI/CD setup provide?

- A. Direct deploys to production on every push, with automatic rollback if errors appear.  
  _Why not:_ Pushing straight to production skips staging tests and approval.
- **B. Load tests in staging, then manual approval before the same commit reaches production.**
- C. Separate builds for staging and production, so each environment gets freshly built code.  
  _Why not:_ Rebuilding for production risks shipping something different from what was tested.
- D. Production deploys first, with the staging environment used only for later analysis.  
  _Why not:_ This reverses the safe order of environments.

**Why:** The CI/CD pipeline tests on pull request, deploys to staging on merge with automated load testing, then waits for manual approval and deploys the same commit that passed staging to production.

Docs: [CI/CD and production](https://google.github.io/agents-cli/guide/cicd/)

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
