# AIB-C01 batch 1 (Domain 1, aws-aib-201..224)

All drafts (`origin: generated-practice`, `reviewStatus: draft`). Bold = correct answer.

## aws-aib-201 · Skill 1.1.1 · concept · easy
A product manager asks how an "algorithm" differs from a "model" in machine learning. Which answer is correct?

- **A. The algorithm is the learning method; the model is what it produces after training on data.**
- B. They are two names for the same trained file that makes predictions.  
  _Why not:_ They are distinct: one produces the other.
- C. The model is the learning method; the algorithm is the data it learns from.  
  _Why not:_ This reverses the two, and neither is the data.
- D. The algorithm is used only for generative AI; the model is used only for analytics.  
  _Why not:_ Both terms apply across all kinds of machine learning.

**Why:** An algorithm is the procedure used to learn from data. Training applies it to historical data and produces a model, which is then used to make predictions.

Docs: [Machine Learning Concepts - Amazon Machine Learning](https://docs.aws.amazon.com/machine-learning/latest/dg/machine-learning-concepts.html)

## aws-aib-202 · Skill 1.1.1 · scenario · hard
A pilot of an AI assistant cost little with 50 users. Finance is surprised when the projected cost for 20,000 users is far higher, even though no new training is planned. What explains this?

- A. Training must be repeated each time a new user is added.  
  _Why not:_ Adding users doesn't require retraining.
- B. Pilots are always billed at a discount that ends at launch.  
  _Why not:_ There's no general pilot discount that explains this.
- C. Larger user bases require switching to a different model family.  
  _Why not:_ Scale doesn't force a model change.
- **D. Inference cost grows with usage, because every request consumes compute.**

**Why:** Training is a one-time or periodic cost, but inference runs every time the model answers a request. With consumption-based pricing, more users and requests mean proportionally more inference cost.

Docs: [What is AI? - Artificial Intelligence Explained - AWS](https://aws.amazon.com/what-is/artificial-intelligence/)

## aws-aib-203 · Skill 1.1.2 · concept · hard
Which example is AI but not machine learning?

- A. A churn model trained on five years of customer history  
  _Why not:_ A trained churn model is machine learning.
- B. A chatbot that is built on a large language model  
  _Why not:_ An LLM is generative AI, a subset of machine learning.
- **C. An expert system following hand-written diagnostic rules**
- D. An image classifier trained on labeled photos of defects  
  _Why not:_ A trained classifier is machine learning.

**Why:** AI is the broad field of systems that perform tasks associated with human intelligence. Expert systems built from hand-written rules are AI, but they don't learn from data, so they aren't machine learning.

Docs: [What is AI? - Artificial Intelligence Explained - AWS](https://aws.amazon.com/what-is/artificial-intelligence/)

## aws-aib-204 · Skill 1.1.3 · scenario · easy
A company has a CRM table of customer accounts and thousands of recorded support calls. Which statement is accurate about using them for AI?

- A. Both are unstructured, so neither can be used for AI.  
  _Why not:_ The CRM table is structured, and both can be used.
- **B. The CRM table is structured; the call recordings are unstructured and need more processing.**
- C. The call recordings are structured, because each call has a length.  
  _Why not:_ Having a length doesn't make audio structured.
- D. Only the call recordings can be used, because tables are too simple for AI.  
  _Why not:_ Structured data is widely used for AI.

**Why:** Structured data fits rows and columns with a defined schema, like a CRM table. Audio, text, and images are unstructured; they can feed AI but typically need extra processing, such as transcription.

Docs: [What is Structured Data? - Structured Data Explained - AWS](https://aws.amazon.com/what-is/structured-data/)

## aws-aib-205 · Skill 1.1.4 · scenario · hard
A retailer trains a demand model only on sales from its urban stores, then rolls it out to rural stores, where forecasts are badly wrong. What is the root cause?

- A. The model was trained for too many hours on the data.  
  _Why not:_ Training time isn't the cause.
- B. Rural stores record their sales in a different currency.  
  _Why not:_ Nothing suggests a currency difference.
- C. The model needed a larger context window for inputs.  
  _Why not:_ Context windows apply to generative models, not this forecast.
- **D. The training data didn't cover rural store conditions.**

**Why:** Data quality includes representativeness. A model learns patterns only from the data it sees, so data that doesn't cover rural stores leads to poor results there.

Docs: [Machine Learning Concepts - Amazon Machine Learning](https://docs.aws.amazon.com/machine-learning/latest/dg/machine-learning-concepts.html)

## aws-aib-206 · Skill 1.1.4 · scenario · hard
Two teams labeled support tickets for a routing model. One team tagged billing disputes as "Billing" and the other as "Complaints". The model now routes these tickets unpredictably. What should the business fix first?

- **A. The inconsistent labels, by agreeing definitions and relabeling.**
- B. The model's response time, by adding more servers to the pool.  
  _Why not:_ Speed doesn't fix conflicting labels.
- C. The ticket form's colors, to make each category clearer.  
  _Why not:_ Form design isn't the cause.
- D. The number of teams, by merging both labeling teams into one.  
  _Why not:_ Merging teams doesn't fix existing labels.

**Why:** Inconsistent labels are a data quality problem. The model learns conflicting answers for the same situation, so the fix is clear label definitions and consistent relabeling.

Docs: [Machine Learning Concepts - Amazon Machine Learning](https://docs.aws.amazon.com/machine-learning/latest/dg/machine-learning-concepts.html)

## aws-aib-207 · Skill 1.1.5 · scenario · hard
A company trains a candidate-screening model on ten years of its past hiring decisions. Why should leadership be cautious?

- A. Ten years of data is far too little for any model to learn from.  
  _Why not:_ Ten years is usually plenty of history.
- **B. Past decisions can contain biases that the model will repeat.**
- C. Old hiring data can't be stored in modern cloud services.  
  _Why not:_ Storage isn't the concern.
- D. Hiring data is always unstructured, so models can't use it.  
  _Why not:_ Hiring data is often structured.

**Why:** A model trained on historical data learns the patterns in it, including any past biases in decisions. It may reproduce them unless the data and outcomes are reviewed and corrected.

Docs: [What is AI? - Artificial Intelligence Explained - AWS](https://aws.amazon.com/what-is/artificial-intelligence/)

## aws-aib-208 · Skill 1.1.5 · scenario · easy
A team wants to train a model to predict which invoices will be paid late. What must its historical data include?

- A. Only the invoices that were paid on time  
  _Why not:_ Without late examples, it can't learn what lateness looks like.
- B. Only the customers' names and mailing addresses  
  _Why not:_ Names and addresses don't include the outcome.
- **C. Past invoices and whether each was paid late**
- D. A list of the company's current employees  
  _Why not:_ Employee lists aren't relevant.

**Why:** To learn to predict an outcome, a model needs historical examples with the known outcome, here whether each invoice was paid late.

Docs: [Machine Learning Concepts - Amazon Machine Learning](https://docs.aws.amazon.com/machine-learning/latest/dg/machine-learning-concepts.html)

## aws-aib-209 · Skill 1.1.6 · concept · easy
What is ISO/IEC 42001?

- A. A standard for encrypting stored AI model files  
  _Why not:_ It isn't an encryption standard.
- B. A programming language for building AI models  
  _Why not:_ It isn't a programming language.
- C. A cloud pricing model for consuming AI services  
  _Why not:_ It isn't a pricing model.
- **D. A management system standard for AI use**

**Why:** ISO/IEC 42001 specifies requirements for an AI management system, helping organizations govern how they develop, provide, or use AI responsibly.

Docs: [AWS Certified AI Business Strategist (AIB-C01) - AWS Certified AI Business Strategist](https://docs.aws.amazon.com/aws-certification/latest/ai-business-strategist-01/ai-business-strategist-01.html)

## aws-aib-210 · Skill 1.1.6 · concept · hard
Why does the AIB-C01 guide point business leaders to frameworks such as ISO/IEC 23053?

- A. Because it sets the prices that AI vendors may charge their customers.  
  _Why not:_ It doesn't regulate prices.
- **B. Because it gives a common framework and vocabulary for ML-based AI.**
- C. Because it certifies individual employees as qualified AI engineers.  
  _Why not:_ It doesn't certify individuals.
- D. Because it replaces national AI laws in every country that adopts it.  
  _Why not:_ Standards don't replace laws.

**Why:** ISO/IEC 23053 provides a framework describing AI systems that use machine learning and their components. Shared frameworks give business and technical teams a unified vocabulary.

Docs: [AWS Certified AI Business Strategist (AIB-C01) - AWS Certified AI Business Strategist](https://docs.aws.amazon.com/aws-certification/latest/ai-business-strategist-01/ai-business-strategist-01.html)

## aws-aib-211 · Skill 1.2.1 · scenario · hard
A lender wants an ML model to score loan risk, but regulations set hard limits, such as never lending to applicants under 18. What is the best design?

- **A. Use fixed rules for the legal limits and the ML score for the rest.**
- B. Let the ML model learn the age limit from historical loan data.  
  _Why not:_ Learned behavior can't guarantee a legal limit.
- C. Replace the ML model with hand-written rules for every decision.  
  _Why not:_ Rules alone lose ML's value for risk patterns.
- D. Remove the age limit so that the model can decide freely.  
  _Why not:_ Legal limits can't be removed.

**Why:** Rule-based logic fits fixed, non-negotiable requirements; ML fits complex patterns. A hybrid design enforces the legal rules deterministically and uses ML where judgment from data adds value.

Docs: [What is AI? - Artificial Intelligence Explained - AWS](https://aws.amazon.com/what-is/artificial-intelligence/)

## aws-aib-212 · Skill 1.2.1 · scenario · easy
A team handles about ten equipment-return requests a month, each checked against a short, fixed policy. A vendor proposes an AI system. What is the most sensible view?

- A. AI is required, because every process should use AI.  
  _Why not:_ AI isn't the right tool for every process.
- **B. A simple rule-based workflow or the current manual process is likely enough.**
- C. A custom model should be trained on the ten monthly requests.  
  _Why not:_ Ten requests a month is far too little to train a model.
- D. A generative AI agent should approve all returns automatically.  
  _Why not:_ Autonomy adds risk with no clear benefit here.

**Why:** With low volume and clear, fixed rules, simple automation or the existing process is cheaper and more reliable. AI adds value when patterns are complex or volumes are high.

Docs: [What is AI? - Artificial Intelligence Explained - AWS](https://aws.amazon.com/what-is/artificial-intelligence/)

## aws-aib-213 · Skill 1.2.2 · concept · easy
At a business level, what do Amazon Bedrock agents let a company build?

- A. Physical robots that automate warehouse picking and packing  
  _Why not:_ Bedrock agents are software, not robots.
- B. Spreadsheets that calculate the price of each AI service  
  _Why not:_ They aren't spreadsheets.
- **C. Apps where a model plans tasks and calls APIs to finish them**
- D. Training datasets that are labeled by human workers  
  _Why not:_ Data labeling isn't what agents do.

**Why:** Amazon Bedrock agents use foundation models to break down user requests into steps, and call company APIs and knowledge bases to complete multi-step tasks.

Docs: [Automate tasks in your application using AI agents - Amazon Bedrock](https://docs.aws.amazon.com/bedrock/latest/userguide/agents.html)

## aws-aib-214 · Skill 1.2.2 · concept · medium
What does agent-to-agent communication allow in an AI solution?

- A. Agents to share a single user's password to save time  
  _Why not:_ Sharing passwords is a security risk, not a capability.
- B. Agents to run without any defined goals or tasks at all  
  _Why not:_ Agents still need goals.
- C. Agents to skip using any tools or company data sources  
  _Why not:_ Agents still use tools and data.
- **D. Specialized agents to coordinate by delegating work**

**Why:** Agent-to-agent communication lets specialized agents exchange requests and results, so a larger task can be divided and coordinated among them.

Docs: [What are AI Agents? - Agents in Artificial Intelligence Explained - AWS](https://aws.amazon.com/what-is/ai-agents/)

## aws-aib-215 · Skill 1.2.2 · scenario · hard
A research agent occasionally gets stuck retrying a failed search dozens of times, running up large model costs before anyone notices. What should the business require?

- **A. Step or spending limits per task, with alerts and escalation.**
- B. Removing the agent's access to search tools entirely.  
  _Why not:_ Removing search defeats the agent's purpose.
- C. Broader permissions so the agent can try more tools.  
  _Why not:_ More permissions increase risk.
- D. Running the agent only on weekends when costs are lower.  
  _Why not:_ Timing doesn't stop runaway loops.

**Why:** Autonomous agents can loop and consume resources. Business controls such as step or budget limits per task, with alerts and escalation, keep autonomy within acceptable bounds.

Docs: [What are AI Agents? - Agents in Artificial Intelligence Explained - AWS](https://aws.amazon.com/what-is/ai-agents/)

## aws-aib-216 · Skill 1.2.3 · scenario · hard
A sponsor plans to disband the AI project team the day a demand-forecasting model goes live, saying "the model is finished." What is wrong with this plan?

- A. Nothing; a trained model never needs any further attention.  
  _Why not:_ Models degrade as conditions change.
- B. Models must, by law, be retrained by the project team every day.  
  _Why not:_ There's no such general legal requirement.
- **C. AI needs ongoing monitoring, so someone must own and fund it.**
- D. The team should be kept on to train a new algorithm each week.  
  _Why not:_ Constant algorithm changes aren't the point; ongoing ownership is.

**Why:** Data and conditions change after launch, so model performance can drift. AI solutions need ongoing monitoring, updates, and a clear owner with budget.

Docs: [Data and model quality monitoring with Amazon SageMaker Model Monitor - Amazon SageMaker AI](https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor.html)

## aws-aib-217 · Skill 1.2.4 · scenario · easy
A company's AI tool list marks a new transcription app as "under evaluation." What should employees understand this to mean?

- A. It is approved for all company data.  
  _Why not:_ That would be the approved status.
- **B. It is being assessed and isn't yet approved for company work.**
- C. It is permanently blocked and will never be reviewed.  
  _Why not:_ That would be the blocked status.
- D. It can be used only with customer data, not internal data.  
  _Why not:_ Customer data would be the most sensitive use.

**Why:** A transparent classification, such as approved, blocked, and under evaluation, tells employees what they may use. "Under evaluation" means the tool is being reviewed and isn't yet approved.

Docs: [AWS Certified AI Business Strategist (AIB-C01) - AWS Certified AI Business Strategist](https://docs.aws.amazon.com/aws-certification/latest/ai-business-strategist-01/ai-business-strategist-01.html)

## aws-aib-218 · Skill 1.2.4 · scenario · medium
Security blocked several AI tools, but employees keep using unapproved ones, saying they don't know which tools are allowed. What should leadership do?

- **A. Publish a maintained list of approved, blocked, and under-review tools.**
- B. Block all AI tools permanently to remove any confusion about them.  
  _Why not:_ A blanket ban pushes usage further underground.
- C. Keep the tool list confidential so that attackers can't read it.  
  _Why not:_ Hiding the list keeps employees uninformed.
- D. Let each employee decide for themselves which tools are safe.  
  _Why not:_ Individual choices bypass governance.

**Why:** Shadow AI grows when people don't know what's allowed. A transparent, maintained classification of tools, plus a request process, guides people to approved options.

Docs: [AWS Certified AI Business Strategist (AIB-C01) - AWS Certified AI Business Strategist](https://docs.aws.amazon.com/aws-certification/latest/ai-business-strategist-01/ai-business-strategist-01.html)

## aws-aib-219 · Skill 1.3.1 · scenario · easy
A sales manager gets long, rambling answers when asking a generative AI tool for account summaries, but needs three bullet points per account. What should the prompt include?

- A. The word "please" repeated several times  
  _Why not:_ Politeness doesn't specify format.
- B. A request to think for longer before answering  
  _Why not:_ Thinking longer doesn't set the format.
- C. Nothing; the tool chooses the format itself  
  _Why not:_ Prompts can and should specify format.
- **D. Explicit format and length, like three bullets**

**Why:** Clear instructions about the desired format, length, and audience are a basic prompt engineering principle for getting usable outputs.

Docs: [What is Prompt Engineering? - AI Prompt Engineering Explained - AWS](https://aws.amazon.com/what-is/prompt-engineering/), [Prompt engineering concepts - Amazon Bedrock](https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-engineering-guidelines.html)

## aws-aib-220 · Skill 1.3.1 · scenario · medium
A team gives a generative AI tool a product sheet and asks it to answer customer questions. Sometimes it adds features that aren't on the sheet. Which prompt change helps most?

- A. Ask the tool to be more creative with every answer.  
  _Why not:_ More creativity increases invention.
- B. Remove the product sheet from the prompt entirely.  
  _Why not:_ Removing the context makes invention more likely.
- **C. Answer only from the sheet, and say when it isn't there.**
- D. Ask for longer answers so that more features are covered.  
  _Why not:_ Longer answers invite more unsupported detail.

**Why:** Prompts can constrain a model to the provided context and tell it what to do when information is missing, which reduces invented details.

Docs: [Prompt engineering concepts - Amazon Bedrock](https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-engineering-guidelines.html)

## aws-aib-221 · Skill 1.3.2 · scenario · hard
In a very long chat session, a generative AI assistant starts ignoring instructions the user gave at the beginning. What is the likely cause?

- A. The assistant has learned to dislike the user's instructions.  
  _Why not:_ Models don't form preferences.
- **B. The chat exceeded the context window, dropping early content.**
- C. The model was retrained in the middle of the conversation.  
  _Why not:_ Models aren't retrained mid-conversation.
- D. The user's network connection is too slow for the replies.  
  _Why not:_ Network speed doesn't remove content.

**Why:** A model can consider only a limited number of tokens at once. When a conversation exceeds the context window, earlier content is dropped or truncated, so early instructions stop having an effect.

Docs: [What is Generative AI? - Gen AI Explained - AWS](https://aws.amazon.com/what-is/generative-ai/)

## aws-aib-222 · Skill 1.3.2 · scenario · hard
A team sends a 40-page policy document with every question to a generative AI service that charges per token. Answers are good, but costs are high. What change addresses cost most directly?

- A. Ask the model to phrase its answers more politely.  
  _Why not:_ Politeness doesn't affect tokens.
- B. Send the document twice for better accuracy.  
  _Why not:_ Sending more doubles the cost.
- C. Ask questions only in the morning when it's quiet.  
  _Why not:_ Timing doesn't change token pricing.
- **D. Send only the relevant sections with each question.**

**Why:** With token-based pricing, input size drives cost. Sending only relevant passages, as retrieval does, cuts tokens per request while keeping the needed context.

Docs: [What is RAG? - Retrieval-Augmented Generation AI Explained - AWS](https://aws.amazon.com/what-is/retrieval-augmented-generation/)

## aws-aib-223 · Skill 1.3.3 · scenario · hard
Compliance requires that every answer from an internal policy assistant show which document it came from. Which adaptation technique supports this best?

- **A. Retrieval Augmented Generation, retrieving citable passages**
- B. Fine-tuning the model on all policies so it memorizes them  
  _Why not:_ Fine-tuning blends knowledge into the model, so it can't reliably cite sources.
- C. Raising the model's temperature for more varied answers  
  _Why not:_ Temperature affects variability, not sourcing.
- D. Using a smaller, cheaper model to reduce the overall cost  
  _Why not:_ Model size doesn't provide citations.

**Why:** RAG retrieves relevant passages from approved sources at query time and gives them to the model, so answers can reference the documents they came from.

Docs: [What is RAG? - Retrieval-Augmented Generation AI Explained - AWS](https://aws.amazon.com/what-is/retrieval-augmented-generation/), [Retrieve data and generate AI responses with Amazon Bedrock Knowledge Bases - Amazon Bedrock](https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html)

## aws-aib-224 · Skill 1.3.3 · concept · easy
Which Amazon Bedrock capability provides a managed way to connect foundation models to a company's own documents for RAG?

- A. Amazon Bedrock Guardrails  
  _Why not:_ Guardrails filter harmful content.
- B. AWS Cost Explorer  
  _Why not:_ Cost Explorer analyzes spending.
- **C. Amazon Bedrock Knowledge Bases**
- D. AWS Marketplace  
  _Why not:_ Marketplace is for buying third-party software.

**Why:** Amazon Bedrock Knowledge Bases retrieves relevant information from a company's data sources and uses it to generate responses, a managed approach to RAG.

Docs: [Retrieve data and generate AI responses with Amazon Bedrock Knowledge Bases - Amazon Bedrock](https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html)
