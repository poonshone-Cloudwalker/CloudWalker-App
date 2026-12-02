# AIF-C01 batch 1 review (Domains 1-2, 44 questions)

All drafts (`origin: generated-practice`, `reviewStatus: draft`). Bold = correct answer.

## aws-aif-c01-201 · Skill 1.1.2 · concept · easy
Which statement best describes how agentic AI differs from a generative AI assistant that only answers questions?

- A. Agentic AI replaces foundation models with hand-written rules for each step.  
  _Why not:_ Agentic systems are usually built on foundation models, not instead of them.
- **B. Agentic AI plans multi-step work and uses tools to act toward a goal.**
- C. Agentic AI can only classify data and cannot generate any text.  
  _Why not:_ Agents commonly generate text as part of reasoning and responses.
- D. Agentic AI is a training method that removes the need for any data.  
  _Why not:_ Agentic AI is an application pattern, not a training method, and it still depends on data.

**Why:** Agentic AI systems use a model to reason about a goal, break it into steps, call tools and data sources, and take actions, rather than only generating a reply to a single prompt.

Docs: [What is Agentic AI? - Agentic AI Explained - AWS](https://aws.amazon.com/what-is/agentic-ai/)

## aws-aif-c01-202 · Skill 1.1.3 · scenario · easy
A retailer scores 2 million customer records once each night to refresh churn predictions. Nobody needs a result until the next morning. Which type of inference fits best?

- **A. Batch inference over the whole dataset on a schedule**
- B. Real-time inference on a persistent endpoint  
  _Why not:_ A persistent endpoint adds cost for low-latency answers nobody needs overnight.
- C. Streaming inference that scores each record as it arrives  
  _Why not:_ Per-record streaming solves a latency need the workload doesn't have.
- D. Interactive inference through a chat interface  
  _Why not:_ A chat interface serves people asking questions, not a scheduled scoring job.

**Why:** Batch inference processes a large dataset in one job and doesn't need a persistent endpoint. SageMaker AI batch transform is designed for getting inferences from large datasets when no endpoint is needed.

Docs: [Batch transform for inference with Amazon SageMaker AI](https://docs.aws.amazon.com/sagemaker/latest/dg/batch-transform.html)

## aws-aif-c01-203 · Skill 1.1.3 · scenario · hard
A media company sends video files of up to 800 MB for content tagging. Each request takes about 20 minutes, results can arrive later, and the endpoint should cost nothing when idle. Which SageMaker AI inference option fits?

- A. Real-time inference with a larger instance type  
  _Why not:_ Real-time endpoints target short, interactive requests and stay running when idle.
- B. Serverless inference with provisioned concurrency  
  _Why not:_ Serverless inference suits light, intermittent traffic, not 800 MB payloads and 20-minute jobs.
- **C. Asynchronous inference that queues requests**
- D. A batch transform job started for every upload  
  _Why not:_ Batch transform suits scheduled bulk datasets, not a request arriving with each upload.

**Why:** SageMaker AI Asynchronous Inference queues requests and suits payloads up to 1 GB and processing times up to one hour. It can autoscale the instance count to zero when there are no requests.

Docs: [Asynchronous inference - Amazon SageMaker AI](https://docs.aws.amazon.com/sagemaker/latest/dg/async-inference.html)

## aws-aif-c01-204 · Skill 1.1.3 · scenario · medium
An internal pricing model is called a few times a day at unpredictable times. Users can accept an occasional cold start, and the team does not want to choose instance types. Which inference option is most cost-effective?

- A. Real-time inference on an always-on instance  
  _Why not:_ An always-on instance is billed through long idle periods.
- B. Asynchronous inference with Amazon SNS notifications  
  _Why not:_ Asynchronous inference is meant for large payloads and long processing times.
- C. Batch transform that runs every hour  
  _Why not:_ Hourly batch runs would delay answers users request at any time.
- **D. Serverless inference that scales to zero**

**Why:** SageMaker AI Serverless Inference suits workloads with idle periods that can tolerate cold starts. It scales down to zero with no requests and needs no instance selection.

Docs: [Deploy models with Amazon SageMaker Serverless Inference](https://docs.aws.amazon.com/sagemaker/latest/dg/serverless-endpoints.html)

## aws-aif-c01-205 · Skill 1.1.4 · concept · easy
A utility stores a meter reading for each home every 15 minutes, with a timestamp, over five years. Which type of data is this?

- **A. Time-series data**
- B. Unlabeled image data  
  _Why not:_ The readings are numbers, not images.
- C. Unstructured text data  
  _Why not:_ Each reading has a fixed format, so it is structured rather than free text.
- D. Graph relationship data  
  _Why not:_ The data records values over time, not links between entities.

**Why:** Time-series data is a sequence of measurements recorded at time intervals, where the order and timing of the values matter.

Docs: [Content Domain 1: Fundamentals of AI and ML - AWS Certified AI Practitioner (AIF-C01)](https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain1.html)

## aws-aif-c01-206 · Skill 1.1.5 · scenario · medium
A warehouse robot improves its picking routes by trial and error. It earns a reward for each fast, safe pick and a penalty for each collision. Which type of learning is this?

- A. Supervised learning from labeled examples  
  _Why not:_ No labeled examples give the correct route; the robot learns from feedback.
- **B. Reinforcement learning from rewards and penalties**
- C. Unsupervised learning that clusters similar routes  
  _Why not:_ Clustering groups similar items but doesn't learn which actions earn rewards.
- D. Transfer learning from a pre-trained language model  
  _Why not:_ Nothing here reuses a language model; the robot learns from its own actions.

**Why:** Reinforcement learning trains an agent to take actions in an environment so that it maximises cumulative reward, learning from the feedback that its own actions produce.

Docs: [What is Reinforcement Learning? - AWS](https://aws.amazon.com/what-is/reinforcement-learning/)

## aws-aif-c01-207 · Skill 1.1.1 · concept · easy
In machine learning, what does "inference" mean?

- A. Labeling raw data so that a model can learn from it  
  _Why not:_ Labeling prepares training data; it comes before training.
- B. Adjusting a model's weights by learning from historical data  
  _Why not:_ That describes training, not inference.
- **C. Using a trained model to make predictions on new data**
- D. Choosing which algorithm a team will use for a project  
  _Why not:_ Algorithm selection is a design decision made before training.

**Why:** Training produces a model from data. Inference is the step that follows: the trained model receives new input and returns a prediction or generated output.

Docs: [What is Machine Learning? - Machine Learning Explained - AWS](https://aws.amazon.com/what-is/machine-learning/)

## aws-aif-c01-208 · Skill 1.2.2 · scenario · medium
A finance team must calculate payroll tax deductions. The law defines the exact formula, and every result must be the same each time and match the statute. What is the best approach?

- A. Train a regression model on past payroll records  
  _Why not:_ A regression model would approximate the formula and could produce errors.
- B. Use a foundation model with a detailed prompt  
  _Why not:_ Generative output is nondeterministic and could drift from the statute.
- C. Cluster employees and apply each group's average rate  
  _Why not:_ Group averages would give individual employees incorrect amounts.
- **D. Implement the published formula as deterministic rules**

**Why:** When a specific, rule-defined outcome is required rather than a prediction, conventional rules-based software is more accurate, cheaper and easier to audit than an ML model.

Docs: [Content Domain 1: Fundamentals of AI and ML - AWS Certified AI Practitioner (AIF-C01)](https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain1.html)

## aws-aif-c01-209 · Skill 1.2.6 · scenario · hard
A lender scores loan applications from 30 tabular fields. A regulator requires the lender to explain which factors drove each decision, and results must be consistent for identical inputs. Which approach best fits these constraints?

- **A. A traditional ML model on the tabular data with feature attribution**
- B. A large language model that reads each application and decides  
  _Why not:_ LLM outputs can vary between runs and are harder to explain factor by factor.
- C. A diffusion model that generates synthetic approval decisions  
  _Why not:_ Diffusion models generate content such as images, not credit decisions.
- D. A multi-agent system that negotiates each decision between agents  
  _Why not:_ Negotiating agents add variability and make each decision harder to explain.

**Why:** Traditional ML models trained on structured data give repeatable outputs, and feature-attribution methods can show which inputs drove each prediction. That suits regulatory and explainability requirements better than a generative model.

Docs: [Content Domain 1: Fundamentals of AI and ML - AWS Certified AI Practitioner (AIF-C01)](https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain1.html)

## aws-aif-c01-210 · Skill 1.2.3 · scenario · easy
A help desk wants to route each incoming email to one of five departments, such as billing or technical support, based on past emails that staff have already routed. Which ML technique fits?

- A. Regression  
  _Why not:_ Regression predicts a continuous number, not a department.
- **B. Multiclass classification**
- C. Clustering  
  _Why not:_ Clustering finds groups without using the routing labels staff have already provided.
- D. Dimensionality reduction  
  _Why not:_ Dimensionality reduction simplifies features; it doesn't assign a department.

**Why:** Classification predicts a category from labeled examples. With more than two possible categories, it is multiclass classification.

Docs: [What is Machine Learning? - Machine Learning Explained - AWS](https://aws.amazon.com/what-is/machine-learning/)

## aws-aif-c01-211 · Skill 1.2.5 · scenario · easy
A contact centre wants written transcripts of its recorded customer calls so it can search them later. Which AWS service does this?

- A. Amazon Polly  
  _Why not:_ Polly converts text into speech, the opposite direction.
- B. Amazon Translate  
  _Why not:_ Translate converts text from one language to another.
- **C. Amazon Transcribe**
- D. Amazon Rekognition  
  _Why not:_ Rekognition analyses images and video.

**Why:** Amazon Transcribe uses automatic speech recognition to convert speech in audio files into text.

Docs: [What is Amazon Transcribe? - Amazon Transcribe](https://docs.aws.amazon.com/transcribe/latest/dg/what-is.html)

## aws-aif-c01-212 · Skill 1.2.5 · scenario · medium
A clinic wants patients to book appointments through a text or voice chatbot. The bot must recognise what the patient wants and collect the date, time and doctor. Which AWS service is designed for this?

- A. Amazon Comprehend  
  _Why not:_ Comprehend extracts insights from text but doesn't run a conversation.
- B. Amazon Personalize  
  _Why not:_ Personalize generates recommendations.
- C. Amazon Textract  
  _Why not:_ Textract extracts text and data from documents.
- **D. Amazon Lex**

**Why:** Amazon Lex builds conversational interfaces for voice and text. It recognises the user's intent and gathers the details it needs, such as a date and time, through slots.

Docs: [What is Amazon Lex V2? - Amazon Lex](https://docs.aws.amazon.com/lexv2/latest/dg/what-is.html)

## aws-aif-c01-213 · Skill 1.2.1 · concept · medium
Which use of AI best illustrates assisting human decision making rather than replacing it?

- **A. A model ranks insurance claims by likely fraud for adjusters to review**
- B. A model approves and pays every claim with no human involved  
  _Why not:_ Paying every claim with no human involved is full automation, not assistance.
- C. A rules engine rejects any claim filed after its deadline  
  _Why not:_ A fixed deadline rule involves no AI.
- D. A script copies claim forms from email into a database  
  _Why not:_ Copying data is simple automation with no AI judgment.

**Why:** Ranking cases for review gives people a prioritised view while they keep the final decision. That is decision support.

Docs: [Content Domain 1: Fundamentals of AI and ML - AWS Certified AI Practitioner (AIF-C01)](https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain1.html)

## aws-aif-c01-214 · Skill 1.3.4 · scenario · medium
Business analysts with no ML expertise want to ask questions in natural language about company data, build dashboards and automate routine reports. Which AWS offering fits?

- A. Amazon SageMaker AI  
  _Why not:_ Training jobs build custom models and need ML expertise.
- **B. AWS Quick**
- C. Amazon Bedrock  
  _Why not:_ Provisioned Throughput reserves model capacity; it isn't an analytics tool.
- D. Amazon EKS  
  _Why not:_ EKS runs containers and gives analysts nothing to use directly.

**Why:** AWS Quick is a fully managed, AI-powered service. Users chat in natural language, and its features include Quick Sight for dashboards and Quick Flows for automating routine tasks, with no infrastructure or ML expertise needed.

Docs: [What is AWS Quick? - AWS Quick](https://docs.aws.amazon.com/quick/latest/userguide/what-is.html)

## aws-aif-c01-215 · Skill 1.3.4 · scenario · easy
A development team wants an AI-powered development environment that turns a feature request into requirements, a design and a task list before an agent writes the code. Which tool fits?

- A. Amazon Comprehend custom classification  
  _Why not:_ Comprehend analyses text; it doesn't write code.
- B. Amazon Polly speech synthesis  
  _Why not:_ Polly converts text into speech.
- **C. Kiro spec-driven development**
- D. AWS Artifact compliance reports  
  _Why not:_ Artifact provides compliance reports and agreements.

**Why:** Kiro is an agentic development environment built around spec-driven development: it turns a prompt into requirements, design and task specifications that guide implementation.

Docs: [Content Domain 1: Fundamentals of AI and ML - AWS Certified AI Practitioner (AIF-C01)](https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain1.html)

## aws-aif-c01-216 · Skill 1.3.3 · concept · medium
Which statement correctly compares using a model through a managed API service, such as Amazon Bedrock, with self-hosting it on your own endpoint?

- A. A managed API requires you to choose and patch the inference instances.  
  _Why not:_ Choosing and patching instances is what self-hosting involves.
- B. Self-hosting removes all infrastructure work from the team.  
  _Why not:_ Self-hosting adds infrastructure work rather than removing it.
- C. A managed API gives full control over the serving hardware.  
  _Why not:_ Full hardware control comes with self-hosting, not a managed API.
- **D. A managed API trades some control for no servers to manage.**

**Why:** With a managed API service, the provider runs the infrastructure and you call the model through an API. Self-hosting, for example on a SageMaker AI endpoint, gives more control over instances and configuration but leaves more operational work.

Docs: [What is Amazon Bedrock? - Amazon Bedrock](https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html), [Deploy models for inference - Amazon SageMaker AI](https://docs.aws.amazon.com/sagemaker/latest/dg/deploy-model.html)

## aws-aif-c01-217 · Skill 1.3.5 · scenario · hard
A demand-forecasting model was accurate at launch, but its errors have grown steadily over six months as customer buying patterns changed. Which MLOps practice addresses this?

- **A. Monitor data and model quality, then retrain through a repeatable pipeline**
- B. Increase the endpoint's instance size to handle more traffic  
  _Why not:_ A larger instance changes speed, not the accuracy of the predictions.
- C. Freeze the model so its predictions stay consistent over time  
  _Why not:_ Freezing the model keeps it tied to the outdated patterns that cause the errors.
- D. Remove the oldest records from the inference requests  
  _Why not:_ Trimming input records doesn't fix a model trained on outdated patterns.

**Why:** Production data drifts away from the training data over time. MLOps practice is to monitor data and model quality, for example with SageMaker Model Monitor, and to retrain through an automated, repeatable pipeline when quality drops.

Docs: [Data and model quality monitoring with Amazon SageMaker Model Monitor - Amazon SageMaker AI](https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor.html), [What is MLOps? - Machine Learning Operations Explained - AWS](https://aws.amazon.com/what-is/mlops/)

## aws-aif-c01-218 · Skill 1.3.6 · scenario · hard
A fraud model reports 99.5% accuracy, but only 0.5% of transactions are fraudulent and it catches very few of them. Which metric best shows the problem?

- A. Accuracy, because it summarises all predictions  
  _Why not:_ Accuracy is the misleading figure here, inflated by the majority class.
- **B. Recall, the share of actual fraud the model catches**
- C. Training time, because a longer training run helps  
  _Why not:_ Training time says nothing about how much fraud is caught.
- D. Inference latency, the time per prediction  
  _Why not:_ Latency measures speed, not detection quality.

**Why:** With imbalanced classes, a model can be highly accurate by predicting "not fraud" every time. Recall measures how many actual positives the model finds, and the F1 score balances recall with precision.

Docs: [Evaluating ML Models - Amazon Machine Learning](https://docs.aws.amazon.com/machine-learning/latest/dg/evaluating_models.html)

## aws-aif-c01-219 · Skill 1.3.2 · concept · easy
A small startup needs a text-generation model quickly and has a limited budget. Which source of a foundation model usually takes the least effort?

- A. Pre-training a new model from scratch on public web data  
  _Why not:_ Pre-training from scratch needs very large datasets and compute budgets.
- B. Building a custom architecture and training it on company data  
  _Why not:_ A custom architecture and training run take far more time and cost.
- **C. Starting from an existing pre-trained model from a model hub**
- D. Hiring annotators to label a large dataset before choosing a model  
  _Why not:_ Labeling a large dataset adds cost before the team even has a model.

**Why:** Starting from an existing pre-trained model, for example an open model from SageMaker JumpStart or a model on Amazon Bedrock, avoids the cost and time of training a foundation model.

Docs: [SageMaker JumpStart pretrained models - Amazon SageMaker AI](https://docs.aws.amazon.com/sagemaker/latest/dg/studio-jumpstart.html)

## aws-aif-c01-220 · Skill 1.3.1 · concept · medium
In an ML pipeline, which component catalogs trained model versions with their metrics and approval status before deployment?

- A. A feature store that serves features at inference time  
  _Why not:_ A feature store manages features, not trained model versions.
- B. A data labeling job that creates training examples  
  _Why not:_ Labeling prepares training data before a model exists.
- C. A batch transform job that scores large datasets  
  _Why not:_ Batch transform runs inference; it doesn't catalog models.
- **D. A model registry that tracks versions and approvals**

**Why:** A model registry, such as SageMaker Model Registry, catalogs models for production, manages versions, associates metadata such as training metrics and manages each model's approval status.

Docs: [Model Registration Deployment with Model Registry - Amazon SageMaker AI](https://docs.aws.amazon.com/sagemaker/latest/dg/model-registry.html)

## aws-aif-c01-221 · Skill 2.1.1 · concept · easy
What is a token in the context of a large language model?

- **A. A unit of text, such as a word or part of a word, that the model processes**
- B. A security credential that grants permission to call the model  
  _Why not:_ Here a token is a unit of text, not an access credential.
- C. A complete document stored in the model's training dataset  
  _Why not:_ A document is split into many tokens; it isn't one token.
- D. A numeric score that rates the quality of a model's answer  
  _Why not:_ A quality score is an evaluation result, not a token.

**Why:** LLMs split text into tokens, which may be whole words, parts of words or punctuation. Context-window limits and usage-based pricing are both counted in tokens.

Docs: [What is LLM? - Large Language Models Explained - AWS](https://aws.amazon.com/what-is/large-language-model/)

## aws-aif-c01-222 · Skill 2.1.1 · concept · easy
Why are embeddings useful in a semantic search application?

- A. They compress documents so that they take less storage space  
  _Why not:_ Saving storage isn't their purpose; vectors capture meaning.
- **B. They represent meaning as vectors, so similar content lies close together**
- C. They encrypt text so that only the model can read it  
  _Why not:_ Embeddings aren't an encryption method.
- D. They translate every document into a single shared language  
  _Why not:_ Embedding doesn't translate content between languages.

**Why:** An embedding is a numeric vector that represents the meaning of text or other content. Items with similar meanings have vectors that are close together, which lets a search find related content even when the words differ.

Docs: [What are Embeddings in Machine Learning? - AWS](https://aws.amazon.com/what-is/embeddings-in-machine-learning/)

## aws-aif-c01-223 · Skill 2.1.1 · concept · easy
Why does a knowledge base split long manuals into smaller chunks before creating embeddings?

- **A. To let retrieval return focused passages relevant to a query**
- B. To make the source documents unreadable to unauthorised users  
  _Why not:_ Chunking is about retrieval quality, not access control.
- C. To remove the need for a vector store in the application  
  _Why not:_ Chunk embeddings are still stored in a vector store.
- D. To reduce the number of languages the model has to support  
  _Why not:_ Chunking doesn't affect which languages a model supports.

**Why:** Chunking breaks documents into manageable segments before embedding. A query can then retrieve the specific passages that relate to it rather than a whole manual.

Docs: [How content chunking works for knowledge bases - Amazon Bedrock](https://docs.aws.amazon.com/bedrock/latest/userguide/kb-chunking.html)

## aws-aif-c01-224 · Skill 2.1.1 · concept · easy
How does a diffusion model generate a new image?

- A. By retrieving the closest image from a database of photos  
  _Why not:_ Retrieval returns an existing image rather than generating a new one.
- B. By predicting the next word in a caption one token at a time  
  _Why not:_ Next-token prediction describes text LLMs.
- C. By sorting existing images into groups by visual similarity  
  _Why not:_ Grouping by similarity is clustering, which doesn't generate images.
- **D. By starting from random noise and removing it step by step**

**Why:** Diffusion models learn to reverse a noising process. To generate an image, they start from random noise and refine it over many steps, guided by a prompt.

Docs: [What is Stable Diffusion? - AWS](https://aws.amazon.com/what-is/stable-diffusion/)

## aws-aif-c01-225 · Skill 2.1.4 · scenario · hard
Every request to a support assistant includes the same 6,000-token product manual and policy text, followed by a short question. Answers are about 150 tokens. Which change would most reduce cost per request?

- A. Lower the maximum output length from 150 to 100 tokens  
  _Why not:_ Output is already small, so trimming it barely changes cost.
- **B. Cache the repeated prompt prefix so it isn't processed in full each time**
- C. Raise the temperature so the model answers more quickly  
  _Why not:_ Temperature changes randomness, not the number of tokens billed.
- D. Switch from on-demand to batch inference for the live chat  
  _Why not:_ Batch inference returns results asynchronously, which doesn't suit live chat.

**Why:** On-demand models are priced per input and output token. Here input dominates. Prompt caching in Amazon Bedrock can reduce latency and input-token cost when the same prefix is reused across requests.

Docs: [Prompt caching for faster model inference - Amazon Bedrock](https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-caching.html), [Amazon Bedrock Pricing](https://aws.amazon.com/bedrock/pricing/)

## aws-aif-c01-226 · Skill 2.1.5 · scenario · medium
An assistant's answers get worse during long sessions. The team finds that every request carries the full chat history, every retrieved document and all tool output. Which approach addresses this?

- **A. Curate the context: relevant passages, a summary of history and key tool results**
- B. Remove the system instructions so more room is left for documents  
  _Why not:_ System instructions steer behaviour; removing them makes answers worse.
- C. Raise the temperature so the model explores more of the context  
  _Why not:_ Temperature controls randomness, not how context is chosen.
- D. Switch to a model with a smaller context window to force brevity  
  _Why not:_ A smaller window without curation drops information arbitrarily.

**Why:** Context engineering decides what information goes into the model's limited context window and in what form. Selecting relevant passages and summarising history keep the model focused and reduce token cost.

Docs: [Content Domain 2: Fundamentals of GenAI - AWS Certified AI Practitioner (AIF-C01)](https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain2.html)

## aws-aif-c01-227 · Skill 2.1.6 · concept · easy
What is the role of the Model Context Protocol (MCP) in agentic applications?

- A. It compresses model weights so that agents run on small devices  
  _Why not:_ MCP doesn't change model size or weights.
- B. It defines how foundation models are pre-trained on web data  
  _Why not:_ MCP is about connecting to tools at run time, not pre-training.
- C. It encrypts the conversations between users and chat assistants  
  _Why not:_ MCP isn't an encryption protocol.
- **D. It provides a standard way to connect agents to tools and data**

**Why:** MCP is an open standard that gives agents and models a common way to discover and use external tools and data sources. Amazon Bedrock AgentCore Gateway, for example, turns APIs and Lambda functions into MCP-compatible tools.

Docs: [Amazon Bedrock AgentCore Gateway - Amazon Bedrock AgentCore](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/gateway.html)

## aws-aif-c01-228 · Skill 2.1.6 · scenario · hard
A bank automates loan processing with several agents: intake, document check, risk scoring and notification. The steps are fixed, and auditors need a predictable, traceable sequence. Which multi-agent pattern fits best?

- A. Peer agents that negotiate roles and tasks among themselves  
  _Why not:_ Negotiated roles produce emergent behaviour, not a fixed, auditable sequence.
- B. A single agent with every tool and no defined steps  
  _Why not:_ One agent with no defined steps is harder to trace and audit.
- **C. A workflow pattern in which a coordinator delegates fixed steps**
- D. Independent agents that each process the whole application in parallel  
  _Why not:_ Duplicating the whole process in parallel creates conflicting results.

**Why:** AWS Prescriptive Guidance contrasts workflow agents with multi-agent collaboration. Workflow agents use centralised coordination and a predefined sequence of tasks, which suits enterprise process automation. Peer collaboration suits open-ended reasoning with emergent behaviour.

Docs: [Multi-agent collaboration - AWS Prescriptive Guidance](https://docs.aws.amazon.com/prescriptive-guidance/latest/agentic-ai-patterns/multi-agent-collaboration.html)

## aws-aif-c01-229 · Skill 2.1.6 · scenario · medium
A shopping assistant should recall a returning customer's preferred sizes from earlier visits, as well as the current conversation. Which memory capability does this need?

- **A. Long-term memory that persists across sessions**
- B. A larger context window for the current session only  
  _Why not:_ A bigger window doesn't carry information over from past sessions.
- C. A higher maximum output length for each response  
  _Why not:_ Output length doesn't store anything between visits.
- D. Short-term memory that is cleared when each session ends  
  _Why not:_ Short-term memory alone loses the preference once the session ends.

**Why:** AgentCore Memory provides short-term memory for context within a session and long-term memory that persists across sessions, so an agent can recall preferences from earlier visits.

Docs: [Memory types - Amazon Bedrock AgentCore](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/memory-types.html)

## aws-aif-c01-230 · Skill 2.2.2 · scenario · easy
A team sends the same prompt to a model three times and gets three differently worded answers. Which characteristic of generative AI does this show?

- A. Overfitting to the training data  
  _Why not:_ Overfitting is a training problem, not variation between runs.
- **B. Nondeterminism in generated output**
- C. Data leakage between user sessions  
  _Why not:_ Nothing suggests data from one session reaching another.
- D. Underfitting caused by too little data  
  _Why not:_ Underfitting means poor learning, not varied wording.

**Why:** Generative models sample from probability distributions, so the same input can give different outputs. Inference parameters such as temperature influence how much responses vary.

Docs: [Influence response generation with inference parameters - Amazon Bedrock](https://docs.aws.amazon.com/bedrock/latest/userguide/inference-parameters.html)

## aws-aif-c01-231 · Skill 2.2.1 · concept · easy
Which is an advantage of generative AI for business problems?

- A. It always returns the same, fully verifiable answer to a prompt  
  _Why not:_ Outputs are nondeterministic and need verification.
- B. It needs no human review of its output in regulated settings  
  _Why not:_ Regulated settings still need human oversight.
- **C. One model can adapt to many tasks, such as drafting and summarising**
- D. It removes all cost because generated content is free to produce  
  _Why not:_ Generation has inference costs, typically billed by tokens.

**Why:** Foundation models are adaptable. One model can summarise, draft, answer questions and converse without a separate model trained for each task.

Docs: [What is Generative AI? - Gen AI Explained - AWS](https://aws.amazon.com/what-is/generative-ai/)

## aws-aif-c01-232 · Skill 2.2.2 · scenario · medium
An HR assistant confidently tells an employee about a parental-leave policy that the company has never had. What is this limitation called?

- A. Prompt caching  
  _Why not:_ Prompt caching reuses prompt prefixes; it doesn't invent facts.
- B. Model drift  
  _Why not:_ Drift describes changing data over time, not one invented answer.
- C. Data residency  
  _Why not:_ Residency concerns where data is stored or processed.
- **D. Hallucination**

**Why:** A hallucination is output that sounds plausible but is false or unsupported. Grounding answers in company documents, for example with RAG, helps reduce it.

Docs: [What are AI Hallucinations? - AWS](https://aws.amazon.com/what-is/ai-hallucinations/)

## aws-aif-c01-233 · Skill 2.2.3 · scenario · hard
A company routes 3 million short support tickets a day to the right team. Each answer must arrive within 300 ms, a smaller model meets the accuracy bar in tests, and costs are tightly controlled. Which choice is best?

- **A. The smaller, faster model that meets the accuracy target**
- B. The largest model available, because larger models are always better  
  _Why not:_ A larger model adds latency and cost without a needed gain.
- C. A multimodal model, so that it can process images in future  
  _Why not:_ Paying for unused modalities adds cost and latency now.
- D. An image-generation model fine-tuned to read ticket text  
  _Why not:_ Image-generation models don't suit text classification.

**Why:** Model selection weighs capability against latency, cost and complexity. When a smaller model meets the accuracy target, it usually gives lower latency and lower per-token cost at high volume.

Docs: [Supported foundation models in Amazon Bedrock](https://docs.aws.amazon.com/bedrock/latest/userguide/models-supported.html)

## aws-aif-c01-234 · Skill 2.2.4 · scenario · medium
An online store uses generative AI to write product descriptions. Leadership wants to know whether this increases sales. Which metric shows that most directly?

- A. The BLEU score of the descriptions  
  _Why not:_ BLEU measures text similarity, not sales impact.
- **B. Conversion rate on the product pages**
- C. The number of tokens per description  
  _Why not:_ Token count measures length and cost, not revenue.
- D. The model's training loss  
  _Why not:_ Training loss is a technical measure from model training.

**Why:** Business value is measured with business metrics. Conversion rate shows whether shoppers who view the generated pages go on to buy.

Docs: [Content Domain 2: Fundamentals of GenAI - AWS Certified AI Practitioner (AIF-C01)](https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01-domain2.html)

## aws-aif-c01-235 · Skill 2.2.3 · concept · medium
When choosing a generative AI model, which factor is mainly a compliance consideration rather than a performance one?

- A. How many tokens per second the model can generate under load  
  _Why not:_ Generation speed is a performance factor.
- B. How accurately the model summarises long legal documents  
  _Why not:_ Summarisation quality is a capability or performance factor.
- **C. Whether inference stays in Regions allowed by residency rules**
- D. How large the model's context window is in tokens  
  _Why not:_ Context window size is a capability factor.

**Why:** Compliance factors include data residency and where requests are processed. Amazon Bedrock offers geographic cross-Region inference profiles that keep processing within a geography such as the US or EU.

Docs: [Route model inference requests across AWS Regions with cross-Region inference - Amazon Bedrock](https://docs.aws.amazon.com/bedrock/latest/userguide/cross-region-inference.html)

## aws-aif-c01-236 · Skill 2.3.1 · scenario · easy
A team wants an open-source SDK, released by AWS, for building AI agents in code with a model-driven approach, custom tools and MCP support. Which option fits?

- A. Amazon Polly  
  _Why not:_ Polly converts text to speech.
- B. AWS Artifact  
  _Why not:_ Artifact provides compliance reports.
- C. Amazon Textract  
  _Why not:_ Textract extracts text from documents.
- **D. Strands Agents**

**Why:** Strands Agents is an open-source SDK, initially released by AWS, for building autonomous agents with a model-driven approach. It supports custom tools, MCP, multi-agent patterns and models on Amazon Bedrock and other providers.

Docs: [Strands Agents - AWS Prescriptive Guidance](https://docs.aws.amazon.com/prescriptive-guidance/latest/agentic-ai-frameworks/strands-agents.html)

## aws-aif-c01-237 · Skill 2.3.1 · scenario · medium
A team has built an agent with an open-source framework and wants to run it securely at scale without managing servers, with each user session isolated from the others. Which AWS capability fits?

- **A. Amazon Bedrock AgentCore Runtime**
- B. Amazon SageMaker AI batch transform  
  _Why not:_ Batch transform runs offline inference jobs; it doesn't host interactive agents.
- C. Amazon Bedrock Knowledge Bases  
  _Why not:_ Knowledge Bases provide retrieval for RAG, not agent hosting.
- D. AWS Trusted Advisor  
  _Why not:_ Trusted Advisor checks accounts against best practices.

**Why:** AgentCore Runtime is a secure, serverless environment for hosting agents and tools built with any framework. Each user session runs in a dedicated microVM with isolated resources.

Docs: [Host agent or tools with Amazon Bedrock AgentCore Runtime](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/agents-tools-runtime.html)

## aws-aif-c01-238 · Skill 2.3.1 · scenario · medium
A company wants its agents to use existing internal REST APIs and Lambda functions as tools, exposed through one secure endpoint, without writing custom integration code. Which capability fits?

- A. Amazon Bedrock Prompt Management  
  _Why not:_ Prompt Management stores and versions prompts, not tools.
- **B. Amazon Bedrock AgentCore Gateway**
- C. Amazon SageMaker Model Registry  
  _Why not:_ Model Registry catalogs trained models.
- D. Amazon CloudFront  
  _Why not:_ CloudFront delivers content; it doesn't expose APIs to agents as tools.

**Why:** AgentCore Gateway converts APIs, Lambda functions and existing services into MCP-compatible tools and makes them available to agents through a gateway endpoint, with inbound and outbound authentication.

Docs: [Amazon Bedrock AgentCore Gateway - Amazon Bedrock AgentCore](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/gateway.html)

## aws-aif-c01-239 · Skill 2.3.1 · scenario · easy
A data science team wants to deploy and fine-tune an open pre-trained model in its own account and choose the instances it runs on. Which AWS feature gives this starting point?

- A. AWS Quick Sight dashboards  
  _Why not:_ Quick Sight is for dashboards and business intelligence.
- B. Amazon Lex chatbot builder  
  _Why not:_ Lex builds chatbots; it doesn't host open models.
- **C. Amazon SageMaker JumpStart**
- D. AWS Config resource recording  
  _Why not:_ Config records resource configurations.

**Why:** SageMaker JumpStart provides pre-trained models that a team can deploy and fine-tune within SageMaker AI, keeping control of the infrastructure that serves them.

Docs: [SageMaker JumpStart pretrained models - Amazon SageMaker AI](https://docs.aws.amazon.com/sagemaker/latest/dg/studio-jumpstart.html)

## aws-aif-c01-240 · Skill 2.3.2 · concept · easy
What is the main advantage for a small team of building on a managed generative AI service such as Amazon Bedrock?

- A. The team gets exclusive ownership of the foundation model's weights  
  _Why not:_ Using a managed model doesn't transfer ownership of its weights.
- B. The service guarantees that every answer is factually correct  
  _Why not:_ No service guarantees factual accuracy; outputs need validation.
- C. The team must first train its own model before using any API  
  _Why not:_ Bedrock offers ready-to-use models; no training is needed first.
- **D. The team reaches models through an API with no infrastructure to run**

**Why:** Managed services lower the barrier to entry: Bedrock provides foundation models through a single API, so teams can build and reach market quickly without provisioning or operating model infrastructure.

Docs: [What is Amazon Bedrock? - Amazon Bedrock](https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html)

## aws-aif-c01-241 · Skill 2.3.3 · concept · medium
Under the AWS shared responsibility model, which task stays with a company that uses Amazon Bedrock?

- A. Patching the hosts that run the foundation models  
  _Why not:_ AWS manages the hosts that serve Bedrock models.
- B. Securing the physical data centres that host Bedrock  
  _Why not:_ Physical data-centre security is an AWS responsibility.
- **C. Controlling its content and which users can call models**
- D. Maintaining the network hardware between AWS Regions  
  _Why not:_ AWS operates the network infrastructure between Regions.

**Why:** AWS protects the global infrastructure that runs the AWS Cloud. The customer stays responsible for its content and for the security configuration of the services it uses, such as IAM permissions that control who can invoke models.

Docs: [Data protection - Amazon Bedrock](https://docs.aws.amazon.com/bedrock/latest/userguide/data-protection.html)

## aws-aif-c01-242 · Skill 2.3.4 · scenario · hard
A team runs large weekly model-evaluation jobs on Amazon Bedrock. The jobs can tolerate longer processing times, and the team wants the lowest cost without reserving capacity. Which service tier fits?

- A. The Priority tier  
  _Why not:_ Priority charges a premium for the fastest responses.
- **B. The Flex tier**
- C. The Reserved tier  
  _Why not:_ Reserved needs a capacity commitment for critical workloads.
- D. The Standard tier with retries  
  _Why not:_ Standard is the default tier, with no discount for delay-tolerant work.

**Why:** Amazon Bedrock's Flex tier offers discounted pricing for workloads that can handle longer processing times, such as model evaluations and summarisation. Priority costs more for faster responses, and Reserved commits to capacity.

Docs: [Service tiers for optimizing performance and cost - Amazon Bedrock](https://docs.aws.amazon.com/bedrock/latest/userguide/service-tiers-inference.html)

## aws-aif-c01-243 · Skill 2.3.4 · scenario · hard
A team plans to customise a foundation model in Amazon Bedrock and use the result in production. Which ongoing cost does the Bedrock guide say to plan for?

- A. A one-time fee per customised model, with no further charges  
  _Why not:_ Customised models carry ongoing serving costs after training.
- B. Charges only for the training data stored in Amazon S3  
  _Why not:_ Storage is a minor cost next to serving capacity.
- **C. Provisioned Throughput, billed hourly until it is deleted**
- D. A per-user licence for each employee who sends a prompt  
  _Why not:_ Bedrock isn't billed by a per-user licence.

**Why:** The Bedrock user guide states that a customised model needs Provisioned Throughput before it can be used. Provisioned Throughput is billed hourly, can be bought with commitment terms, and billing continues until it is deleted.

Docs: [Increase model invocation capacity with Provisioned Throughput in Amazon Bedrock](https://docs.aws.amazon.com/bedrock/latest/userguide/prov-throughput.html)

## aws-aif-c01-244 · Skill 2.3.4 · scenario · hard
A European company sees throttling at peak times in its Amazon Bedrock Region. It wants more capacity, but requests must be processed only within the EU. Which option fits?

- A. A global cross-Region inference profile for all Regions  
  _Why not:_ Global profiles can process requests outside the EU.
- B. Moving all traffic to a single larger US Region  
  _Why not:_ A US Region breaks the EU processing requirement.
- C. Switching every request to asynchronous batch inference  
  _Why not:_ Batch inference returns results later, which doesn't fix interactive throttling.
- **D. A geographic cross-Region inference profile for the EU**

**Why:** Geographic cross-Region inference routes requests among Regions within a geography such as the EU. That spreads load for throughput while respecting data-residency requirements. Global profiles may route to any supported commercial Region worldwide.

Docs: [Route model inference requests across AWS Regions with cross-Region inference - Amazon Bedrock](https://docs.aws.amazon.com/bedrock/latest/userguide/cross-region-inference.html)
