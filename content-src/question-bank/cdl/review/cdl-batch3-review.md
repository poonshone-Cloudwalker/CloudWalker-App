# CDL batch 3 (Domain 3, gcp-cdl-191..221)

All drafts (`origin: generated-practice`, `reviewStatus: draft`). Bold = correct answer.

## gcp-cdl-191 · 3.1a · concept · easy
What is data analytics?

- **A. Examining data to find patterns and answer business questions**
- B. Storing backup copies of data on tape for safekeeping  
  _Why not:_ Backups preserve data; they don't analyze it.
- C. Writing software code for new mobile applications  
  _Why not:_ App development isn't analytics.
- D. Installing network cables in a company's data center  
  _Why not:_ Cabling is infrastructure work.

**Why:** Data analytics is the process of examining data to find patterns, trends, and insights that answer questions and support decisions.

Docs: [What is Business Intelligence (BI)? Benefits and use cases](https://cloud.google.com/learn/what-is-business-intelligence)

## gcp-cdl-192 · 3.1a · concept · easy
A marketing VP asks what makes generative AI different from the predictive models the company already uses. What is the key difference?

- A. It only sorts existing data into fixed categories  
  _Why not:_ Sorting into categories is classification.
- B. It can only run on a single desktop computer  
  _Why not:_ It isn't limited to one computer.
- **C. It creates new content, such as text, images, or code**
- D. It never uses any training data to learn  
  _Why not:_ It learns from large amounts of data.

**Why:** Generative AI creates new content, such as text, images, audio, or code, based on patterns learned from training data.

Docs: [Generative AI](https://cloud.google.com/use-cases/generative-ai)

## gcp-cdl-193 · 3.1a · scenario · medium
A bank wants one AI system to estimate each customer's likelihood of default and another to draft personalized letters to customers. Which pairing is correct?

- A. Generative AI for default risk; predictive ML for the letters  
  _Why not:_ This reverses the two.
- **B. Predictive ML for default risk; generative AI for the letters**
- C. Business intelligence dashboards for both of the tasks  
  _Why not:_ BI reports on the past; it doesn't predict or write.
- D. Rule-based scripts for both, since AI can't do either  
  _Why not:_ AI handles both kinds of tasks.

**Why:** Predicting an outcome, such as default risk, suits predictive machine learning. Drafting new text, such as letters, suits generative AI.

Docs: [AI vs. Machine Learning: How Do They Differ?](https://cloud.google.com/learn/artificial-intelligence-vs-machine-learning)

## gcp-cdl-194 · 3.1b · scenario · medium
A distributor deploys an AI agent that watches stock levels and supplier delays, then raises purchase orders within agreed limits. Which area of the business is agentic AI reshaping here?

- A. Product innovation in the lab  
  _Why not:_ Nothing here concerns product research.
- B. Employee recruiting  
  _Why not:_ Nothing here concerns hiring.
- **C. Operations**
- D. Public relations  
  _Why not:_ Nothing here concerns public relations.

**Why:** Agentic AI can reshape operations by monitoring conditions and taking routine actions, such as reordering stock within defined limits.

Docs: [What is agentic AI? Definition and differentiators](https://cloud.google.com/discover/what-is-agentic-ai)

## gcp-cdl-195 · 3.1b · scenario · medium
A materials company wants an AI agent that searches published studies, runs simulations, and summarizes promising candidates for scientists to review. Which way of working does this reshape?

- **A. Research and discovery**
- B. Payroll processing each month  
  _Why not:_ Payroll isn't involved.
- C. Facilities and building maintenance  
  _Why not:_ Facilities aren't involved.
- D. Accounts receivable collection  
  _Why not:_ Receivables aren't involved.

**Why:** In research, agents can gather information, run analyses, and summarize findings, speeding up discovery while experts make the decisions.

Docs: [What is agentic AI? Definition and differentiators](https://cloud.google.com/discover/what-is-agentic-ai)

## gcp-cdl-196 · 3.1b · scenario · easy
A sales team uses an AI agent that prepares a tailored proposal and schedules a follow-up after each customer call. Which area is agentic AI changing?

- A. Data center cooling  
  _Why not:_ Cooling isn't related.
- B. Legal contract archiving  
  _Why not:_ Archiving isn't the focus.
- C. Office space planning  
  _Why not:_ Space planning isn't related.
- **D. The sales experience**

**Why:** Agentic AI is reshaping sales experiences by preparing materials and handling follow-up tasks, so sellers spend more time with customers.

Docs: [What are AI agents? Definition, examples, and types](https://cloud.google.com/discover/what-are-ai-agents)

## gcp-cdl-197 · 3.1c · scenario · medium
A company wants AI value quickly and would rather start from ready-made agents and templates than build every agent from scratch. Which Google Cloud AI benefit applies?

- **A. Access to pre-built AI agents and applications**
- B. A requirement to train every model on its own hardware  
  _Why not:_ No such hardware requirement exists.
- C. A rule that agents must be built from scratch  
  _Why not:_ Starting from templates is supported.
- D. Data stored only on employees' laptops  
  _Why not:_ Laptop storage isn't an AI benefit.

**Why:** Google Cloud offers pre-built agents and applications, such as the agents and templates in Agent Garden, which shorten time to value.

Docs: [Agent Platform overview](https://docs.cloud.google.com/gemini-enterprise-agent-platform/overview)

## gcp-cdl-198 · 3.1c · concept · medium
Why is an all-in-one AI developer platform valuable to an organization?

- A. It requires a separate tool for each stage of AI work  
  _Why not:_ That describes the opposite of all-in-one.
- **B. It joins models, building, deployment, and governance**
- C. It removes the need for any data in AI projects  
  _Why not:_ AI still needs data.
- D. It works only for one team in the company at a time  
  _Why not:_ Platforms support many teams.

**Why:** An all-in-one platform covers the AI lifecycle, from accessing models to building, deploying, and governing agents, which reduces integration work and speeds delivery.

Docs: [Agent Platform overview](https://docs.cloud.google.com/gemini-enterprise-agent-platform/overview)

## gcp-cdl-199 · 3.1d · scenario · medium
An insurer's underwriters can review only a few hundred small policies a day, but thousands of applications arrive. How can ML create value here?

- A. By replacing the need for any underwriting policy  
  _Why not:_ Policy still guides decisions.
- B. By slowing incoming applications so staff can catch up  
  _Why not:_ Slowing intake loses business.
- C. By sending every application to a single senior manager  
  _Why not:_ One manager can't scale.
- **D. By applying consistent decisions at scale, with expert review**

**Why:** ML can scale business decisions by applying learned patterns consistently to large volumes, while people handle exceptions and oversight.

Docs: [AI vs. Machine Learning: How Do They Differ?](https://cloud.google.com/learn/artificial-intelligence-vs-machine-learning)

## gcp-cdl-200 · 3.1d · scenario · medium
A hotel group has 200,000 free-text guest reviews but no time to read them. How can ML help?

- A. By deleting older reviews to save storage  
  _Why not:_ Deleting reviews loses insight.
- **B. By finding themes and sentiment at scale**
- C. By turning the reviews into printed booklets  
  _Why not:_ Printing doesn't analyze anything.
- D. By hiding negative reviews from managers  
  _Why not:_ Hiding feedback defeats the purpose.

**Why:** ML can derive insights from large unstructured data sets, such as identifying themes and sentiment across many reviews.

Docs: [Natural Language API Basics](https://docs.cloud.google.com/natural-language/docs/basics)

## gcp-cdl-201 · 3.1e · scenario · easy
A churn model performs poorly, and the team finds that a third of customer records have no contract end date. Which data quality dimension is lacking?

- A. Uniqueness  
  _Why not:_ Uniqueness concerns duplicates.
- **B. Completeness**
- C. Timeliness  
  _Why not:_ Timeliness concerns how current data is.
- D. Consistency  
  _Why not:_ Consistency concerns agreement across sources.

**Why:** Completeness measures whether required data is present. Missing values in key fields weaken models.

Docs: [What is data governance?](https://cloud.google.com/learn/what-is-data-governance)

## gcp-cdl-202 · 3.1e · concept · hard
A data set contains ages of 250 and email addresses with no "@" sign. Which data quality dimension do these errors violate?

- **A. Validity**
- B. Uniqueness  
  _Why not:_ Uniqueness concerns duplicate records.
- C. Timeliness  
  _Why not:_ Timeliness concerns freshness.
- D. Completeness  
  _Why not:_ The values are present, so completeness isn't the issue.

**Why:** Validity measures whether values conform to defined formats, types, and ranges. Impossible ages and malformed emails are invalid values.

Docs: [What is data governance?](https://cloud.google.com/learn/what-is-data-governance)

## gcp-cdl-203 · 3.1e · scenario · hard
The CRM says a customer lives in Toronto, while the billing system says Vancouver, and an AI model gets different answers depending on the source. Which data quality dimension is the problem?

- A. Uniqueness  
  _Why not:_ The issue isn't duplicates within one system.
- B. Completeness  
  _Why not:_ Both values are present.
- C. Validity  
  _Why not:_ Both cities are valid values.
- **D. Consistency**

**Why:** Consistency means the same data agrees across systems. Conflicting values in different sources confuse models and reports.

Docs: [What is data governance?](https://cloud.google.com/learn/what-is-data-governance)

## gcp-cdl-204 · 3.1f · scenario · hard
An image-generation feature produces stereotyped images of certain professions, and customers share examples online. What is the main business implication?

- A. None, because generated images aren't real people  
  _Why not:_ Generated content still affects people and trust.
- B. Only a small increase in the cost of storing images  
  _Why not:_ Storage isn't the issue.
- **C. Lost trust and reputation that responsible AI aims to prevent**
- D. A faster product release cycle for the feature team  
  _Why not:_ This doesn't speed releases.

**Why:** Responsible AI isn't only ethical; biased outputs can cause reputational harm, lost trust, and regulatory risk. Practices such as testing for bias help prevent this.

Docs: [Responsible AI](https://cloud.google.com/responsible-ai)

## gcp-cdl-205 · 3.1f · concept · medium
Beyond regulatory needs, how does explainable AI benefit a business internally?

- A. It makes models run without needing any data  
  _Why not:_ Models still need data.
- B. It guarantees that every model is fully accurate  
  _Why not:_ Explanations don't guarantee accuracy.
- C. It removes the need to test models before launch  
  _Why not:_ Testing is still required.
- **D. It helps teams debug models and trust their use**

**Why:** Explainability shows which factors drive predictions, helping teams find errors and bias, improve models, and build appropriate trust among users.

Docs: [Introduction to Vertex Explainable AI](https://cloud.google.com/explainable-ai)

## gcp-cdl-206 · 3.2a · scenario · hard
A logistics firm's routing know-how is its main competitive edge. It wants AI that reflects that edge, not something every competitor can also buy. Which consideration should weigh most?

- A. Implementation speed above every other factor  
  _Why not:_ Speed matters, but not above the core goal.
- B. Lowest development effort, whatever the result  
  _Why not:_ Minimal effort often means generic results.
- C. Avoiding customization of any kind  
  _Why not:_ Avoiding customization gives the same result as competitors.
- **D. Differentiation through its own data and models**

**Why:** When AI is meant to differentiate, potential for differentiation weighs heavily, favoring solutions built or tuned with the company's own data, even if they take more effort.

Docs: [Gemini platform](https://cloud.google.com/products/agent-builder)

## gcp-cdl-207 · 3.2a · scenario · medium
A company doesn't want to be tied to a single AI model and wants to compare Google, third-party, and open models for each use case. Which consideration does this reflect?

- **A. Choice and flexibility**
- B. Data center location  
  _Why not:_ Location isn't the concern.
- C. Office collaboration tools  
  _Why not:_ Collaboration tools aren't relevant.
- D. Printing costs  
  _Why not:_ Printing isn't relevant.

**Why:** Choice and flexibility, such as access to Google, third-party, and open models in Model Garden, let organizations pick the best model for each use case.

Docs: [Overview of models on Agent Platform](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/overview)

## gcp-cdl-208 · 3.2a · concept · medium
Why should an organization's in-house technical expertise influence which Google Cloud AI solution it chooses?

- A. Because skills have no effect on how AI projects go  
  _Why not:_ Skills affect what a team can build and run.
- **B. Because options range from ready-made tools to custom models**
- C. Because every AI solution needs a team of researchers  
  _Why not:_ Many options need no researchers.
- D. Because only one type of AI solution exists today  
  _Why not:_ Several types of solutions exist.

**Why:** Google Cloud's AI options range from ready-made APIs and agents needing little expertise to custom models needing ML skills; matching the option to available skills reduces risk.

Docs: [Gemini platform](https://cloud.google.com/products/agent-builder)

## gcp-cdl-209 · 3.2b · scenario · medium
A team wants to start a new customer-service agent from a ready-made example rather than an empty project. Which Agent Platform component offers prebuilt agents and templates?

- **A. Agent Garden**
- B. Cloud Billing reports  
  _Why not:_ Billing reports show costs.
- C. Cloud DNS  
  _Why not:_ Cloud DNS resolves names.
- D. Archive storage  
  _Why not:_ Archive storage keeps rarely used data.

**Why:** Agent Garden is a library of prebuilt agents and templates on Gemini Enterprise Agent Platform that accelerates development.

Docs: [Agent Platform overview](https://docs.cloud.google.com/gemini-enterprise-agent-platform/overview)

## gcp-cdl-210 · 3.2b · scenario · hard
A travel company wants its agent to remember each traveler's preferences across separate conversations weeks apart. Which Agent Platform capability provides this?

- A. Cloud CDN caching  
  _Why not:_ CDN caches web content.
- B. A larger context window for a single chat  
  _Why not:_ A single chat's context ends with the session.
- **C. Agent Platform Memory Bank**
- D. Model evaluation jobs  
  _Why not:_ Evaluation measures quality; it doesn't store memories.

**Why:** Memory Bank gives agents persistent memory so they can recall information across multiple sessions; Sessions manage context within a single interaction.

Docs: [Agent Platform overview](https://docs.cloud.google.com/gemini-enterprise-agent-platform/overview)

## gcp-cdl-211 · 3.2b · scenario · hard
A security team wants each AI agent to have only the specific permissions it needs, rather than sharing a broad service account. Which Agent Platform capability supports this?

- A. Agent Garden templates  
  _Why not:_ Templates speed building, not permissions.
- **B. Agent Identity**
- C. Vector Search  
  _Why not:_ Vector Search stores and finds data for AI.
- D. Colab Enterprise notebooks  
  _Why not:_ Notebooks are for development.

**Why:** Agent Identity lets organizations grant granular permissions to agents, supporting least privilege and governance.

Docs: [Agent Platform overview](https://docs.cloud.google.com/gemini-enterprise-agent-platform/overview)

## gcp-cdl-212 · 3.2b · concept · medium
What does Model Garden on Gemini Enterprise Agent Platform give organizations?

- A. A physical garden for employee wellness  
  _Why not:_ It isn't a physical garden.
- B. Only Google's own models, with no others  
  _Why not:_ It also includes third-party and open models.
- C. A billing tool for comparing model prices  
  _Why not:_ It isn't a billing tool.
- **D. Google, third-party, and open models**

**Why:** Model Garden provides access to Google's models, such as Gemini, as well as third-party and open-source models.

Docs: [Agent Platform overview](https://docs.cloud.google.com/gemini-enterprise-agent-platform/overview), [Overview of models on Agent Platform](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/overview)

## gcp-cdl-213 · 3.2c · scenario · easy
A news company wants to automatically identify the people, places, and organizations mentioned in its articles. Which pre-trained API fits?

- A. Speech-to-Text API  
  _Why not:_ Speech-to-Text converts audio to text.
- B. Cloud Translation API  
  _Why not:_ Translation converts between languages.
- **C. Natural Language API**
- D. Vision API  
  _Why not:_ Vision analyzes images.

**Why:** The Natural Language API analyzes text, including entity analysis that identifies people, places, and organizations.

Docs: [Natural Language API Basics](https://docs.cloud.google.com/natural-language/docs/basics)

## gcp-cdl-214 · 3.2c · scenario · medium
A company needs to translate support articles into common languages. A team member suggests training its own translation model. What is the better first step?

- A. Train a custom model from scratch on company data  
  _Why not:_ Training from scratch costs more and takes longer.
- B. Hire a research team to design a new algorithm  
  _Why not:_ Research isn't needed for a common task.
- C. Wait until a competitor builds one  
  _Why not:_ Waiting delays value.
- **D. Use a pre-trained translation API, customizing only if needed**

**Why:** For common tasks, pre-trained APIs deliver value quickly with little effort. Custom models make sense only when needs go beyond what they offer.

Docs: [Gemini platform](https://cloud.google.com/products/agent-builder)

## gcp-cdl-215 · 3.2c · scenario · medium
A retailer wants one model that can look at product videos and photos and answer shoppers' written questions about them. Which option fits?

- **A. A multimodal Gemini model**
- B. Speech-to-Text API only  
  _Why not:_ Speech-to-Text handles audio only.
- C. Cloud Translation API only  
  _Why not:_ Translation handles languages only.
- D. A spreadsheet macro  
  _Why not:_ Macros can't understand images.

**Why:** Gemini models are multimodal: they can work across text, images, and video in one model, which suits answering questions about visual content.

Docs: [Overview of models on Agent Platform](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/overview)

## gcp-cdl-216 · 3.2d · concept · medium
What does a business mainly need to provide to build a custom model with AutoML on Agent Platform?

- A. A team of ML researchers writing model code  
  _Why not:_ AutoML reduces the need for ML coding.
- **B. Its own labeled examples of the task**
- C. A new data center for training  
  _Why not:_ Training runs on Google Cloud.
- D. Nothing, because AutoML needs no data  
  _Why not:_ AutoML needs training data.

**Why:** AutoML trains custom models from the organization's labeled data with minimal ML expertise or code, so the key input is good labeled examples.

Docs: [Agent Platform overview](https://docs.cloud.google.com/gemini-enterprise-agent-platform/overview)

## gcp-cdl-217 · 3.2d · scenario · hard
An engineering team needs a complex agent with custom reasoning and many tool integrations, built in code and not limited to one model. Which Agent Platform option fits best?

- A. A pre-trained Vision API call for images  
  _Why not:_ Vision API analyzes images.
- B. A Cloud Billing budget alert for spending  
  _Why not:_ Budgets control costs.
- **C. Agent Development Kit, a code-first framework**
- D. Archive storage for keeping agent logs  
  _Why not:_ Storage doesn't build agents.

**Why:** The Agent Development Kit is a modular, model-agnostic framework for building sophisticated agents with complex reasoning and tool use; Agent Studio serves low-code needs.

Docs: [Agent Platform overview](https://docs.cloud.google.com/gemini-enterprise-agent-platform/overview)

## gcp-cdl-218 · 3.2e · concept · hard
How do AI Hypercomputer's flexible consumption models help a business control costs?

- A. They require buying all accelerators up front  
  _Why not:_ Up-front purchases are the opposite.
- **B. They match how it pays to how it uses capacity**
- C. They charge the same price no matter the usage  
  _Why not:_ Pricing varies with usage and option.
- D. They limit each customer to one accelerator  
  _Why not:_ There's no such limit.

**Why:** AI Hypercomputer offers flexible consumption options, so organizations can align spending with workload needs instead of paying for idle capacity.

Docs: [AI Infrastructure](https://cloud.google.com/solutions/ai-hypercomputer)

## gcp-cdl-219 · 3.2e · concept · hard
Why does AI Hypercomputer's support for popular open frameworks and software matter to a business?

- **A. It lets teams use familiar tools and keep their work portable**
- B. It forces teams to rewrite all models in one proprietary language  
  _Why not:_ It supports open frameworks, not one proprietary language.
- C. It removes the need for any accelerators  
  _Why not:_ Accelerators are a core component.
- D. It prevents the use of GPUs  
  _Why not:_ It includes GPUs and TPUs.

**Why:** AI Hypercomputer combines purpose-built hardware with open software and frameworks, so teams can use familiar tools and avoid being locked in.

Docs: [AI Infrastructure](https://cloud.google.com/solutions/ai-hypercomputer), [Tensor Processing Units (TPUs)](https://cloud.google.com/tpu)

## gcp-cdl-220 · 3.2f · concept · medium
What business advantage comes from training models with BigQuery ML where the data already lives?

- A. It requires exporting data to separate ML tools first  
  _Why not:_ Avoiding exports is the point.
- B. It works only on data stored in spreadsheets  
  _Why not:_ It works on BigQuery data.
- **C. It removes the need to move data, saving time and reducing risk**
- D. It can't be used by analysts who know SQL  
  _Why not:_ It is built for SQL users.

**Why:** BigQuery ML lets users create and run models in BigQuery with SQL, so data doesn't need to be exported to other tools, which saves time and reduces security risks.

Docs: [Introduction to ML in BigQuery](https://docs.cloud.google.com/bigquery/docs/bqml-introduction)

## gcp-cdl-221 · 3.2f · scenario · easy
Analysts who know SQL want to quickly try a few forecasting models on sales data in BigQuery before involving a data science team. What should they use?

- A. Cloud DNS  
  _Why not:_ Cloud DNS resolves names.
- B. Cloud Storage Archive class  
  _Why not:_ Archive is for rarely used data.
- C. Cloud CDN  
  _Why not:_ Cloud CDN caches content.
- **D. BigQuery ML**

**Why:** BigQuery ML lets SQL users create and evaluate models directly in BigQuery, making it easy to experiment with data.

Docs: [Introduction to ML in BigQuery](https://docs.cloud.google.com/bigquery/docs/bqml-introduction)
