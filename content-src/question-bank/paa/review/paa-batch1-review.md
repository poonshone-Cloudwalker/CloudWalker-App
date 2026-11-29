# PAA batch 1 review: Domain 1, gcp-paa-042 to gcp-paa-075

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
