# PMLE batch 2 review: Domain 2, gcp-pmle-071 to gcp-pmle-111

All drafts (`origin: generated-practice`, `reviewStatus: draft`). Bold = correct answer.

## gcp-pmle-071 · 2.1a · scenario · easy
An analyst wants to explore a 2-billion-row BigQuery table interactively with Python and SQL, without copying the whole table into a laptop's memory. What fits best?

- A. Download the full table as CSV files and open them in a local spreadsheet.  
  _Why not:_ Exporting billions of rows is slow and does not fit in a spreadsheet.
- B. Load every row into a pandas DataFrame on a laptop and filter it there.  
  _Why not:_ A laptop cannot hold the table in memory.
- **C. Use a Colab Enterprise notebook in BigQuery, pushing heavy queries to BigQuery.**
- D. Copy the table into a Cloud SQL database and explore it with a desktop client.  
  _Why not:_ Copying into Cloud SQL adds data movement and is not built for this scale.

**Why:** BigQuery offers integrated Colab Enterprise notebooks, so analysts can explore with Python while heavy filtering and aggregation run in BigQuery, instead of moving billions of rows to a local machine.

Docs: [Introduction to ML in BigQuery](https://docs.cloud.google.com/bigquery/docs/bqml-introduction)

## gcp-pmle-072 · 2.1a · scenario · medium
A team has 4 million product images plus structured attributes for each product. Data scientists need to browse both while prototyping in a Workbench notebook. How should the data be organized?

- **A. Images in Cloud Storage, attributes in BigQuery with image URIs, both browsable from JupyterLab.**
- B. Encode every image as text inside a BigQuery column so that all data lives in one table.  
  _Why not:_ Encoding images into a table column is inefficient for storage and for training input.
- C. Keep the images on one data scientist's laptop and share them by email whenever needed.  
  _Why not:_ Laptop storage is not shared, governed, or scalable.
- D. Put the attributes into image file names and skip structured storage of them altogether.  
  _Why not:_ File names cannot hold structured attributes reliably or be queried.

**Why:** Unstructured files such as images fit Cloud Storage, while structured attributes fit BigQuery, linked by URIs. Workbench integrates with both, letting users browse Cloud Storage files and query BigQuery tables from JupyterLab.

Docs: [Introduction to Agent Platform Workbench](https://docs.cloud.google.com/gemini-enterprise-agent-platform/notebooks/workbench/introduction)

## gcp-pmle-073 · 2.1a · concept · medium
A dropout-prediction dataset includes students' final grades, which are not known when the model must make its prediction. What is this problem called?

- A. Class imbalance, because most of the students in the data do not drop out.  
  _Why not:_ Imbalance concerns label frequencies, not when a feature is available.
- B. Feature crossing, because grades interact strongly with attendance records.  
  _Why not:_ A feature cross is a modeling technique, not this problem.
- **C. Data leakage, because a feature is unavailable at prediction time.**
- D. Underfitting, because the model is too simple for the amount of data.  
  _Why not:_ Underfitting is about model capacity, not a leaked feature.

**Why:** Data leakage occurs when training uses features that reveal information about the target that is unavailable when the model is served. The AutoML guide uses this exact example of final grades for predicting dropout.

Docs: [AutoML beginner's guide](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/beginner/beginners-guide)

## gcp-pmle-074 · 2.1a · scenario · hard
A model predicts next-week sales from daily records. The team split the data randomly into training and test sets, and test accuracy is far better than what the model achieves after launch. What is the most likely cause, and the fix?

- A. The test set is too small; double it with another random split.  
  _Why not:_ A larger random split keeps the same leakage.
- B. The model is too simple; add more layers and train for more epochs.  
  _Why not:_ Model size does not fix an unrealistic evaluation.
- C. The data has too many features; drop half of them at random.  
  _Why not:_ Dropping features at random does not address the split.
- **D. Random splitting let future data inform training; split chronologically instead.**

**Why:** For time-ordered data, a random split lets the model learn from records later than those it is tested on, which inflates test scores. Splitting by time, with training data before test data, mirrors how the model is used.

Docs: _none confirmed for this question_

## gcp-pmle-075 · 2.1b · scenario · medium
A team has mature PySpark preprocessing jobs and wants to run them on Google Cloud without provisioning or managing clusters, paying only while jobs run. What fits?

- A. Rewrite every job in BigQuery SQL before moving to Google Cloud.  
  _Why not:_ A full rewrite is unnecessary when existing Spark code can run as is.
- **B. Run them as serverless batch workloads on Managed Service for Apache Spark.**
- C. Run them on a single large Compute Engine VM that stays on all the time.  
  _Why not:_ An always-on VM adds management work and cost.
- D. Convert them into Cloud Functions that each process one row.  
  _Why not:_ Per-row functions do not fit large batch preprocessing.

**Why:** Managed Service for Apache Spark serverless runs Spark workloads, including PySpark, without provisioning clusters, autoscaling as needed and charging only while the workload runs.

Docs: [Managed Service for Apache Spark serverless overview](https://docs.cloud.google.com/managed-spark/docs/serverless-overview)

## gcp-pmle-076 · 2.1b · scenario · easy
A data scientist has a 50 MB CSV file for a quick experiment and needs to clean a few columns and try some features within the hour. Which preprocessing tool is the simplest fit?

- A. A Dataflow streaming pipeline with autoscaling workers.  
  _Why not:_ Dataflow is built for large or streaming data, which is overkill here.
- B. A Managed Service for Apache Spark batch workload.  
  _Why not:_ Spark is built for distributed processing of large datasets.
- **C. An in-memory Python framework, such as pandas, in a notebook.**
- D. A multi-step Agent Platform Pipelines run with custom containers.  
  _Why not:_ A pipeline adds orchestration overhead to a quick experiment.

**Why:** Tool choice depends on scale and complexity. Small data that fits in memory is simplest to handle with in-memory Python in a notebook; distributed tools add overhead without benefit here.

Docs: _none confirmed for this question_

## gcp-pmle-077 · 2.1b · concept · medium
In Dataflow ML, what does the MLTransform class provide?

- **A. One class that bundles several ML preprocessing transforms in a Beam pipeline.**
- B. A managed endpoint that serves trained models for low-latency online predictions.  
  _Why not:_ Online serving is handled by endpoints, not MLTransform.
- C. A notebook runtime template that adds GPUs for interactive model training.  
  _Why not:_ Runtime templates belong to Colab Enterprise.
- D. A model registry that stores and versions the trained models for deployment.  
  _Why not:_ Model versions are kept in a model registry.

**Why:** MLTransform wraps multiple Apache Beam ML data processing transforms in one class, letting a pipeline apply a variety of preprocessing tasks in a single step.

Docs: [Dataflow ML](https://docs.cloud.google.com/dataflow/docs/machine-learning)

## gcp-pmle-078 · 2.1b · scenario · hard
A team must generate text embeddings for tens of millions of documents arriving daily, as one step in a larger batch and streaming preprocessing flow written in Apache Beam. Which approach fits that flow?

- A. A notebook that loops over the documents one at a time every morning.  
  _Why not:_ A sequential notebook loop does not scale to tens of millions of documents.
- B. BigQuery ML linear regression trained on the text of each document.  
  _Why not:_ Regression models predict values; they do not produce embeddings.
- C. A spreadsheet macro that calls an embedding API separately for each row.  
  _Why not:_ Spreadsheets cannot handle this volume.
- **D. Dataflow with MLTransform, which can generate text embeddings in the pipeline.**

**Why:** Dataflow ML uses MLTransform for ML data processing, including generating text embeddings, inside Apache Beam batch and streaming pipelines that scale.

Docs: [Dataflow ML](https://docs.cloud.google.com/dataflow/docs/machine-learning)

## gcp-pmle-079 · 2.1c · concept · easy
In Agent Platform Feature Store, what serves as the offline store?

- A. A separate offline database that Feature Store provisions and copies data into.  
  _Why not:_ Feature Store does not provision a separate offline store.
- **B. The BigQuery tables or views that contain the feature data.**
- C. A Cloud Storage bucket of CSV files that Feature Store exports each night.  
  _Why not:_ No nightly CSV export forms the offline store.
- D. The memory of the online serving nodes, which is persisted on shutdown.  
  _Why not:_ Online serving nodes are not the offline store.

**Why:** In Agent Platform Feature Store, the BigQuery tables or views containing the feature data form the offline store. No separate offline store is provisioned.

Docs: [About Feature Store on Gemini Enterprise Agent Platform](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/featurestore/latest/overview)

## gcp-pmle-080 · 2.1c · scenario · medium
Feature values in BigQuery are updated throughout the day, and an online fraud model needs them reflected for serving in near real time rather than on a schedule. Which Feature Store setup fits?

- **A. Bigtable online serving with continuous data sync on the feature view.**
- B. Optimized online serving with scheduled sync, run every minute.  
  _Why not:_ Optimized online serving supports only scheduled sync and is deprecated.
- C. Reading features directly from BigQuery with a query on every request.  
  _Why not:_ Querying BigQuery per request is not designed for low-latency online serving.
- D. Exporting features to Cloud Storage each hour for the model to read.  
  _Why not:_ Hourly exports are neither real time nor a serving solution.

**Why:** Bigtable online serving supports both scheduled and continuous data sync. Continuous sync refreshes the feature view whenever the BigQuery source data is updated.

Docs: [Online serving types](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/featurestore/latest/online-serving-types)

## gcp-pmle-081 · 2.1c · scenario · hard
A team is designing a new Feature Store deployment that serves terabytes of tabular features online and also needs embedding similarity search. Which design follows current documentation?

- A. Optimized online serving for everything, since it supports embeddings management.  
  _Why not:_ Optimized online serving is deprecated, so new designs should not depend on it.
- **B. Bigtable online serving for tabular features, and Vector Search for embeddings.**
- C. A single BigQuery table queried directly for both features and embeddings.  
  _Why not:_ Querying BigQuery directly is not low-latency online serving or vector search.
- D. Bigtable online serving for both, using its built-in embeddings management.  
  _Why not:_ Bigtable online serving doesn't support embeddings management.

**Why:** Optimized online serving is deprecated, with a sunset date announced. Bigtable online serving suits large data volumes but doesn't support embeddings management, so embeddings should use the purpose-built Vector Search.

Docs: [Online serving types](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/featurestore/latest/online-serving-types)

## gcp-pmle-082 · 2.1c · scenario · medium
A team prepares a BigQuery table to back a Feature Store feature view by specifying the table's URI directly. Some customers appear in several rows. What does the documentation require?

- A. Nothing; Feature Store averages duplicate rows automatically.  
  _Why not:_ Duplicates are not averaged; they violate the requirement.
- B. A separate table for each customer, one row per table.  
  _Why not:_ One table per customer is impractical and not required.
- **C. Each row must contain a unique entity ID, with feature columns.**
- D. Feature values must be stored as JSON strings in one column.  
  _Why not:_ Features are stored as columns, not one JSON column.

**Why:** Each column in the BigQuery source represents a feature and each row holds the values for a unique ID. Creating a feature view directly from a BigQuery URI requires every row to contain a unique entity ID.

Docs: [About Feature Store on Gemini Enterprise Agent Platform](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/featurestore/latest/overview), [Prepare data source](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/featurestore/latest/prepare-data-source)

## gcp-pmle-083 · 2.1d · scenario · medium
Researchers need to analyze patient visit patterns, including ages and visit dates, without seeing identities. Analysis must stay accurate. Which approach fits?

- A. Delete every column that could possibly identify a patient, including dates and ages.  
  _Why not:_ Deleting dates and ages destroys the patterns the research needs.
- B. Share the raw data, and ask researchers to promise not to look at names.  
  _Why not:_ A promise is not a control, and raw identifiers stay exposed.
- C. Encrypt the whole table so that no one can read any of the values.  
  _Why not:_ Full encryption makes the data unusable for analysis.
- **D. De-identify with Sensitive Data Protection, using pseudonyms, date shifting, and bucketing.**

**Why:** Sensitive Data Protection de-identifies datasets while keeping analytic utility, transforming identifiers with techniques such as pseudonymization, date shifting, or bucketing.

Docs: [Sensitive Data Protection overview](https://docs.cloud.google.com/sensitive-data-protection/docs/sensitive-data-protection-overview), [De-identifying sensitive data](https://docs.cloud.google.com/sensitive-data-protection/docs/deidentify-sensitive-data)

## gcp-pmle-084 · 2.1d · concept · easy
Before building training sets, a company wants to know which BigQuery tables and Cloud Storage buckets across the organization contain sensitive data. Which Sensitive Data Protection capability fits?

- **A. The discovery service, which profiles data across the organization.**
- B. Model Armor templates that are applied to every table in BigQuery.  
  _Why not:_ Model Armor screens prompts and responses, not stored tables.
- C. Cloud Logging filters that search the audit logs for personal names.  
  _Why not:_ Logs do not reveal what data sits in tables and buckets.
- D. The IAM recommender, which lists unused permissions on each dataset.  
  _Why not:_ IAM recommendations concern permissions, not data content.

**Why:** The Sensitive Data Protection discovery service generates data profiles across an organization, folder, or project, showing where sensitive and high-risk data resides.

Docs: [Sensitive Data Protection overview](https://docs.cloud.google.com/sensitive-data-protection/docs/sensitive-data-protection-overview)

## gcp-pmle-085 · 2.1d · scenario · hard
Support agents paste customer messages into a Gemini-based summarizer, and some messages contain card numbers and emails. Policy forbids storing such data or sending it to the model unnecessarily. What should the design include?

- A. Store the full messages first, and review them each month for sensitive data.  
  _Why not:_ Storing first violates the policy before any review happens.
- B. Ask the support agents to remember not to paste sensitive messages into the tool.  
  _Why not:_ Relying on memory is not a control.
- **C. Redact sensitive data with Sensitive Data Protection before prompts are sent or stored.**
- D. Increase the model temperature so that summaries rarely repeat exact numbers.  
  _Why not:_ Temperature does not prevent the data from being sent or stored.

**Why:** Sensitive Data Protection can inspect and redact sensitive tokens, such as PII or credentials, from payloads and LLM prompt inputs before the data is stored or processed.

Docs: [Sensitive Data Protection overview](https://docs.cloud.google.com/sensitive-data-protection/docs/sensitive-data-protection-overview)

## gcp-pmle-086 · 2.2a · scenario · hard
A Workbench instance was created with the default Compute Engine service account. Security now requires it to run as a custom, least-privilege service account. What must the team do?

- A. Edit the service account on the instance in place.  
  _Why not:_ The service account cannot be edited in place.
- B. Change the service account on the underlying Compute Engine VM.  
  _Why not:_ Changing it on the VM is also not supported.
- **C. Create a new Workbench instance that uses the custom service account.**
- D. Grant the default service account fewer roles and keep the instance.  
  _Why not:_ Trimming the default account's roles affects everything else that uses it, and still doesn't meet the custom-account requirement.

**Why:** After a Workbench instance is created, its service account cannot be changed, directly or by modifying the underlying VM. To use a different service account, you create a new instance with it.

Docs: [Create an Agent Platform Workbench instance](https://docs.cloud.google.com/gemini-enterprise-agent-platform/notebooks/workbench/instances/create)

## gcp-pmle-087 · 2.2a · scenario · easy
Data scientists often leave GPU-backed Workbench instances running overnight with nothing happening. What setting reduces this waste?

- A. Turning off customer-managed encryption on the instance.  
  _Why not:_ Encryption settings do not affect running costs.
- B. Turning on GitHub repository sync for the instance.  
  _Why not:_ GitHub sync manages code, not compute time.
- C. Turning on public IP address access for the instance.  
  _Why not:_ Public IP access is unrelated to idle cost and weakens security.
- **D. Turning on idle shutdown after a period of inactivity.**

**Why:** Workbench instances support idle shutdown, which stops an instance after a configurable period of inactivity.

Docs: [Create an Agent Platform Workbench instance](https://docs.cloud.google.com/gemini-enterprise-agent-platform/notebooks/workbench/instances/create)

## gcp-pmle-088 · 2.2a · scenario · medium
A data science lead wants to share a Colab Enterprise notebook with an analytics Google group so its members can review and run it, with access managed centrally. How is this done?

- **A. Grant the group access to the notebook through IAM.**
- B. Email the notebook file to each group member separately.  
  _Why not:_ Emailing copies creates divergent versions with no access control.
- C. Make the notebook public so anyone with the link can open it.  
  _Why not:_ Public access exposes the notebook beyond the organization.
- D. Copy the notebook into each member's personal Drive folder.  
  _Why not:_ Personal copies drift apart and are not centrally governed.

**Why:** Colab Enterprise lets you share notebooks with a user, Google group, or Workspace domain, with access controlled through IAM.

Docs: [Introduction to Colab Enterprise](https://docs.cloud.google.com/colab/docs/introduction)

## gcp-pmle-089 · 2.2a · scenario · medium
A regulated team needs its Workbench notebooks to use encryption keys it manages and to run inside its VPC Service Controls perimeter. Which capabilities fit?

- A. Public notebooks with password protection on each file.  
  _Why not:_ Password-protected files do not give managed keys or a perimeter.
- B. Personal laptops with full-disk encryption enabled.  
  _Why not:_ Laptops are outside the Google Cloud perimeter.
- **C. Workbench instances with CMEK and deployment within the service perimeter.**
- D. Notebooks stored in a public Cloud Storage bucket for easy access.  
  _Why not:_ Public buckets contradict the perimeter requirement.

**Why:** Workbench instances support customer-managed encryption keys and can be used within a VPC Service Controls service perimeter, alongside a chosen VPC network.

Docs: [Introduction to Agent Platform Workbench](https://docs.cloud.google.com/gemini-enterprise-agent-platform/notebooks/workbench/introduction)

## gcp-pmle-090 · 2.2a · concept · medium
In Colab Enterprise, what does a runtime template define?

- A. The notebook's sharing permissions for each user.  
  _Why not:_ Sharing is controlled through IAM.
- **B. A VM configuration, such as machine type, accelerators, and disk.**
- C. The Python packages that every notebook must import.  
  _Why not:_ Packages are not what a runtime template defines.
- D. The schedule on which notebooks run automatically.  
  _Why not:_ Schedules are a separate feature.

**Why:** A runtime template is a VM configuration that specifies items such as machine type, accelerators, and disk. Runtimes are created from a template, letting administrators standardize environments.

Docs: [Runtimes and runtime templates](https://docs.cloud.google.com/colab/docs/runtimes)

## gcp-pmle-091 · 2.2b · scenario · medium
A data scientist wants a training notebook to run every night with a different date parameter, even while the Workbench instance itself is shut down. What feature fits?

- A. A cron job on the data scientist's laptop that opens the notebook.  
  _Why not:_ A laptop cron job depends on the laptop being on and connected.
- B. Keeping the instance running all night with the notebook open.  
  _Why not:_ Leaving the instance on wastes resources and needs someone to start each run.
- C. Copying the notebook into BigQuery as a stored procedure.  
  _Why not:_ Notebooks cannot be converted into stored procedures.
- **D. The Workbench executor, scheduling parameterized runs on custom training.**

**Why:** The Workbench executor can run a notebook once or on a schedule, with parameters, on Agent Platform custom training. Scheduled runs happen even while the instance is shut down, and results are saved for review.

Docs: [Introduction to Agent Platform Workbench](https://docs.cloud.google.com/gemini-enterprise-agent-platform/notebooks/workbench/introduction)

## gcp-pmle-092 · 2.2b · concept · easy
What does an Agent Platform Workbench instance come with for model development?

- **A. JupyterLab with preinstalled deep learning packages, with CPU or GPU options.**
- B. Only a text editor; every package must be compiled from source.  
  _Why not:_ Workbench ships with frameworks preinstalled.
- C. A spreadsheet interface for entering training data by hand.  
  _Why not:_ Workbench is a notebook environment, not a spreadsheet.
- D. A fixed GPU that cannot be removed, for every instance.  
  _Why not:_ Instances can be CPU-only or GPU-enabled.

**Why:** Workbench instances are prepackaged with JupyterLab and a preinstalled suite of deep learning packages, including support for TensorFlow and PyTorch, and can be CPU-only or GPU-enabled.

Docs: [Introduction to Agent Platform Workbench](https://docs.cloud.google.com/gemini-enterprise-agent-platform/notebooks/workbench/introduction)

## gcp-pmle-093 · 2.2b · scenario · medium
A researcher's PyTorch prototype in Colab Enterprise is too slow on the default runtime. They need a GPU for a few days of experiments, without managing VMs. What should they do?

- A. Move the prototype to a personal laptop that has a gaming GPU installed.  
  _Why not:_ A laptop GPU leaves the managed, governed environment.
- **B. Create a GPU runtime template, start a runtime from it, and connect the notebook.**
- C. Rewrite the model in SQL so that it can run inside BigQuery instead.  
  _Why not:_ SQL is not a substitute for a PyTorch model.
- D. Ask an administrator to add more CPUs to everyone's default runtime permanently.  
  _Why not:_ Changing the default for everyone is wasteful; a custom template fits.

**Why:** Colab Enterprise provisions runtimes without manual infrastructure management. To meet specific needs, you create a runtime template with the machine type and accelerators you need, create a runtime from it, and connect your notebook.

Docs: [Runtimes and runtime templates](https://docs.cloud.google.com/colab/docs/runtimes), [Introduction to Colab Enterprise](https://docs.cloud.google.com/colab/docs/introduction)

## gcp-pmle-094 · 2.2b · scenario · hard
A model that worked in a notebook must now be retrained weekly with the same steps, tracked, and reproducible, and other engineers must be able to rerun it. What should the team do?

- A. Keep running the notebook by hand each week and save the outputs to a shared folder.  
  _Why not:_ Manual runs are error-prone and poorly tracked.
- B. Copy the notebook into each engineer's environment so anyone can run it.  
  _Why not:_ Copies drift and do not give a shared, reproducible process.
- C. Convert the notebook into an extremely long single cell to reduce mistakes.  
  _Why not:_ One huge cell is no more reproducible or trackable.
- **D. Turn the steps into an Agent Platform Pipelines workflow of tracked components.**

**Why:** Agent Platform Pipelines orchestrate ML workflows as series of tasks and record lineage of artifacts, which makes weekly retraining repeatable and trackable beyond an interactive notebook.

Docs: [Introduction to Agent Platform Pipelines](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/pipelines/introduction)

## gcp-pmle-095 · 2.2c · scenario · easy
A developer found an open model in Model Garden and wants to start experimenting with it in a notebook with ready-made code. What is the quickest path?

- **A. Click Open notebook on the model's card in Model Garden.**
- B. Write all of the loading and inference code from scratch.  
  _Why not:_ Starting from scratch ignores ready-made notebooks.
- C. Email the model provider and ask for an example notebook.  
  _Why not:_ Asking a provider is slow and unnecessary.
- D. Download the weights to a laptop and search online for examples.  
  _Why not:_ Downloading to a laptop leaves the managed environment.

**Why:** Model cards for most open source and fine-tunable models in Model Garden offer an Open notebook option that opens example code for the model.

Docs: [Use models in Model Garden](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/model-garden/use-models)

## gcp-pmle-096 · 2.2c · scenario · medium
After prototyping with an open model in a notebook, a team wants to serve it on an endpoint in its project with a chosen machine type. What does Model Garden support?

- A. Nothing; models prototyped in notebooks can never be deployed.  
  _Why not:_ Model Garden supports deployment.
- B. Only exporting the notebook as a PDF for the serving team.  
  _Why not:_ A PDF is not a deployment path.
- **C. Deploying the model from its card or programmatically to an endpoint.**
- D. Running the notebook continuously as the production server.  
  _Why not:_ A notebook is not a production serving system.

**Why:** Model Garden lets you deploy models from the model card in the console, choosing endpoint names, location, and machine type, or programmatically with the SDK or gcloud.

Docs: [Use models in Model Garden](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/model-garden/use-models)

## gcp-pmle-097 · 2.2c · concept · medium
Which set of activities does Model Garden support in the Google Cloud console?

- A. Only browsing model descriptions, with no testing or deployment.  
  _Why not:_ Model Garden also supports testing, tuning, and deployment.
- B. Only billing reports for model usage in the current month.  
  _Why not:_ Billing is not what Model Garden is for.
- C. Only storing datasets used to train models.  
  _Why not:_ Dataset storage belongs to other services.
- **D. Discovering, testing, tuning, and deploying models.**

**Why:** Model Garden lets you discover, test, tune, and deploy models in the console, and you can also deploy models with the Google Cloud CLI.

Docs: [Use models in Model Garden](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/model-garden/use-models)

## gcp-pmle-098 · 2.2c · scenario · hard
In a notebook, a team prototypes summarization with Gemini and with an open model from Model Garden. It needs an objective comparison on the same prompts before choosing one. What should it use?

- **A. The Gen AI evaluation service, running both models on one evaluation dataset.**
- B. A side-by-side reading of three outputs by the developer who wrote the prompts.  
  _Why not:_ Three outputs reviewed by the prompt author is neither objective nor representative.
- C. The model with the longer average summary, since it covers more detail.  
  _Why not:_ Longer is not better; length can hide errors.
- D. The model that responded faster on the first request of the day.  
  _Why not:_ One request's latency says little about quality.

**Why:** The Gen AI evaluation service provides objective, data-driven assessment of generative models and supports tasks such as model selection and migration, using methods such as rubrics and computation-based metrics on a shared dataset.

Docs: [Gen AI evaluation service overview](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/evaluation-overview)

## gcp-pmle-099 · 2.3a · scenario · medium
An ML engineer builds container-native ML workflows with the Kubeflow Pipelines SDK, and everything runs within Google Cloud. They want serverless execution without managing a Kubernetes cluster. Which orchestrator fits?

- A. A self-managed Kubeflow installation running on a GKE cluster the team operates.  
  _Why not:_ Self-managed Kubeflow requires operating the cluster.
- **B. Agent Platform Pipelines, which runs Kubeflow and TFX pipelines serverlessly.**
- C. A cron job on a VM that calls each of the training scripts in order.  
  _Why not:_ A VM cron job lacks lineage, retries, and pipeline tracking.
- D. Cloud Scheduler triggering a separate Cloud Function for each pipeline step.  
  _Why not:_ Chaining functions is fragile and lacks ML pipeline features.

**Why:** Agent Platform Pipelines runs pipelines defined with Kubeflow Pipelines or TFX in a serverless manner. It is the recommended choice for container-native ML workflows that run entirely within Google Cloud.

Docs: [Introduction to Agent Platform Pipelines](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/pipelines/introduction)

## gcp-pmle-100 · 2.3a · scenario · medium
A company wants one orchestration layer for both its dbt and Dataform data transformations and its PySpark feature processing and model training, unifying data engineering and ML. What does the Pipelines guidance recommend?

- A. Agent Platform Pipelines for everything, since it is built only for ML workflows.  
  _Why not:_ Agent Platform Pipelines fits container-native ML workflows, not unified data engineering orchestration.
- **B. Managed Service for Apache Airflow, to unify data engineering and ML in one process.**
- C. Separate cron jobs for each team, coordinated through a shared team calendar.  
  _Why not:_ Cron jobs lack dependency management and visibility.
- D. Colab Enterprise notebooks that are run manually in sequence each morning.  
  _Why not:_ Manual notebook runs are not orchestration.

**Why:** The guidance recommends Managed Service for Apache Airflow for an end-to-end MLOps process that unifies data engineering and machine learning, including feature engineering with Dataform or dbt and PySpark processing.

Docs: [Introduction to Agent Platform Pipelines](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/pipelines/introduction)

## gcp-pmle-101 · 2.3a · concept · easy
What does Agent Platform Experiments help you track?

- A. Only the cost of each training job, broken down by resource type.  
  _Why not:_ Cost is not what Experiments tracks.
- B. Only the source code of each model, stored as versions in a repository.  
  _Why not:_ Experiments track much more than code.
- **C. Run steps, inputs such as parameters and datasets, and outputs such as metrics.**
- D. Only the users who opened each notebook, recorded for audit purposes.  
  _Why not:_ Notebook access is an IAM and audit concern.

**Why:** Agent Platform Experiments tracks the steps of an experiment run, inputs such as algorithm, parameters, and datasets, and outputs such as models, checkpoints, and metrics, so you can compare runs.

Docs: [Introduction to Agent Platform Experiments](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/experiments/intro-vertex-ai-experiments)

## gcp-pmle-102 · 2.3a · scenario · hard
A team trains scikit-learn and XGBoost models and wants parameters and metrics recorded to an experiment run automatically, with minimal code changes. It also asks whether this captures model artifacts. What is accurate?

- A. Autologging records parameters, metrics, models, and datasets for every framework.  
  _Why not:_ Autologging does not capture models or datasets.
- B. Autologging works only for TensorFlow and records only training logs.  
  _Why not:_ Supported frameworks include scikit-learn and XGBoost, not only TensorFlow.
- C. Autologging requires writing each metric manually in the training loop.  
  _Why not:_ Manual logging is the alternative; autologging avoids it.
- **D. Autologging records parameters and metrics for supported frameworks, but not other artifacts.**

**Why:** Autologging in the Agent Platform SDK records parameters and metrics from training runs for frameworks such as scikit-learn and XGBoost. It covers only those two kinds of data.

Docs: [Autolog data to an experiment run](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/experiments/autolog-data)

## gcp-pmle-103 · 2.3a · scenario · medium
A team runs the same training pipeline with different hyperparameters and wants to compare the runs' parameters and metrics side by side. What should they do?

- A. Rename each pipeline run with its hyperparameter values.  
  _Why not:_ Names are not a comparison tool.
- B. Copy the metrics from each run's logs into a document.  
  _Why not:_ Manual copying is slow and error-prone.
- **C. Add the pipeline runs to an experiment and compare them there.**
- D. Run every variant inside one pipeline step to keep things simple.  
  _Why not:_ Combining variants in one step loses per-run tracking.

**Why:** Pipeline runs can be added to Agent Platform Experiments, where their parameters and metrics can be compared and analyzed.

Docs: [Introduction to Agent Platform Pipelines](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/pipelines/introduction), [Introduction to Agent Platform Experiments](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/experiments/intro-vertex-ai-experiments)

## gcp-pmle-104 · 2.3b · concept · medium
Which evaluation method does the Gen AI evaluation service recommend, generating a tailored set of pass or fail tests for each prompt?

- A. Computation-based metrics such as ROUGE.  
  _Why not:_ ROUGE is computation-based and needs a ground truth reference.
- B. Static rubrics applied identically to all prompts.  
  _Why not:_ Static rubrics are fixed across prompts.
- **C. Adaptive rubrics.**
- D. Custom Python functions.  
  _Why not:_ Custom functions are for specialized logic, not per-prompt rubrics.

**Why:** Adaptive rubrics, the recommended method, generate a unique set of pass or fail rubrics for each prompt. Static rubrics apply fixed criteria, computation-based metrics need ground truth, and custom functions encode your own logic.

Docs: [Gen AI evaluation service overview](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/evaluation-overview)

## gcp-pmle-105 · 2.3b · scenario · medium
A fraud model flags transactions for review. Missing real fraud is far more costly than reviewing a legitimate transaction. Which evaluation focus fits this business need?

- A. Overall accuracy, because it summarizes every prediction equally.  
  _Why not:_ Accuracy can look high while most fraud is missed in imbalanced data.
- **B. Recall on the fraud class, read with precision and the PR curve.**
- C. Training loss, because lower loss always means fewer missed frauds.  
  _Why not:_ Training loss is not a business-facing evaluation metric.
- D. Average prediction latency, because faster models catch more fraud.  
  _Why not:_ Latency does not measure detection quality.

**Why:** How metrics are used depends on the business need, such as tolerance for false negatives versus false positives. When missed fraud is costly, recall on the fraud class matters most, weighed against precision with tools such as precision, recall, and AuPRC.

Docs: [Model evaluation in Agent Platform](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/evaluation/introduction)

## gcp-pmle-106 · 2.3b · scenario · hard
A team wants to use Agent Platform's model evaluation service to evaluate a trained predictive model on new data. Besides the trained model, what does the workflow require?

- A. Only the model's training logs.  
  _Why not:_ Training logs do not provide predictions on evaluation data.
- B. A deployed online endpoint that receives live traffic.  
  _Why not:_ The workflow uses batch inference output, not live endpoint traffic.
- C. A copy of the training code and its container image.  
  _Why not:_ Code and containers are not inputs to the evaluation.
- **D. Batch inference output and a ground truth dataset.**

**Why:** To evaluate a model with Agent Platform, you need a trained model, a batch inference output, and a ground truth dataset. The evaluation compares the inferences with the ground truth.

Docs: [Model evaluation in Agent Platform](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/evaluation/introduction)

## gcp-pmle-107 · 2.3b · scenario · easy
A team wants its genAI evaluation to reflect what real users actually ask, rather than prompts invented by the developers. Which source of evaluation data fits?

- **A. Sampling prompts from production logs.**
- B. Only the prompts written by the developers.  
  _Why not:_ Developer prompts may not represent real usage.
- C. Random strings generated by a script.  
  _Why not:_ Random strings are not meaningful prompts.
- D. The model's own answers used as prompts.  
  _Why not:_ Feeding answers back as prompts is circular.

**Why:** Evaluation datasets can be built by sampling directly from production logs, which evaluates the model on real-world usage. Uploaded files and synthetic generation are other options.

Docs: [Gen AI evaluation service overview](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/evaluation-overview)

## gcp-pmle-108 · 2.3c · concept · medium
How does Agent Platform ML Metadata represent an ML system's metadata?

- A. As a flat log file with one line written for each training run.  
  _Why not:_ A flat log cannot express lineage between artifacts.
- **B. As a graph of artifacts and executions linked by events and grouped by contexts.**
- C. As a spreadsheet that each data scientist maintains by hand for their runs.  
  _Why not:_ Manual spreadsheets are not ML Metadata.
- D. As tags that are attached to Cloud Storage objects and nothing else.  
  _Why not:_ Object tags alone do not capture executions and events.

**Why:** ML Metadata captures metadata as a graph in which artifacts and executions are nodes, events link artifacts as inputs or outputs of executions, and contexts group related artifacts and executions.

Docs: [Introduction to Agent Platform ML Metadata](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/ml-metadata/introduction)

## gcp-pmle-109 · 2.3c · scenario · medium
Weeks after training several models, a team learns that one BigQuery dataset version had corrupted labels. It must find every model and downstream artifact that was built from that dataset version. What supports this?

- A. Searching model file names for the dataset's creation date.  
  _Why not:_ File names rarely record which dataset version was used.
- **B. The downstream lineage of that dataset artifact recorded in ML Metadata.**
- C. Asking each team member which datasets they remember using recently.  
  _Why not:_ Recollection is incomplete and not auditable.
- D. Retraining every model in the project, just in case each one was affected.  
  _Why not:_ Retraining everything is costly and still doesn't identify what was affected.

**Why:** ML Metadata tracks lineage in both directions, including how an artifact was used to create descendant artifacts, which supports tracking downstream usage for governance.

Docs: [Introduction to Agent Platform ML Metadata](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/ml-metadata/introduction)

## gcp-pmle-110 · 2.3c · scenario · easy
A data scientist wants to record validation loss after every training epoch, as well as the final accuracy of the run, in an experiment. Which metric types fit?

- A. Classification metrics for both the per-epoch loss and the final accuracy.  
  _Why not:_ Classification metrics are things like confusion matrices and ROC curves.
- B. Parameters for both the per-epoch loss and the final accuracy of the run.  
  _Why not:_ Parameters are inputs, such as learning rate, not results.
- C. Summary metrics for both the per-epoch loss and the final accuracy value.  
  _Why not:_ Summary metrics hold one final value, not a value per epoch.
- **D. Time series metrics for the per-epoch loss, and a summary metric for accuracy.**

**Why:** Time series metrics are recorded per step, such as per epoch. Summary metrics are single values that represent the final state of a run.

Docs: [Manually log data to an experiment run](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/experiments/log-data)

## gcp-pmle-111 · 2.3c · scenario · hard
A model's quality dropped after a retrain, and the team needs to rerun the earlier, better workflow exactly, with the same artifacts and parameters, to confirm the cause. What enables this?

- **A. Recorded ML Metadata for the earlier run's artifacts, executions, and parameters.**
- B. The current version of the training code, run with default parameters.  
  _Why not:_ Current code and defaults may differ from the earlier run.
- C. A new random sample of the latest data, run through the current code.  
  _Why not:_ New data cannot reproduce the earlier run.
- D. Screenshots of the earlier run's dashboard taken by a team member.  
  _Why not:_ Screenshots do not capture the artifacts needed to rerun.

**Why:** ML Metadata records artifacts and parameters so you can rerun an ML workflow with the same inputs, analyze changes in prediction quality, and compare runs.

Docs: [Introduction to Agent Platform ML Metadata](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/ml-metadata/introduction)
