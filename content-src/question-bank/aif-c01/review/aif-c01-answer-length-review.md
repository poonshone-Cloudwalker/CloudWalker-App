# Answer-length re-authoring review — AIF-C01

Pack file: `content-packs/aws-aif-c01-practice.json`  
Pack version: 2026.12.08  
Checksum: `0b663539ee739d639cb9b737c40b6f3970b12eada197ed7912b959fe5f3da129`

This batch re-authors the options of 2 questions whose correct answer was a length giveaway (correct option >1.25× the second-longest, or <0.6× the second-shortest). The correct answer, `correct_index`, rationale and docLinks are unchanged; only option wording was adjusted so distractors are comparably specific and length no longer signals the answer. Answer-letter counts are therefore unchanged.

---
### aws-aif-c01-019

- **Domain:** 4. Guidelines for Responsible AI (D4) — 4.1 Explain the development of AI systems that are responsible.
- **Type / difficulty:** scenario / easy

**Stem:** A bank's customer assistant must refuse to discuss specific investment recommendations, even when users ask directly. Which Bedrock Guardrails safeguard is designed for this?

- [x] Denied topics guardrail
- [ ] Contextual grounding checks
- [ ] Sensitive information filters
- [ ] Profanity word filters

**Correct rationale:** Denied topics let you define topics that are undesirable in the context of your application, and the guardrail blocks them in user queries and model responses.

**Why distractors are wrong:**
- Contextual grounding checks detect responses that are not grounded in source material. They do not block a subject area.
- Sensitive information filters block or mask data such as PII. Investment advice is a topic, not sensitive data.
- Word filters block specific words or phrases. A whole subject such as investment advice is better handled as a denied topic.

**Docs:**
- [Detect and filter harmful content by using Amazon Bedrock Guardrails - Amazon Bedrock](https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html)

---
### aws-aif-c01-091

- **Domain:** 2. Fundamentals of GenAI (D2) — 2.2 Understand the capabilities and limitations of GenAI for solving business problems.
- **Type / difficulty:** concept / easy

**Stem:** A tester sends the identical prompt to a generative AI model five times and gets five differently worded answers, two of which reach different conclusions. Which disadvantage of generative AI does this illustrate most directly?

- [x] Nondeterministic output
- [ ] Overfitting on the training data
- [ ] Drift in the training data
- [ ] Underfitting the patterns

**Correct rationale:** The AIF-C01 exam guide lists nondeterminism among the disadvantages of GenAI solutions, alongside hallucinations, interpretability and inaccuracy. Different outputs for identical input are what nondeterminism means; Bedrock inference parameters such as temperature control how much randomness is sampled.

**Why distractors are wrong:**
- Overfitting is a training problem where a model fits training data too closely; it does not describe varied outputs for one prompt.
- Data drift is a change in input data over time; here the input did not change at all.
- Underfitting means a model is too simple to learn the patterns; it does not explain varied answers to one prompt.

**Docs:**
- [Content Domain 2: Fundamentals of GenAI - AWS Certified AI Practitioner](https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain2.html)
- [Influence response generation with inference parameters - Amazon Bedrock](https://docs.aws.amazon.com/bedrock/latest/userguide/inference-parameters.html)
