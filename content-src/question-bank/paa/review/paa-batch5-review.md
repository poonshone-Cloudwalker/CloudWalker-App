# PAA batch 5 review: Domain 4, gcp-paa-205 to gcp-paa-261

All drafts (`origin: generated-practice`, `reviewStatus: draft`). Bold = correct answer.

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
