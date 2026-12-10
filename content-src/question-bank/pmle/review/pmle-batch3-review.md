# PMLE batch 3 review: Domain 3, gcp-pmle-112 to gcp-pmle-166

All drafts (`origin: generated-practice`, `reviewStatus: draft`). Bold = correct answer.

## gcp-pmle-112 · 3.1a · concept · easy
A team must classify product photos into 30 categories, and it has hundreds of thousands of labeled images. Which model type is the natural fit?

- A. ARIMA, a time series forecasting model.  
  _Why not:_ ARIMA forecasts values over time; it does not classify images.
- B. Linear regression on the average pixel color.  
  _Why not:_ An average color throws away nearly all visual information.
- C. K-means clustering on the file sizes of the images.  
  _Why not:_ Clustering file sizes ignores image content and uses no labels.
- **D. A deep neural network designed for images.**

**Why:** Image classification on large labeled datasets is a classic deep learning task: neural networks learn visual features directly from pixels. Time series, linear, or clustering models do not capture image structure.

Docs: _none confirmed for this question_

## gcp-pmle-113 · 3.1a · scenario · medium
A credit union predicts loan default from 20 tabular features and 15,000 rows. Loan officers must see which features drive each decision. Which model type should the team try first?

- **A. A boosted tree or logistic regression model, with feature attributions.**
- B. A very deep neural network with millions of parameters.  
  _Why not:_ A very deep network needs more data and is harder to explain.
- C. A large language model prompted with each applicant's data.  
  _Why not:_ An LLM adds cost and variability to a structured prediction task.
- D. An image classification model trained on scanned applications.  
  _Why not:_ The data is tabular; scanned images add a needless step.

**Why:** Small tabular data with an interpretability requirement favors simpler models such as logistic regression or boosted trees, whose predictions can be explained with feature attributions such as Shapley values or Tree SHAP.

Docs: [BigQuery Explainable AI overview](https://docs.cloud.google.com/bigquery/docs/xai-overview)

## gcp-pmle-114 · 3.1a · scenario · hard
A legal team wants concise summaries of long contracts. It has no labeled summaries and needs a working solution within weeks. Which model choice is most practical?

- A. Train a new sequence-to-sequence network from scratch on the team's contracts.  
  _Why not:_ Training from scratch needs large labeled data and time the team does not have.
- **B. Use a pretrained large language model, such as Gemini, with careful prompting.**
- C. Use ARIMA on the length of each contract section to predict summary length.  
  _Why not:_ Forecasting lengths does not produce summaries.
- D. Train a k-means model to group contract sentences and pick one per cluster.  
  _Why not:_ Picking one sentence per cluster is crude extraction, not summarization.

**Why:** Summarization is a generative language task. With no labeled summaries and little time, a pretrained LLM with prompting gives a working baseline; tuning can follow if prompting is not enough.

Docs: [Introduction to tuning](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/tuning)

## gcp-pmle-115 · 3.1a · scenario · medium
A retailer forecasts daily store sales, and known future promotions and temperature forecasts strongly affect demand. Which BigQuery ML model type can use these extra variables when forecasting?

- A. ARIMA_PLUS, which uses only the sales series itself.  
  _Why not:_ ARIMA_PLUS ignores the promotion and weather variables.
- B. K-means, which groups stores by their sales levels.  
  _Why not:_ Clustering does not forecast.
- **C. ARIMA_PLUS_XREG, which accepts external regressors.**
- D. Matrix factorization, which models store-product pairs.  
  _Why not:_ Matrix factorization is for recommendations.

**Why:** ARIMA_PLUS_XREG supports external regressors, and ML.FORECAST for it takes a table of future feature values. ARIMA_PLUS forecasts from the series alone.

Docs: [The ML.FORECAST function](https://docs.cloud.google.com/bigquery/docs/reference/standard-sql/bigqueryml-syntax-forecast)

## gcp-pmle-116 · 3.1a · concept · medium
When is a deep neural network usually preferable to a linear model?

- A. When the data is small and a simple, explainable model is required.  
  _Why not:_ Small data and strict explainability favor simpler models.
- B. When the only goal is the lowest possible training cost.  
  _Why not:_ DNNs usually cost more to train.
- C. When the label is a straight-line function of a few numeric features.  
  _Why not:_ A linear relationship is exactly what a linear model captures.
- **D. When there is a lot of data with complex, non-linear patterns or unstructured inputs.**

**Why:** Deep neural networks shine with large datasets, complex non-linear relationships, and unstructured inputs such as images or text. Linear models suit small data, simple relationships, and strict explainability.

Docs: _none confirmed for this question_

## gcp-pmle-117 · 3.1b · scenario · easy
Analysts who know SQL, but not Python, need a churn model on data that already lives in BigQuery. Which product fits?

- **A. BigQuery ML, training and predicting with SQL where the data lives.**
- B. Custom training with a hand-written PyTorch training loop.  
  _Why not:_ Custom training requires Python skills the team does not have.
- C. Kubeflow Pipelines on a self-managed GKE cluster.  
  _Why not:_ Self-managed Kubeflow adds heavy infrastructure work.
- D. A Compute Engine VM with scikit-learn installed by hand.  
  _Why not:_ A hand-built VM adds setup and data movement.

**Why:** BigQuery ML lets SQL practitioners build, evaluate, and use models with SQL, without moving data out of the warehouse.

Docs: [Introduction to ML in BigQuery](https://docs.cloud.google.com/bigquery/docs/bqml-introduction)

## gcp-pmle-118 · 3.1b · scenario · medium
A small team must detect defective parts in photos. It has labeled images but no deep learning expertise and wants a strong model without designing architectures. Which product fits?

- A. BigQuery ML linear regression on image metadata.  
  _Why not:_ Metadata regression cannot see defects in the images.
- **B. AutoML image object detection or classification.**
- C. A custom TPU training job with a hand-coded model.  
  _Why not:_ Hand-coding a model needs the expertise the team lacks.
- D. Dataflow with a rules engine that checks pixel values.  
  _Why not:_ Pixel rules are brittle and not a learned model.

**Why:** AutoML trains high-quality models with minimal ML expertise, and supports image classification and object detection.

Docs: [AutoML training overview](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/training/automl-training-overview)

## gcp-pmle-119 · 3.1b · scenario · hard
A research team needs a novel PyTorch architecture with a custom loss, trained repeatedly through preprocessing, training, evaluation, and registration steps. Which product combination fits?

- A. AutoML, which lets the team supply its own architecture and loss.  
  _Why not:_ AutoML searches architectures for you; it is not for supplying your own.
- B. BigQuery ML deep neural network models with default settings.  
  _Why not:_ BigQuery ML DNNs do not support arbitrary custom architectures and losses.
- **C. Custom training jobs, orchestrated with Agent Platform Pipelines.**
- D. A single notebook that runs every step by hand each time.  
  _Why not:_ Manual notebook runs are not repeatable or tracked.

**Why:** Custom architectures and losses need custom training, which runs your own code in prebuilt or custom containers. Agent Platform Pipelines orchestrates the repeated multi-step workflow.

Docs: [Custom containers overview](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/training/containers-overview), [Introduction to Agent Platform Pipelines](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/pipelines/introduction)

## gcp-pmle-120 · 3.1b · concept · medium
What are Tabular Workflows on Agent Platform?

- A. Spreadsheets that analysts edit to label tabular training data.  
  _Why not:_ Tabular Workflows are pipelines, not spreadsheets.
- B. A BigQuery feature that turns SQL queries into dashboards.  
  _Why not:_ They are not a BI or dashboard feature.
- C. A notebook template for exploring CSV files interactively.  
  _Why not:_ They are not notebook templates.
- **D. Managed, scalable pipelines for end-to-end ML on tabular data.**

**Why:** Tabular Workflows is a set of integrated, fully managed, scalable pipelines for end-to-end ML with tabular data. Each workflow is a managed instance of Agent Platform Pipelines.

Docs: [Tabular Workflows on Agent Platform](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/tabular-data/tabular-workflows/overview)

## gcp-pmle-121 · 3.1b · scenario · medium
A SQL-only team wants AutoML-quality classification on a BigQuery table, with automatic feature engineering and hyperparameter tuning, but does not want to leave SQL. What fits?

- **A. An AutoML classification model created with CREATE MODEL in BigQuery ML.**
- B. A Workbench notebook that trains an AutoML model with the Python SDK.  
  _Why not:_ The notebook route requires Python, which the team wants to avoid.
- C. A Dataflow pipeline that runs AutoML on each row as it streams.  
  _Why not:_ Dataflow does not run AutoML training per row.
- D. A logistic regression model, which already does automatic tuning.  
  _Why not:_ Logistic regression is not AutoML, and its tuning is not automatic by default.

**Why:** BigQuery ML supports AutoML classification and regression models with CREATE MODEL; AutoML performs feature engineering and hyperparameter tuning automatically.

Docs: [End-to-end user journeys for ML models](https://docs.cloud.google.com/bigquery/docs/e2e-journey)

## gcp-pmle-122 · 3.1c · scenario · medium
A streaming service shows each existing subscriber recommendations precomputed overnight, but brand-new subscribers need recommendations within seconds of signing up, before any nightly run. Which deployment strategy fits?

- A. Batch inference only, and new subscribers wait until the next nightly run.  
  _Why not:_ New subscribers would get no recommendations when they most need them.
- **B. Batch inference for existing subscribers, plus an online endpoint for new ones.**
- C. An online endpoint called for every subscriber on every page view.  
  _Why not:_ Calling the endpoint for everyone on every view raises cost for predictions that rarely change.
- D. Manual recommendations written by editors for each new subscriber.  
  _Why not:_ Manual curation does not scale.

**Why:** Batch inference is efficient for accumulated data that doesn't need an immediate response, while online inference serves requests that need timely results. Combining them keeps costs low for the bulk while serving new users immediately.

Docs: [AutoML training overview](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/training/automl-training-overview)

## gcp-pmle-123 · 3.1c · scenario · medium
A payment system must score each transaction for fraud during checkout, before the purchase completes. Which serving approach fits?

- A. Batch inference that runs every hour on the day's transactions.  
  _Why not:_ Hourly batches arrive after the purchase has completed.
- B. A weekly report that lists the riskiest transactions.  
  _Why not:_ Weekly reports cannot block a fraudulent purchase.
- **C. Online inference from a deployed endpoint, called synchronously.**
- D. A BigQuery ML query run by an analyst each morning.  
  _Why not:_ Morning queries are far too late.

**Why:** Online inferences are synchronous requests to a model endpoint, used when predictions are needed in response to application input or in a timely way.

Docs: [AutoML training overview](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/training/automl-training-overview)

## gcp-pmle-124 · 3.1c · scenario · hard
Business analysts want churn predictions to appear in their BigQuery-based dashboards, refreshed daily. The model was trained in BigQuery ML. What is the simplest deployment approach?

- A. Export the model to a container and deploy it to an online endpoint.  
  _Why not:_ An online endpoint adds infrastructure that daily dashboard refreshes do not need.
- B. Rebuild the model in another framework and serve it on GKE.  
  _Why not:_ Rebuilding and serving on GKE is far more work than needed.
- C. Copy the dashboards' data to Cloud Storage for a batch job to read.  
  _Why not:_ Moving data out of BigQuery adds steps without benefit.
- **D. Run ML.PREDICT in a scheduled query and write the results to a table.**

**Why:** BigQuery ML models generate predictions with ML.PREDICT directly in BigQuery. Scheduling the query and writing the output to a table keeps predictions where the dashboards already read data.

Docs: [The ML.PREDICT function](https://docs.cloud.google.com/bigquery/docs/reference/standard-sql/bigqueryml-syntax-predict)

## gcp-pmle-125 · 3.1c · concept · easy
How do online and batch inferences differ on Agent Platform?

- **A. Online calls a deployed endpoint synchronously; batch is asynchronous with no endpoint.**
- B. Online inferences run only on CPUs, while batch inferences can run only on GPUs.  
  _Why not:_ Hardware is a separate choice for each.
- C. Online needs a BigQuery ML model, while batch inference needs an AutoML model.  
  _Why not:_ Both work with models trained in different ways.
- D. There is no difference; both terms describe exactly the same type of request.  
  _Why not:_ They differ in timing and in whether an endpoint is needed.

**Why:** Online inferences are synchronous requests made to a model endpoint. Batch inferences are asynchronous requests made directly from the model resource, without deploying the model to an endpoint.

Docs: [AutoML training overview](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/training/automl-training-overview)

## gcp-pmle-126 · 3.1c · scenario · medium
Field inspectors use a tablet app to flag equipment damage from photos in remote sites with no reliable network. Predictions are needed on the spot. Which deployment strategy fits?

- A. An online endpoint in the nearest cloud region, called for each photo.  
  _Why not:_ Online endpoints need connectivity the site lacks.
- **B. A model deployed to the device for on-device (edge) inference.**
- C. Batch inference that runs when the inspector is back in the office.  
  _Why not:_ Batch scoring later does not give answers on the spot.
- D. A BigQuery ML query that the inspector runs from the tablet.  
  _Why not:_ Running BigQuery queries also needs connectivity.

**Why:** When connectivity is unreliable and predictions are needed immediately, the model must run where the data is: on the device. Cloud endpoints and warehouse queries need a network connection.

Docs: _none confirmed for this question_

## gcp-pmle-127 · 3.1d · scenario · medium
A model predicts bike-ride duration, and the team requests explanations. Attribution scores are measured relative to a baseline. What baseline does the documentation's example recommend?

- A. A baseline of zero for every feature, whatever the model does.  
  _Why not:_ Zero may be meaningless for features like temperature or distance.
- B. The longest ride in the dataset, to highlight extreme values.  
  _Why not:_ An extreme baseline distorts the attributions.
- **C. A meaningful baseline for the model, such as the median ride duration.**
- D. A random ride selected afresh for each explanation request.  
  _Why not:_ A random baseline makes explanations inconsistent between requests.

**Why:** Attribution scores show how much each feature changed the prediction relative to a baseline you specify. The documentation advises choosing a meaningful baseline, such as the median bike ride duration in its example.

Docs: [Feature attributions for classification and regression](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/tabular-data/classification-explanations)

## gcp-pmle-128 · 3.1d · concept · medium
For structured (tabular) data models, which feature attribution method does Agent Platform use?

- A. XRAI, which highlights regions of an image.  
  _Why not:_ XRAI is for images.
- B. Principal component analysis of the training data.  
  _Why not:_ PCA reduces dimensions; it does not attribute predictions.
- C. Grad-CAM heat maps over convolutional layers.  
  _Why not:_ Grad-CAM is an image technique and is not the documented method here.
- **D. Sampled Shapley, an approximation of Shapley values.**

**Why:** For structured data models, Agent Platform uses Sampled Shapley, a sampling approximation of exact Shapley values. Increasing the number of paths improves the approximation.

Docs: [Feature attributions for classification and regression](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/tabular-data/classification-explanations)

## gcp-pmle-129 · 3.1d · scenario · hard
A regulator requires a lender to explain both which features matter most overall and why each individual application was declined. The model is a boosted tree in BigQuery ML. What should the team use?

- **A. ML.GLOBAL_EXPLAIN for overall importance and ML.EXPLAIN_PREDICT for each decision.**
- B. ML.EVALUATE for overall importance and ML.PREDICT for each decision.  
  _Why not:_ ML.EVALUATE returns metrics, and ML.PREDICT returns predictions without attributions.
- C. ML.FORECAST for both overall importance and individual decisions.  
  _Why not:_ ML.FORECAST is for time series models.
- D. ML.TRAINING_INFO, which reports explanations at each training iteration.  
  _Why not:_ Training info describes training iterations, not explanations.

**Why:** ML.GLOBAL_EXPLAIN gives global explainability, a feature's overall influence, and ML.EXPLAIN_PREDICT gives local feature attributions for each prediction. Both support boosted tree models.

Docs: [BigQuery Explainable AI overview](https://docs.cloud.google.com/bigquery/docs/xai-overview)

## gcp-pmle-130 · 3.1d · scenario · easy
After training an AutoML tabular model, a product manager asks which features had the most impact on the model overall. Where can the team find this?

- A. In the request logs of the model's online endpoint.  
  _Why not:_ Request logs show traffic, not feature importance.
- **B. In the global feature importance with the evaluation metrics.**
- C. In the billing report for the model's training job.  
  _Why not:_ Billing reports show cost.
- D. In the schema of the source dataset in BigQuery.  
  _Why not:_ A schema lists columns, not their impact.

**Why:** Global feature importance, or model feature attributions, shows each feature's impact as a percentage and is viewed with the model's evaluation metrics.

Docs: [Feature attributions for classification and regression](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/tabular-data/classification-explanations)

## gcp-pmle-131 · 3.2a · scenario · medium
A team trains a video model on raw video files totaling hundreds of terabytes, using distributed training. Where should the training data live?

- A. In a BigQuery table, with each video stored as a single cell.  
  _Why not:_ Table cells are not a practical store for large raw video.
- B. On the local disk of the primary training replica.  
  _Why not:_ A single replica's disk cannot hold the data or serve other replicas.
- **C. In Cloud Storage, accessed from the training job.**
- D. In a Firestore collection, with one document per frame.  
  _Why not:_ A document database does not suit large binary training files.

**Why:** Cloud Storage is recommended for unstructured data such as image, text, and video, for large files, and for distributed training. Training jobs can read it as a mounted file system.

Docs: [Use Cloud Storage as a mounted file system](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/training/cloud-storage-file-system)

## gcp-pmle-132 · 3.2a · concept · easy
Where does the Agent Platform documentation recommend storing training data to simplify authentication and reduce latency?

- A. On any public website that the training job is able to download from.  
  _Why not:_ Public websites add latency and lack access control.
- B. On a developer's laptop, synced to the job at the start of each run.  
  _Why not:_ Laptops are neither reliable nor scalable sources.
- C. With a different cloud provider, to keep a redundant copy of the data.  
  _Why not:_ Cross-cloud storage adds latency and authentication complexity.
- **D. In a Google Cloud store in the same project and region as the job.**

**Why:** To simplify authentication and reduce latency, the documentation recommends storing training data in Cloud Storage, Bigtable, or another Google Cloud storage service in the same project and region used for Agent Platform.

Docs: [Custom containers overview](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/training/containers-overview)

## gcp-pmle-133 · 3.2a · scenario · medium
A team stores structured training examples as large TFRecord files and runs distributed training across many workers. Which storage approach does the documentation recommend?

- **A. Cloud Storage, which suits TFRecord files and distributed training.**
- B. A Cloud SQL table with one TFRecord per row, queried by each worker.  
  _Why not:_ Cloud SQL is not designed to serve large binary training files.
- C. Memorystore, loading every file into the cache before training starts.  
  _Why not:_ A cache is not durable training storage for large datasets.
- D. A Git repository that each of the workers clones when it starts up.  
  _Why not:_ Git is not built for large binary datasets.

**Why:** Cloud Storage is recommended for structured data in formats such as TFRecord, for large files, and for distributed training, with high throughput for large sequential reads through Cloud Storage FUSE.

Docs: [Use Cloud Storage as a mounted file system](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/training/cloud-storage-file-system)

## gcp-pmle-134 · 3.2a · scenario · hard
A team plans to train one model with AutoML and another with custom training. Which statement about Agent Platform managed datasets is accurate?

- A. Managed datasets are forbidden for custom training.  
  _Why not:_ Custom training can use managed datasets.
- **B. Managed datasets are required for AutoML and optional for custom training.**
- C. Managed datasets are optional for AutoML and required for custom training.  
  _Why not:_ This reverses the requirement.
- D. Neither AutoML nor custom training can use managed datasets.  
  _Why not:_ Both can use managed datasets.

**Why:** AutoML trains from managed datasets, which it requires, while custom training can read data directly from storage and may use managed datasets optionally.

Docs: [AutoML training overview](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/training/automl-training-overview)

## gcp-pmle-135 · 3.2a · scenario · medium
A team builds a speech model from 200,000 recorded calls plus transcripts, speaker attributes, and labels. Analysts also need to query the labels. How should the data be organized?

- A. Store everything in one huge CSV file in a single bucket folder.  
  _Why not:_ A single CSV cannot hold audio and is hard to query.
- B. Encode the audio as text and store it in BigQuery alongside the labels.  
  _Why not:_ Encoding audio as text inflates storage and slows training input.
- **C. Audio files in Cloud Storage; transcripts, attributes, and labels in BigQuery with file URIs.**
- D. Keep audio on the call-recording system and copy labels into a spreadsheet.  
  _Why not:_ Leaving audio in another system and labels in a spreadsheet fragments the dataset.

**Why:** Unstructured audio fits Cloud Storage, while structured, queryable metadata fits BigQuery. Linking rows to file URIs keeps the dataset coherent for training and for analysts.

Docs: [Use Cloud Storage as a mounted file system](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/training/cloud-storage-file-system)

## gcp-pmle-136 · 3.2b · scenario · medium
A training job spends its first 40 minutes downloading image data from Cloud Storage onto each replica before training begins. What change addresses this?

- A. Use bigger boot disks so that the download completes faster.  
  _Why not:_ Disk size does not remove the download step.
- B. Copy the images into the container image at build time.  
  _Why not:_ Baking data into images makes them huge and ties the data to the code.
- C. Reduce the number of replicas so that fewer downloads happen.  
  _Why not:_ Fewer replicas slow training and still download data.
- **D. Read the data through Cloud Storage FUSE, which streams it.**

**Why:** Cloud Storage FUSE lets a training job access buckets as a mounted file system. Data is streamed to the job instead of downloaded to replicas, which can make loading and setup faster.

Docs: [Use Cloud Storage as a mounted file system](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/training/cloud-storage-file-system)

## gcp-pmle-137 · 3.2b · concept · easy
Inside an Agent Platform serverless training job, how can Python code read gs://example-bucket/data.csv using ordinary file operations?

- **A. By opening /gcs/example-bucket/data.csv.**
- B. By opening ~/example-bucket/data.csv.  
  _Why not:_ The home directory is not where buckets are mounted.
- C. By opening C:/gcs/data.csv.  
  _Why not:_ This is not the mount path.
- D. By opening /tmp/data.csv after it is uploaded there.  
  _Why not:_ /tmp is not automatically populated with bucket data.

**Why:** Serverless training jobs can access Cloud Storage buckets as subdirectories of the root /gcs directory, so gs://example-bucket/data.csv is read at /gcs/example-bucket/data.csv.

Docs: [Use Cloud Storage as a mounted file system](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/training/cloud-storage-file-system)

## gcp-pmle-138 · 3.2b · scenario · hard
A serverless training job reads a bucket in its own project without problems, but fails with permission errors when reading a bucket in another project. What explains this?

- A. Training jobs can only read buckets that use the Archive storage class.  
  _Why not:_ Storage class does not cause this permission error.
- **B. Jobs reach same-project buckets by default; other projects must grant access.**
- C. The bucket name is too long for Cloud Storage FUSE to mount it correctly.  
  _Why not:_ Name length is not the issue.
- D. Buckets in other projects can only be read by notebooks, never by jobs.  
  _Why not:_ Jobs can read other projects' buckets once access is granted.

**Why:** By default, a serverless training job can access buckets within the same project through the Agent Platform Custom Code Service Agent. Buckets elsewhere need access granted, for example to that service agent or to a service account the job runs as.

Docs: [Use Cloud Storage as a mounted file system](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/training/cloud-storage-file-system)

## gcp-pmle-139 · 3.2b · scenario · medium
A team wants to train a classifier on the text of 500,000 scanned PDF invoices. The training pipeline expects text. What ingestion step should come first?

- A. Feed the raw PDF bytes straight into the text classifier.  
  _Why not:_ Raw PDF bytes are not usable text features.
- B. Convert each PDF to a JPEG and train an image model instead.  
  _Why not:_ Switching to an image model ignores the stated text pipeline and loses structure.
- **C. Extract text and fields with Document AI, then store them for training.**
- D. Ask staff to retype the invoices into a spreadsheet.  
  _Why not:_ Manual retyping does not scale.

**Why:** Document AI transforms unstructured documents into structured data, such as text and fields, which can then feed a text training pipeline.

Docs: [Document AI overview](https://docs.cloud.google.com/document-ai/docs/overview)

## gcp-pmle-140 · 3.2b · scenario · medium
New labeled records land in BigQuery every day, and the team retrains weekly. Engineers currently export data by hand before each run. What is the better ingestion design?

- A. Keep exporting by hand, but write the steps down in a wiki page.  
  _Why not:_ Documented manual steps are still manual and error-prone.
- B. Email the BigQuery results to the training engineers each Friday.  
  _Why not:_ Email is not a data pipeline.
- C. Train only on last year's data so that no new ingestion is needed.  
  _Why not:_ Stale data defeats retraining.
- **D. Make data extraction a step in the training pipeline that reads BigQuery.**

**Why:** Pipelines automate ML workflows as steps such as splitting and transforming data and training a model, so data ingestion runs the same way every time, without manual exports.

Docs: [Introduction to Agent Platform Pipelines](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/pipelines/introduction)

## gcp-pmle-141 · 3.2c · concept · medium
How does custom training on Agent Platform run your training code?

- **A. In containers, using a prebuilt container or a custom one you build.**
- B. Only in notebooks, by attaching the code to a Workbench instance.  
  _Why not:_ Notebooks can launch jobs, but the jobs run in containers.
- C. Only as SQL inside BigQuery ML CREATE MODEL statements.  
  _Why not:_ BigQuery ML is a separate product.
- D. Directly on the developer's machine, with results uploaded later.  
  _Why not:_ Custom training runs on Google Cloud resources, not the developer's machine.

**Why:** Custom training jobs on Agent Platform run with containers. You can use prebuilt containers for supported frameworks, or build a custom container with your own dependencies.

Docs: [Custom training beginner's guide](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/start/training-guide), [Training classes](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/python-sdk/training-classes)

## gcp-pmle-142 · 3.2c · scenario · easy
A team's training code uses PyTorch only, with no unusual system libraries. What is the least effort way to run it as a custom training job?

- A. Build a custom container from a minimal base image.  
  _Why not:_ A custom container is extra work when a prebuilt one fits.
- **B. Use a prebuilt PyTorch training container.**
- C. Rewrite the code in TensorFlow first.  
  _Why not:_ Rewriting is unnecessary.
- D. Run it on a self-managed VM instead.  
  _Why not:_ A self-managed VM adds operations work.

**Why:** Agent Platform provides prebuilt training containers for frameworks including PyTorch, TensorFlow, XGBoost, and scikit-learn. Custom containers are for frameworks or dependencies the prebuilt ones lack.

Docs: [Supported frameworks](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/supported-frameworks), [Custom containers overview](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/training/containers-overview)

## gcp-pmle-143 · 3.2c · scenario · medium
A team's training code needs a compiled C++ library and a framework version not offered in the prebuilt containers. How should it run on Agent Platform?

- A. Ask Agent Platform support to add the library to the prebuilt containers.  
  _Why not:_ Prebuilt containers are not customized on request.
- B. Install the library at the start of every run with a shell command.  
  _Why not:_ Installing at every start is slow and fragile.
- **C. Build a custom container with the dependencies and push it to Artifact Registry.**
- D. Remove the dependency and accept lower model quality.  
  _Why not:_ Dropping a needed dependency harms the model.

**Why:** A custom container is a Docker image you build to use frameworks, libraries, and binaries that are not otherwise supported. You push it to Artifact Registry or Docker Hub where Agent Platform can access it.

Docs: [Custom containers overview](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/training/containers-overview)

## gcp-pmle-144 · 3.2c · scenario · hard
An organization already runs a large GKE platform with Kubeflow, custom schedulers, and strict network policies, and wants training to share that infrastructure. When is Kubeflow on GKE preferable to serverless custom training?

- A. When the team wants no infrastructure management of any kind at all.  
  _Why not:_ No infrastructure management points to serverless custom training.
- B. When the training data is small enough to process in a single notebook.  
  _Why not:_ Small data in a notebook needs neither.
- C. When the model is trained with BigQuery ML using only SQL statements.  
  _Why not:_ BigQuery ML runs in BigQuery.
- **D. When training must run on clusters the team already controls.**

**Why:** Serverless custom training removes infrastructure management. Kubeflow on GKE fits when the organization wants training on clusters it already runs and controls, with its own scheduling and networking, accepting the operational work.

Docs: _none confirmed for this question_

## gcp-pmle-145 · 3.2c · concept · medium
In a serverless custom training job, what do worker pool specs define?

- **A. The machine type, replica count, and container image for each pool.**
- B. The IAM roles that analysts need in order to view the trained model.  
  _Why not:_ IAM roles are set separately.
- C. The BigQuery tables that the training job will read its data from.  
  _Why not:_ Data sources are handled by your training code.
- D. The maximum price that the job is allowed to spend per hour.  
  _Why not:_ Worker pool specs do not set budgets.

**Why:** Serverless training jobs are defined by worker pool specs that set the machine type, replica count, and container image for each pool.

Docs: [Create a serverless training job](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/training/create-custom-job)

## gcp-pmle-146 · 3.2d · scenario · medium
A training job on Spot VMs fails with a STOCKOUT error, restarts, and loses hours of progress each time. How should the team make Spot VMs work for this job?

- A. Switch the job to the console, which avoids Spot VM preemption.  
  _Why not:_ Submitting Spot VM jobs through the console is not supported, and it would not stop preemption.
- **B. Make the job fault-tolerant by saving checkpoints and resuming from them.**
- C. Request a larger Spot VM, which is never preempted.  
  _Why not:_ Any Spot VM can be preempted regardless of size.
- D. Disable restarts so that the job fails once and stops.  
  _Why not:_ Disabling restarts wastes the savings and the progress.

**Why:** Spot VMs can be preempted at any time; a preempted job fails with a STOCKOUT error and is restarted. Jobs should be fault-tolerant, such as by checkpointing and resuming, to get the most benefit.

Docs: [Use Spot VMs with training](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/training/use-spot-vms)

## gcp-pmle-147 · 3.2d · scenario · hard
After a team raised the learning rate to speed up training, the loss jumps to NaN within the first few hundred steps. What is the most likely cause, and a first fix?

- A. The dataset is too small, so double its size before the next run.  
  _Why not:_ Dataset size does not cause an immediate NaN after a learning-rate change.
- B. The batch size is too small, so increase it tenfold for the next run.  
  _Why not:_ A tenfold batch change does not address the update size directly.
- **C. The training is diverging; lower the learning rate or clip gradients.**
- D. The model is underfitting, so add more layers and train for longer.  
  _Why not:_ Underfitting does not produce NaN losses.

**Why:** A sudden NaN loss right after raising the learning rate points to divergence: updates are too large and values overflow. Lowering the learning rate, or clipping gradients, is the usual first fix.

Docs: _none confirmed for this question_

## gcp-pmle-148 · 3.2d · scenario · medium
A custom training job fails immediately because its container image cannot be pulled. The image is in an Artifact Registry repository in another project. What should the team check first?

- A. Whether the training data bucket is in the same region as the job.  
  _Why not:_ Data location does not stop an image pull.
- B. Whether the learning rate is set within a valid range.  
  _Why not:_ Hyperparameters are read only after the container starts.
- C. Whether the model has too many parameters for one GPU.  
  _Why not:_ Model size affects memory, not the image pull.
- **D. Whether Agent Platform has permission to read that registry.**

**Why:** Custom container images must be pushed to a registry that Agent Platform can access. A pull failure at start points to registry access, not to data, hyperparameters, or model size.

Docs: [Custom containers overview](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/training/containers-overview)

## gcp-pmle-149 · 3.2d · scenario · easy
A model reaches 99% accuracy on training data but only 70% on validation data, and the gap grows with each epoch. What is happening, and what helps?

- **A. Overfitting; use regularization, more data, or early stopping.**
- B. Underfitting; make the model larger and train longer.  
  _Why not:_ Underfitting shows poor training accuracy too.
- C. Data leakage in the validation set; delete the validation set.  
  _Why not:_ Deleting validation data removes the signal that shows the problem.
- D. A hardware fault; move the job to another region.  
  _Why not:_ Hardware does not cause a growing generalization gap.

**Why:** High training accuracy with poor and worsening validation accuracy is overfitting. Regularization, more or more varied data, and early stopping reduce it.

Docs: _none confirmed for this question_

## gcp-pmle-150 · 3.2d · scenario · hard
A team configures a distributed training job with workerPoolSpecs[0] holding four replicas of the workers, and the job is rejected. What does the documentation require?

- A. The first pool must hold the parameter servers, with at least two replicas.  
  _Why not:_ Parameter servers belong in the third pool.
- **B. The first pool is the primary replica and must have replicaCount set to 1.**
- C. Every worker pool must have exactly four replicas.  
  _Why not:_ Replica counts vary by pool.
- D. Distributed jobs cannot use the first worker pool at all.  
  _Why not:_ The first pool is required for the primary replica.

**Why:** The first worker pool specification is for the primary replica only, with replicaCount 1; workers go in the second pool, parameter servers or Reduction Server in the third, and evaluators in the fourth.

Docs: [Distributed training](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/training/distributed-training)

## gcp-pmle-151 · 3.2e · concept · easy
Which of these is a hyperparameter rather than a model parameter?

- A. The weight learned for a connection between two neurons.  
  _Why not:_ Weights are learned parameters.
- B. The bias value learned for a neuron during training.  
  _Why not:_ Biases are learned parameters.
- **C. The number of hidden layers chosen before training starts.**
- D. A coefficient that the training process fits to a feature.  
  _Why not:_ Fitted coefficients are learned parameters.

**Why:** Hyperparameters govern the training process itself, such as the number of hidden layers and nodes, and are usually fixed during a job. Parameters, such as weights and biases, are learned from the data.

Docs: [Overview of hyperparameter tuning](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/training/hyperparameter-tuning-overview)

## gcp-pmle-152 · 3.2e · scenario · medium
A team starts a hyperparameter tuning job without choosing a search algorithm. What does Agent Platform use by default?

- A. Grid search over every combination of values.  
  _Why not:_ Grid search must be selected explicitly.
- B. Random search with a fixed number of samples.  
  _Why not:_ Random search must be selected explicitly.
- C. Manual search, waiting for a person to pick each trial.  
  _Why not:_ Tuning is automated.
- **D. Its default algorithm, which applies Bayesian optimization.**

**Why:** If no algorithm is specified, the job uses the default Agent Platform algorithm, which applies Bayesian optimization to reach good values more efficiently. Grid search and random search can be chosen explicitly.

Docs: [Overview of hyperparameter tuning](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/training/hyperparameter-tuning-overview)

## gcp-pmle-153 · 3.2e · scenario · hard
A team wants to use grid search to tune the number of layers (integer), the optimizer (categorical), and the learning rate as a continuous value between 0.0001 and 0.1. Why will this not work as specified?

- **A. Grid search needs INTEGER, CATEGORICAL, or DISCRETE parameters.**
- B. Grid search can tune only a single hyperparameter in each job.  
  _Why not:_ Grid search can cover several parameters.
- C. Grid search is available only when tuning BigQuery ML models.  
  _Why not:_ Grid search is an option for Agent Platform tuning jobs.
- D. Grid search requires every one of the parameters to be continuous.  
  _Why not:_ This reverses the requirement.

**Why:** To use grid search, all parameters must be of type INTEGER, CATEGORICAL, or DISCRETE. A continuous learning rate must be expressed as discrete values, or another algorithm used.

Docs: [Overview of hyperparameter tuning](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/training/hyperparameter-tuning-overview)

## gcp-pmle-154 · 3.2e · scenario · medium
A hyperparameter tuning job runs all its trials, but every trial shows the same objective value of zero, and no best configuration emerges. What is the likely cause?

- A. The job ran too few trials to compute any objective value.  
  _Why not:_ Even a few trials report objective values when the metric is reported.
- **B. The training code is not reporting the target metric to the tuning service.**
- C. Bayesian optimization only works with exactly one hyperparameter.  
  _Why not:_ Bayesian optimization handles multiple hyperparameters.
- D. The machine type is too small to compute the metric.  
  _Why not:_ Machine size does not stop metric reporting.

**Why:** Hyperparameter tuning needs explicit communication between Agent Platform and the training application: the application must report the target metric used to evaluate each trial.

Docs: [Overview of hyperparameter tuning](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/training/hyperparameter-tuning-overview)

## gcp-pmle-155 · 3.2f · scenario · hard
A team wants Gemini to solve multi-step tax calculations whose final answers can be checked automatically against reference values. Labeled step-by-step solutions are scarce, but dozens to a few hundred prompts with references exist. Which tuning method fits?

- A. Supervised fine-tuning on the few step-by-step solutions available.  
  _Why not:_ Too few labeled solutions exist, and SFT is not aimed at multi-step reasoning.
- B. Preference tuning on pairs of chosen and rejected answers.  
  _Why not:_ Preference pairs capture subjective preferences, not verifiable correctness.
- **C. Reinforcement learning fine-tuning with reward functions that check answers.**
- D. Hyperparameter tuning of the model's sampling temperature.  
  _Why not:_ Temperature is a sampling setting, not a tuning method.

**Why:** Reinforcement learning fine-tuning generates candidate reasoning and responses and maximizes scores from reward functions. It suits multi-step reasoning, complex domain rules, and verifiable outcomes, with dozens to a few hundred prompts with references.

Docs: [Introduction to tuning](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/tuning)

## gcp-pmle-156 · 3.2f · concept · medium
Besides higher quality on specific tasks, what benefit of model tuning does the tuning overview list?

- **A. Lower inference latency and cost, because prompts can be shorter.**
- B. Unlimited context windows for the tuned model.  
  _Why not:_ Tuning does not change the context window.
- C. Removal of the need for any evaluation after tuning.  
  _Why not:_ Tuned models still need evaluation.
- D. Automatic access to live data without retrieval.  
  _Why not:_ Tuning does not connect a model to live data.

**Why:** The tuning overview lists higher quality for specific tasks, increased robustness, and lower inference latency and cost due to shorter prompts.

Docs: [Introduction to tuning](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/tuning)

## gcp-pmle-157 · 3.2f · scenario · hard
A team wants its Gemini assistant to match the conversational tone users prefer. It has thousands of pairs of responses labeled as "chosen" or "rejected" but no single correct answer per prompt. Which tuning method fits?

- A. Supervised fine-tuning on the chosen responses only.  
  _Why not:_ Training only on chosen responses discards the comparison signal.
- B. Reinforcement learning fine-tuning with verifiable rewards.  
  _Why not:_ Reinforcement learning fine-tuning targets multi-step reasoning and verifiable domain rules.
- C. Hyperparameter tuning of the model's temperature.  
  _Why not:_ Temperature is a sampling setting, not a tuning method.
- **D. Preference tuning on the chosen and rejected pairs.**

**Why:** Preference tuning optimizes pairwise preferences between chosen and rejected responses, and suits aligning behavior with subjective preferences such as helpfulness or conversational tone.

Docs: [Introduction to tuning](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/tuning)

## gcp-pmle-158 · 3.2f · concept · easy
Which statement about the data that can be used for supervised fine-tuning of Gemini models is accurate?

- A. Only text can be used; other data must first be converted into text.  
  _Why not:_ Supervised fine-tuning supports more than text.
- **B. Text, image, audio, video, and document data can all be used.**
- C. Only images can be used, because tuning targets visual tasks.  
  _Why not:_ Supervised fine-tuning supports more than images.
- D. Only structured tables can be used, exported from BigQuery.  
  _Why not:_ Tables are not the documented scope.

**Why:** Supervised fine-tuning for Gemini supports text, image, audio, video, and document data types.

Docs: [About supervised fine-tuning for Gemini models](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/tuning/supervised-tuning)

## gcp-pmle-159 · 3.3a · scenario · medium
A team trains a very large transformer dominated by matrix multiplications, with large batch sizes and no custom operations in the training loop. Training will take weeks. Which hardware fits best?

- A. CPUs, for maximum flexibility during development.  
  _Why not:_ CPUs suit quick prototyping and small models.
- B. A single small GPU, to keep costs low.  
  _Why not:_ One small GPU would make weeks of training far longer.
- **C. Cloud TPUs, designed for large matrix computations.**
- D. Edge devices, to distribute the training.  
  _Why not:_ Edge devices are for inference, not large-scale training.

**Why:** TPUs suit models dominated by matrix computations, with no custom operations in the main training loop, that train for weeks or months with large effective batch sizes.

Docs: [Introduction to Cloud TPU](https://docs.cloud.google.com/tpu/docs/intro-to-tpu)

## gcp-pmle-160 · 3.3a · scenario · medium
A medium-sized PyTorch model includes many custom operations that must run at least partly on CPUs. Which accelerator does the TPU documentation suggest for this case?

- A. TPUs, which run any custom operation faster.  
  _Why not:_ TPUs are not suited to custom operations in the training loop.
- B. CPUs only, with no accelerator attached.  
  _Why not:_ CPU-only training would be slow for a medium-sized model.
- C. Edge TPUs, running on mobile devices.  
  _Why not:_ Edge TPUs are for on-device inference.
- **D. GPUs, which handle these operations well.**

**Why:** The documentation suggests GPUs for models with many custom PyTorch or JAX operations that must run at least partially on CPUs, and for medium-to-large models with larger batch sizes. TPUs are not suited to custom operations in the main training loop.

Docs: [Introduction to Cloud TPU](https://docs.cloud.google.com/tpu/docs/intro-to-tpu)

## gcp-pmle-161 · 3.3a · concept · easy
For which workload does the Cloud TPU guidance suggest CPUs?

- **A. Quick prototyping that needs maximum flexibility, and small models.**
- B. Large models trained for months with large batch sizes.  
  _Why not:_ Long, large-scale training suits TPUs.
- C. Models with ultra-large embeddings for ranking.  
  _Why not:_ Ultra-large embeddings suit TPUs.
- D. Models dominated by large matrix multiplications.  
  _Why not:_ Matrix-dominated models suit TPUs.

**Why:** CPUs are suggested for quick prototyping that needs maximum flexibility, simple models that train quickly, and small models with small batch sizes.

Docs: [Introduction to Cloud TPU](https://docs.cloud.google.com/tpu/docs/intro-to-tpu)

## gcp-pmle-162 · 3.3a · scenario · hard
A scientific model relies on high-precision arithmetic and frequent branching in its main computation. An engineer proposes moving it to TPUs to speed it up. What should the architect advise?

- A. Move to TPUs, which suit all ML workloads equally well.  
  _Why not:_ TPUs are optimized for specific workloads, not all.
- **B. Keep it off TPUs; such workloads are poorly suited to them.**
- C. Move to TPUs, but only after converting every operation to integers.  
  _Why not:_ Integer conversion would break the required precision.
- D. Move to TPUs, which remove the need for the XLA compiler.  
  _Why not:_ TPU code requires XLA compilation.

**Why:** Cloud TPUs are not suited to linear algebra with frequent branching or many element-wise operations, or to workloads that need high-precision arithmetic. Code on TPUs must also be compiled with XLA.

Docs: [Introduction to Cloud TPU](https://docs.cloud.google.com/tpu/docs/intro-to-tpu)

## gcp-pmle-163 · 3.3b · concept · medium
A model is too large to fit in the memory of a single accelerator. Which distributed training strategy addresses this?

- A. Data parallelism, which copies the full model to every device.  
  _Why not:_ Data parallelism needs the whole model to fit on each device.
- B. Larger batch sizes on one device.  
  _Why not:_ A bigger batch needs more memory, not less.
- **C. Model parallelism, which splits the model across devices.**
- D. Hyperparameter tuning with more trials.  
  _Why not:_ Tuning trials do not change memory per device.

**Why:** Model parallelism splits the model itself across devices, so models too large for one accelerator can be trained. Data parallelism keeps a full copy on each device and splits the data.

Docs: [Distributed training](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/training/distributed-training)

## gcp-pmle-164 · 3.3b · scenario · hard
A multi-node, data-parallel PyTorch job on GPUs uses NCCL all-reduce, and profiling shows gradient communication between nodes dominates step time. Which Agent Platform feature targets this?

- A. Spot VMs, which reduce the cost of each training node.  
  _Why not:_ Spot VMs reduce cost, not communication time.
- B. Cloud Storage FUSE, which streams the training data.  
  _Why not:_ FUSE speeds data loading, not gradient exchange.
- C. Grid search hyperparameter tuning across node counts.  
  _Why not:_ Tuning does not change how gradients are communicated.
- **D. Reduction Server, an all-reduce algorithm for GPUs.**

**Why:** Reduction Server is an all-reduce algorithm that can increase throughput and reduce latency for distributed training. It runs in a worker pool and requires multi-host data-parallel GPU training with NCCL all-reduce.

Docs: [Distributed training](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/training/distributed-training)

## gcp-pmle-165 · 3.3b · scenario · medium
In a distributed training job on Agent Platform, how can the training code discover its own role and the other replicas in the cluster?

- **A. Through the CLUSTER_SPEC or TF_CONFIG environment variables.**
- B. By reading a file the user uploads to each VM by hand.  
  _Why not:_ Manual uploads are not how the cluster is described.
- C. By querying Cloud DNS for every replica's IP address.  
  _Why not:_ DNS lookups are not the documented mechanism.
- D. By asking the primary replica over email at startup.  
  _Why not:_ This is not a real mechanism.

**Why:** In distributed training, your code can use the CLUSTER_SPEC or TF_CONFIG environment variables to reference specific parts of the training cluster.

Docs: [Distributed training](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/training/distributed-training)

## gcp-pmle-166 · 3.3b · scenario · medium
A team's model trains well on a single TPU device but needs to scale out. What does Cloud TPU provide for scaling, and what must the code go through?

- A. Edge TPUs grouped into a mobile mesh, with no compiler involved.  
  _Why not:_ Edge TPUs are for inference on devices.
- **B. TPU slices that scale with little code change, with code compiled by XLA.**
- C. Automatic conversion of TPU code to run on CPUs.  
  _Why not:_ TPU scaling does not convert code to CPUs.
- D. GPU clusters attached automatically to the TPU host.  
  _Why not:_ GPUs are not attached to TPU hosts this way.

**Why:** TPUs can be connected in groups called slices that scale workloads with little to no code change. Code that runs on TPUs must be compiled by the XLA compiler.

Docs: [Introduction to Cloud TPU](https://docs.cloud.google.com/tpu/docs/intro-to-tpu)
