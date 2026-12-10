# PMLE batch 5 (Domain 5, gcp-pmle-220..267)

All drafts (`origin: generated-practice`, `reviewStatus: draft`). Bold = correct answer.

## gcp-pmle-220 · 5.1a · concept · easy
In an automated continuous training pipeline, what is the purpose of the data validation step that runs before training?

- A. To tune the model's hyperparameters on the new data.  
  _Why not:_ Hyperparameter tuning is a separate training activity.
- B. To deploy the previous model again if the data is large.  
  _Why not:_ Redeploying is not the purpose of data validation.
- **C. To decide whether to retrain on the new data or stop the pipeline.**
- D. To compress the data so that training finishes faster.  
  _Why not:_ Compression is not validation.

**Why:** The MLOps guide says data validation runs before training to decide whether to retrain the model or stop the pipeline, based on anomalies such as schema skews or significant changes in data values.

Docs: [MLOps: Continuous delivery and automation pipelines in machine learning](https://docs.cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning)

## gcp-pmle-221 · 5.1a · scenario · easy
A nightly pipeline receives a data file that is missing two expected feature columns and contains an unexpected new column. What should the data validation step do?

- **A. Stop the pipeline so the team can investigate the schema change.**
- B. Fill the missing columns with zeros and continue training.  
  _Why not:_ Silently filling columns trains on corrupted data.
- C. Drop the unexpected column and continue as normal.  
  _Why not:_ Ignoring the problem still trains without the missing features.
- D. Retrain twice to average out the effect of the change.  
  _Why not:_ Retraining twice does not address bad input data.

**Why:** Receiving unexpected features or missing expected ones is a data schema skew, treated as an anomaly. The guide says to stop the pipeline so the data science team can investigate and fix the pipeline or the data.

Docs: [MLOps: Continuous delivery and automation pipelines in machine learning](https://docs.cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning)

## gcp-pmle-222 · 5.1a · scenario · medium
Incoming data has the correct schema, but the distribution of several key features has shifted significantly since the last training run. According to the MLOps guide, what does this indicate?

- A. A schema anomaly that should stop the pipeline indefinitely.  
  _Why not:_ The schema is valid; this is a value skew, not a schema skew.
- B. A sign that the model's code has a bug that must be fixed first.  
  _Why not:_ Distribution shifts come from the data, not from code bugs.
- C. Nothing; distribution changes do not matter if the schema is valid.  
  _Why not:_ Distribution changes can degrade the model even with a valid schema.
- **D. A data values skew, meaning patterns are changing and retraining is warranted.**

**Why:** Data values skews are significant changes in the statistical properties of data, which mean data patterns are changing and retraining is needed to capture them.

Docs: [MLOps: Continuous delivery and automation pipelines in machine learning](https://docs.cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning)

## gcp-pmle-223 · 5.1a · concept · medium
In an automated pipeline, what does offline model validation check before a newly trained model is promoted?

- A. Only that the training job finished without errors.  
  _Why not:_ A successful job can still produce a worse model.
- **B. That the new model performs better than the current production or baseline model.**
- C. That the model's file size is smaller than the previous version's.  
  _Why not:_ File size is not a quality measure.
- D. That the model was trained on the largest available dataset.  
  _Why not:_ More data does not guarantee a better model.

**Why:** Offline model validation computes evaluation metrics on a test set and compares them with the current model, such as the production or a baseline model, so a new model is promoted only if it performs better.

Docs: [MLOps: Continuous delivery and automation pipelines in machine learning](https://docs.cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning)

## gcp-pmle-224 · 5.1a · scenario · hard
A retrained churn model improves overall accuracy, but its accuracy in one region dropped sharply while other regions improved. The pipeline promoted it automatically. What validation was missing?

- A. A check that the model trained for more epochs than the last version did.  
  _Why not:_ Epoch counts say nothing about segment quality.
- B. A check that the overall accuracy improved by a large margin this time.  
  _Why not:_ A larger overall gain can still hide a weak segment.
- **C. A check that performance is consistent across data segments, such as regions.**
- D. A check that the new training dataset was larger than the previous one.  
  _Why not:_ More data does not ensure consistency across segments.

**Why:** The MLOps guide lists checking that performance is consistent across segments of the data. It uses this exact example: a churn model with better overall accuracy whose per-region accuracy varies widely.

Docs: [MLOps: Continuous delivery and automation pipelines in machine learning](https://docs.cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning)

## gcp-pmle-225 · 5.1a · scenario · medium
A pipeline must compute classification metrics for a newly trained custom tabular model as one of its steps. What do Agent Platform's model evaluation components take as input?

- **A. Ground truth data and batch prediction results.**
- B. Only the model's training logs.  
  _Why not:_ Training logs do not contain predictions on test data.
- C. The model's source code and container image.  
  _Why not:_ Code and images are not evaluation inputs.
- D. Live online traffic from a deployed endpoint.  
  _Why not:_ These components use batch prediction results, not live traffic.

**Why:** Model evaluation components, such as ModelEvaluationClassificationOp, take ground truth and batch prediction results as input and generate evaluation metrics.

Docs: [Model evaluation components](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/pipelines/model-evaluation-component)

## gcp-pmle-226 · 5.1a · scenario · hard
A Kubeflow pipeline on Agent Platform trains and evaluates a model on every run. The team wants deployment to happen only when the evaluation metric beats a threshold. How should this be built?

- A. Always deploy, then undeploy manually if metrics look poor.  
  _Why not:_ Deploying first exposes users to a bad model.
- B. Run two separate pipelines and compare the logs by hand afterward.  
  _Why not:_ Manual log comparison is slow and error-prone.
- C. Deploy in a notebook after each run, if the engineer approves it.  
  _Why not:_ Manual notebook deployment breaks the automation.
- **D. Use a conditional block in the pipeline, such as dsl.If, around the deploy step.**

**Why:** Kubeflow Pipelines supports conditional execution, such as dsl.If, so a deploy step runs only when a condition holds, as the continuous-training tutorial shows.

Docs: [Build a pipeline for continuous model training](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/pipelines/continuous-training-tutorial)

## gcp-pmle-227 · 5.1a · concept · easy
After a new model passes offline validation, what additional validation does the MLOps guide describe once it is deployed?

- A. None; offline validation is always sufficient on its own.  
  _Why not:_ Offline metrics can miss real-world behavior.
- **B. Online validation, through a canary deployment or an A/B test.**
- C. Retraining the model on the test set to confirm results.  
  _Why not:_ Training on the test set invalidates the test.
- D. A manual code review of the model's weights.  
  _Why not:_ Weights cannot be meaningfully code reviewed.

**Why:** In addition to offline validation, a newly deployed model undergoes online validation, in a canary deployment or an A/B testing setup, before it serves all traffic.

Docs: [MLOps: Continuous delivery and automation pipelines in machine learning](https://docs.cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning)

## gcp-pmle-228 · 5.1a · scenario · medium
A retrained model has better metrics, but after deployment, the serving API rejects requests because the model now expects a differently named input field. Which validation step would have caught this?

- A. A larger hyperparameter search before the model is registered.  
  _Why not:_ Tuning does not check API compatibility.
- B. A check that the training dataset grew since the last run.  
  _Why not:_ Dataset size is unrelated to the input contract.
- **C. Deployment testing, including consistency with the prediction service API.**
- D. A comparison of training loss curves across the last few runs.  
  _Why not:_ Loss curves do not test the serving interface.

**Why:** The MLOps guide includes testing the model for deployment, including infrastructure compatibility and consistency with the prediction service API, as part of model validation.

Docs: [MLOps: Continuous delivery and automation pipelines in machine learning](https://docs.cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning)

## gcp-pmle-229 · 5.1a · scenario · easy
A team evaluating a tabular model with Agent Platform's evaluation components wants metrics broken down for specific subsets, such as each country. What does the evaluation feature support?

- **A. Configured slices, producing sliced metrics for subsets of the data.**
- B. Only one overall metric, with no breakdown possible.  
  _Why not:_ Slices provide breakdowns beyond the overall metric.
- C. Breakdowns only for image models, not for tabular data.  
  _Why not:_ Slices are documented for tabular datasets.
- D. Breakdowns only after the model is deployed to production.  
  _Why not:_ Sliced metrics are part of offline evaluation.

**Why:** Model evaluation supports configuring slices, subsets of tabular data with specified characteristics, to produce sliced metrics. This capability is in Preview.

Docs: [Model evaluation components](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/pipelines/model-evaluation-component)

## gcp-pmle-230 · 5.1b · scenario · easy
A team is building a pipeline that creates a dataset, trains an AutoML model, and deploys it to an endpoint. It wants production-quality building blocks rather than writing each step. What should it use?

- A. Bash scripts run on a VM, one per step.  
  _Why not:_ Scripts on a VM lack pipeline tracking and lineage.
- B. A single notebook cell that calls every API in sequence.  
  _Why not:_ A single cell is not an orchestrated pipeline.
- C. Custom components written from scratch for every service.  
  _Why not:_ Writing everything from scratch duplicates existing components.
- **D. Google Cloud Pipeline Components, prebuilt for these tasks.**

**Why:** Google Cloud Pipeline Components provide prebuilt, production-quality Kubeflow Pipelines components for tasks such as creating datasets, AutoML training, custom training, and deploying models to endpoints.

Docs: [Introduction to Google Cloud Pipeline Components](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/pipelines/components-introduction)

## gcp-pmle-231 · 5.1b · concept · easy
What is one benefit of using Google Cloud Pipeline Components in Agent Platform Pipelines?

- A. They remove the need for any IAM permissions on pipeline steps.  
  _Why not:_ Permissions are still required.
- **B. They use standard artifact types tracked in ML Metadata for lineage.**
- C. They run every step on the developer's laptop to save on cost.  
  _Why not:_ Steps run on Google Cloud services, not laptops.
- D. They replace the need to evaluate models before deployment.  
  _Why not:_ Evaluation is still needed.

**Why:** Google Cloud Pipeline Components provide standardized artifact types for inputs and outputs, which ML Metadata tracks, making it easier to analyze the lineage of pipeline artifacts.

Docs: [Introduction to Google Cloud Pipeline Components](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/pipelines/components-introduction)

## gcp-pmle-232 · 5.1b · concept · easy
Which mechanism lets execution caching in Agent Platform Pipelines cut pipeline cost?

- A. By compressing pipeline artifacts stored in Cloud Storage buckets.  
  _Why not:_ Compression is not how caching saves cost.
- B. By running each step on cheaper Spot VMs automatically at runtime.  
  _Why not:_ Caching does not choose VM types.
- **C. By skipping tasks whose outputs are already known for the same inputs.**
- D. By deleting old pipeline runs and their artifacts every night.  
  _Why not:_ Deleting runs is unrelated to caching.

**Why:** Execution caching skips pipeline tasks where the output is already known for the current inputs, matched through ML Metadata. Only pipelines with the same name share a cache.

Docs: [Configure execution caching](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/pipelines/configure-caching)

## gcp-pmle-233 · 5.1b · scenario · hard
A pipeline step pulls the latest data from an external API, with no input parameters. After the first run, the step never seems to fetch new data on later runs. What explains this, and what is the fix?

- **A. Execution caching reuses the earlier output for identical inputs; disable it for that task.**
- B. The external API blocks repeated calls from Google Cloud; add a longer timeout to the step.  
  _Why not:_ Timeouts do not explain a skipped step.
- C. Pipelines can call an external API only once per project; move the step to a new project.  
  _Why not:_ There is no such per-project limit.
- D. The step can read only static files; rewrite it in SQL so it can query new data.  
  _Why not:_ Rewriting in SQL does not address caching.

**Why:** Caching skips tasks whose cache key matches an earlier execution. Non-deterministic components, such as one that fetches changing data with the same inputs, can be unexpectedly skipped. Disabling caching for that task, or the run, fixes it.

Docs: [Configure execution caching](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/pipelines/configure-caching)

## gcp-pmle-234 · 5.1b · scenario · medium
A team wants a training pipeline to run every Sunday at 02:00, never with more than one run at a time, and paused during a holiday freeze. What should it use?

- A. A cron job on a developer's laptop that calls the pipeline API every Sunday.  
  _Why not:_ A laptop is not a reliable scheduler.
- B. A Workbench notebook kept open all week with a sleep loop between runs.  
  _Why not:_ A notebook loop is fragile and wasteful.
- C. Manual runs started by whoever is on call that week, following a runbook.  
  _Why not:_ Manual runs are easy to miss.
- **D. The Agent Platform Pipelines scheduler, with cron and maximum concurrency.**

**Why:** The pipelines Scheduler API creates runs from a cron expression, supports a maximum concurrent run count, and can be paused and resumed.

Docs: [Schedule a pipeline run with scheduler API](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/pipelines/schedule-pipeline-run)

## gcp-pmle-235 · 5.1b · scenario · medium
New labeled data arrives at irregular times, and the team wants a training pipeline to start whenever a message announcing new data is published. What design fits?

- A. A daily schedule, whether or not new data has arrived.  
  _Why not:_ A fixed schedule runs needlessly or late when data is irregular.
- **B. A Pub/Sub-triggered function that starts the compiled pipeline.**
- C. An engineer who checks the bucket each morning.  
  _Why not:_ Manual checks add delay and are error-prone.
- D. A pipeline that runs in a loop forever, polling for data.  
  _Why not:_ Endless polling wastes resources.

**Why:** A pipeline can be triggered by an event-driven Cloud Run function with a Pub/Sub trigger, which submits a run of the compiled pipeline when a message is published.

Docs: [Trigger a pipeline run with Pub/Sub](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/pipelines/trigger-pubsub)

## gcp-pmle-236 · 5.1b · scenario · easy
A team wants to start quickly from a Google-authored pipeline for a common tabular workflow instead of writing one from scratch. Where can it find one?

- A. In the Cloud Storage public datasets list.  
  _Why not:_ Public datasets are data, not pipelines.
- B. In the IAM roles reference.  
  _Why not:_ IAM documentation lists roles.
- **C. In the Agent Platform Pipelines Template Gallery.**
- D. In the Cloud Billing reports.  
  _Why not:_ Billing reports show costs.

**Why:** The Template Gallery contains Google-authored pipeline templates and components that you can run directly or embed in your own pipelines.

Docs: [Use a prebuilt template from the Template Gallery](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/pipelines/use-template-gallery)

## gcp-pmle-237 · 5.1b · scenario · medium
An organization needs to orchestrate workflows that span on-premises databases, another cloud, and Google Cloud ML steps, using Python DAGs and the Airflow web interface. What fits?

- **A. Managed Service for Apache Airflow.**
- B. Agent Platform Pipelines only.  
  _Why not:_ Agent Platform Pipelines targets ML workflows within Google Cloud.
- C. BigQuery scheduled queries.  
  _Why not:_ Scheduled queries run SQL, not cross-environment workflows.
- D. Cloud Run jobs started by hand.  
  _Why not:_ Manual jobs are not orchestration.

**Why:** Managed Airflow is a fully managed workflow orchestration service for creating, scheduling, and monitoring pipelines that span clouds and on-premises data centers, built on Apache Airflow with Python DAGs.

Docs: [Managed Airflow overview](https://docs.cloud.google.com/composer/docs/composer-3/composer-overview), [Introduction to Agent Platform Pipelines](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/pipelines/introduction)

## gcp-pmle-238 · 5.1b · scenario · hard
A team has existing Ray code for distributed data processing and training, and wants to run it on Agent Platform with minimal changes, integrating with BigQuery. It will submit similar jobs many times a day. What fits, and what is the cost trade-off?

- A. Rewrite everything in Kubeflow Pipelines, because Ray code cannot run on Agent Platform.  
  _Why not:_ Ray runs on Agent Platform.
- B. Run it on BigQuery ML, which executes Ray code natively inside SQL queries at no extra cost.  
  _Why not:_ BigQuery ML does not run Ray code.
- C. Use Cloud Run functions, one per Ray task, to avoid paying for any idle cluster time.  
  _Why not:_ Functions are not a Ray runtime.
- **D. Use Ray on Agent Platform; a long-running cluster suits repeat jobs but bills until deleted.**

**Why:** Ray on Agent Platform runs open source Ray code with minimal changes and integrates with services such as BigQuery. Ray clusters remain available until deleted, which helps repeated jobs reuse cached data and images, but they are billed while running.

Docs: [Ray on Agent Platform overview](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/open-source/ray)

## gcp-pmle-239 · 5.1b · concept · medium
How does the resource lifecycle of a Ray cluster on Agent Platform differ from that of a custom training job?

- A. Ray clusters release their resources after each task, just as custom jobs do.  
  _Why not:_ Ray clusters persist between tasks.
- **B. Ray clusters remain until deleted; custom jobs release resources when done.**
- C. Custom jobs keep running forever unless the whole project is deleted.  
  _Why not:_ Custom jobs release resources on completion.
- D. Both Ray clusters and custom jobs are deleted automatically after one hour.  
  _Why not:_ Neither has a fixed one-hour lifetime.

**Why:** Unlike custom jobs, where the training service releases resources after the job completes, Ray clusters remain available until they are deleted.

Docs: [Ray on Agent Platform overview](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/open-source/ray)

## gcp-pmle-240 · 5.1c · concept · easy
What is training-serving skew?

- A. A model that was trained for too many epochs and memorized its data.  
  _Why not:_ That describes possible overfitting.
- B. A long delay between the end of training and the model's deployment.  
  _Why not:_ A delay is not skew.
- **C. A difference between how features are produced in training and serving.**
- D. A model that is too large for the memory of its serving machine.  
  _Why not:_ Model size is a capacity problem.

**Why:** Training-serving skew is a mismatch between the data or transformations used during training and those used at serving time, which degrades predictions.

Docs: [MLOps: Continuous delivery and automation pipelines in machine learning](https://docs.cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning)

## gcp-pmle-241 · 5.1c · scenario · easy
Training uses features computed in BigQuery, while the serving team reimplemented the same features in application code, and the values sometimes differ. What does the MLOps guide recommend to avoid this?

- **A. Use a feature store as the shared data source for training and online serving.**
- B. Retrain more often so the model adapts to the different values.  
  _Why not:_ Retraining does not fix mismatched definitions.
- C. Have the serving team review the BigQuery SQL each quarter.  
  _Why not:_ Reviews do not guarantee identical implementations.
- D. Remove the features that differ from the model.  
  _Why not:_ Removing useful features loses accuracy.

**Why:** The MLOps guide recommends a feature store as the data source for experimentation, continuous training, and online serving, which helps avoid training-serving skew.

Docs: [MLOps: Continuous delivery and automation pipelines in machine learning](https://docs.cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning), [About Feature Store on Gemini Enterprise Agent Platform](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/featurestore/latest/overview)

## gcp-pmle-242 · 5.1c · scenario · medium
A Beam-based pipeline computes a vocabulary and scales numeric features for training, and the same transformations must be applied later to new data without recomputing different statistics. Which Dataflow capability helps?

- A. A separate SQL view written by each team for its own environment.  
  _Why not:_ Separate views per environment risk divergence.
- B. Hand-copying the computed statistics into the serving application code.  
  _Why not:_ Hand-copying statistics is error-prone.
- C. A larger worker machine type so the pipeline finishes more quickly.  
  _Why not:_ Machine size does not affect consistency.
- **D. MLTransform, which chains preprocessing transforms in Beam pipelines.**

**Why:** MLTransform combines multiple data processing transforms in one class, such as computing a vocabulary or scaling, so preprocessing is applied consistently in Apache Beam pipelines.

Docs: [Preprocess data with MLTransform](https://docs.cloud.google.com/dataflow/docs/machine-learning/ml-preprocess-data)

## gcp-pmle-243 · 5.1c · concept · hard
Normalization statistics, such as the mean and standard deviation of a feature, are used in preprocessing. Where should those statistics come from for serving?

- A. From each incoming serving request, recomputed on the fly.  
  _Why not:_ Per-request statistics differ from training and change the feature values.
- **B. From the training data, saved with the model and reused at serving.**
- C. From the test set, recomputed after every deployment.  
  _Why not:_ Using the test set this way leaks it and still differs from training.
- D. From a fixed value of zero and one for every feature.  
  _Why not:_ Fixed values ignore the actual feature scales.

**Why:** Preprocessing parameters learned from training data must be saved and reused at serving, so new data is transformed exactly as in training. Recomputing on serving data creates skew.

Docs: _none confirmed for this question_

## gcp-pmle-244 · 5.1c · scenario · medium
A team trains in Python with a feature-engineering module and serves with custom inference routines. How can it keep serving preprocessing identical to training?

- A. Rewrite the preprocessing for serving in a faster, different language.  
  _Why not:_ A rewrite invites differences.
- B. Document the steps and ask the serving team to follow them carefully.  
  _Why not:_ Documentation does not guarantee identical code.
- **C. Import the same preprocessing module in the Predictor's preprocess step.**
- D. Skip preprocessing at serving and send raw inputs directly to the model.  
  _Why not:_ Raw inputs do not match what the model was trained on.

**Why:** Custom inference routines let you put preprocessing code in the Predictor. Importing the same module used in training ensures identical transformations.

Docs: [Custom inference routines](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/predictions/custom-prediction-routines)

## gcp-pmle-245 · 5.1c · concept · medium
What does the MLOps guide mean by experimental-operational symmetry?

- **A. The pipeline used in experimentation is also used in preproduction and production.**
- B. Experiments and production must always run on exactly the same hardware.  
  _Why not:_ Hardware may differ; the pipeline is what stays the same.
- C. Every experiment must be run twice so that its results can be confirmed.  
  _Why not:_ Repeated runs are not the meaning.
- D. Production models must be trained by the same person who ran the experiments.  
  _Why not:_ It concerns code, not people.

**Why:** Experimental-operational symmetry means the pipeline implementation used in development or experimentation is also used in preproduction and production, a key part of unifying DevOps and ML.

Docs: [MLOps: Continuous delivery and automation pipelines in machine learning](https://docs.cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning)

## gcp-pmle-246 · 5.1c · scenario · easy
Two teams maintain feature code separately, one for training and one for serving, and bugs keep appearing in one but not the other. What is the simplest structural fix?

- A. Hold a weekly meeting to compare the two code bases.  
  _Why not:_ Meetings do not prevent divergence.
- B. Let each team keep its own copy, but add more comments.  
  _Why not:_ Comments do not keep two copies identical.
- C. Freeze both code bases and stop adding new features.  
  _Why not:_ Freezing development is not a solution.
- **D. Package the feature code as one versioned library used by both.**

**Why:** A single, versioned feature library used by both training and serving removes duplicate implementations, the root cause of divergence.

Docs: _none confirmed for this question_

## gcp-pmle-247 · 5.1c · scenario · hard
A model's online accuracy is lower than offline accuracy. Comparing logged serving inputs with training data shows that one feature's values are systematically about 100 times larger online. What is the likely cause?

- A. Concept drift caused by gradual changes in customer behavior over time.  
  _Why not:_ Drift changes distributions gradually, not by an exact constant factor.
- **B. A unit or scaling mismatch between training and serving preprocessing.**
- C. Overfitting caused by training the model for too many epochs.  
  _Why not:_ Overfitting does not change input values.
- D. A hardware fault on the serving machines that corrupts the inputs.  
  _Why not:_ Hardware faults do not scale one feature consistently.

**Why:** A systematic, constant-factor difference in a feature between training and serving points to a preprocessing mismatch, such as different units or scaling, which is training-serving skew rather than drift.

Docs: _none confirmed for this question_

## gcp-pmle-248 · 5.1c · scenario · medium
A "spend in the last 30 days" feature is computed by calendar month in the training SQL, but as a rolling 30 days in the online service. Predictions suffer. What should the team do?

- A. Keep both definitions and let the model learn to reconcile them.  
  _Why not:_ The model cannot reconcile two different definitions.
- B. Use the calendar month online and accept a slower service.  
  _Why not:_ Any definition can work if it is the same in both places.
- C. Drop the feature entirely from both training and serving.  
  _Why not:_ Dropping a useful feature loses signal.
- **D. Define the feature once in the shared feature source used for both.**

**Why:** One definition, maintained in the shared feature source that training and serving both read, removes the mismatch. A feature store backed by BigQuery serves the same feature data offline and online.

Docs: [About Feature Store on Gemini Enterprise Agent Platform](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/featurestore/latest/overview)

## gcp-pmle-249 · 5.2a · concept · easy
Which list matches the pipeline retraining triggers described in the MLOps guide?

- **A. On demand, on a schedule, on new data, on degradation, or on distribution changes.**
- B. Only on a fixed annual schedule chosen by the finance team each year.  
  _Why not:_ An annual schedule is one narrow option, not the list.
- C. Only when the training code changes in the source repository.  
  _Why not:_ Code changes trigger CI/CD, but retraining also follows data and performance.
- D. Only when a customer files a complaint about a bad prediction.  
  _Why not:_ Complaints are not a defined trigger.

**Why:** The guide lists triggers: on demand, on a schedule, on availability of new training data, on model performance degradation, and on significant changes in data distributions.

Docs: [MLOps: Continuous delivery and automation pipelines in machine learning](https://docs.cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning)

## gcp-pmle-250 · 5.2a · scenario · medium
New labeled data lands every Monday, and the data patterns change gradually over weeks. Retraining costs are moderate. What retraining policy fits?

- A. Retrain every hour to always use the newest data.  
  _Why not:_ Hourly retraining adds cost with no new labels to learn from.
- B. Never retrain, and rely on the original model.  
  _Why not:_ The model will grow stale as patterns change.
- C. Retrain only when a customer reports a problem.  
  _Why not:_ Complaints are a late, unreliable signal.
- **D. Retrain on a weekly schedule aligned with the new data.**

**Why:** A schedule fits when new labeled data arrives systematically. The guide says the frequency depends on how fast data patterns change and how costly retraining is.

Docs: [MLOps: Continuous delivery and automation pipelines in machine learning](https://docs.cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning)

## gcp-pmle-251 · 5.2a · scenario · medium
Labeled data for a medical imaging model arrives in irregular batches, sometimes weeks apart. What retraining trigger fits best?

- A. A fixed daily schedule.  
  _Why not:_ Daily runs would mostly retrain on unchanged data.
- **B. Retraining when new training data becomes available.**
- C. Retraining only once a year.  
  _Why not:_ Yearly retraining ignores new data for months.
- D. Retraining on every online prediction request.  
  _Why not:_ Retraining per request is impractical.

**Why:** When new data isn't systematically available but arrives ad hoc, the guide suggests triggering retraining on the availability of new training data.

Docs: [MLOps: Continuous delivery and automation pipelines in machine learning](https://docs.cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning)

## gcp-pmle-252 · 5.2a · scenario · hard
A loan default model only learns true outcomes 12 months after each prediction, so accuracy cannot be measured quickly. What signal can trigger retraining sooner?

- **A. Significant changes in the distributions of the input features.**
- B. The number of predictions the endpoint serves each day.  
  _Why not:_ Traffic volume does not show model quality.
- C. The model's file size as recorded in the model registry.  
  _Why not:_ File size does not change with data.
- D. The cost of the serving endpoint over the previous month.  
  _Why not:_ Cost does not measure accuracy.

**Why:** When it's hard to assess online performance, the guide notes you can watch for significant changes in the distributions of the features used for predictions and retrain when they shift.

Docs: [MLOps: Continuous delivery and automation pipelines in machine learning](https://docs.cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning)

## gcp-pmle-253 · 5.2a · scenario · medium
A large model costs a lot to retrain, and its data patterns are very stable. A team member proposes daily retraining. What does the MLOps guidance suggest weighing?

- A. Retrain daily regardless of cost, because a newer model is always better.  
  _Why not:_ Daily retraining wastes money when patterns are stable.
- B. Never retrain, because stable patterns mean the model will stay perfect.  
  _Why not:_ Stable patterns still drift eventually.
- **C. Set the frequency by how often patterns change and how costly retraining is.**
- D. Retrain whenever the team has spare budget at the end of each quarter.  
  _Why not:_ Budget timing is not a quality-based policy.

**Why:** The guide says retraining frequency depends on how frequently the data patterns change and how expensive it is to retrain.

Docs: [MLOps: Continuous delivery and automation pipelines in machine learning](https://docs.cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning)

## gcp-pmle-254 · 5.2a · concept · easy
Why do production ML models usually need to be retrained over time?

- A. Because model files become corrupted after a few months.  
  _Why not:_ Model files do not degrade on their own.
- B. Because serving hardware gets slower each year.  
  _Why not:_ Hardware speed is not the reason.
- C. Because cloud providers require it for billing.  
  _Why not:_ Billing does not require retraining.
- **D. Because data patterns evolve and models become stale.**

**Why:** Models in production can degrade because the environment changes. Retraining with recent data captures evolving and emerging patterns and counters staleness.

Docs: [MLOps: Continuous delivery and automation pipelines in machine learning](https://docs.cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning)

## gcp-pmle-255 · 5.2a · scenario · hard
An automated retraining run produced a model that scores lower than the current production model, because the new week's data was unusually noisy. What should the pipeline do?

- A. Deploy it anyway, because newer models should always replace older ones.  
  _Why not:_ Newer is not automatically better.
- **B. Block promotion through model validation and keep the current model serving.**
- C. Delete the current production model to force a fresh start.  
  _Why not:_ Deleting the production model causes an outage.
- D. Retrain repeatedly until the score happens to be higher.  
  _Why not:_ Repeated retraining until a lucky result overfits to noise.

**Why:** Model validation compares the new model with the current production model and promotes it only if it performs better, so a worse retrained model is not deployed.

Docs: [MLOps: Continuous delivery and automation pipelines in machine learning](https://docs.cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning)

## gcp-pmle-256 · 5.2a · scenario · medium
A fashion retailer's purchase patterns from three years ago no longer reflect current customer behavior, and including them hurts the retrained model. What retraining design helps?

- A. Always train on all historical data, however old.  
  _Why not:_ Outdated data teaches obsolete patterns.
- B. Train only on a single day of the most recent data.  
  _Why not:_ One day of data is too little and too noisy.
- **C. Train on a recent time window that reflects current patterns.**
- D. Stop retraining and freeze the current model.  
  _Why not:_ Freezing guarantees staleness.

**Why:** When older data no longer represents current behavior, retraining on a recent window, sized to keep enough examples, captures current patterns better. This is a general retraining-design choice.

Docs: _none confirmed for this question_

## gcp-pmle-257 · 5.2a · scenario · easy
Monitoring shows a model's accuracy on recently labeled data fell well below an agreed threshold. What should the retraining policy do?

- **A. Trigger the retraining pipeline because performance has degraded.**
- B. Wait until the next annual model review before taking any action.  
  _Why not:_ Waiting a year leaves a poor model in production.
- C. Raise the alert threshold so that the alert stops firing so often.  
  _Why not:_ Moving the threshold hides the problem.
- D. Turn off model monitoring for now to reduce the alert noise.  
  _Why not:_ Removing monitoring removes the signal.

**Why:** Performance degradation is one of the documented retraining triggers. Active monitoring detects degradation and acts as the cue for retraining.

Docs: [MLOps: Continuous delivery and automation pipelines in machine learning](https://docs.cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning)

## gcp-pmle-258 · 5.2a · scenario · medium
A scheduled retraining pipeline sometimes runs longer than its interval, and overlapping runs compete for resources and write conflicting outputs. Which scheduler setting prevents this?

- A. A shorter cron interval so runs finish faster.  
  _Why not:_ A shorter interval makes overlaps more likely.
- B. A higher model learning rate.  
  _Why not:_ Learning rate is unrelated to scheduling.
- **C. A maximum concurrent run count of 1 on the schedule.**
- D. Disabling execution caching.  
  _Why not:_ Caching does not control concurrency.

**Why:** Pipeline schedules support a maximum concurrent run count, which limits how many runs from the schedule can execute at once.

Docs: [Schedule a pipeline run with scheduler API](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/pipelines/schedule-pipeline-run)

## gcp-pmle-259 · 5.2b · concept · medium
In the MLOps level 2 CI/CD pipeline, what is the output of the pipeline continuous integration stage?

- A. A trained model that has been pushed to the model registry.  
  _Why not:_ Trained models come from automated triggering of the deployed pipeline.
- **B. Pipeline components, such as packages and executables, to deploy.**
- C. A deployed prediction service that is serving online traffic.  
  _Why not:_ Serving is the output of model continuous delivery.
- D. Live monitoring statistics collected from the production model.  
  _Why not:_ Statistics come from monitoring.

**Why:** In pipeline continuous integration, you build source code and run tests; the outputs are pipeline components, such as packages, executables, and artifacts, deployed in a later stage.

Docs: [MLOps: Continuous delivery and automation pipelines in machine learning](https://docs.cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning)

## gcp-pmle-260 · 5.2b · scenario · medium
A team wants tests, container builds, and pipeline deployment to run automatically whenever code is pushed to the ML repository. How does the reference architecture use Cloud Build?

- A. Cloud Build trains every model directly on its build machines.  
  _Why not:_ Training runs in pipelines, not on build machines.
- B. Cloud Build monitors model drift in production.  
  _Why not:_ Drift monitoring is a separate capability.
- **C. A build trigger runs the steps in cloudbuild.yaml on changes to the source.**
- D. Cloud Build replaces Agent Platform Pipelines entirely.  
  _Why not:_ Cloud Build works alongside Pipelines.

**Why:** Cloud Build runs builds as a series of steps defined in cloudbuild.yaml, each in a Docker container. Build triggers run them automatically when changes are pushed to the source repository.

Docs: [Architecture for MLOps using TFX, Agent Platform Pipelines, and Cloud Build](https://docs.cloud.google.com/architecture/architecture-for-mlops-using-tfx-kubeflow-pipelines-and-cloud-build)

## gcp-pmle-261 · 5.2b · concept · easy
What is the goal of MLOps level 1, according to the MLOps guide?

- **A. Continuous training of the model by automating the ML pipeline.**
- B. Manual training of models a few times a year.  
  _Why not:_ Manual, infrequent training is level 0.
- C. Replacing data scientists with automated code review.  
  _Why not:_ This is not part of the guide's levels.
- D. Serving models without any monitoring.  
  _Why not:_ Monitoring is part of mature MLOps.

**Why:** The goal of level 1 is continuous training of the model by automating the ML pipeline, which enables continuous delivery of the prediction service.

Docs: [MLOps: Continuous delivery and automation pipelines in machine learning](https://docs.cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning)

## gcp-pmle-262 · 5.2b · concept · hard
In MLOps level 2, which statement correctly distinguishes pipeline continuous delivery from model continuous delivery?

- A. They are two names for deploying the same model artifact.  
  _Why not:_ They deliver different things.
- B. Pipeline CD deploys a trained model, and model CD deploys pipeline code.  
  _Why not:_ This reverses the two stages.
- C. Neither stage exists; level 2 only adds monitoring.  
  _Why not:_ Level 2 defines both stages.
- **D. Pipeline CD deploys the pipeline; model CD serves the model that the pipeline produces.**

**Why:** Pipeline continuous delivery deploys the CI artifacts, giving a deployed pipeline with the new implementation. The pipeline then runs on triggers to produce a model, and model continuous delivery serves that model as a prediction service.

Docs: [MLOps: Continuous delivery and automation pipelines in machine learning](https://docs.cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning)

## gcp-pmle-263 · 5.2b · scenario · medium
Beyond unit and integration tests of code, which extra tests does the MLOps guide say an ML system needs?

- A. Only manual user acceptance testing at the very end of the project.  
  _Why not:_ Manual acceptance alone is not enough.
- **B. Data validation, model quality evaluation, and model validation.**
- C. Only load tests of the training cluster under peak traffic.  
  _Why not:_ Load tests alone miss data and model quality.
- D. Only spelling and style checks on the code comments.  
  _Why not:_ Spelling checks are not ML testing.

**Why:** Testing an ML system goes beyond unit and integration tests: you also need data validation, trained model quality evaluation, and model validation.

Docs: [MLOps: Continuous delivery and automation pipelines in machine learning](https://docs.cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning)

## gcp-pmle-264 · 5.2b · concept · easy
A team is new to Cloud Build. What runs each build step defined in its cloudbuild.yaml file?

- A. A BigQuery SQL query generated from each step's definition.  
  _Why not:_ Build steps are not SQL queries.
- B. A cell in a shared notebook that the build service executes.  
  _Why not:_ Notebooks are not the build mechanism.
- **C. A Docker container, as defined in the build configuration.**
- D. The developer's local machine, through a build agent.  
  _Why not:_ Builds run in Cloud Build, not on laptops.

**Why:** Cloud Build executes a build as a series of steps defined in a build configuration file, and each step runs in a Docker container. It produces artifacts such as containers or Python packages.

Docs: [Architecture for MLOps using TFX, Agent Platform Pipelines, and Cloud Build](https://docs.cloud.google.com/architecture/architecture-for-mlops-using-tfx-kubeflow-pipelines-and-cloud-build)

## gcp-pmle-265 · 5.2b · scenario · hard
A team trains models manually in notebooks, hands model files to engineers, deploys a couple of times a year, and has no production monitoring. Which MLOps level is this, and what is the next step?

- **A. Level 0; automate the ML pipeline for continuous training with validation.**
- B. Level 2; add more manual approvals to slow down the pace of releases.  
  _Why not:_ This is not level 2, and more manual steps go backward.
- C. Level 1; remove the remaining automation to reduce overall complexity.  
  _Why not:_ This is not level 1, which already automates pipelines.
- D. Level 3; the team has already reached the guide's full maturity level.  
  _Why not:_ The guide describes levels 0 to 2.

**Why:** Manual, script-driven processes, handoffs, infrequent releases, and no monitoring describe level 0. The next step is level 1: automate the ML pipeline for continuous training, with data and model validation, triggers, and metadata.

Docs: [MLOps: Continuous delivery and automation pipelines in machine learning](https://docs.cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning)

## gcp-pmle-266 · 5.2b · scenario · medium
A pipeline container is built and tested in staging. For production, an engineer proposes rebuilding the container from source. What is the safer practice?

- A. Rebuild for production so it has the newest dependencies.  
  _Why not:_ A rebuild can pull different dependencies than were tested.
- B. Build a separate image by hand for each environment.  
  _Why not:_ Hand-built images are not reproducible.
- C. Skip staging and build only for production.  
  _Why not:_ Skipping staging removes validation.
- **D. Promote the same tested artifact from staging to production.**

**Why:** Continuous delivery deploys the artifacts produced by CI to target environments. Promoting the same tested artifact ensures production runs exactly what was validated.

Docs: [MLOps: Continuous delivery and automation pipelines in machine learning](https://docs.cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning)

## gcp-pmle-267 · 5.2b · scenario · medium
In an automated continuous training setup, where should each newly trained model be placed so that model continuous delivery can deploy it?

- A. On the training VM's local disk until someone copies it.  
  _Why not:_ Local disks are ephemeral and not shared.
- B. In an email attachment sent to the deployment team.  
  _Why not:_ Email is not a deployment channel.
- **C. In the model registry, pushed automatically by the pipeline.**
- D. In a shared spreadsheet with a link to its file.  
  _Why not:_ A spreadsheet is not a registry.

**Why:** In the CI/CD pipeline, automated triggering produces a trained model that is pushed to the model registry, from which model continuous delivery serves it.

Docs: [MLOps: Continuous delivery and automation pipelines in machine learning](https://docs.cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning), [Introduction to Model Registry](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/model-registry/introduction)
