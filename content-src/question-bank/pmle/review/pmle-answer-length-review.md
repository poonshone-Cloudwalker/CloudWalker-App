# Answer-length re-authoring review — PMLE

Pack file: `content-packs/gcp-pmle-practice.json`  
Pack version: 2026.12.08  
Checksum: `49d60fdbdd25175440416d1dbe2c851e2af921571391ad5001e4129fe6cd1336`

This batch re-authors 26 questions whose correct answer was a length giveaway. Over-long correct options are shortened to a concise but complete form (key decision preserved); `correct_index`, rationales and docLinks are unchanged, so answer-letter counts and the supported facts are preserved.

---
### gcp-pmle-004

- **Domain:** 1. Architecting low-code AI solutions (D1) — 1.2 Building AI solutions using Google Cloud AI APIs or foundational models
- **Type / difficulty:** scenario / easy

**Stem:** A finance department receives thousands of invoices as scanned documents and needs vendor, date, and amount extracted automatically. They want to avoid training a model. What should they use?

- [ ] Train a custom image classifier from scratch.
- [ ] Use a time-series forecasting model.
- [ ] Type each invoice into a database by hand.
- [x] The Document AI API for document extraction.

**Correct rationale:** Document AI is a pre-built API for extracting structured data from documents, which the guide lists among industry-specific APIs. It avoids custom training.

**Why distractors are wrong:**
- Classification labels images; it does not extract fields.
- Forecasting does not apply to document extraction.
- Manual entry does not scale to thousands of invoices.

---
### gcp-pmle-005

- **Domain:** 1. Architecting low-code AI solutions (D1) — 1.2 Building AI solutions using Google Cloud AI APIs or foundational models
- **Type / difficulty:** scenario / hard

**Stem:** A Gemini-based chat feature has high cost and slow responses because every request sends a long, mostly unchanged prompt and uses the largest model. Quality for simple questions would be acceptable on a smaller model. What best reduces cost and latency?

- [x] Use a smaller model for simple requests.
- [ ] Always send even longer prompts.
- [ ] Remove all safety checks.
- [ ] Switch to the largest model for every request.

**Correct rationale:** The guide includes optimizing Gemini-based apps for cost, latency, and availability. Routing simple work to a smaller model and trimming prompts cuts both, while keeping quality where it matters.

**Why distractors are wrong:**
- Longer prompts increase cost and latency.
- Removing safety checks adds risk and does not address the root causes.
- The largest model for everything raises cost and latency.

---
### gcp-pmle-006

- **Domain:** 2. Collaborating within and across teams to manage data and models (D2) — 2.1 Exploring and preprocessing data for ML
- **Type / difficulty:** scenario / medium

**Stem:** A team must preprocess several terabytes of event data that already sit in BigQuery, using mostly joins and aggregations. Which tool is the simplest fit?

- [ ] A hand-run spreadsheet.
- [x] BigQuery SQL queries.
- [ ] A custom cluster built from scratch.
- [ ] In-memory Python on a single notebook.

**Correct rationale:** For large data already in BigQuery and set-based transformations, SQL is the simplest and scales well. The guide asks you to pick tools by scale and complexity.

**Why distractors are wrong:**
- Spreadsheets cannot handle this scale.
- A custom cluster adds operations effort for a job SQL already does.
- In-memory Python will not hold terabytes.

---
### gcp-pmle-007

- **Domain:** 2. Collaborating within and across teams to manage data and models (D2) — 2.1 Exploring and preprocessing data for ML
- **Type / difficulty:** scenario / hard

**Stem:** A pipeline must apply the same complex transformation logic to a continuous stream of events and also to historical batches, in a managed way that scales automatically. Which service fits best?

- [ ] A desktop script run by hand.
- [ ] Cloud Storage alone.
- [x] Dataflow pipelines.
- [ ] A single notebook with a loop.

**Correct rationale:** Dataflow is a managed service for batch and stream processing at scale, which the guide lists for preprocessing.

**Why distractors are wrong:**
- A desktop script cannot scale or run reliably.
- Cloud Storage stores objects; it does not process streams.
- A notebook loop does not scale or run continuously.

---
### gcp-pmle-008

- **Domain:** 2. Collaborating within and across teams to manage data and models (D2) — 2.1 Exploring and preprocessing data for ML
- **Type / difficulty:** scenario / medium

**Stem:** Several teams each compute 'customer 30-day spend' in their own way, so models disagree and online predictions use different logic than training. What should the organization introduce?

- [ ] More copies of each team's code.
- [ ] A larger training dataset.
- [ ] A new chart in each dashboard.
- [x] A feature store for shared features.

**Correct rationale:** The guide lists creating and consolidating features in the Feature Store. A shared definition reduces duplication and keeps training and serving logic consistent.

**Why distractors are wrong:**
- More copies of divergent code worsens the problem.
- More data does not fix inconsistent definitions.
- Charts do not change how features are computed.

---
### gcp-pmle-009

- **Domain:** 2. Collaborating within and across teams to manage data and models (D2) — 2.1 Exploring and preprocessing data for ML
- **Type / difficulty:** scenario / medium

**Stem:** A training dataset contains customer names and email addresses that the model does not need. What is the best practice before training?

- [x] Remove or de-identify the sensitive fields.
- [ ] Train as is and hope nothing leaks.
- [ ] Duplicate the dataset to many projects.
- [ ] Publish the dataset for transparency.

**Correct rationale:** The guide includes protecting privacy and handling sensitive data such as personally identifiable information. Removing fields the model does not need is the simplest control.

**Why distractors are wrong:**
- Training on unneeded sensitive data raises privacy and compliance risk.
- Duplicating spreads the exposure.
- Publishing exposes the data.

---
### gcp-pmle-010

- **Domain:** 2. Collaborating within and across teams to manage data and models (D2) — 2.2 Model prototyping using notebooks
- **Type / difficulty:** scenario / medium

**Stem:** Data scientists prototype in notebooks that touch sensitive data. The security team wants managed environments with access control rather than personal laptops. Which fits?

- [ ] Personal laptops with local copies of the data.
- [x] Managed notebooks such as Workbench or Colab Enterprise.
- [ ] Public notebook sites.
- [ ] Email attachments of data samples.

**Correct rationale:** The guide lists applying collaboration and security practices to notebook environments such as Workbench and Colab Enterprise. Managed notebooks keep data and access under central control.

**Why distractors are wrong:**
- Local copies on laptops widen exposure.
- Public sites are unsuitable for sensitive data.
- Emailing data samples is uncontrolled.

---
### gcp-pmle-011

- **Domain:** 2. Collaborating within and across teams to manage data and models (D2) — 2.3 Tracking and running ML experiments
- **Type / difficulty:** scenario / medium

**Stem:** After a model regression, the team cannot tell which dataset version, code, and parameters produced the model in production. What should they use going forward?

- [ ] Deleting old models.
- [ ] Memory of the team members.
- [x] Experiment tracking and ML Metadata.
- [ ] A shared document updated rarely.

**Correct rationale:** The guide lists tracking and comparing artifacts, versions, and lineage with Experiments and ML Metadata. That answers which inputs produced which model.

**Why distractors are wrong:**
- Deleting old models removes the evidence.
- Memory is unreliable.
- A rarely updated document goes stale.

---
### gcp-pmle-014

- **Domain:** 3. Scaling prototypes into ML models (D3) — 3.1 Building models considering cost, complexity, latency, and scalability
- **Type / difficulty:** scenario / hard

**Stem:** A bank must explain to regulators which factors drove each loan decision. Accuracy requirements are moderate. Which modeling approach should the team prefer?

- [ ] Whichever model is newest.
- [x] An inherently interpretable model, such as linear or boosted trees.
- [ ] The deepest neural network available with no explanations.
- [ ] A random guess with a review team.

**Correct rationale:** The guide lists picking modeling techniques based on interpretability needs. When explanations are required and accuracy needs are moderate, simpler interpretable models are the better fit.

**Why distractors are wrong:**
- Newness does not address regulatory explanation requirements.
- A black-box network makes required explanations hard.
- Random guessing is not a model.

---
### gcp-pmle-016

- **Domain:** 3. Scaling prototypes into ML models (D3) — 3.2 Training models
- **Type / difficulty:** scenario / hard

**Stem:** A team wants a foundation model to follow their company's specialized terminology. Prompting with examples already gets acceptable results. When is fine-tuning warranted?

- [ ] Always, before trying anything else.
- [ ] Only after deleting the prompts.
- [ ] Never, under any circumstances.
- [x] Only if prompting and grounding fall short.

**Correct rationale:** The guide asks you to decide when tuning is warranted. If lighter approaches already meet the need, tuning adds cost and upkeep without clear benefit.

**Why distractors are wrong:**
- Tuning first skips cheaper options.
- Deleting prompts is unrelated to the decision.
- Tuning can be right when lighter methods fall short.

---
### gcp-pmle-017

- **Domain:** 3. Scaling prototypes into ML models (D3) — 3.2 Training models
- **Type / difficulty:** scenario / medium

**Stem:** A custom training job fails after hours with an out-of-memory error. The batch size is large. What is a sensible first step?

- [x] Reduce the batch size or use more memory.
- [ ] Delete the training data.
- [ ] Ignore the error and rerun unchanged.
- [ ] Switch off logging.

**Correct rationale:** Out-of-memory errors commonly come from batch size or insufficient memory. Adjusting those addresses the cause, which is part of troubleshooting training failures.

**Why distractors are wrong:**
- Deleting data does not fix a memory limit.
- Rerunning unchanged repeats the failure.
- Switching off logging hides the evidence.

---
### gcp-pmle-018

- **Domain:** 3. Scaling prototypes into ML models (D3) — 3.3 Choosing appropriate hardware for training
- **Type / difficulty:** scenario / medium

**Stem:** A team trains a very large deep learning model that takes weeks on a single accelerator. Which approach shortens training?

- [ ] A slower single CPU.
- [x] Distributed training across GPUs or TPUs.
- [ ] Training with less data and no changes.
- [ ] Running the job on a laptop.

**Correct rationale:** The guide covers distributed training on GPUs and TPUs with data and model parallelism. Splitting work across accelerators reduces wall-clock time for large models.

**Why distractors are wrong:**
- A CPU is slower for deep learning.
- Less data may hurt quality and does not use more compute.
- A laptop is slower than cloud accelerators.

---
### gcp-pmle-020

- **Domain:** 4. Serving and scaling models (D4) — 4.1 Serving models
- **Type / difficulty:** scenario / medium

**Stem:** A model scores 50 million customer records every night and no one needs the results in real time. Which serving approach fits best?

- [ ] Edge deployment on user devices.
- [ ] Manual scoring of each record.
- [ ] Online inference with an always-on low-latency endpoint.
- [x] Batch inference jobs.

**Correct rationale:** Large scheduled scoring without latency needs suits batch inference, which the guide distinguishes from online inference.

**Why distractors are wrong:**
- Edge deployment is for on-device needs, not nightly bulk scoring.
- Manual scoring does not scale.
- An always-on endpoint adds cost for no latency benefit.

---
### gcp-pmle-021

- **Domain:** 4. Serving and scaling models (D4) — 4.1 Serving models
- **Type / difficulty:** scenario / hard

**Stem:** A team has a new model version that looks better offline. They want to limit risk in production and compare it with the current version using live traffic. What should they do?

- [x] Roll it out with a canary or A/B test.
- [ ] Delete the old version first.
- [ ] Replace the old model for all users at once.
- [ ] Skip testing since offline results were good.

**Correct rationale:** The guide lists model rollout strategies such as A/B testing and canary deployments. They limit blast radius and allow comparison on live traffic.

**Why distractors are wrong:**
- Deleting the old version removes the ability to roll back.
- Replacing everything at once maximizes risk.
- Offline results may not match production behavior.

---
### gcp-pmle-022

- **Domain:** 4. Serving and scaling models (D4) — 4.1 Serving models
- **Type / difficulty:** scenario / medium

**Stem:** A team trained an XGBoost model and a PyTorch model and needs to serve both. One needs custom preprocessing code that prebuilt servers do not support. What fits?

- [ ] Email predictions manually.
- [x] Use prebuilt containers where they fit and a custom container where needed.
- [ ] Serve only the model with prebuilt support and drop the other.
- [ ] Rewrite both models in a spreadsheet.

**Correct rationale:** The guide covers packaging and serving PyTorch and XGBoost models with prebuilt and custom containers. Custom containers cover code that prebuilt ones cannot.

**Why distractors are wrong:**
- Manual emailing is not serving.
- Dropping a needed model fails the requirement.
- A spreadsheet cannot replace trained models.

---
### gcp-pmle-023

- **Domain:** 4. Serving and scaling models (D4) — 4.1 Serving models
- **Type / difficulty:** scenario / medium

**Stem:** Production incidents show nobody knows which model file is deployed or which earlier version to restore. What should the team adopt?

- [ ] A folder called final_v2_new.
- [ ] Verbal agreements.
- [x] A model registry to version models.
- [ ] Weekly backups of laptops.

**Correct rationale:** The guide lists organizing and versioning models in the Model Registry. A registry gives one source of truth and supports rollback.

**Why distractors are wrong:**
- Informal file names are error-prone.
- Verbal agreements are not traceable.
- Laptop backups do not track deployed model versions.

---
### gcp-pmle-024

- **Domain:** 4. Serving and scaling models (D4) — 4.2 Scaling online model serving
- **Type / difficulty:** scenario / hard

**Stem:** An online fraud model must respond in milliseconds and needs recent customer features at request time. Which design helps?

- [ ] Run predictions once a month.
- [ ] Send requests by email.
- [ ] Recompute every feature from raw data on each request.
- [x] Serve features from a feature store with low-latency access.

**Correct rationale:** The guide lists managing and serving features with the Feature Store and scaling serving for throughput. Precomputed low-latency features keep responses fast.

**Why distractors are wrong:**
- Monthly scoring cannot catch live fraud.
- Email is not a serving path.
- Recomputing from raw data on each request is slow.

---
### gcp-pmle-026

- **Domain:** 5. Automating and orchestrating ML pipelines (D5) — 5.1 Developing end-to-end ML pipelines
- **Type / difficulty:** scenario / medium

**Stem:** A model performs well in training but poorly in production because preprocessing code was rewritten differently for serving. What practice prevents this?

- [ ] Rewrite the preprocessing by hand for each environment.
- [x] Keep preprocessing consistent by sharing the same logic.
- [ ] Skip preprocessing at serving time.
- [ ] Ignore the mismatch.

**Correct rationale:** The guide includes keeping preprocessing consistent between training and serving. A mismatch causes training-serving skew.

**Why distractors are wrong:**
- Separate rewrites invite mismatches.
- Skipping preprocessing makes inputs differ from training.
- Ignoring the mismatch leaves the problem in place.

---
### gcp-pmle-027

- **Domain:** 5. Automating and orchestrating ML pipelines (D5) — 5.1 Developing end-to-end ML pipelines
- **Type / difficulty:** scenario / hard

**Stem:** A team wants a repeatable, versioned workflow that validates data, trains, evaluates, and registers a model, with each step tracked. Which approach fits?

- [ ] Run steps from memory.
- [ ] Use a shared text file of instructions.
- [x] Build an ML pipeline with tracked steps.
- [ ] Run notebook cells manually each time.

**Correct rationale:** The guide covers building end-to-end pipelines with managed services such as Pipelines, Managed Airflow, or Ray, including validating data and models. Defined steps give repeatability and tracking.

**Why distractors are wrong:**
- Memory is not repeatable.
- A text file does not execute or track steps.
- Manual notebook runs are not repeatable.

---
### gcp-pmle-028

- **Domain:** 5. Automating and orchestrating ML pipelines (D5) — 5.1 Developing end-to-end ML pipelines
- **Type / difficulty:** scenario / medium

**Stem:** A scheduled pipeline trained on a new data file that contained mostly null values, and the resulting model was useless. Which pipeline step would have prevented this?

- [ ] More epochs.
- [ ] Removing evaluation.
- [ ] A bigger training machine.
- [x] A data validation step.

**Correct rationale:** The guide lists validating data and models in pipelines. A validation gate stops bad data from reaching training.

**Why distractors are wrong:**
- More epochs does not fix bad data.
- Removing evaluation hides problems.
- A bigger machine does not fix bad data.

---
### gcp-pmle-029

- **Domain:** 5. Automating and orchestrating ML pipelines (D5) — 5.2 Automating model retraining
- **Type / difficulty:** scenario / medium

**Stem:** A model's accuracy slowly declines as customer behavior changes. The team wants a defined rule for when to retrain. What should they set?

- [x] A retraining policy on schedule or drift.
- [ ] Retrain every minute regardless of cost.
- [ ] Retrain only when someone remembers.
- [ ] Never retrain.

**Correct rationale:** The guide lists setting an appropriate retraining policy. A policy balances freshness with cost using schedules or monitoring triggers.

**Why distractors are wrong:**
- Constant retraining is wasteful.
- Relying on memory is inconsistent.
- Never retraining lets accuracy decay.

---
### gcp-pmle-030

- **Domain:** 5. Automating and orchestrating ML pipelines (D5) — 5.2 Automating model retraining
- **Type / difficulty:** scenario / hard

**Stem:** A team wants model code changes to be tested and deployed automatically, with retraining as part of the same flow. Which practice fits?

- [ ] Copying files to production by hand.
- [x] CI/CD/CT pipelines, such as with Cloud Build.
- [ ] Skipping tests to move faster.
- [ ] Emailing code to the operations team.

**Correct rationale:** The guide lists deploying models through CI/CD/CT pipelines such as Cloud Build. CT, continuous training, adds automated retraining to the usual CI/CD.

**Why distractors are wrong:**
- Manual copies are error-prone.
- Skipping tests invites regressions.
- Emailing code is not automation.

---
### gcp-pmle-031

- **Domain:** 6. Monitoring AI solutions (D6) — 6.1 Identifying risks to AI solutions
- **Type / difficulty:** scenario / hard

**Stem:** A customer-facing chatbot built on a foundation model might receive malicious prompts and users might paste sensitive data into it. Which controls should the architect add?

- [ ] More users.
- [ ] Nothing; foundation models are always safe.
- [x] Screen prompts and responses with safety filters.
- [ ] A longer greeting message.

**Correct rationale:** The guide lists protecting against data exfiltration, malicious prompts, and sensitive data sent to LLMs with tools like regex, safety filters, and Model Armor.

**Why distractors are wrong:**
- More users add exposure, not protection.
- Foundation models can be manipulated and can leak data.
- A greeting does not filter prompts.

---
### gcp-pmle-032

- **Domain:** 6. Monitoring AI solutions (D6) — 6.1 Identifying risks to AI solutions
- **Type / difficulty:** scenario / medium

**Stem:** A hiring-screen model performs well overall but a review shows it scores one demographic group much lower. What should the team do as part of responsible AI practice?

- [ ] Hide the results.
- [ ] Remove the review.
- [ ] Ignore the gap because overall accuracy is high.
- [x] Monitor and investigate for bias, and fix the cause.

**Correct rationale:** The guide lists applying responsible AI practices, including bias monitoring. Overall accuracy can hide group-level harm, so the gap needs investigation.

**Why distractors are wrong:**
- Hiding results prevents correction.
- Removing review removes the safeguard.
- High overall accuracy does not excuse unfair group outcomes.

---
### gcp-pmle-033

- **Domain:** 6. Monitoring AI solutions (D6) — 6.1 Identifying risks to AI solutions
- **Type / difficulty:** scenario / medium

**Stem:** A stakeholder asks why a model rejected a particular application and wants the contributing factors. Which capability should the team use?

- [x] Model explainability features.
- [ ] A random explanation.
- [ ] Deleting the prediction.
- [ ] Increasing the model size.

**Correct rationale:** The guide lists using model explainability features. Feature attributions show which inputs contributed to a prediction.

**Why distractors are wrong:**
- A random explanation is not evidence.
- Deleting the prediction removes the thing to explain.
- Size does not explain predictions.

---
### gcp-pmle-036

- **Domain:** 6. Monitoring AI solutions (D6) — 6.2 Monitoring, testing, and troubleshooting AI solutions
- **Type / difficulty:** scenario / medium

**Stem:** A deployed model has no monitoring, and the team learns it degraded only when customers complained. What should they configure?

- [ ] A new logo.
- [ ] Nothing; customers will report issues.
- [ ] A yearly manual review.
- [x] Model Monitoring for continuous evaluation.

**Correct rationale:** Model Monitoring watches production models for skew and drift and can alert before users notice. The guide lists configuring it for continuous evaluation.

**Why distractors are wrong:**
- A logo has no effect on monitoring.
- Waiting on complaints finds issues late.
- Yearly review is too infrequent.
