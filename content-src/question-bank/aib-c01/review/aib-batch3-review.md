# AIB-C01 batch 3 (Domain 3, aws-aib-253..276)

All drafts (`origin: generated-practice`, `reviewStatus: draft`). Bold = correct answer.

## aws-aib-253 · Skill 3.1.1 · scenario · easy
A voice assistant records customer calls to improve its answers, and the team plans to keep every recording forever "in case it's useful." Which responsible AI dimension is most at risk?

- **A. Privacy, because data should be kept only as long as needed**
- B. Explainability, because recordings can't explain decisions  
  _Why not:_ Explainability concerns how decisions are made.
- C. Robustness, because recordings make the model less stable  
  _Why not:_ Retention doesn't affect model stability.
- D. Fairness, because recordings favor some languages  
  _Why not:_ Nothing here shows unequal treatment.

**Why:** Privacy includes collecting and keeping only the data needed, for no longer than needed. Indefinite retention increases exposure without a clear purpose.

Docs: [Responsible AI – Building AI Responsibly – AWS](https://aws.amazon.com/machine-learning/responsible-ai/)

## aws-aib-254 · Skill 3.1.1 · scenario · easy
Claims handlers keep overriding an AI tool's fraud flags because it shows only "high risk" with no reasons. Which responsible AI dimension would most improve trust and use?

- A. Safety, by blocking harmful content in the tool  
  _Why not:_ The issue isn't harmful content.
- B. Privacy, by hiding more claim details  
  _Why not:_ Hiding details makes the tool harder to trust.
- **C. Explainability, by showing the main factors behind each flag**
- D. Controllability, by removing the override button  
  _Why not:_ Removing overrides reduces human control.

**Why:** Explainability helps people understand why a system produced an output. Showing the main factors behind each flag lets handlers judge it and builds appropriate trust.

Docs: [Responsible AI – Building AI Responsibly – AWS](https://aws.amazon.com/machine-learning/responsible-ai/), [Fairness, model explainability and bias detection with SageMaker Clarify - Amazon SageMaker AI](https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-configure-processing-jobs.html)

## aws-aib-255 · Skill 3.1.2 · scenario · hard
Marketing wants to launch a public generative AI chatbot two weeks early for a trade show, which would skip the planned safety testing. What should the business leader do?

- A. Launch early, since a trade show is a rare opportunity  
  _Why not:_ Skipping safety testing exposes the public to untested risks.
- B. Launch early, but only for customers who complain least  
  _Why not:_ Targeting customers this way doesn't make it safe.
- C. Cancel the chatbot project entirely to avoid any risk  
  _Why not:_ Canceling is an overreaction when a safer option exists.
- **D. Keep the safety testing, and show a limited demo at the show instead**

**Why:** When business goals conflict with responsible AI, leaders look for options that meet the goal without dropping key safeguards, such as a controlled demo while testing finishes.

Docs: [Responsible AI Lens - AWS Well-Architected Framework - Responsible AI Lens](https://docs.aws.amazon.com/wellarchitected/latest/responsible-ai-lens/responsible-ai-lens.html)

## aws-aib-256 · Skill 3.1.2 · scenario · hard
A product team says recommendations would improve if the model used customers' precise location history, which customers haven't agreed to share for this purpose. What is the responsible choice?

- A. Use the data, because better recommendations benefit customers  
  _Why not:_ Benefit doesn't replace consent.
- **B. Don't use it without consent; improve with data customers agreed to share**
- C. Use it, but avoid mentioning it in the privacy notice  
  _Why not:_ Hiding use violates transparency.
- D. Buy similar location data from a broker instead  
  _Why not:_ Buying the data doesn't fix the lack of consent.

**Why:** Personalization gains don't override privacy and consent. The responsible path is to use data customers agreed to, or to seek consent transparently.

Docs: [Responsible AI – Building AI Responsibly – AWS](https://aws.amazon.com/machine-learning/responsible-ai/)

## aws-aib-257 · Skill 3.1.3 · concept · easy
When should a responsible AI impact assessment first take place for a new AI initiative?

- **A. During use-case intake and planning**
- B. Only after a customer complaint arrives  
  _Why not:_ Waiting for complaints means harm has already happened.
- C. In the final week before production launch  
  _Why not:_ Late reviews force costly rework or rushed approvals.
- D. Only when a regulator formally requests it  
  _Why not:_ Responsible AI shouldn't depend on regulator requests.

**Why:** Governance by design builds responsible AI into planning from the start, when it's cheapest to change course, rather than adding it late.

Docs: [Responsible AI Lens - AWS Well-Architected Framework - Responsible AI Lens](https://docs.aws.amazon.com/wellarchitected/latest/responsible-ai-lens/responsible-ai-lens.html)

## aws-aib-258 · Skill 3.1.3 · scenario · hard
A project plan for an AI hiring assistant includes development and launch tasks, but no time or budget for bias testing, documentation, or reviews. What is the risk?

- A. None; responsible AI work can be done by volunteers later  
  _Why not:_ Unplanned work rarely gets done properly.
- B. The project will finish too early  
  _Why not:_ Finishing early isn't the risk.
- **C. Responsible AI work gets squeezed out or rushed**
- D. The model will be too accurate  
  _Why not:_ Accuracy isn't the risk.

**Why:** Governance by design means planning and funding responsible AI activities as project tasks. Without time and budget, they're skipped or rushed under deadline pressure.

Docs: [Responsible AI Lens - AWS Well-Architected Framework - Responsible AI Lens](https://docs.aws.amazon.com/wellarchitected/latest/responsible-ai-lens/responsible-ai-lens.html)

## aws-aib-259 · Skill 3.1.4 · concept · hard
Which Amazon Bedrock Guardrails capability helps detect generated answers that aren't supported by the provided source material?

- A. Denied topics  
  _Why not:_ Denied topics block subjects, not unsupported claims.
- B. Word filters  
  _Why not:_ Word filters block specific words.
- **C. Contextual grounding check**
- D. Model invocation logging  
  _Why not:_ Logging records activity; it doesn't check grounding.

**Why:** The contextual grounding check evaluates whether a response is grounded in the source information and relevant to the query, helping filter hallucinations.

Docs: [Use contextual grounding check to filter hallucinations in responses - Amazon Bedrock](https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-contextual-grounding-check.html)

## aws-aib-260 · Skill 3.1.4 · scenario · easy
A wellness app's chatbot sometimes receives messages suggesting a user may be in crisis. What safeguard should be in place?

- A. Let the chatbot handle them like any other message  
  _Why not:_ High-risk situations need human judgment.
- B. Ignore those messages to limit the company's liability  
  _Why not:_ Ignoring them could cause serious harm.
- C. Ask the user to rephrase the message more calmly  
  _Why not:_ Rephrasing doesn't get the user help.
- **D. Escalate to trained humans and share crisis resources**

**Why:** Escalation criteria route sensitive or high-risk situations to qualified people. Crisis messages need human handling and appropriate resources.

Docs: [Detect and filter harmful content by using Amazon Bedrock Guardrails - Amazon Bedrock](https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html)

## aws-aib-261 · Skill 3.2.1 · scenario · hard
An AI governance council meets monthly, but decisions stall because members only advise and nobody has authority to approve or reject a use case. What should be fixed?

- A. Meet weekly so the same advice is given more often  
  _Why not:_ More meetings don't create decision authority.
- B. Remove legal and compliance members to speed things up  
  _Why not:_ Removing them weakens governance.
- **C. Define clear decision rights and accountable approvers**
- D. Let each project team approve its own use cases  
  _Why not:_ Self-approval removes oversight.

**Why:** Effective governance needs cross-functional representation and clear accountability, including who has authority to make decisions.

Docs: [Responsible AI Lens - AWS Well-Architected Framework - Responsible AI Lens](https://docs.aws.amazon.com/wellarchitected/latest/responsible-ai-lens/responsible-ai-lens.html)

## aws-aib-262 · Skill 3.2.2 · scenario · easy
A company plans to offer its AI-powered hiring tool in a new country. What should it check before launch?

- **A. Whether the country's laws place requirements on AI used in hiring**
- B. Whether the country's flag colors match its branding  
  _Why not:_ Branding isn't a compliance issue.
- C. Whether competitors already sell office furniture there  
  _Why not:_ Furniture sales are irrelevant.
- D. Whether the local currency is stronger than its own  
  _Why not:_ Currency strength isn't a compliance issue.

**Why:** Regulatory compliance risks vary by jurisdiction. AI in employment decisions is often regulated, so local requirements must be checked before launch.

Docs: [AWS Certified AI Business Strategist (AIB-C01) - AWS Certified AI Business Strategist](https://docs.aws.amazon.com/aws-certification/latest/ai-business-strategist-01/ai-business-strategist-01.html)

## aws-aib-263 · Skill 3.2.2 · scenario · hard
A lender uses a vendor's AI model to make credit decisions. When a regulator questions a decision, the lender says the vendor is responsible. Why is this a weak position?

- A. Because vendors are never allowed to sell AI models to lenders  
  _Why not:_ Buying models is allowed.
- **B. Because the lender stays accountable for decisions made in its business**
- C. Because regulators only ever question the vendors directly  
  _Why not:_ Regulators hold the regulated business accountable.
- D. Because the vendor's model is always more accurate than its own  
  _Why not:_ Accuracy isn't the point.

**Why:** Using a third-party model doesn't transfer regulatory accountability. The lender remains responsible for compliant decisions and must govern the vendor model like its own.

Docs: [Shared Responsibility Model - Amazon Web Services (AWS)](https://aws.amazon.com/compliance/shared-responsibility-model/)

## aws-aib-264 · Skill 3.2.3 · scenario · hard
Any employee can edit the system prompt of a customer-facing AI assistant, and one edit caused it to promise unapproved discounts. Which control fits best?

- A. Hide the assistant from customers over each weekend  
  _Why not:_ Weekend hiding doesn't control changes.
- B. Train the assistant to ignore its system prompt entirely  
  _Why not:_ The system prompt is how the assistant is directed.
- C. Let customers edit the prompt too, to balance it out  
  _Why not:_ That increases risk.
- **D. Restrict prompt edits to authorized roles, with logging**

**Why:** Access controls should limit who can change an AI system's configuration, such as prompts, with approvals and audit logs, like any production change.

Docs: [AWS Certified AI Business Strategist (AIB-C01) - AWS Certified AI Business Strategist](https://docs.aws.amazon.com/aws-certification/latest/ai-business-strategist-01/ai-business-strategist-01.html)

## aws-aib-265 · Skill 3.2.3 · scenario · medium
An internal assistant uses RAG over all company documents. A junior employee asks it about salaries and gets details from confidential HR files. What should the business require?

- **A. Retrieval that respects each user's existing document permissions**
- B. A larger model that understands confidentiality better  
  _Why not:_ Model size doesn't enforce access rights.
- C. A warning banner saying answers may be confidential  
  _Why not:_ A banner doesn't prevent disclosure.
- D. Removing the ability to ask any HR questions  
  _Why not:_ Blocking all HR questions removes useful answers.

**Why:** AI systems must honor data security measures. Retrieval should only return content the asking user is already permitted to see.

Docs: [Retrieve data and generate AI responses with Amazon Bedrock Knowledge Bases - Amazon Bedrock](https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html)

## aws-aib-266 · Skill 3.2.3 · scenario · hard
Prompts sent to an internal AI assistant are logged for quality review, and they often contain customer personal data. Who should be able to read these logs?

- A. Every employee, so that there is full transparency  
  _Why not:_ Broad access exposes personal data.
- **B. Only authorized reviewers who need them, with access logged**
- C. Any vendor that asks the company for a copy of them  
  _Why not:_ Vendors need a contract and a legitimate need.
- D. Nobody internally, so the logs should be made public  
  _Why not:_ Public logs would expose personal data.

**Why:** Logs that contain sensitive data need the same protection as the data itself: least-privilege access for those who need it, with access recorded.

Docs: [Shared Responsibility Model - Amazon Web Services (AWS)](https://aws.amazon.com/compliance/shared-responsibility-model/)

## aws-aib-267 · Skill 3.2.4 · concept · medium
When classifying AI systems by risk to decide how much governance each needs, which factor most raises a system's risk tier?

- A. The number of words shown in its user interface  
  _Why not:_ Interface length doesn't drive risk.
- B. The color scheme and layout of its dashboard  
  _Why not:_ Colors don't drive risk.
- **C. Its potential impact on people's rights or safety**
- D. The programming language that it was built with  
  _Why not:_ Language choice doesn't drive risk.

**Why:** Risk classification frameworks weigh the potential impact on individuals and the business. Systems that affect rights, safety, or finances get stricter governance.

Docs: [AWS Certified AI Business Strategist (AIB-C01) - AWS Certified AI Business Strategist](https://docs.aws.amazon.com/aws-certification/latest/ai-business-strategist-01/ai-business-strategist-01.html)

## aws-aib-268 · Skill 3.2.4 · scenario · hard
An AI summarizer was classified as low risk for internal meeting notes. The team now wants to use it to summarize patient records for doctors. What should happen?

- **A. Reassess its risk classification for the new use before expanding**
- B. Keep the low-risk tier, since the model is unchanged  
  _Why not:_ The same model can be high risk in a new use.
- C. Skip review, since doctors will read the summaries  
  _Why not:_ Human readers don't remove the need for review.
- D. Use it first and classify it after six months  
  _Why not:_ Classification should come before use.

**Why:** Risk classification depends on use, not only the model. A new, higher-impact use requires reassessment and the governance that matches the new tier.

Docs: [AWS Certified AI Business Strategist (AIB-C01) - AWS Certified AI Business Strategist](https://docs.aws.amazon.com/aws-certification/latest/ai-business-strategist-01/ai-business-strategist-01.html)

## aws-aib-269 · Skill 3.3.1 · scenario · easy
An AI claims-routing system has just gone live. What should the business owner ask for to spot problems early?

- A. A yearly printed report on the system's performance  
  _Why not:_ Yearly reports are far too slow.
- B. Nothing further, since pre-launch testing already passed  
  _Why not:_ Production conditions differ from testing.
- C. A survey of the project team's opinions each quarter  
  _Why not:_ Team opinions don't monitor live performance.
- **D. A dashboard of key metrics with thresholds and alerts**

**Why:** AI systems in production need monitoring mechanisms, with key metrics, thresholds, and alerts, so issues are caught quickly.

Docs: [Data and model quality monitoring with Amazon SageMaker Model Monitor - Amazon SageMaker AI](https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor.html)

## aws-aib-270 · Skill 3.3.1 · scenario · hard
A public AI assistant posts offensive replies that spread on social media. Which control would have helped the company respond fastest?

- A. A larger marketing budget for the assistant's launch  
  _Why not:_ Marketing doesn't help contain harm.
- **B. An AI incident process with owners and a kill switch**
- C. A policy that only executives may use the assistant  
  _Why not:_ Limiting users doesn't help public incidents.
- D. A plan to retrain the underlying model once a year  
  _Why not:_ Yearly retraining is far too slow.

**Why:** AI systems need incident response: named owners, escalation paths, and the ability to disable or roll back the feature quickly when harm occurs.

Docs: [AWS Certified AI Business Strategist (AIB-C01) - AWS Certified AI Business Strategist](https://docs.aws.amazon.com/aws-certification/latest/ai-business-strategist-01/ai-business-strategist-01.html)

## aws-aib-271 · Skill 3.3.2 · concept · hard
A model tested fairly on one country's customers is deployed unchanged in a country with a very different population, and outcomes become unequal. At which lifecycle stage was the bias introduced?

- A. Data collection, because the original data was wrong  
  _Why not:_ The data was fine for the original country.
- B. Problem definition, because the goal was unclear  
  _Why not:_ The goal wasn't the problem.
- C. Labeling, because the labels were applied inconsistently  
  _Why not:_ Labels weren't the issue.
- **D. Deployment, on a population it wasn't built for**

**Why:** Bias can enter at any lifecycle stage. Here it arose at deployment, by using the model in a context that differs from the one it was developed and tested for.

Docs: [Fairness, model explainability and bias detection with SageMaker Clarify - Amazon SageMaker AI](https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-configure-processing-jobs.html)

## aws-aib-272 · Skill 3.3.2 · scenario · medium
A credit model was fair at launch, but the applicant population is changing. Which practice detects whether outcomes become unequal over time?

- **A. Ongoing bias drift monitoring of production predictions**
- B. Rechecking the launch fairness report once more  
  _Why not:_ A launch report can't show later drift.
- C. Asking applicants whether they feel treated fairly  
  _Why not:_ Self-reports aren't systematic monitoring.
- D. Increasing the model's maximum output length  
  _Why not:_ Output length is unrelated.

**Why:** Bias can drift as data changes. Ongoing monitoring of production predictions, such as SageMaker Clarify bias drift monitoring, detects it.

Docs: [Bias drift for models in production - Amazon SageMaker AI](https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-model-monitor-bias-drift.html)

## aws-aib-273 · Skill 3.3.3 · scenario · easy
A support assistant sometimes repeats customers' phone numbers and account numbers in its replies. Which Amazon Bedrock Guardrails feature helps?

- A. Denied topics for investment advice  
  _Why not:_ Denied topics block subjects, not data types.
- **B. Sensitive information filters to mask it**
- C. Word filters for profanity and slurs  
  _Why not:_ Profanity filters don't target personal data.
- D. Model evaluation jobs run each week  
  _Why not:_ Evaluation jobs assess models; they don't filter live replies.

**Why:** Guardrails sensitive information filters can detect and mask or block personal information, such as phone and account numbers, in prompts and responses.

Docs: [Detect and filter harmful content by using Amazon Bedrock Guardrails - Amazon Bedrock](https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html)

## aws-aib-274 · Skill 3.3.3 · scenario · hard
A publisher wants to fine-tune a model on a large set of third-party articles it can read through a subscription. What should be confirmed first?

- A. That the articles are all written in English  
  _Why not:_ Language isn't an IP issue.
- B. That the articles are long enough to be useful  
  _Why not:_ Length isn't an IP issue.
- C. That the articles are popular with its readers  
  _Why not:_ Popularity isn't an IP issue.
- **D. That its license allows training AI on them**

**Why:** Access to content doesn't always include the right to use it for AI training. Intellectual property and license terms must be confirmed before training.

Docs: [AWS Certified AI Business Strategist (AIB-C01) - AWS Certified AI Business Strategist](https://docs.aws.amazon.com/aws-certification/latest/ai-business-strategist-01/ai-business-strategist-01.html)

## aws-aib-275 · Skill 3.3.3 · scenario · hard
Developers use an AI coding assistant, and legal worries some suggestions may closely match open-source code with license obligations. Which mitigation fits best?

- A. Ban developers from reading any open-source code at all  
  _Why not:_ Banning reading open-source doesn't address AI output.
- B. Delete the company's code repository to start over  
  _Why not:_ Deleting code isn't a mitigation.
- C. Hide the use of AI coding tools from the legal team  
  _Why not:_ Hiding use increases risk.
- **D. Flag suggestions that match licensed code, and review them**

**Why:** IP risk in AI output can be managed with tools that detect and reference similar open-source code and its license, combined with review before use.

Docs: [AWS Certified AI Business Strategist (AIB-C01) - AWS Certified AI Business Strategist](https://docs.aws.amazon.com/aws-certification/latest/ai-business-strategist-01/ai-business-strategist-01.html)

## aws-aib-276 · Skill 3.3.4 · scenario · easy
An upstream system starts sending prices in cents instead of dollars, and an AI forecasting tool's results suddenly become unreliable. What kind of risk is this?

- A. A fairness risk  
  _Why not:_ Fairness concerns unequal treatment.
- B. An intellectual property risk  
  _Why not:_ IP concerns ownership and rights.
- **C. A data quality degradation risk**
- D. A transparency risk  
  _Why not:_ Transparency concerns openness about AI use.

**Why:** Changes or errors in input data degrade AI reliability. Monitoring data quality, and validating inputs, catches such problems.

Docs: [Data and model quality monitoring with Amazon SageMaker Model Monitor - Amazon SageMaker AI](https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor.html)
