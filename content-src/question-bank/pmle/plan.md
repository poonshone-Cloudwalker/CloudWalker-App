# PMLE plan: 36 → 300 (source: official exam guide PDF "as of June 1, 2026", downloaded 2026-11-29)

Weights in the guide: ~13 / ~16 / ~21 / ~20 / ~18 / ~13. They add to 101, so they are normalized to 100.
Targets: 39 / 48 / 62 / 59 / 53 / 39 = 300 (unchanged from the Step 1 gap table).
Split rule: each domain's target divided across its guide bullets as evenly as possible; existing questions counted at subsection level.

| Obj | Guide objective (bullet) | New |
|---|---|---:|
| **1.1** | *BigQuery ML or AutoML: now 3 → 22* | **+19** |
| 1.1a | Build models in BigQuery ML or AutoML (classification, regression, forecasting, clustering) for the business problem | 4 |
| 1.1b | Feature engineering or selection in BigQuery ML | 4 |
| 1.1c | Generating predictions with BigQuery ML | 4 |
| 1.1d | Training models with Agent Platform AutoML | 4 |
| 1.1e | Fine-tuning Gemini models using BigQuery | 3 |
| **1.2** | *AI APIs and foundational models: now 2 → 17* | **+15** |
| 1.2a | Evaluate and select a model from Model Garden | 4 |
| 1.2b | Industry-specific APIs (Document AI, Vision, Translate) | 4 |
| 1.2c | Building solutions and tuning models for use cases (Gemini, Imagen, Veo, MaaS) | 4 |
| 1.2d | Optimizing Gemini apps for cost, latency, availability | 3 |
| **2.1** | *Exploring and preprocessing data: now 4 → 19* | **+15** |
| 2.1a | Organizing and exploring data types (tabular, text, images) | 4 |
| 2.1b | Choosing the preprocessing tool by scale (BigQuery SQL, Dataflow, Spark, in-memory Python) | 4 |
| 2.1c | Features in Agent Platform Feature Store | 4 |
| 2.1d | Data privacy and PII handling | 3 |
| **2.2** | *Notebooks: now 1 → 14* | **+13** |
| 2.2a | Collaboration and security best practices for notebooks | 5 |
| 2.2b | Developing models in Workbench or Colab Enterprise (PyTorch, sklearn, JAX) | 4 |
| 2.2c | Using Model Garden models for prototypes in notebooks | 4 |
| **2.3** | *Experiments: now 2 → 15* | **+13** |
| 2.3a | Choosing the environment (Experiments, Pipelines, Kubeflow) by framework | 5 |
| 2.3b | Evaluating predictive and genAI solutions (metrics, LLM-as-a-judge) | 4 |
| 2.3c | Tracking artifacts, versions, lineage (Experiments, ML Metadata) | 4 |
| **3.1** | *Choosing model, product, deployment, interpretability: now 2 → 21* | **+19** |
| 3.1a | Model type (ARIMA, DNN, LLM) | 5 |
| 3.1b | Product (AutoML, BigQuery ML, Pipelines) | 5 |
| 3.1c | Deployment strategy | 5 |
| 3.1d | Techniques given interpretability requirements | 4 |
| **3.2** | *Training models: now 3 → 31* | **+28** |
| 3.2a | Organizing training data on Cloud Storage and BigQuery | 5 |
| 3.2b | Ingesting structured and unstructured data into training pipelines | 5 |
| 3.2c | Training with different SDKs (custom training, Kubeflow on GKE, AutoML, Tabular Workflows) | 5 |
| 3.2d | Troubleshooting training failures | 5 |
| 3.2e | Hyperparameter tuning | 4 |
| 3.2f | Fine-tuning foundational models, and when to tune | 4 |
| **3.3** | *Training hardware: now 2 → 10* | **+8** |
| 3.3a | CPU, GPU, TPU options | 4 |
| 3.3b | Distributed training: data and model parallelism | 4 |
| **4.1** | *Serving models: now 4 → 30* | **+26** |
| 4.1a | Batch and online inference services (Agent Platform, Model Garden, Cloud Run, GKE) | 6 |
| 4.1b | Prebuilt and custom containers for PyTorch, XGBoost | 5 |
| 4.1c | Model Registry versions | 5 |
| 4.1d | Rollouts: A/B and canary | 5 |
| 4.1e | Inference pre- and post-processing | 5 |
| **4.2** | *Scaling online serving: now 2 → 29* | **+27** |
| 4.2a | Serving features with Feature Store | 6 |
| 4.2b | Public and private endpoints | 6 |
| 4.2c | Serving hardware (CPU, GPU, TPU, edge) | 5 |
| 4.2d | Scaling the serving backend by throughput | 5 |
| 4.2e | Tuning models for training and serving in production | 5 |
| **5.1** | *End-to-end pipelines: now 3 → 32* | **+29** |
| 5.1a | Validating data and models | 10 |
| 5.1b | Orchestrating with Pipelines, Managed Airflow, Ray on Agent Platform | 10 |
| 5.1c | Consistent preprocessing between training and serving | 9 |
| **5.2** | *Automating retraining: now 2 → 21* | **+19** |
| 5.2a | Retraining policy | 10 |
| 5.2b | CI/CD/CT pipelines (Cloud Build) | 9 |
| **6.1** | *Risks: now 3 → 20* | **+17** |
| 6.1a | Securing AI systems (exfiltration, malicious prompts, sensitive data; Regex, safety filters, Model Armor) | 6 |
| 6.1b | Responsible AI, bias monitoring | 6 |
| 6.1c | Model explainability | 5 |
| **6.2** | *Monitoring and troubleshooting: now 3 → 19* | **+16** |
| 6.2a | Model Monitoring and continuous evaluation metrics | 6 |
| 6.2b | Skew, data drift, concept drift, feature attribution drift | 5 |
| 6.2c | Monitoring, testing, evaluating genAI solutions | 5 |
| | **Total new** | **264** |

Domain check: D1 39, D2 48, D3 62, D4 59, D5 53, D6 39 = 300.

Mix for the 264 new (sets the full exam at about 25/75 and 25/50/25, after the 36 existing):
~72 concept / 192 scenario; ~73 easy / 128 medium / 63 hard.
Answer positions: existing 9 each → 66 each new → 75 each at 300.
Ids gcp-pmle-037 … gcp-pmle-300. Batches by domain: 34, 41, 55, 53, 48, 33.
Pack: content-packs/gcp-pmle-practice-2.json, packId gcp-pmle-practice-2.
