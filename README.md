# BluePrint CloudWalker: source (V10.1)

The app still ships as one offline HTML file. You don't edit that file any more. You edit the small files in `src/`, and `build.js` stitches them back together.

```
node build.js            # writes dist/BluePrint_CloudWalker.html and dist/cloudwalker-sw.js
node tests/run.js        # builds, then runs the browser test suite
```

You need Node.js 18 or newer. The tests also need Playwright with Chromium (`npm i -D playwright` and `npx playwright install chromium`).

## Layout

| Path | What it holds |
|---|---|
| `src/manifest.json` | The build order. Every CSS and JS file must be listed here, or the build refuses to run. |
| `src/shell/head.html` | The `<head>`, the in-file README comment and the opening `<style>` tag. |
| `src/shell/body.html` | The page markup: sidebar, main area, dialog, hidden file inputs. |
| `src/css/` | Styles, one file per section, in manifest order. |
| `src/js/core/` | State, saving helpers, the router, rendering, the original views and events. |
| `src/js/features/` | Everything added since: one file or a few per phase, and new features from now on. |
| `src/js/boot.js` | Starts the app. It is always last. |
| `src/content/bank/` | The built-in question bank: `bank-head.json` (exams, fields) and 16 chunks of 100 rows. |
| `src/content/glossary-seed.json` | The glossary that ships with the app. |
| `src/content/flashcard-decks.json` | The flashcard decks that ship with the app: one key-term deck per certification, generated from the question bank. |
| `src/content/flashcard-defs/` | Human-authored definitions for flashcard terms, grouped by vendor (aws, azure, gcp, sec). Merged in by the deck generator. |
| `src/content/bootcamp/` | The Cloud Architect Operator Bootcamp as JSON: levels, 9 lab files, exemplars, rubric, framework and the certification mapping. Generated; see below. |
| `content-src/bootcamp/` | The bootcamp source: the curriculum markdown, the editorial classification and the certification mapping. |
| `src/static/` | Files copied next to the app (the service worker). |
| `tests/` | The browser test suite, its fixtures and the expected outputs. |
| `tools/split.js` | The one-time tool that split V09.1 into `src/`. |
| `tools/bootcamp-extract.js` | Turns `content-src/bootcamp/` into `src/content/bootcamp/`. |
| `tools/build-flashcard-decks.js` | Builds `src/content/flashcard-decks.json` from the question bank + content packs, merging authored definitions. `--extract` lists terms to define, `--check` lists terms missing a definition. |

**Important:** the JS files are not separate modules. They are consecutive pieces of one script that runs inside a single function, so a constant in `core/070-routing-chrome.js` is visible in every later file. Order matters, which is why the manifest exists. The files are numbered in steps of 10 so a new file can go between two others without renaming anything.

## Adding a feature

1. Create `src/js/features/400-my-feature.js` (any number above 390).
2. Add it to `src/manifest.json` in the `js` list, before `js/boot.js`.
3. Register it:

```js
registerFeature({
  id: 'flashcards',
  css: '.fc-card{padding:16px}',
  views: { flashcards: arg => `<div class="page-head"><div><h1>Flashcards</h1></div></div>…` },
  nav: [{ route: 'flashcards', label: 'Flashcards', group: 'Certify', after: 'study', icon: '<path d="…"/>' }],
  actions: { 'flashcards-flip': (data, button) => { S.ws.flashcards.flipped = data.id; markDirty(); persistSoon(SAVE_QUICK); render(); } },
  onBoot() { S.ws.flashcards ||= { cards: {}, updated: 0 }; },
  mergeImport(w) { /* merge w.flashcards into S.ws.flashcards by id, newer wins */ },
});
```

- **Pages:** `views` adds pages. `#/flashcards/abc` calls your view with `'abc'`, and the view returns an HTML string. Escape anything the user typed with `esc()`.
- **Buttons:** `actions` handles buttons with `data-action="flashcards-flip"`. Action names must start with the feature id and a hyphen, so they can't collide with built-in buttons. Other `data-*` attributes on the button arrive in the first argument.
- **Saving:** keep the feature's saved data under one key of `S.ws`. It is then saved on the device and in exported workspace files automatically. After you change it, call `markDirty()` and `persistSoon()`.
- **Fields:** `inputs` handles form fields with `data-input="flashcards-note"` (same prefix rule). Text fields and textareas call the handler on every keystroke; checkboxes, radios, selects and file pickers call it once per change. Read the value from the element, save it, and don't call `render()` from a text field's handler, or the field loses focus.
- **Imports:** `mergeImport` is how imported workspace files reach your data. Merge by permanent id, and let the newer copy win.
- **Errors:** route names must be unique. If a route already exists or an action name lacks the prefix, that one feature doesn't load and the browser console says why. An error inside a feature's hooks is logged too. Neither takes the app down.

The features up to V09.1 still use the older pattern of wrapping an earlier function (`const _x = fn; fn = …`). That still works, but new code should use `registerFeature`.

## Example feature: flashcards

`src/js/features/400-flashcards.js` is the first feature built only on `registerFeature`. Copy its shape for a new feature:

```js
const FC_KNOWN_STEP = 3, FC_SESSION_MAX = 25;        // feature constants: prefix them, the scope is shared
let FC = { session: null };                          // screen state that isn't saved
function fcData() { return (S.ws.flashcards ||= { exam: '', domain: '', cards: {}, updated: 0 }); }   // saved state, on demand

registerFeature({
  id: 'flashcards',
  css: `.fc-card{min-height:280px} @media (prefers-reduced-motion:no-preference){ … }`,
  views: { flashcards: arg => arg === 'study' ? fcStudyView() : fcDeckView() },   // #/flashcards and #/flashcards/study
  nav: [{ route: 'flashcards', label: 'Flashcards', group: 'Certify', after: 'study', icon: '<rect …/>' }],
  actions: {
    'flashcards-exam': data => { /* pick a certification deck (or All decks) */ },
    'flashcards-flip': () => { FC.session.flipped = true; render(); $('#fc-back')?.focus(); },   // move focus yourself after render()
    'flashcards-grade': data => { fcGrade(data.grade === 'got'); render(); … },   // data-grade="got" / "missed"
  },
  inputs: { 'flashcards-domain': (data, el) => { fcData().domain = el.value; … } },   // <select>: read el.value, not data
  mergeImport(w) { /* per card id: take w.flashcards.cards[id] only when its updated is newer */ },
});
```

Points worth copying:
- **Ship content as a JSON seed.** The decks live in `src/content/flashcard-decks.json`, loaded as `FLASHCARD_DECKS_SEED` by a `json` entry in `src/manifest.json`. The cards are generated from the question bank by `tools/build-flashcard-decks.js`, which extracts the terms that appear in each certification's approved questions, canonicalizes spelling variants, ranks them most-tested-first, and merges in human-authored definitions from `src/content/flashcard-defs/*.json`. Every card is marked `status: "draft"` until reviewed.
- **Create saved data on demand.** `fcData()` creates the data the first time it's needed. The feature still works after a workspace restore replaces `S.ws`, and people who never open it keep an unchanged workspace. Because of that, flashcards needs no `onBoot`.
- **Use buttons for choices, fields for values.** The certification picker is a row of `aria-pressed` buttons; the domain filter is a `<select>`. For a select, read the value from the element (`el.value`), not the dataset.
- **Reuse the retention engine.** Grading uses the retention engine's `LADDER` (same day, 1, 3, 7, 14, 30 days): "Got it" advances a step, "Missed it" resets to the same-day step and re-inserts the card later in the session. A card is "new" until first graded, "learning" below the 7-day step, "learned" from it.
- **Test against the real build.** `tests/suite/flashcards.js` is the matching test. It uses the real build, covers keyboard use, the domain filter, missed-card re-insertion, and saving across a restart and import merge.

## Bootcamp (V10.1)

The Coach page (`#/coach`, in the Certify group; code in `src/js/features/520-quiz-coach.js`) runs a session one question at a time with instant feedback: a locked answer, a banner, why the answer is right, and why the picked option is wrong. Keys A–D answer and Enter goes on. A finished session opens a diagnostic summary (score against a 70% study benchmark, a domain table with Passing / Borderline / Priority Review badges, the most-missed concepts with a rule of thumb) and three one-click drills (weakest domain 10, targeted trap drill 15, boss battle mix 10) that choose new questions first and weak concepts before the rest. Saved data is `S.ws.coach` (recent sessions, per-concept miss counts, the session in progress). Questions may carry `concept_tag`, `why_correct` and `distractor_explanations { A, B, C, D }`; without them the coach uses the first service, `correct_rationale` and `distractor_rationales` (or the short `distractor_summary`).

The Question Dissector (`src/js/features/540-question-dissector.js`) adds an optional "Dissect first" step before a long scenario question in the Coach: mark the deciding phrases, tag each with a constraint (cost, operational effort, speed, security, availability, scale, skills/time), answer, then compare your marks with the author's and see a trap label per wrong option. It is on for the first ten scenario questions, then a remembered setting on the Coach setup screen, and it never appears in a timed exam simulation. Questions may carry optional `constraints: [{ text, type, deciding }]` and `trap_labels`; without `constraints` the phrases are suggested from a keyword list and labelled "Suggested". Saved data is `S.ws.dissect` (the setting, how many scenarios were dissected, and per-type misses shown as "Constraint you missed most" on Progress).

The Bootcamp pages (`#/bootcamp`, in the Build group) track the hands-on labs of the Cloud Architect Operator Bootcamp: dashboard, library with filters, a page per lab, tracker, portfolio readiness, recommendations from weak quiz domains, and the operating guide. Code is in `src/js/features/410-` to `490-bootcamp-*.js`, registered only through `registerFeature`.

- **Content.** Edit `content-src/bootcamp/`, then run `node tools/bootcamp-extract.js` and rebuild. Don't edit the generated JSON by hand. The extractor copies text word for word and stops if the document's shape changes. Fields the curriculum does not give stay null or empty. Where a brief relies on the common operating contract, the lab page shows the contract text and labels it as such.
- **Ids.** `1.01`–`9.08` for the 72 briefs and `E1`–`E9` for the exemplars. They are permanent.
- **Classification and mapping.** Vendors, domains, cloud mode and portfolio categories (`classification.json`), and the weak-area mapping (`cert-mapping.json`), are editorial and labelled as such in the app. Related certifications are worked out at run time from the exam domains already in the app, so no exam fact is stored in the bootcamp files.
- **Saved data.** `S.ws.bootcamp` holds one record per lab (the curriculum's tracker.csv columns plus notes, evidence checklist, portfolio flag, confidence and dates), focus topics and a short activity log. It is created on first change. It travels in workspace files, in the Bootcamp's own progress file (`cloudwalker-bootcamp-progress`, version 1), and the tracker exports the curriculum's 16-column `tracker.csv`. Imports merge per lab id, newer record wins, unknown fields and lab ids are kept, and malformed files or records are refused with a reason.
- **If the content is broken.** Invalid JSON stops the build and names the file. Valid JSON with the wrong structure builds, but the Bootcamp pages show the list of problems instead, and the rest of the app works.

## Adding content without touching code

The content-pack system (Content updates page) carries questions, lessons, labs and exam profiles, merged by id. For new exams and question fixes, ship a pack rather than editing `src/content/bank/`. Packs need no rebuild and users can see what changed before it merges.

### Published content packs

`content-packs/` holds the AWS practice packs (CLF-C02, AIF-C01, SOA-C03, DVA-C03, DEA-C01, SCS-C03, SAP-C03; 200 questions each). The Pages workflow publishes them at `<site>/packs/<file>.json`, with `packs/index.json` listing versions and checksums. In Content updates, paste one pack address per line (or select several pack files at once) and review the combined preview before merging them in one step. Every question is `generated-practice` and `draft`. Update a pack by replacing its file with a newer `packVersion` and regenerating `index.json`. `builtin-ace-doc-links.json`, `builtin-pca-doc-links.json`, `builtin-pcne-doc-links.json`, `builtin-saa-c03-doc-links.json` and `builtin-az305-doc-links.json` add official documentation links to 154 of 198 ACE, 143 of 198 PCA, 190 of 195 PCNE, 188 of 196 SAA-C03 and 162 of 200 AZ-305 built-in questions; each link was confirmed by a docs search, and questions without a fitting page stay unlinked. The AZ-305 pack replaces the five generic pages that were on all 200 questions with 44 question-specific pages.

`builtin-pca-option-length.json` is a replace-by-id pack for the built-in PCA questions: it rebalances option lengths and fills empty distractor summaries. Its questions keep `origin: reserve` and `needs-review`, so they stay in practice. `builtin-saa-c03-option-length.json` does the same for 196 built-in SAA-C03 questions. `builtin-az305-option-length.json` does the same for 200 built-in AZ-305 questions. `builtin-pcne-option-length.json` does the same for 195 built-in PCNE questions. `builtin-ace-option-length.json` does the same for 198 built-in ACE questions. `builtin-cdl-option-length.json` does the same for 85 built-in CDL questions. `builtin-sy701-option-length.json` does the same for 90 built-in SY0-701 questions. `builtin-aib-option-length.json` does the same for 147 built-in AIB-C01 questions. `builtin-wrong-option-explanations.json` adds wrong-option explanations to 67 built-in questions that lacked them. `builtin-cdl-doc-links.json` adds official Google Cloud documentation links to 79 of the 85 built-in CDL questions; each link was confirmed by a docs search, and questions without a fitting page stay unlinked. `builtin-cdl-doc-links.json` was re-issued as v2026.11.28 after its documentation URLs were rechecked: two dead links were replaced and eight link titles were aligned with the live page titles. `gcp-paa-practice.json` adds the Google Cloud Professional Agentic Architect (PAA) exam profile and 41 draft practice questions, and `gcp-pmle-practice.json` adds the Professional Machine Learning Engineer (PMLE) exam profile and 36 draft practice questions; both follow the official exam guides, carry no documentation links yet, and cover the multiple-choice exam only. `gcp-paa-pmle-labs.json` adds eight draft architecture-design labs (lab-11 to lab-18), four each for the Professional Agentic Architect and Professional Machine Learning Engineer exams, in the same scenario format as the existing labs.

## Rules the build enforces

- Every CSS and JS file in `src/css`, `src/js/core` and `src/js/features` is listed in the manifest, and none is listed twice.
- The bank chunks and the glossary are valid JSON.
- The whole app script compiles.
- The source contains no `\uXXXX` escapes. Write the real character instead.

The project rules still apply: never invent certification facts; new practice content is `generated-practice` and `draft` until a person approves it; never renumber ids; keep WCAG 2.2 AA, keyboard paths, reduced motion and the tablet-first layout.

## Tests

`node tests/run.js` builds the app and opens it in Chromium. **Exact tests** must print the same lines as `tests/expected/<name>.txt`. **Smoke tests** depend on today's date, timers or random option order, so they only have to finish without page errors. After an intended change, review the new output in `tests/.work/<name>.out.txt` and accept it with `node tests/run.js <name> --update`. You can pass part of a test name to run only matching tests, for example `node tests/run.js packs`.
