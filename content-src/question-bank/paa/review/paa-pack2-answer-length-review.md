# Answer-length re-authoring review — PAA-2

Pack file: `content-packs/gcp-paa-practice-2.json`  
Pack version: 2026.12.08  
Checksum: `2ca7cb05288d2603f8f0ea040f50c9d1d277aa3735d29c5c79ff106830375487`

This batch re-authors 2 questions whose correct answer was a length giveaway. Over-long correct options are shortened to a concise but complete form (key decision preserved); `correct_index`, rationales and docLinks are unchanged, so answer-letter counts and the supported facts are preserved.

---
### gcp-paa-099

- **Domain:** 2. Using coding agents for application development (D2) — 2.1 Using coding agents effectively
- **Type / difficulty:** concept / easy

**Stem:** Which Antigravity CLI execution mode approves file edits in the workspace automatically but still asks before running terminal commands?

- [ ] default mode (pauses for diffs)
- [ ] plan mode
- [ ] auto mode
- [x] accept-edits mode

**Correct rationale:** accept-edits automatically approves file creation and edits inside the workspace but still asks before running terminal commands, which suits iterating on trusted code while approving every shell command.

**Why distractors are wrong:**
- default pauses for diff review before modifying files and asks before commands.
- plan prepends the /plan instruction to outline steps before writing code.
- auto also runs commands in the sandbox and approves safe commands outside it automatically.

**Docs:**
- [Choose an execution mode - Antigravity CLI | Google Antigravity Docs](https://antigravity.google/docs/cli/modes)

---
### gcp-paa-152

- **Domain:** 3. Developing custom agents (D3) — 3.1 Designing and building agentic workflows in code
- **Type / difficulty:** scenario / easy

**Stem:** A team scaffolds a production ADK agent with agents-cli create and wants conversation history stored in the platform's managed session service. Which --session-type value fits?

- [ ] in_memory
- [ ] cloud_sql (self-managed database)
- [ ] none
- [x] agent_platform_sessions

**Correct rationale:** agents-cli create accepts --session-type with in_memory, cloud_sql, or agent_platform_sessions. agent_platform_sessions uses the managed session service.

**Why distractors are wrong:**
- in_memory sessions are lost when the service restarts.
- cloud_sql is persistent but means operating a database rather than using the managed session service.
- none is not a valid session type for this flag.

**Docs:**
- [CLI reference | Agents CLI](https://google.github.io/agents-cli/cli/)
