# PMLE batch 1 review: Domain 1, gcp-pmle-037 to gcp-pmle-070

All drafts (`origin: generated-practice`, `reviewStatus: draft`). Bold = correct answer.

## gcp-pmle-037 · 1.1a · concept · easy
A subscription business wants to know, for each current subscriber, whether they will cancel next month (yes or no), using account data already in BigQuery. Which BigQuery ML model type matches this business problem?

- **A. Logistic regression, a classification model for a yes-or-no label.**
- B. K-means, which groups customers without using any label.  
  _Why not:_ K-means is unsupervised clustering; it does not learn from a cancel label.
- C. ARIMA_PLUS, which forecasts a time series of future values.  
  _Why not:_ ARIMA_PLUS forecasts values over time, not a per-customer yes-or-no label.
- D. Principal component analysis, which reduces the number of columns.  
  _Why not:_ PCA reduces dimensionality; it does not predict an outcome.

**Why:** Predicting a yes-or-no outcome from labeled examples is binary classification. Logistic regression is a supervised BigQuery ML model type for classification.

Docs: [End-to-end user journeys for ML models](https://docs.cloud.google.com/bigquery/docs/e2e-journey)

## gcp-pmle-038 · 1.1a · scenario · medium
A retailer needs daily demand forecasts for about 50,000 products, each its own time series, all stored in one BigQuery table. The team wants one SQL statement, not 50,000 separate models. What should they do?

- A. Train one linear regression model with the product ID as a single feature.  
  _Why not:_ A single regression with an ID feature does not model each product's trend and seasonality.
- **B. Create an ARIMA_PLUS model with TIME_SERIES_ID_COL set to the product ID column.**
- C. Export the table and loop over the products in a notebook with a forecasting library.  
  _Why not:_ Exporting and looping adds data movement and code that BigQuery ML already handles.
- D. Create a k-means model that groups the products into clusters for forecasting.  
  _Why not:_ Clustering groups products but does not produce forecasts.

**Why:** ARIMA_PLUS can forecast many time series in a single query by setting TIME_SERIES_ID_COL. Separate modeling pipelines run in parallel for each series, up to very large numbers of series.

Docs: [The CREATE MODEL statement for ARIMA_PLUS models](https://docs.cloud.google.com/bigquery/docs/reference/standard-sql/bigqueryml-syntax-create-time-series)

## gcp-pmle-039 · 1.1a · scenario · medium
An analyst wants a quick 30-day sales forecast from a BigQuery table and does not want to create, train, or manage a forecasting model at all. Which BigQuery capability fits?

- A. CREATE MODEL with MODEL_TYPE set to ARIMA_PLUS, then ML.FORECAST.  
  _Why not:_ This works, but it means creating and managing a model, which the analyst wants to avoid.
- B. ML.PREDICT against a logistic regression model trained on the sales data.  
  _Why not:_ Logistic regression is classification and does not forecast a series.
- **C. AI.FORECAST, which uses BigQuery ML's built-in TimesFM time series model.**
- D. ML.DETECT_ANOMALIES, which returns the expected values for future dates.  
  _Why not:_ Anomaly detection flags unusual points; it does not produce a forecast.

**Why:** AI.FORECAST forecasts time series with BigQuery ML's built-in TimesFM model, so you do not manage your own forecasting model. ML.FORECAST requires a trained ARIMA_PLUS or ARIMA_PLUS_XREG model.

Docs: [The AI.FORECAST function](https://docs.cloud.google.com/bigquery/docs/reference/standard-sql/bigqueryml-syntax-ai-forecast), [The ML.FORECAST function](https://docs.cloud.google.com/bigquery/docs/reference/standard-sql/bigqueryml-syntax-forecast)

## gcp-pmle-040 · 1.1a · scenario · hard
A streaming service has a BigQuery table of user IDs, title IDs, and the ratings users gave. It wants to recommend titles each user has not rated yet, using SQL only. Which BigQuery ML model type fits?

- A. Boosted trees, trained to predict the genre of each title.  
  _Why not:_ Predicting genre does not personalize recommendations to each user.
- B. ARIMA_PLUS, trained on each user's viewing history over time.  
  _Why not:_ Forecasting a series is not the same as recommending unseen items.
- C. Autoencoder, trained to reconstruct each title's metadata.  
  _Why not:_ An autoencoder learns compact representations; it is not the recommendation model type.
- **D. Matrix factorization, trained on the user-title rating data.**

**Why:** Matrix factorization is BigQuery ML's model type for recommendations from user-item interactions, such as explicit ratings or implicit feedback.

Docs: [End-to-end user journeys for ML models](https://docs.cloud.google.com/bigquery/docs/e2e-journey)

## gcp-pmle-041 · 1.1b · scenario · medium
A team bucketizes and crosses features in a separate SQL view before training a BigQuery ML model. At prediction time, applications sometimes forget to apply the same view, and results are wrong. What fixes this at the source?

- **A. Put the preprocessing in the model's TRANSFORM clause so it is applied automatically at prediction.**
- B. Document the view in a wiki and ask every application team to apply it before predicting.  
  _Why not:_ Documentation depends on every caller remembering, which is how the errors happened.
- C. Retrain the model more often so that it learns to handle features that were not preprocessed.  
  _Why not:_ Retraining does not make raw and preprocessed inputs equivalent.
- D. Switch to a model type that does not need any feature engineering of any kind.  
  _Why not:_ The features are useful; the fix is to apply them consistently, not to drop them.

**Why:** Preprocessing defined in the TRANSFORM clause of CREATE MODEL is automatically applied when the model is used with ML.EVALUATE and ML.PREDICT, so training and prediction stay consistent.

Docs: [Perform feature engineering with the TRANSFORM clause](https://docs.cloud.google.com/bigquery/docs/bigqueryml-transform)

## gcp-pmle-042 · 1.1b · concept · easy
By default, how does BigQuery ML's automatic preprocessing treat a STRING feature column for a linear regression model?

- A. It drops the column, because linear models accept only numbers.  
  _Why not:_ String columns are encoded, not dropped.
- **B. It one-hot encodes the column, creating a feature for each unique value.**
- C. It standardizes the column to zero mean and unit variance.  
  _Why not:_ Standardization applies to numeric columns.
- D. It hashes the column into a single numeric value per row.  
  _Why not:_ Hashing to one value is not the default transformation.

**Why:** BigQuery ML one-hot encodes non-numeric, non-array columns such as STRING for most models. Numeric columns are standardized, and boosted tree and random forest models use label encoding instead.

Docs: [Automatic feature preprocessing](https://docs.cloud.google.com/bigquery/docs/auto-preprocessing)

## gcp-pmle-043 · 1.1b · scenario · medium
A boosted tree model in BigQuery ML uses 120 features. The team wants to see which features contributed most to building the trees, so it can drop weak ones. Which function fits?

- A. ML.PREDICT, comparing predictions with and without each feature.  
  _Why not:_ Running predictions repeatedly is a slow, manual substitute for a built-in function.
- B. ML.WEIGHTS, which returns a coefficient for every feature.  
  _Why not:_ ML.WEIGHTS is for models such as linear regression; it is not available for boosted trees.
- **C. ML.FEATURE_IMPORTANCE, which reports split-based importance scores.**
- D. ML.FORECAST, which ranks features by their effect on the horizon.  
  _Why not:_ ML.FORECAST is for time series forecasting.

**Why:** ML.FEATURE_IMPORTANCE reports how useful each feature was in building a boosted tree or random forest model, through importance weight, gain, and cover. It is supported only for those model types.

Docs: [The ML.FEATURE_IMPORTANCE function](https://docs.cloud.google.com/bigquery/docs/reference/standard-sql/bigqueryml-syntax-importance), [End-to-end user journeys for ML models](https://docs.cloud.google.com/bigquery/docs/e2e-journey)

## gcp-pmle-044 · 1.1b · scenario · hard
In a BigQuery ML model, a continuous "age" feature has a non-linear effect, and the combination of "region" and "product line" matters more than either alone. Which TRANSFORM preprocessing captures both?

- A. Standardize age and drop region and product line from the training data.  
  _Why not:_ Dropping the interacting features removes the signal that matters.
- B. Leave all three raw and rely on automatic preprocessing to find the interaction.  
  _Why not:_ Automatic preprocessing encodes columns but does not create crosses between them.
- C. Convert age to a string and concatenate it with the region name.  
  _Why not:_ Concatenating age as a string creates many sparse values and mixes unrelated features.
- **D. ML.QUANTILE_BUCKETIZE for age and ML.FEATURE_CROSS for region and product line.**

**Why:** ML.QUANTILE_BUCKETIZE turns a continuous feature into buckets, letting a linear model capture non-linear effects. ML.FEATURE_CROSS combines categorical features so their interaction becomes a feature. Both can run in the TRANSFORM clause.

Docs: [Perform feature engineering with the TRANSFORM clause](https://docs.cloud.google.com/bigquery/docs/bigqueryml-transform)

## gcp-pmle-045 · 1.1c · concept · easy
Which BigQuery ML function runs a trained classification or regression model over new rows to generate predictions?

- **A. ML.PREDICT**
- B. ML.EVALUATE  
  _Why not:_ ML.EVALUATE returns metrics such as accuracy, not predictions for new rows.
- C. ML.TRAINING_INFO  
  _Why not:_ ML.TRAINING_INFO describes training iterations.
- D. ML.FEATURE_INFO  
  _Why not:_ ML.FEATURE_INFO describes the input features.

**Why:** ML.PREDICT generates predictions from a trained model over input data. ML.EVALUATE computes evaluation metrics, and the INFO functions describe training runs and features.

Docs: [The ML.PREDICT function](https://docs.cloud.google.com/bigquery/docs/reference/standard-sql/bigqueryml-syntax-predict)

## gcp-pmle-046 · 1.1c · concept · hard
A team calls ML.FORECAST against an ARIMA_PLUS model many times a day with different HORIZON values, and query time is higher than expected. According to the documentation, where does the forecasting work actually happen?

- A. In each ML.FORECAST call, which retrains the model from scratch first.  
  _Why not:_ ML.FORECAST does not retrain the model.
- **B. In the CREATE MODEL statement; ML.FORECAST retrieves forecasts and computes intervals.**
- C. In a separate scheduled job that BigQuery runs automatically each night.  
  _Why not:_ No automatic nightly job produces the forecasts.
- D. In the ML.EVALUATE call, which must run before every forecast request.  
  _Why not:_ ML.EVALUATE is not required before forecasting.

**Why:** For ARIMA_PLUS, forecasting takes place when CREATE MODEL runs. ML.FORECAST retrieves the forecast values and computes prediction intervals, so the documentation advises setting HORIZON in CREATE MODEL to save query time.

Docs: [The ML.FORECAST function](https://docs.cloud.google.com/bigquery/docs/reference/standard-sql/bigqueryml-syntax-forecast)

## gcp-pmle-047 · 1.1c · scenario · medium
A loan-approval model in BigQuery ML denies an applicant, and a reviewer must explain which features drove that specific prediction. Which function fits?

- A. ML.GLOBAL_EXPLAIN, which summarizes each feature's influence over the dataset.  
  _Why not:_ Global explanations do not show why this one applicant was denied.
- B. ML.EVALUATE, which reports the model's overall accuracy and precision.  
  _Why not:_ Overall metrics do not explain individual decisions.
- **C. ML.EXPLAIN_PREDICT, which returns feature attributions for each predicted row.**
- D. ML.FEATURE_INFO, which lists the statistics of each training feature.  
  _Why not:_ Feature statistics describe inputs, not their effect on a prediction.

**Why:** Local explainability returns feature attributions for each explained example, through ML.EXPLAIN_PREDICT. Global explainability, through ML.GLOBAL_EXPLAIN, aggregates influence over the whole dataset.

Docs: [BigQuery Explainable AI overview](https://docs.cloud.google.com/bigquery/docs/xai-overview)

## gcp-pmle-048 · 1.1c · scenario · medium
An operations team has an hourly time series of payment volumes in BigQuery and wants SQL that flags hours whose volume is unusually high or low compared with the expected pattern. What should they use?

- A. A logistic regression model trained to predict whether each hour is a weekend.  
  _Why not:_ Predicting weekends does not identify unusual volumes.
- B. ML.PREDICT on a k-means model trained on the payment amounts of each customer.  
  _Why not:_ Per-customer clusters do not model the hourly time series pattern.
- C. AI.FORECAST alone, reading its forecast values as the list of anomalies.  
  _Why not:_ Forecast values alone do not flag which past points are anomalous.
- **D. ML.DETECT_ANOMALIES with an ARIMA_PLUS model trained on the time series.**

**Why:** ML.DETECT_ANOMALIES performs anomaly detection; for time series data it uses ARIMA_PLUS or ARIMA_PLUS_XREG models. AI.DETECT_ANOMALIES with TimesFM is an option if you do not want to manage a model.

Docs: [The ML.DETECT_ANOMALIES function](https://docs.cloud.google.com/bigquery/docs/reference/standard-sql/bigqueryml-syntax-detect-anomalies)

## gcp-pmle-049 · 1.1d · concept · easy
Which data types and objectives does AutoML on Gemini Enterprise Agent Platform support?

- **A. Image classification and object detection; tabular classification, regression, and forecasting.**
- B. Only tabular regression, because image models always need custom training code.  
  _Why not:_ AutoML supports more than tabular regression, including image objectives.
- C. Only text generation and chat, using foundation models from Model Garden.  
  _Why not:_ Text generation and chat are foundation-model capabilities, not AutoML objectives.
- D. Only audio transcription and video generation, for media workloads.  
  _Why not:_ These are not AutoML objectives.

**Why:** AutoML supports image data (classification and object detection) and tabular data (classification and regression, and forecasting).

Docs: [AutoML training overview](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/training/automl-training-overview)

## gcp-pmle-050 · 1.1d · scenario · easy
A factory wants a model that finds where scratches appear on product photos, returning a box around each scratch. The team has labeled images and little ML expertise. Which AutoML objective fits?

- A. Image classification, returning whether a photo has a scratch.  
  _Why not:_ Classification does not locate the scratches.
- **B. Image object detection, returning a label and bounding box per object.**
- C. Tabular regression, predicting how many scratches each product has.  
  _Why not:_ Counting from tabular features does not locate defects in images.
- D. Tabular forecasting, predicting scratches over the next month.  
  _Why not:_ Forecasting predicts future values, not locations in a photo.

**Why:** An AutoML object detection model returns annotations for objects found in an image, each with a label and bounding box location. Classification only says which categories apply to the whole image.

Docs: [AutoML training overview](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/training/automl-training-overview)

## gcp-pmle-051 · 1.1d · scenario · medium
Each night a team scores about 200,000 product images with its AutoML image model. Nobody needs results until the next morning, and the team wants to avoid running an endpoint all day. What should they use?

- A. Deploy the model to an online endpoint and send each image as a separate request.  
  _Why not:_ An always-on endpoint is for timely, synchronous requests and costs more for nightly work.
- B. Export the images to a spreadsheet and have analysts label them by hand.  
  _Why not:_ Manual labeling defeats the purpose of the model.
- **C. Request batch inferences directly from the model resource, without an endpoint.**
- D. Retrain the model every night so that its predictions are always fresh.  
  _Why not:_ Retraining nightly does not address how predictions are served.

**Why:** Batch inferences are asynchronous requests made directly from the model resource without deploying to an endpoint. They suit accumulated data that does not need an immediate response.

Docs: [AutoML training overview](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/training/automl-training-overview)

## gcp-pmle-052 · 1.1d · scenario · hard
A team trains tabular classification models on a multi-terabyte dataset with hundreds of columns. It wants AutoML quality but needs to limit the architecture search, choose training hardware, and reduce final model size through distillation. What fits?

- A. The standard AutoML API, which exposes the same controls in a single training call.  
  _Why not:_ The standard AutoML API does not expose per-step controls like these.
- B. BigQuery ML linear regression, which needs no architecture search at all.  
  _Why not:_ A linear model is not AutoML and cannot match its search.
- C. A notebook that trains one hand-built neural network on a sample of the data.  
  _Why not:_ Sampling and hand-building drop both scale and AutoML's search.
- **D. Tabular Workflow for End-to-End AutoML, which gives control over each pipeline step.**

**Why:** Tabular Workflow for End-to-End AutoML supports multi-terabyte datasets with up to 1,000 columns and gives controls for each step, including limiting architecture search, selecting hardware, and using distillation or a smaller ensemble.

Docs: [Tabular Workflow for End-to-End AutoML](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/tabular-data/tabular-workflows/e2e-automl)

## gcp-pmle-053 · 1.1e · scenario · medium
A SQL-focused team has thousands of labeled prompt and response pairs in BigQuery and wants a Gemini model tuned to its house style, without leaving BigQuery. What is the documented approach?

- **A. Create a remote model over a Gemini model and use supervised tuning in BigQuery ML, then evaluate it.**
- B. Export the pairs to a laptop and fine-tune an open model there with a Python script.  
  _Why not:_ Exporting to a laptop leaves the governed environment and adds infrastructure work.
- C. Paste all of the pairs into a single prompt as few-shot examples on every request.  
  _Why not:_ Thousands of examples in one prompt are costly and hit context limits.
- D. Train a BigQuery ML boosted tree model to predict each response from its prompt.  
  _Why not:_ Boosted trees predict labels; they do not generate text.

**Why:** BigQuery ML supports tuning by creating a remote model that references a hosted Gemini model and using supervised tuning, then evaluating the tuned model with ML.EVALUATE, all in SQL.

Docs: [Use tuning and evaluation to improve model performance](https://docs.cloud.google.com/bigquery/docs/tune-evaluate)

## gcp-pmle-054 · 1.1e · concept · medium
According to the BigQuery tuning tutorial, when is supervised tuning of a hosted Gemini model most helpful?

- A. When the model must read live data from a database at request time.  
  _Why not:_ Live data access is a tool or retrieval problem, not a tuning one.
- **B. When behavior is hard to define in a prompt, or prompts give inconsistent results.**
- C. When the team has no labeled examples and wants to start tuning without any data.  
  _Why not:_ Supervised tuning needs labeled examples.
- D. When the only goal is to reduce the storage cost of the team's BigQuery tables.  
  _Why not:_ Tuning does not affect table storage.

**Why:** Tuning helps when the expected behavior is difficult to define in a prompt or prompts don't consistently produce expected results. It can guide response style, teach new behaviors such as a persona, and update the model with new information.

Docs: [Use tuning and evaluation to improve model performance](https://docs.cloud.google.com/bigquery/docs/tune-evaluate)

## gcp-pmle-055 · 1.1e · scenario · hard
A team tuned a Gemini model through BigQuery and wants to decide whether to switch production to it. What evaluation approach does the BigQuery tutorial follow?

- A. Ship the tuned model and judge it from user complaints over the next month.  
  _Why not:_ Learning from complaints exposes users to a possibly worse model.
- B. Compare the training loss of the tuned model with its first training step.  
  _Why not:_ Training loss on training data does not show improvement on new data.
- **C. Evaluate both the baseline and the tuned model with ML.EVALUATE on held-out evaluation data.**
- D. Ask the tuned model to rate its own answers on the training examples.  
  _Why not:_ Self-rating on training data is circular and does not measure generalization.

**Why:** The tutorial creates a baseline model, evaluates it, creates the tuned model, and evaluates it the same way with ML.EVALUATE on separate evaluation data, so the comparison is like for like.

Docs: [Use tuning and evaluation to improve model performance](https://docs.cloud.google.com/bigquery/docs/tune-evaluate)

## gcp-pmle-056 · 1.2a · scenario · medium
A team is choosing between three models in Model Garden for summarizing support tickets. It wants evidence of quality on its own tickets before committing. What should it do first?

- A. Choose the model with the most downloads in Model Garden this month.  
  _Why not:_ Popularity does not show fitness for this task.
- B. Choose the largest model, on the assumption that it will be the most accurate.  
  _Why not:_ The largest model may cost more without being better for the task.
- C. Pick whichever model's name appears first in the Model Garden list.  
  _Why not:_ List order says nothing about quality.
- **D. Test the candidates on representative tickets and compare against criteria.**

**Why:** Model Garden lets you discover, test, tune, and deploy models, including sending test prompts from a model card. Comparing candidates on representative data against defined criteria gives evidence for the choice.

Docs: [Use models in Model Garden](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/model-garden/use-models)

## gcp-pmle-057 · 1.2a · scenario · easy
A team wants to fine-tune an open Gemma model from Model Garden with minimal setup, using a managed pipeline from the console. What does Model Garden offer from the model card?

- **A. An option to open a fine-tuning pipeline that runs in Agent Platform Pipelines.**
- B. Only a download link, after which tuning must be built from scratch.  
  _Why not:_ Model cards provide tuning pipelines and notebooks, not only downloads.
- C. A form that emails the training data to Google for manual tuning.  
  _Why not:_ Tuning is self-service, not an email process.
- D. Nothing; open models in Model Garden cannot be tuned at all.  
  _Why not:_ Supported open models can be tuned from Model Garden.

**Why:** From a supported model card, you can open a fine-tuning pipeline, which takes you to Agent Platform Pipelines to create a run. Many model cards also support tuning in a notebook.

Docs: [Use models in Model Garden](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/model-garden/use-models)

## gcp-pmle-058 · 1.2a · scenario · hard
A team deploys an open model from Model Garden and selects one specific Compute Engine reservation. That reservation is full at deployment time. What happens, and what alternative avoids failing?

- A. The deployment waits indefinitely until the reservation frees up enough capacity.  
  _Why not:_ Deployments do not wait indefinitely for capacity.
- **B. It errors; choosing automatic reservation use instead can fall back to the general pool.**
- C. The deployment silently moves to a different region that has free capacity.  
  _Why not:_ Deployments do not silently change region.
- D. The model is deployed on CPUs instead of the reserved accelerators.  
  _Why not:_ The machine type does not silently change to CPUs.

**Why:** When a specific reservation is selected and has no capacity, an error is thrown. With automatic reservation use, a matching reservation is selected, and if it has no capacity, the general Google Cloud resource pool is used.

Docs: [Use models in Model Garden](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/model-garden/use-models)

## gcp-pmle-059 · 1.2a · concept · medium
A team selects an open model in Model Garden and wants to call it through a serverless managed API, without provisioning GPUs or managing an endpoint. Which option fits?

- A. Self-deploy the model on dedicated GPUs in the team's project.  
  _Why not:_ Self-deployment means managing endpoints and hardware.
- B. Build a custom vLLM container for the model and deploy it on GKE.  
  _Why not:_ A custom container on GKE is the most hands-on option.
- **C. Use the model as a service (MaaS), served through a managed API.**
- D. Download the weights and run the model on Cloud Workstations.  
  _Why not:_ Workstations are developer environments, not managed serving.

**Why:** Model as a Service (MaaS) serves curated open models through serverless managed APIs, with Google handling provisioning and scaling.

Docs: [Open models overview](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/open-models/choose-serving-option)

## gcp-pmle-060 · 1.2b · scenario · easy
An insurer receives many types of forms and wants key-value pairs, checkboxes, and tables extracted from them, without defining a schema or training a model. Which Document AI processor fits?

- A. A custom extractor trained on labeled examples of each form type.  
  _Why not:_ A custom extractor is for fields you define in a schema, which is more work than needed here.
- B. The Vision API's text detection feature run on each page image.  
  _Why not:_ Text detection returns text, not structured key-value pairs and tables.
- C. The Translation API, followed by manual review of the output.  
  _Why not:_ Translation does not extract structure.
- **D. The Form Parser processor, which needs no schema or training.**

**Why:** Form Parser extracts key-value pairs, checkboxes, tables, and generic entities from documents in over 200 languages without a schema, and no training is needed.

Docs: [Form Parser](https://docs.cloud.google.com/document-ai/docs/form-parser), [Processor list](https://docs.cloud.google.com/document-ai/docs/processors-list)

## gcp-pmle-061 · 1.2b · scenario · medium
A legal team needs specific fields, such as renewal date, liability cap, and governing law, extracted from its own contract formats. Which Document AI approach fits?

- **A. A custom extractor with a schema of those fields, starting with the generative AI option.**
- B. Form Parser, which returns those legal fields by default for any contract.  
  _Why not:_ Form Parser returns generic entities and key-value pairs, not a defined legal schema.
- C. The Vision API's label detection on scanned contract pages.  
  _Why not:_ Label detection describes image content, not contract fields.
- D. The Translation API with a glossary of legal terms.  
  _Why not:_ Glossaries control translation, not extraction.

**Why:** A custom extractor identifies and extracts entities that you define in a schema and can be trained and evaluated with your data. Document AI recommends starting with the foundation-model (generative AI) option.

Docs: [Custom extractor mechanisms](https://docs.cloud.google.com/document-ai/docs/ce-mechanisms), [Processor list](https://docs.cloud.google.com/document-ai/docs/processors-list)

## gcp-pmle-062 · 1.2b · scenario · medium
A team uses the Vision API to read scanned pages of dense, partly handwritten notes, but results are poor with the feature it chose. Which Vision API feature is optimized for this content?

- A. TEXT_DETECTION, which is optimized for sparse text within a larger image.  
  _Why not:_ Text detection targets sparse text, which is why results are poor here.
- **B. DOCUMENT_TEXT_DETECTION, which is optimized for dense text and handwriting.**
- C. LABEL_DETECTION, which describes the main objects in the image.  
  _Why not:_ Labels describe objects, not the text.
- D. SAFE_SEARCH_DETECTION, which flags explicit content in the image.  
  _Why not:_ Safe search detects explicit content, not text.

**Why:** Document text detection is optimized for dense text in images and files and for handwriting. Text detection is optimized for sparse areas of text within a larger image.

Docs: [Features list](https://docs.cloud.google.com/vision/docs/features-list)

## gcp-pmle-063 · 1.2b · scenario · easy
A company translates product manuals into ten languages. Product names such as "Google Home" must never be translated, and some ambiguous terms need a fixed translation. What should it use?

- A. A post-processing script that replaces wrong words after translation.  
  _Why not:_ Find-and-replace after translation is brittle and can break grammar.
- B. A different translation model for each of the ten languages.  
  _Why not:_ Switching models does not enforce specific terms.
- **C. A glossary in Cloud Translation Advanced for consistent domain terms.**
- D. Manual translation for every manual that mentions a product.  
  _Why not:_ Manual translation gives up the automation.

**Why:** A glossary is a custom dictionary the Cloud Translation API uses to translate domain terms consistently, such as keeping product names unchanged or fixing the meaning of ambiguous words.

Docs: [Creating and using glossaries (Advanced)](https://docs.cloud.google.com/translate/docs/advanced/glossary)

## gcp-pmle-064 · 1.2c · concept · medium
For which situation does Google's documentation recommend supervised fine-tuning (SFT) of Gemini, rather than reinforcement learning fine-tuning?

- A. Tasks where the best strategy is unclear and only a reward signal is available.  
  _Why not:_ Unclear strategies with a reward signal fit reinforcement learning fine-tuning.
- B. Tasks with no examples at all, where the model must learn by trial and error.  
  _Why not:_ SFT needs labeled examples.
- C. Open-ended creative tasks where no single correct answer exists.  
  _Why not:_ Open-ended tasks without a single answer are harder to supervise with labels.
- **D. A well-defined task, such as classification or extraction, with labeled data.**

**Why:** Supervised fine-tuning is a good option for a well-defined task with labeled data, such as classification, summarization, or extractive question answering. Reinforcement learning fine-tuning is preferred where optimal strategies are not obvious through supervised learning.

Docs: [About supervised fine-tuning for Gemini models](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/tuning/supervised-tuning)

## gcp-pmle-065 · 1.2c · scenario · medium
A team has 40 labeled examples and needs a working baseline for a new Gemini extraction feature this week. Some engineers want to start by fine-tuning. What does the tuning guidance recommend?

- **A. Start with prompting to find the best prompt, then fine-tune later if needed.**
- B. Fine-tune immediately, because 40 examples are enough for any task.  
  _Why not:_ Forty examples are below the documented rough starting point for fine-tuning.
- C. Collect 100,000 examples before trying the model at all.  
  _Why not:_ Waiting for a huge dataset delays a baseline that prompting can provide now.
- D. Skip both and build a rules engine instead of using Gemini.  
  _Why not:_ Dropping Gemini ignores a quick path to a baseline.

**Why:** Prompting suits limited labeled data and rapid prototyping. The guidance is to start with prompting, then fine-tune if needed. Fine-tuning works best with a sizable labeled dataset, around 100 examples or more.

Docs: [Introduction to tuning](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/tuning)

## gcp-pmle-066 · 1.2c · scenario · hard
A team fine-tuned a thinking-capable Gemini model with supervised tuning for a narrow classification task. Responses are correct but slow and costly, because the model still spends a large thinking budget. What does the documentation advise?

- A. Raise the thinking budget further, so the tuned model is even more accurate.  
  _Why not:_ More thinking adds cost and latency without being needed for the tuned task.
- **B. Set the thinking budget or level low, because tuned tasks need little thinking.**
- C. Retrain with reinforcement learning fine-tuning to remove thinking entirely.  
  _Why not:_ Reinforcement tuning is for complex reasoning tasks, not for turning thinking off.
- D. Switch to batch inference, which turns off thinking automatically.  
  _Why not:_ Batch inference changes how requests are processed, not thinking settings.

**Why:** For thinking models, the documentation advises a low thinking setting for tuned tasks. During supervised fine-tuning, the model adapts to the training data and omits the thinking process, so it can perform tuned tasks with little or no thinking budget.

Docs: [About supervised fine-tuning for Gemini models](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/tuning/supervised-tuning)

## gcp-pmle-067 · 1.2c · scenario · easy
A marketing team has a product photo and wants a short promotional video that starts from that exact image. Which Agent Platform capability fits?

- A. Document AI, using the photo as a scanned page.  
  _Why not:_ Document AI extracts data from documents.
- B. The Translation API, with a glossary of product names.  
  _Why not:_ Translation works on text.
- **C. Video generation with Veo, using the first frame image to video.**
- D. AutoML object detection, trained on the product photo.  
  _Why not:_ Object detection finds objects; it does not generate video.

**Why:** Video generation on Agent Platform, with Veo or Gemini Omni models, supports text to video and first-frame image to video, among other capabilities.

Docs: [Generate videos with Agent Platform](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/video/overview)

## gcp-pmle-068 · 1.2d · scenario · medium
A company must summarize three million archived support tickets with Gemini. Results are needed within a day, and cost is the priority. Which consumption option fits?

- A. Standard PayGo online requests, sent as fast as quotas allow.  
  _Why not:_ Online requests pay the standard rate and hit real-time limits.
- B. Priority PayGo, to get the most reliable processing for each request.  
  _Why not:_ Priority processing costs more and targets latency-sensitive traffic.
- C. Provisioned Throughput sized for the whole archive.  
  _Why not:_ Provisioned Throughput is a commitment for steady online traffic and doesn't support batch calls.
- **D. Batch inference, which is discounted and processes requests asynchronously.**

**Why:** Batch inference is offered at a discounted rate compared with real-time inference, with high rate limits and up to 24-hour turnaround. It is the most cost-effective option for high-volume, non-urgent work.

Docs: [Batch inference with Gemini](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/capabilities/batch-inference), [Consumption options](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/deploy/consumption-options)

## gcp-pmle-069 · 1.2d · scenario · hard
A customer-facing Gemini app has a steady weekday baseline with occasional sharp spikes. It needs reliable capacity for the baseline without paying for peak capacity all the time. What does the consumption guidance recommend?

- **A. Cover the baseline with Provisioned Throughput and let spillover go to PayGo.**
- B. Buy Provisioned Throughput sized for the highest spike seen last year.  
  _Why not:_ Sizing for peak leaves capacity idle and raises cost.
- C. Use only Flex PayGo, because it has the lowest per-token price.  
  _Why not:_ Flex trades reliability and latency for price, which does not suit a customer-facing app.
- D. Send all traffic through batch inference to smooth out the spikes.  
  _Why not:_ Batch has long turnaround and cannot serve interactive users.

**Why:** The guidance is to cover baseline traffic with Provisioned Throughput for reliability and utilization, and let spillover above it go to Standard PayGo, or to Priority PayGo for more reliable performance at a premium.

Docs: [Consumption options](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/deploy/consumption-options)

## gcp-pmle-070 · 1.2d · scenario · medium
Every request to a Gemini assistant includes the same long policy document before the user's question. Costs and latency are higher than the team wants. Which feature targets this?

- A. Batch inference for every question users ask the assistant.  
  _Why not:_ Batch is asynchronous and unsuitable for interactive questions.
- **B. Context caching for the repeated policy document.**
- C. A larger model that reads long documents faster than others.  
  _Why not:_ A larger model usually costs more per token.
- D. Removing the policy document and answering from memory.  
  _Why not:_ Removing the document removes the grounding the answers need.

**Why:** Context caching reduces the cost and latency of requests that contain repeated content. Implicit caching is on by default, and explicit caching lets you declare the content to cache.

Docs: [Context caching overview](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/context-cache/context-cache-overview)
