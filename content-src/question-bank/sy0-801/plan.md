# SY0-801 (CompTIA Security+ V8): additions to the SY0-701 bank

## Why additions only

CompTIA launched Security+ V8 (SY0-801) on November 17, 2026 and calls it the recommended version. SY0-701 (V7) stays available in English until June 11, 2027. The SY0-701 bank already has 300 questions, so this pack adds only what is new or changed in V8 and does not copy the V7 bank.

## Sources

- CompTIA Security+ V8 page, comptia.org/en/certifications/security/v8 (exam summary: five domains, weights 16 / 24 / 19 / 27 / 14, up to 90 questions, 90 minutes, passing score 750 on 100-900, English only).
- Published summaries of the V8 objectives (27 objectives; new objective 2.6 on AI threats and vulnerabilities; large language models in 2.4; AI capabilities in 4.6).
- NIST AI 100-2e2025 (attack names and stages) and OWASP GenAI Security Project (prompt injection, excessive agency) for the AI questions.
- The full objectives PDF could not be read, so objective wording and sub-topics beyond the summaries are unconfirmed. Review before approving.

## Contents (41 draft questions, comptia-sy801-001 to 041)

| Domain | Objective | Questions |
|---|---|---|
| 1. General Security Concepts | 1.1 concepts and controls (zero trust, compensating, directive, honeytoken, gap analysis) | 6 |
| | 1.2 change management | 2 |
| | 1.3 cryptographic solutions | 3 |
| 2. Threats, Vulnerabilities, and Attacks | 2.3 vectors (AI deepfakes) | 1 |
| | 2.4 attack surface (LLM retrieval, output handling, secrets in prompts) | 3 |
| | 2.6 AI threats (poisoning, evasion, injection, jailbreak, privacy, hallucination, bias, agents) | 18 |
| 4. Security Operations | 4.6 automation and AI capabilities | 7 |
| | 4.8 investigation sources | 1 |

Domains 3 and 5 have no new questions: V8 changes there are small and the SY0-701 bank already covers them.

## Behavior in the app

- New exam SY0-801 with V8 domain weights; the SY0-701 note now says V8 has launched.
- Every question is `origin: generated-practice`, `reviewStatus: draft`, so it shows only when "Include draft questions" is on in Content updates.
- Build: `python3 -I content-src/question-bank/sy0-801/build.py . content-packs/comptia-sy0-801-practice.json batch1 batch2 batch3`
