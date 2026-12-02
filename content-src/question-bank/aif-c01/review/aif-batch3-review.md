# AIF-C01 batch 3 review (Domains 4-5, 28 questions)

All drafts (`origin: generated-practice`, `reviewStatus: draft`). Bold = correct answer.

## aws-aif-c01-273 · Skill 4.1.1 · concept · easy
Which responsible AI dimension is about producing correct outputs even when inputs are unexpected or adversarial?

- **A. Veracity and robustness**
- B. Explainability  
  _Why not:_ Explainability is about understanding and evaluating system outputs.
- C. Controllability  
  _Why not:_ Controllability is about mechanisms to monitor and steer system behaviour.
- D. Privacy and security  
  _Why not:_ Privacy and security cover obtaining, using and protecting data and models.

**Why:** AWS describes veracity and robustness as achieving correct system outputs, even with unexpected or adversarial inputs.

Docs: [Responsible AI - Building AI Responsibly - AWS](https://aws.amazon.com/ai/responsible-ai/)

## aws-aif-c01-274 · Skill 4.1.2 · scenario · easy
A bank's support assistant must never give personalised investment advice, however a customer phrases the request. Which Amazon Bedrock feature enforces this?

- A. A higher temperature setting for the model  
  _Why not:_ Temperature controls randomness, not which topics are allowed.
- **B. A denied topic in Amazon Bedrock Guardrails**
- C. Provisioned Throughput for the support model  
  _Why not:_ Provisioned Throughput reserves capacity; it doesn't restrict content.
- D. A larger knowledge base of investment articles  
  _Why not:_ More investment content would make such advice more likely, not less.

**Why:** Bedrock Guardrails lets you define denied topics in natural language. The guardrail detects and blocks user inputs and model responses that fall within those topics.

Docs: [Block denied topics to help remove harmful content - Amazon Bedrock](https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-denied-topics.html)

## aws-aif-c01-275 · Skill 4.1.3 · scenario · easy
Two models meet a team's accuracy requirement. One is much smaller and needs far less compute per request. With sustainability as a goal, which should the team choose?

- A. The larger model, because larger models are always fairer  
  _Why not:_ Size doesn't guarantee fairness, and it uses more energy.
- B. Both models at once, so each answer can be compared  
  _Why not:_ Running both doubles the resources used.
- **C. The smaller model, because it uses less energy per request**
- D. Whichever model has the longest context window  
  _Why not:_ Context window size isn't the requirement here.

**Why:** Responsible model selection includes environmental impact. When both models meet the requirement, the smaller one uses fewer resources for the same outcome, in line with the Well-Architected sustainability pillar.

Docs: [Sustainability Pillar - AWS Well-Architected Framework](https://docs.aws.amazon.com/wellarchitected/latest/sustainability-pillar/sustainability-pillar.html)

## aws-aif-c01-276 · Skill 4.1.4 · scenario · medium
A marketing team publishes AI-generated images that closely resemble a famous cartoon character owned by another company. What is the main legal risk?

- A. A data residency breach  
  _Why not:_ Residency concerns where data is stored or processed.
- B. A model drift incident  
  _Why not:_ Drift concerns changing data over time.
- C. A service quota violation  
  _Why not:_ Quotas are service limits, not legal risks.
- **D. An IP infringement claim**

**Why:** Generated content that reproduces protected works can lead to intellectual property infringement claims. Legal and brand review of generated content reduces that risk.

Docs: [Content Domain 4: Guidelines for Responsible AI - AWS Certified AI Practitioner (AIF-C01)](https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain4.html)

## aws-aif-c01-277 · Skill 4.1.5 · concept · easy
Which dataset characteristic most reduces the risk that a model performs poorly for underrepresented groups?

- **A. Inclusive data that covers all the groups the model serves**
- B. A dataset drawn from one source to keep it consistent  
  _Why not:_ A single source can miss whole groups of users.
- C. The largest dataset available, whatever its make-up  
  _Why not:_ Size alone doesn't fix missing or skewed groups.
- D. Data collected only from the company's top customers  
  _Why not:_ Top customers may not represent everyone served.

**Why:** Datasets should be inclusive, diverse, curated and balanced so that every group the model serves is represented in the data it learns from.

Docs: [Content Domain 4: Guidelines for Responsible AI - AWS Certified AI Practitioner (AIF-C01)](https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain4.html)

## aws-aif-c01-278 · Skill 4.1.6 · scenario · hard
A face-matching model was trained mostly on photos of younger, lighter-skinned adults. In testing, its error rate is several times higher for older and darker-skinned people. What best explains this?

- A. The model's temperature is set too high  
  _Why not:_ Temperature is a generative-model setting and doesn't explain group-specific errors.
- **B. Unrepresentative training data biases results by group**
- C. The test set is larger than the training set  
  _Why not:_ Test-set size doesn't cause higher error for particular groups.
- D. The endpoint uses too few instances  
  _Why not:_ Instance count affects capacity, not accuracy for a group.

**Why:** When some groups are underrepresented in training data, the model learns less about them and makes more errors for those groups. Bias in data shows up as unequal accuracy across demographic groups.

Docs: [What is Overfitting? - Overfitting in Machine Learning Explained - AWS](https://aws.amazon.com/what-is/overfitting/)

## aws-aif-c01-279 · Skill 4.1.7 · scenario · medium
A credit model's overall accuracy looks good, but older applicants complain about unfair rejections. What should the team do first to check for bias?

- A. Retrain on twice as much data  
  _Why not:_ More of the same data can preserve the same bias.
- B. Raise the approval threshold for everyone  
  _Why not:_ A blanket change doesn't show whether one group is treated differently.
- **C. Compare model metrics for each age group**
- D. Replace the model with a larger one  
  _Why not:_ A larger model doesn't by itself diagnose or fix bias.

**Why:** Subgroup analysis compares performance metrics, such as error and rejection rates, across groups. An overall average can hide poor results for one group.

Docs: [Content Domain 4: Guidelines for Responsible AI - AWS Certified AI Practitioner (AIF-C01)](https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain4.html)

## aws-aif-c01-280 · Skill 4.1.7 · scenario · hard
A team suspects that labels for its toxicity-classification training data are inconsistent because many annotators worked quickly. Which practice best detects the problem?

- A. Raise the model's temperature during training  
  _Why not:_ Temperature is an inference setting and doesn't check labels.
- B. Double the training epochs to average out errors  
  _Why not:_ More training on bad labels reinforces the errors.
- C. Deploy the model and wait for user complaints  
  _Why not:_ Waiting for complaints exposes users to a biased model.
- **D. Have experts audit a sample and measure label agreement**

**Why:** Analysing label quality, for example by having experts audit a sample and measuring agreement between annotators, reveals inconsistent labels before they bias the model.

Docs: [Content Domain 4: Guidelines for Responsible AI - AWS Certified AI Practitioner (AIF-C01)](https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain4.html)

## aws-aif-c01-281 · Skill 4.2.1 · concept · easy
Which model is generally the most transparent about how it reaches a decision?

- **A. A small decision tree whose rules can be read**
- B. A deep neural network with millions of weights  
  _Why not:_ Millions of weights can't be read as decision rules.
- C. A large language model with billions of parameters  
  _Why not:_ LLM reasoning isn't directly inspectable.
- D. An ensemble of hundreds of boosted models  
  _Why not:_ Hundreds of combined models are hard to trace.

**Why:** Transparent models, such as small decision trees or linear models, have logic that people can inspect directly. Large neural networks and big ensembles are harder to interpret.

Docs: [Content Domain 4: Guidelines for Responsible AI - AWS Certified AI Practitioner (AIF-C01)](https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain4.html)

## aws-aif-c01-282 · Skill 4.2.2 · concept · easy
What is the main purpose of Amazon SageMaker Model Cards?

- A. Speeding up inference for deployed models  
  _Why not:_ Model cards are documentation; they don't change performance.
- B. Encrypting model artifacts stored in Amazon S3  
  _Why not:_ Encryption is handled by services such as AWS KMS.
- **C. Documenting a model's use, risks and performance**
- D. Generating synthetic data for model training  
  _Why not:_ Model cards don't generate data.

**Why:** Model cards document key details about a model in one place, such as intended use, risk rating, training details, metrics and evaluation results. That supports governance, audits and responsible AI practices.

Docs: [Amazon SageMaker Model Cards - Amazon SageMaker AI](https://docs.aws.amazon.com/sagemaker/latest/dg/model-cards.html)

## aws-aif-c01-283 · Skill 4.2.2 · scenario · medium
A research institute must be able to inspect a model's weights, review documentation about its training data, and confirm that its licence allows commercial use. Which option best supports this?

- A. A closed model reached only through a chat website  
  _Why not:_ A closed chat service doesn't expose weights or data details.
- **B. An open-weight model with published data notes and licence**
- C. Any model with the highest public benchmark score  
  _Why not:_ Benchmark scores say nothing about transparency or licensing.
- D. A model chosen by the lowest price per token  
  _Why not:_ Price doesn't indicate transparency or licence terms.

**Why:** Open models with published weights, documentation of their training data and clear licence terms give more transparency than closed models whose internals and data aren't disclosed.

Docs: [Content Domain 4: Guidelines for Responsible AI - AWS Certified AI Practitioner (AIF-C01)](https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain4.html)

## aws-aif-c01-284 · Skill 4.2.3 · scenario · hard
For a medical triage tool, a complex ensemble is 2% more accurate than a simpler model, but clinicians can't follow its reasoning, and regulators require explanations. What is the best way to frame the decision?

- A. Always choose the most accurate model, whatever the context  
  _Why not:_ Ignoring explainability can breach regulatory requirements.
- B. Always choose the simplest model, whatever the accuracy  
  _Why not:_ Ignoring accuracy can harm patients through avoidable errors.
- C. Choose by training time, since that drives total cost  
  _Why not:_ Training time isn't the deciding factor here.
- **D. Weigh interpretability against performance for this use**

**Why:** Choosing a model involves a tradeoff between interpretability and performance. In regulated, high-stakes settings, a slightly less accurate model that people can understand and explain is often the responsible choice.

Docs: [Content Domain 4: Guidelines for Responsible AI - AWS Certified AI Practitioner (AIF-C01)](https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain4.html)

## aws-aif-c01-285 · Skill 4.2.4 · concept · medium
Which feature best reflects human-centred design for an explainable AI product recommender?

- **A. Show why each item was suggested and let users rate it**
- B. Hide the AI's involvement so the experience feels seamless  
  _Why not:_ Hiding AI involvement removes transparency.
- C. Remove all user settings so recommendations stay consistent  
  _Why not:_ Removing control prevents users from correcting results.
- D. Display the model's raw probability scores and nothing else  
  _Why not:_ Raw scores without context don't explain anything to most users.

**Why:** Human-centred explainable AI makes decisions transparent to users and gives them feedback mechanisms, so people understand recommendations and can correct them.

Docs: [Content Domain 4: Guidelines for Responsible AI - AWS Certified AI Practitioner (AIF-C01)](https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain4.html)

## aws-aif-c01-286 · Skill 4.2.3 · concept · medium
A public chatbot's team considers publishing its full system prompt and every guardrail rule to be transparent. What tradeoff should it consider?

- A. Publishing the rules would make the model run more slowly  
  _Why not:_ Publishing text doesn't change inference speed.
- B. Publishing the rules would void the model provider's licence  
  _Why not:_ Disclosure doesn't affect licence terms in this way.
- **C. Full detail could help attackers bypass the safety controls**
- D. Publishing the rules would raise the cost per token  
  _Why not:_ Token pricing doesn't depend on what is published.

**Why:** Transparency and safety can pull in different directions. Disclosing a system's purpose, limits and data use builds trust, but publishing exact prompts and filter rules can help attackers craft bypasses.

Docs: [Content Domain 4: Guidelines for Responsible AI - AWS Certified AI Practitioner (AIF-C01)](https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain4.html)

## aws-aif-c01-287 · Skill 5.1.1 · scenario · easy
Applications in a private VPC must call Amazon Bedrock without traffic going over the public internet and without public IP addresses. Which feature fits?

- **A. An interface VPC endpoint powered by AWS PrivateLink**
- B. A NAT gateway in a public subnet  
  _Why not:_ A NAT gateway sends traffic out to public endpoints.
- C. An Amazon CloudFront distribution  
  _Why not:_ CloudFront delivers content to viewers; it doesn't connect a VPC privately to Bedrock.
- D. An internet gateway with strict security groups  
  _Why not:_ An internet gateway routes traffic over the internet.

**Why:** An interface VPC endpoint powered by AWS PrivateLink creates a private connection between a VPC and Amazon Bedrock without an internet gateway, NAT device, VPN or public IP addresses.

Docs: [Use interface VPC endpoints (AWS PrivateLink) to create a private connection between your VPC and Amazon Bedrock](https://docs.aws.amazon.com/bedrock/latest/userguide/vpc-interface-endpoints.html)

## aws-aif-c01-288 · Skill 5.1.1 · scenario · easy
Before fine-tuning, a company must find any personal data, such as names and card numbers, hidden in thousands of files in its Amazon S3 training buckets. Which service helps?

- A. Amazon Inspector  
  _Why not:_ Inspector scans workloads for software vulnerabilities.
- **B. Amazon Macie**
- C. AWS Trusted Advisor  
  _Why not:_ Trusted Advisor checks accounts against best practices.
- D. Amazon Polly  
  _Why not:_ Polly converts text to speech.

**Why:** Amazon Macie uses machine learning and pattern matching to discover sensitive data, such as personally identifiable information, in Amazon S3.

Docs: [What is Amazon Macie? - Amazon Macie](https://docs.aws.amazon.com/macie/latest/user/what-is-macie.html)

## aws-aif-c01-289 · Skill 5.1.1 · scenario · medium
An agent must read each user's calendar in a third-party service on that user's behalf. The team wants credentials managed securely, with an audit trail, using its existing identity provider. Which capability fits?

- A. Amazon Bedrock Prompt Management  
  _Why not:_ Prompt Management stores prompts, not credentials.
- B. Amazon Bedrock Knowledge Bases  
  _Why not:_ Knowledge Bases provide retrieval, not delegated access.
- **C. Amazon Bedrock AgentCore Identity**
- D. Amazon SageMaker Model Cards  
  _Why not:_ Model cards document models.

**Why:** AgentCore Identity manages identity and credentials for agents. It lets agents access AWS resources and third-party services on behalf of users while keeping security controls and audit trails, and it works with existing identity providers.

Docs: [Provide identity and credential management for agent applications with Amazon Bedrock AgentCore Identity](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/identity.html)

## aws-aif-c01-290 · Skill 5.1.1 · scenario · hard
A refunds agent may issue refunds only up to $500 per order, whatever the model decides. The company wants this rule enforced deterministically outside the model. Which approach fits?

- A. Add the rule to the system prompt and lower the temperature  
  _Why not:_ Prompt instructions can be ignored or bypassed.
- B. Fine-tune the model on examples of refunds under $500  
  _Why not:_ Fine-tuning shapes behaviour but doesn't guarantee a limit.
- C. Review a weekly sample of refunds after they are paid  
  _Why not:_ After-the-fact review doesn't prevent overpayment.
- **D. Use Policy in AgentCore to check each tool call at the gateway**

**Why:** Policy in AgentCore evaluates each agent request through an AgentCore Gateway against deterministic policies, written in Cedar, before allowing tool access. That enforces limits even if the model misreads the rule.

Docs: [Policy in Amazon Bedrock AgentCore: Control Agent Interactions](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/policy.html)

## aws-aif-c01-291 · Skill 5.1.2 · concept · medium
What does data lineage record for an ML model?

- **A. Where the data came from and how it was transformed**
- B. The encryption keys that protect each dataset  
  _Why not:_ Keys are managed by AWS KMS; lineage records data history.
- C. The cost of each training job by AWS Region  
  _Why not:_ Cost reporting is a billing function.
- D. The users who are allowed to call the endpoint  
  _Why not:_ Endpoint access is controlled by IAM policies.

**Why:** Data lineage tracks the origins of data and the steps that produced a model, such as datasets, processing jobs and training runs. SageMaker ML Lineage Tracking records these relationships for audit and reproducibility.

Docs: [Amazon SageMaker ML Lineage Tracking - Amazon SageMaker AI](https://docs.aws.amazon.com/sagemaker/latest/dg/lineage-tracking.html)

## aws-aif-c01-292 · Skill 5.1.4 · scenario · medium
Compliance requires a record of every prompt and response sent to Amazon Bedrock models in the account. What should the team enable?

- A. Prompt caching on every request  
  _Why not:_ Caching reuses prompt prefixes; it creates no audit record.
- **B. Bedrock model invocation logging**
- C. A larger context window for the models  
  _Why not:_ Context window size has nothing to do with logging.
- D. Cross-Region inference profiles  
  _Why not:_ Cross-Region inference spreads load; it doesn't log content.

**Why:** Model invocation logging collects request data, response data and metadata for model invocations and delivers them to Amazon CloudWatch Logs or Amazon S3. It is disabled by default.

Docs: [Monitor model invocation using CloudWatch Logs and Amazon S3 - Amazon Bedrock](https://docs.aws.amazon.com/bedrock/latest/userguide/model-invocation-logging.html)

## aws-aif-c01-293 · Skill 5.1.5 · scenario · hard
A RAG assistant sometimes adds details that aren't in the retrieved source documents. The team wants such responses detected and filtered automatically. Which feature fits?

- A. A denied topic listing every product name  
  _Why not:_ Denied topics block subjects; they don't verify facts against sources.
- B. A higher maximum output length  
  _Why not:_ Longer output could add more unsupported detail.
- **C. A Guardrails contextual grounding check**
- D. A word filter for profanity  
  _Why not:_ Profanity filters don't check factual grounding.

**Why:** Contextual grounding checks in Bedrock Guardrails check whether a response is grounded in the reference source and relevant to the query. Responses that add unsupported information can be filtered.

Docs: [Use contextual grounding check to filter hallucinations in responses - Amazon Bedrock](https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-contextual-grounding-check.html)

## aws-aif-c01-294 · Skill 5.1.3 · concept · easy
Which is a privacy-enhancing technique to apply before using customer records to fine-tune a model?

- A. Duplicating records so rare customers are weighted equally  
  _Why not:_ Duplicating records doesn't protect privacy.
- B. Storing the raw records in a public S3 bucket for reviewers  
  _Why not:_ Public buckets expose the data.
- C. Adding customer names to each prompt for personalisation  
  _Why not:_ Adding names increases exposure of personal data.
- **D. Masking or removing personal identifiers from the records**

**Why:** Privacy-enhancing practices include masking, anonymising or removing personal data before it is used for training, so the model can't learn or reveal it.

Docs: [Remove PII from conversations by using sensitive information filters - Amazon Bedrock](https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-sensitive-filters.html)

## aws-aif-c01-295 · Skill 5.2.1 · concept · easy
Which AWS service gives on-demand access to AWS security and compliance reports, such as SOC reports, for auditors?

- **A. AWS Artifact**
- B. AWS Config  
  _Why not:_ Config records and evaluates your resource configurations.
- C. Amazon Inspector  
  _Why not:_ Inspector scans workloads for vulnerabilities.
- D. AWS CloudTrail  
  _Why not:_ CloudTrail records API activity in your account.

**Why:** AWS Artifact provides on-demand access to AWS security and compliance reports and selected online agreements.

Docs: [What is AWS Artifact? - AWS Artifact](https://docs.aws.amazon.com/artifact/latest/ug/what-is-aws-artifact.html)

## aws-aif-c01-296 · Skill 5.2.1 · scenario · easy
Someone changed the configuration of a production guardrail last night. Security needs to know which identity made the API call and when. Which service records this?

- A. Amazon Macie  
  _Why not:_ Macie discovers sensitive data in S3.
- **B. AWS CloudTrail**
- C. AWS Artifact  
  _Why not:_ Artifact provides AWS compliance reports.
- D. Amazon Comprehend  
  _Why not:_ Comprehend analyses text.

**Why:** AWS CloudTrail records API activity in an AWS account, including who made a call, when, and from where, which supports auditing and investigation.

Docs: [What Is AWS CloudTrail? - AWS CloudTrail](https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-user-guide.html)

## aws-aif-c01-297 · Skill 5.2.1 · scenario · easy
A company must continuously check that every S3 bucket holding training data stays encrypted, and be alerted when one drifts out of compliance. Which service fits?

- A. Amazon Polly  
  _Why not:_ Polly converts text to speech.
- B. AWS Artifact  
  _Why not:_ Artifact provides compliance reports about AWS itself.
- **C. AWS Config**
- D. Amazon Lex  
  _Why not:_ Lex builds chatbots.

**Why:** AWS Config records resource configurations and evaluates them against rules, flagging resources that become non-compliant.

Docs: [What Is AWS Config? - AWS Config](https://docs.aws.amazon.com/config/latest/developerguide/WhatIsConfig.html)

## aws-aif-c01-298 · Skill 5.2.1 · scenario · medium
An AI application runs on Amazon EC2 instances and container images. Security wants automated, continuous scanning for software vulnerabilities and unintended network exposure. Which service fits?

- A. AWS Artifact reports  
  _Why not:_ Artifact provides compliance documents.
- B. Amazon Macie  
  _Why not:_ Macie finds sensitive data in S3, not software flaws.
- C. AWS Config rules  
  _Why not:_ Config tracks configurations but doesn't scan software for vulnerabilities.
- **D. Amazon Inspector**

**Why:** Amazon Inspector automatically discovers workloads such as EC2 instances and container images and continually scans them for software vulnerabilities and unintended network exposure.

Docs: [What is Amazon Inspector? - Amazon Inspector](https://docs.aws.amazon.com/inspector/latest/user/what-is-inspector.html)

## aws-aif-c01-299 · Skill 5.2.3 · concept · medium
Under the AWS AI Security Scoping Matrix, which scope covers a third-party enterprise application, such as a SaaS tool with embedded generative AI features, used under a business agreement?

- A. Scope 1: Consumer app  
  _Why not:_ Scope 1 is a public consumer service with no business relationship.
- B. Scope 4: Fine-tuned models  
  _Why not:_ Scope 4 means fine-tuning a model with your own data.
- C. Scope 5: Self-trained models  
  _Why not:_ Scope 5 means training your own model from scratch.
- **D. Scope 2: Enterprise app**

**Why:** The matrix runs from Scope 1 (least ownership) to Scope 5 (most). Scope 2 covers third-party enterprise applications with embedded generative AI features, used under a business relationship with the vendor.

Docs: [AI Security Scoping Matrix - AWS](https://aws.amazon.com/ai/security/generative-ai-scoping-matrix/)

## aws-aif-c01-300 · Skill 5.2.2 · scenario · hard
A governance policy requires prompt and response logs stored in Amazon S3 to be kept for exactly one year and then deleted automatically. Which approach fits?

- A. Manual deletion by an administrator each quarter  
  _Why not:_ Manual quarterly deletion keeps some logs too long and risks mistakes.
- **B. An S3 Lifecycle rule that expires objects after 365 days**
- C. Turning off invocation logging after one year  
  _Why not:_ Turning off logging stops new records but doesn't delete old ones.
- D. Moving the logs to a larger bucket every month  
  _Why not:_ Moving logs doesn't enforce retention.

**Why:** S3 Lifecycle configurations can expire objects after a set period, enforcing a retention policy automatically and consistently.

Docs: [Managing the lifecycle of objects - Amazon Simple Storage Service](https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lifecycle-mgmt.html)
