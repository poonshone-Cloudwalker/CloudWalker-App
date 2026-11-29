# PAA batch 4 review: objectives 3.2 and 3.3, gcp-paa-160 to gcp-paa-204

All drafts (`origin: generated-practice`, `reviewStatus: draft`). Bold = correct answer.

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
