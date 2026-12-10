# Question bank expansion sources

Sources for the content packs that bring each exam to 300 questions.
Every generated question is `origin: generated-practice`, `reviewStatus: draft`.

| Path | What it is |
|---|---|
| `gap-table.md` | Step 1 gap measurement for all 17 exams (origin/main, 2026-11-29) |
| `<exam>/plan.md` | Per-objective plan for that exam, from the official exam guide |
| `<exam>/batchN.py` | Question source, one batch per file, with the docLinks it cites |
| `<exam>/build.py` | Builds `content-packs/<vendor>-<exam>-practice-2.json` and runs the structural checks |
| `<exam>/review/` | Readable review copies of each batch |
| `tools/appcheck.js` | Imports packs through the built app (`node build.js` first) and prints the app's validator result |
| `tools/review.py` | Renders a pack range as a Markdown review document |
| `tools/gap.py`, `table.py`, `branches.py` | Gap measurement scripts |

Rebuild the PAA pack:

```
python3 -I content-src/question-bank/paa/build.py . content-packs/gcp-paa-practice-2.json batch1 batch2 batch3 batch4 batch5 batch6
node build.js
node content-src/question-bank/tools/appcheck.js "$PWD/dist/BluePrint_CloudWalker.html" "$PWD/content-packs/gcp-paa-practice.json" "$PWD/content-packs/gcp-paa-practice-2.json"
```

`content-packs/index.json` is not updated until the owner approves a PR.
