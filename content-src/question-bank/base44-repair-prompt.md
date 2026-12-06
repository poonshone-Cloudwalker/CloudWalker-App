# Prompt for Base44: repair the question packs on main

Copy everything below the line into Base44.

---

## Why this is needed

Your last round of changes to `poonshone-Cloudwalker/CloudWalker-App` left the question bank broken:

- **Nine packs that the app can't load:**
  - The format is wrong (`"cloudwalker-practice-pack"`), and there is no `exams` array, `publishedAt` or `minAppSchema`.
  - The checksums are missing or wrong, and every question lacks `exam_code`, `origin` and `reviewStatus`.
  - In most of them every correct answer is A.
  - Seven of them were never requested and would push exams far past 300. Two of those reuse ids that already exist.
- **SAP-C03:**
  - The 25 existing questions `aws-sap-c03-201` to `225` were replaced, though the instructions said to add from 226.
  - Two of the new questions have broken rationales.
  - The new questions miss the agreed mix.
- **SCS-C03, SOA-C03 and AZ-305 are still at 200 questions.**
- **Your earlier report was wrong.** It said the app fetches the repo at runtime. This repo's app has no such fetch: packs load only when someone imports them on the Content updates page.

Fix this as follows.

## Rules (non-negotiable)

1. **Don't merge anything into `main` and don't push to `main`.** Create a branch named `base44-repairs` from the current `main`, commit there, and open one pull request. I review and merge it myself.
2. **Don't touch anything outside the scope below:**
   - `src/` (including the built-in bank chunks)
   - `content-packs/index.json`
   - every other pack, and every other exam's files
3. **Don't invent facts.** Exam facts come from the official exam guide. Every answer and rationale must be backed by an official page you opened: docs.aws.amazon.com or aws.amazon.com for AWS, learn.microsoft.com for Azure. If you can't confirm something, leave it out and tell me.
4. **Every new question is `"origin": "generated-practice"`, `"reviewStatus": "draft"`, `"qtype": "single"`.** Never `approved`.
5. **Write original questions only.** Never copy or paraphrase exam dumps, forums or paid question banks.
6. **Every pack you create or change must pass the validator below** with `ERRORS: 0` and `WARNINGS: 0` before you commit it. Paste the validator's output into the PR description.
7. **Report honestly.** If something isn't done or a check fails, say so.

## The validator

Copy this file into the same path on your branch:
`content-src/question-bank/tools/validate_pack.py`

Source: branch `ccr-6beda278-c82p8m` of the same repository, or
https://github.com/poonshone-Cloudwalker/CloudWalker-App/blob/ccr-6beda278-c82p8m/content-src/question-bank/tools/validate_pack.py

Run it from the repo root like this:

```
python3 content-src/question-bank/tools/validate_pack.py . content-packs/<pack>.json <EXAM-CODE>
```

It checks all of the following:
- **The pack:** its format and checksum, and that every required field is present.
- **Each question:** `exam_code`, draft status, unique ids, the exact domain and subdomain labels, a `skill-` tag, 4 options and the rationale layout.
- **Content:** official link hosts, answer-length giveaways and near-duplicate stems.
- **Totals:** the exam's per-domain totals against the 300-question targets. It also prints the mix, which you must compare with the targets below.

## Step 1: Delete the nine broken packs

Delete these files from `content-packs/`:

- `aws-aib-c01-practice-2.json`
- `aws-saa-c03-practice-2.json`
- `aws-scs-c03-practice-2.json`
- `aws-soa-c03-practice-2.json`
- `comptia-sy0-701-practice-2.json`
- `gcp-ace-practice-2.json`
- `gcp-cdl-practice-2.json`
- `gcp-pca-practice-2.json`
- `gcp-pcne-practice-2.json`

Don't touch the other packs. For example, `aws-saa-c03-practice.json`, `gcp-ace-practice.json` and `comptia-sy0-701-practice.json` are correct and bring those exams to 300.

## Step 2: Repair `content-packs/aws-sap-c03-practice-2.json`

1. **Restore ids `aws-sap-c03-201` to `225` exactly as they were.** Take those 25 question objects unchanged from this file at commit `c8eec1a` (branch `ccr-6beda278-c82p8m`):
   https://github.com/poonshone-Cloudwalker/CloudWalker-App/blob/c8eec1a/content-packs/aws-sap-c03-practice-2.json
2. **Keep your ids `226` to `300` for Domains 2–5**, with these fixes:
   - **`aws-sap-c03-250`:** `correct_index` is 1, but the empty rationale is at index 3. Check against the docs which option is actually correct. Then make `correct_index` and the `""` agree, with real rationales for the three wrong options.
   - **`aws-sap-c03-258`:** it has two empty rationales. Write the missing one so only `correct_index` has `""`.
   - **Rebalance 226–300 to the agreed mix:**
     - 56 concept / 19 scenario.
     - 34 easy / 41 medium / **0 hard**.
     - Correct answers: A 19, B 18, C 20, D 18.
     - Do this by rewording your own questions (stem type, difficulty, answer position). Don't touch 201–225.
3. Keep `exams` (copied from `aws-sap-c03-practice.json`), the format and the other envelope fields. Bump `packVersion`, then recompute the checksum.
4. **Pass:** the validator with SAP-C03, 0 errors and 0 warnings. The exam totals must come out as:
   - domains 75 / 75 / 45 / 45 / 60
   - answers 75 / 75 / 75 / 75

## Step 3: Write SCS-C03, SOA-C03 and AZ-305 properly

Follow `content-src/question-bank/base44-prompt.md`, which is already on `main`. Use it for the targets, subdomain labels, question format, pack format and mix for each exam. Before drafting each exam, re-read its official guide, show me a short plan and wait for my approval.

| Exam | New pack | packId | New ids | `exams` | Domains at 300 | Mix of the 100 new |
|---|---|---|---|---|---|---|
| SCS-C03 | `aws-scs-c03-practice-2.json` | `aws-scs-c03-practice-2` | `aws-scs-c03-201`–`300` | copy from `aws-scs-c03-practice.json` | 48 / 42 / 54 / 60 / 54 / 42 | 44 concept / 56 scenario; 45 easy / 55 medium / 0 hard; A 23, B 27, C 23, D 27 |
| SOA-C03 | `aws-soa-c03-practice-2.json` | `aws-soa-c03-practice-2` | `aws-soa-c03-201`–`300` | copy from `aws-soa-c03-practice.json` | 66 / 66 / 66 / 48 / 54 | 72 concept / 28 scenario; 35 easy / 40 medium / 25 hard; 25 at each letter |
| AZ-305 | `azure-az305-practice.json` | `azure-az305-practice` | `azure-az305-201`–`300` | `[]` (built into the app) | 83 / 68 / 52 / 97 | 73 concept / 27 scenario; difficulty: ask me (proposed 50 easy / 50 medium / 0 hard); A 26, B 25, C 25, D 24 |

Each pack must:
- use `"format": "cloudwalker-content-pack"` and include `packVersion`, `title`, `publishedAt`, `minAppSchema: 1` and `checksum: {"alg": "SHA-256", "value": ...}`
- compute the checksum over `content` as JSON with sorted keys, no whitespace and UTF-8
- give every question all 21 fields shown in `base44-prompt.md`
- pass the validator with 0 errors and 0 warnings

Commit each exam separately on `base44-repairs`.

## Step 4: Send me

1. The PR link, with the validator output for every pack you created or changed.
2. A review file per exam, at `content-src/question-bank/<exam>/review/`. For each new or changed question, list its id, domain, subdomain, type, difficulty, stem, options with the correct one marked, rationale and links.
3. A short report:
   - what you deleted
   - what you restored
   - SAP-C03: the two questions you fixed, and what changed in each
   - per exam: domain totals and mix against target
   - any fact you couldn't confirm
   - any renamed or retired service you found

Don't update `content-packs/index.json`; I'll do that after I approve the PR.
