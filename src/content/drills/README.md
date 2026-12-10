# Console drills: authoring notes

Drills live in `drills.json` (`format: "cloudwalker-drills"`, `version: 1`). Check them with `node tools/validate-drills.js`.

A drill has `id, vendor, exams, topic, title, minutes, goal, why, baseCost, steps, checks, costNote, docLinks, origin, reviewStatus`.
New drills are always `origin: "generated-practice"` and `reviewStatus: "draft"`. Link only to official documentation.

Each **step** is one screen: `id` (s1, s2, ...), `screen` (breadcrumb), `title`, `instruction`, `fields`, `submit` (button text),
`nudge`, `hint`, `explain`, and `lenient`.
- A **select** field has options `{ v, l, ok, why, cost }`. Exactly one option is `ok`. Every wrong option needs a friendly `why`
  that says what would really happen. `cost` is an illustrative monthly change in dollars.
- A **toggle** field has `expect` (true or false), a `why` shown when it is wrong, and an optional `cost` when it is on.
- A **strict** step only moves on when every field is right. A **lenient** step (`lenient: true`) accepts any choice, warns about
  it, and lets the final checks flag it. Use lenient steps for judgement calls such as how broad a permission should be.

**Checks** run at the end against what the learner accepted: `{ label, step, field, equals, pass, fail }`.

Keep drills to 2 to 6 steps and 8 to 10 minutes. Use plain language, avoid logos, and never imply the drill is a real console.
