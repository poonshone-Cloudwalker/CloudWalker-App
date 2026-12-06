# PMLE batch 6 (Domain 6, gcp-pmle-268..300)

All drafts (`origin: generated-practice`, `reviewStatus: draft`). Bold = correct answer.

## gcp-pmle-268 · 6.1a · scenario · medium
A support chatbot built on a foundation model receives prompts that try to override its instructions, and some users paste customer card numbers into it. Which service screens both prompts and responses for these risks?

- A. Cloud Armor, configured with a web application firewall rule set.  
  _Why not:_ Cloud Armor protects web traffic at the load balancer; it doesn't inspect LLM prompts.
- **B. Model Armor, with prompt injection and sensitive data filters.**
- C. Cloud CDN, caching approved responses so prompts are not processed.  
  _Why not:_ Caching does not screen prompt content.
- D. Cloud NAT, so the chatbot reaches the model through fixed IP addresses.  
  _Why not:_ NAT controls egress addresses, not content.

**Why:** Model Armor inspects prompts before they reach the model and responses before they reach the user. It detects prompt injection and jailbreak attempts and can redact sensitive data, such as PII, using Sensitive Data Protection.

Docs: [Model Armor overview](https://docs.cloud.google.com/model-armor/overview)

## gcp-pmle-269 · 6.1a · concept · easy
What are Model Armor templates used for?

- **A. Defining the filters and confidence thresholds used to screen prompts and responses.**
- B. Defining the machine types used to serve a model on an endpoint.  
  _Why not:_ Machine types are part of deployment, not Model Armor.
- C. Defining the training container and hyperparameters for a tuning job.  
  _Why not:_ Training configuration is unrelated to Model Armor.
- D. Defining the budget alerts for a project's generative AI spending.  
  _Why not:_ Budget alerts are set in Cloud Billing.

**Why:** Model Armor templates configure how prompts and responses are screened: sets of customized filters and thresholds for different safety and security confidence levels.

Docs: [Model Armor overview](https://docs.cloud.google.com/model-armor/overview)

## gcp-pmle-270 · 6.1a · scenario · hard
A bank fears that a compromised credential could be used from the internet to copy training data and models out of its Agent Platform project. IAM is already in place. Which additional control limits this exfiltration risk?

- A. Grant the Owner role to fewer people and rotate passwords monthly.  
  _Why not:_ Fewer owners helps, but a stolen credential can still call public APIs.
- B. Enable Cloud CDN in front of every prediction endpoint in the project.  
  _Why not:_ A CDN does not restrict API access.
- **C. Place the project in a VPC Service Controls perimeter that protects Agent Platform.**
- D. Move all training data into a public bucket with a randomized name.  
  _Why not:_ A public bucket increases exposure.

**Why:** IAM alone leaves the public APIs reachable from the internet. Adding Agent Platform to a VPC Service Controls perimeter blocks public access, so callers outside the perimeter are denied unless allowlisted.

Docs: [VPC Service Controls with Gemini Enterprise Agent Platform](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/general/vpc-service-controls)

## gcp-pmle-271 · 6.1a · scenario · medium
A compliance team requires that it can control, rotate, and revoke the encryption keys protecting the data in its Agent Platform training jobs and datasets. What should it configure?

- A. Nothing; Google-managed default encryption meets this requirement.  
  _Why not:_ Default encryption does not give the customer key control.
- B. Client-side encryption of every file, decrypted inside the model code.  
  _Why not:_ Custom encryption breaks managed training and adds risk.
- C. A signed URL policy on every Cloud Storage object used in training.  
  _Why not:_ Signed URLs control access, not encryption keys.
- **D. Customer-managed encryption keys in Cloud KMS for the Agent Platform resources.**

**Why:** Agent Platform encrypts content at rest by default with Google-managed keys. To control the keys yourself, you use customer-managed encryption keys (CMEK) in Cloud KMS with CMEK-integrated services such as Agent Platform.

Docs: [CMEK](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/general/cmek)

## gcp-pmle-272 · 6.1a · scenario · easy
Chat transcripts used to tune a model contain names and phone numbers that must not reach the training set. What should the team do before tuning?

- A. Keep the data but limit the number of tuning epochs.  
  _Why not:_ Fewer epochs does not remove sensitive data.
- **B. De-identify the transcripts with Sensitive Data Protection.**
- C. Encrypt the transcripts and tune on the encrypted text.  
  _Why not:_ A model cannot learn from encrypted text.
- D. Tune on the raw data and filter the model's outputs later.  
  _Why not:_ The model could still memorize and reveal the data.

**Why:** Sensitive Data Protection can de-identify sensitive data in text, masking, deleting, or otherwise obscuring values such as names and phone numbers before the data is used.

Docs: [De-identifying sensitive data](https://docs.cloud.google.com/sensitive-data-protection/docs/deidentify-sensitive-data)

## gcp-pmle-273 · 6.1a · concept · hard
Under Google's abuse monitoring for generative AI services, what happens to prompts logged after automated classifiers flag suspicious activity?

- **A. They are stored for up to 90 days for policy review and not used to train models.**
- B. They are kept indefinitely and used to improve Google's foundation models.  
  _Why not:_ They are not used for training and are not kept indefinitely.
- C. They are encrypted with the customer's CMEK key and sent back to the customer.  
  _Why not:_ The documentation states these logs are not encrypted with CMEK.
- D. They are deleted at once without any review by Google staff.  
  _Why not:_ Authorized employees may review flagged prompts.

**Why:** Flagged prompts may be logged solely to examine policy violations, stored securely for up to 90 days in the customer's selected region, and not used to train or fine-tune models. These logs are not encrypted with CMEK.

Docs: [Abuse monitoring](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/abuse-monitoring)

## gcp-pmle-274 · 6.1b · scenario · medium
A content model is used worldwide, but users writing in less common English dialects report noticeably worse answers. Which limitation of generative models does this reflect?

- A. The model's maximum output token limit being exceeded.  
  _Why not:_ Token limits are not tied to dialect.
- B. A billing quota that throttles some regions more than others.  
  _Why not:_ Quotas do not lower answer quality.
- **C. Inconsistent quality for groups underrepresented in the training data.**
- D. A network latency problem affecting some users' requests.  
  _Why not:_ Latency does not change answer quality.

**Why:** The Responsible AI page notes that generative models can provide inconsistent service quality to different users; performance can be worse for dialects or language varieties underrepresented in training data.

Docs: [Responsible AI](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/responsible-ai)

## gcp-pmle-275 · 6.1b · concept · easy
What is bias amplification in a generative AI model?

- A. The model producing longer responses for some prompts.  
  _Why not:_ Response length is not bias.
- B. The model's latency increasing as traffic grows.  
  _Why not:_ Latency is a performance issue.
- C. The model learning faster when given more data.  
  _Why not:_ Learning speed is not bias.
- **D. The model reinforcing biases present in its training data.**

**Why:** Bias amplification means generative models can inadvertently amplify existing biases in their training data, producing outputs that reinforce societal prejudices and unequal treatment.

Docs: [Responsible AI](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/responsible-ai)

## gcp-pmle-276 · 6.1b · scenario · hard
A credit model's overall false-negative rate is acceptable, but sliced evaluation shows it is twice as high for applicants over 60. The model doesn't use age as a feature. What is the most responsible next step?

- **A. Investigate proxies and data imbalance, then mitigate and recheck slices.**
- B. Ship the model as it is, since age is not one of its input features.  
  _Why not:_ Bias can arise through proxy features even without age.
- C. Add age as a feature so that the model can correct for it directly.  
  _Why not:_ Adding age may increase discrimination and is not a fix by itself.
- D. Report only the overall metric, which already meets the agreed target.  
  _Why not:_ Hiding slice results ignores the harm.

**Why:** Removing a sensitive attribute does not remove bias; other features can act as proxies, and imbalanced data can cause unequal errors. The team should find the cause, mitigate it, and re-check the affected slices.

Docs: [Model evaluation components](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/pipelines/model-evaluation-component)

## gcp-pmle-277 · 6.1b · scenario · medium
A team plans to use a general foundation model to draft eligibility decisions for social benefits, which materially affect people's lives. What does Google's Responsible AI guidance recommend?

- A. Use the model unchanged, because general models already know the rules.  
  _Why not:_ General models can lack the needed depth.
- **B. Tune on domain data and keep meaningful human supervision of decisions.**
- C. Remove all logging so that applicants' privacy is fully protected.  
  _Why not:_ Removing logs prevents audits and does not address accuracy.
- D. Raise the temperature so that answers are more varied and fair.  
  _Why not:_ Temperature changes randomness, not fairness.

**Why:** The guidance says models can lack specialized domain expertise; for complex use cases, they should be tuned on domain-specific data, with meaningful human supervision where outputs could materially affect individual rights.

Docs: [Responsible AI](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/responsible-ai)

## gcp-pmle-278 · 6.1b · scenario · easy
A policy assistant sometimes states rules that don't exist in the company handbook. Which Responsible AI practice most directly reduces this?

- A. Lowering the safety filter thresholds for harassment.  
  _Why not:_ Safety filters do not stop factual errors.
- B. Running the model in a region closer to its users.  
  _Why not:_ Region affects latency, not accuracy.
- **C. Grounding the model's answers in the company's own handbook data.**
- D. Increasing the maximum output token limit for responses.  
  _Why not:_ Longer outputs do not improve factuality.

**Why:** Hallucinations are a known limitation; generative models need context grounded in real information and your specific data to reduce inaccurate or nonsensical outputs.

Docs: [Responsible AI](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/responsible-ai)

## gcp-pmle-279 · 6.1b · concept · medium
According to Google's Responsible AI documentation, what happens to safety classification when a request's input or output exceeds the model's token limit?

- A. The request is automatically split, and every part is classified.  
  _Why not:_ No automatic splitting is described.
- B. The strictest safety thresholds are applied to compensate.  
  _Why not:_ No stricter fallback is described.
- C. The model refuses the request and returns no content at all.  
  _Why not:_ The documented effect is that classifiers are not applied.
- **D. The safety classifiers are not applied to that content.**

**Why:** The Responsible AI page states that if the input or output exceeds the token limit, the safety classifiers are not applied, which could lead to poor model performance.

Docs: [Responsible AI](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/responsible-ai)

## gcp-pmle-280 · 6.1c · concept · easy
What is the difference between local and global explainability?

- **A. Local explains each prediction; global shows each feature's overall influence.**
- B. Local runs on a laptop; global runs in the cloud across regions.  
  _Why not:_ It isn't about where the computation runs.
- C. Local is for images only; global is for tabular models only.  
  _Why not:_ Both apply beyond a single data type.
- D. Local explains training loss; global explains serving latency.  
  _Why not:_ Neither explains loss or latency.

**Why:** Local explainability returns feature attributions for each explained example; global explainability returns each feature's overall influence on the model.

Docs: [BigQuery Explainable AI overview](https://docs.cloud.google.com/bigquery/docs/xai-overview)

## gcp-pmle-281 · 6.1c · scenario · medium
Before launch, a product owner wants to confirm that an AutoML tabular model relies mostly on sensible features rather than on an ID column. What should the team examine?

- A. The endpoint's request latency chart over the last week.  
  _Why not:_ Latency does not show feature use.
- **B. The model's global feature importance from its evaluation.**
- C. The training job's machine type and accelerator count.  
  _Why not:_ Hardware does not show feature use.
- D. The size of the model artifact stored in the registry.  
  _Why not:_ Artifact size says nothing about features.

**Why:** Global feature importance shows how much each feature affected the model overall, which reveals whether the model leans on a meaningless feature such as an ID.

Docs: [Feature attributions for classification and regression](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/tabular-data/classification-explanations)

## gcp-pmle-282 · 6.1c · scenario · hard
Global feature importance shows that a hospital readmission model relies overwhelmingly on a "discharge_followup_scheduled" flag that is set after the readmission decision. What does this suggest?

- A. The model is well calibrated and ready for production.  
  _Why not:_ Leakage makes offline metrics misleading.
- B. The model needs more layers to use the other features.  
  _Why not:_ Depth does not fix leaked features.
- C. The serving endpoint needs more replicas for the load.  
  _Why not:_ Replica counts don't relate to feature importance.
- **D. Possible target leakage that inflates offline accuracy.**

**Why:** A feature recorded after the outcome can leak the label. Explainability tools surface such over-reliance, a signal that offline metrics are inflated and the feature must be removed.

Docs: [Feature attributions for classification and regression](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/tabular-data/classification-explanations)

## gcp-pmle-283 · 6.1c · scenario · medium
A forecasting team reviews local feature attributions and finds them hard to interpret because they compare against an all-zeros input that never occurs. What should the team change?

- A. Disable explanations and rely only on accuracy.  
  _Why not:_ Dropping explanations loses insight.
- B. Use a smaller model so attributions are faster.  
  _Why not:_ Model size doesn't make attributions meaningful.
- **C. Choose a meaningful baseline that makes sense for the model.**
- D. Retrain the model on fewer features to simplify it.  
  _Why not:_ Fewer features doesn't fix the reference point.

**Why:** Local attributions measure the effect of each feature relative to a baseline. The documentation advises choosing a meaningful baseline that makes sense for your model.

Docs: [Feature attributions for classification and regression](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/tabular-data/classification-explanations)

## gcp-pmle-284 · 6.1c · concept · medium
In feature-based explanations, what property do the attribution scores for one prediction have?

- A. They are always positive and sum to exactly one.  
  _Why not:_ They can be negative and need not sum to one.
- **B. They are signed and add up to the model's inference score.**
- C. They are the same for every prediction the model makes.  
  _Why not:_ Local attributions differ per instance.
- D. They are computed only for the single most important feature.  
  _Why not:_ Every feature receives an attribution.

**Why:** Attribution scores are proportional to each feature's contribution, are typically signed to show whether a feature pushes the inference up or down, and across all features add up to the model's inference score.

Docs: [Introduction to Model Monitoring](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/model-monitoring/overview)

## gcp-pmle-285 · 6.2a · scenario · medium
A team needs production-level support to monitor a model already deployed on an Agent Platform endpoint. Which Model Monitoring offering does the documentation recommend?

- A. Model Monitoring v2, because it is configured on endpoints.  
  _Why not:_ v2 is tied to model versions and is in Preview.
- B. Neither; endpoints cannot be monitored by Model Monitoring.  
  _Why not:_ Endpoints can be monitored.
- C. Cloud Trace, which replaces Model Monitoring for endpoints.  
  _Why not:_ Cloud Trace measures latency, not data drift.
- **D. Model Monitoring v1, which is generally available on endpoints.**

**Why:** Model Monitoring v1 is generally available and configured on endpoints. The documentation recommends it when you need production-level support for an endpoint-deployed model; v2 is in Preview and associates monitoring with a model version.

Docs: [Introduction to Model Monitoring](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/model-monitoring/overview)

## gcp-pmle-286 · 6.2a · scenario · easy
A team configured skew detection for an endpoint model. How will it learn that a feature's distribution exceeded the threshold it set?

- **A. Model Monitoring emails an alert and can notify Cloud Monitoring channels.**
- B. The endpoint stops serving traffic until someone reviews the feature.  
  _Why not:_ Monitoring does not stop serving.
- C. The model is automatically retrained and redeployed straight away.  
  _Why not:_ Retraining is a separate pipeline decision.
- D. Nothing is sent, so the team must check the console every day.  
  _Why not:_ Alerts are sent automatically.

**Why:** When skew or drift for a feature exceeds the alerting threshold, Model Monitoring sends an email alert; you can also add Cloud Monitoring notification channels.

Docs: [Introduction to Model Monitoring](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/model-monitoring/overview), [Monitor feature skew and drift](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/model-monitoring/using-model-monitoring)

## gcp-pmle-287 · 6.2a · scenario · hard
A high-traffic endpoint handles millions of requests per day, and monitoring costs are rising because every request is logged and analyzed. Which setting reduces cost while keeping a representative view?

- **A. Lower the prediction sampling rate so only a fraction of requests is analyzed.**
- B. Monitor only the single most important feature of the model to save cost.  
  _Why not:_ Monitoring one feature misses problems in others.
- C. Turn off request logging entirely and rely on customer complaints instead.  
  _Why not:_ Without logging there is nothing to analyze.
- D. Raise every alert threshold so that far fewer alert emails are sent.  
  _Why not:_ Thresholds change alerts, not the volume analyzed.

**Why:** Model Monitoring takes a sampling rate: the fraction of incoming prediction requests logged to BigQuery and analyzed. A lower rate cuts cost while still sampling the traffic.

Docs: [Monitor feature skew and drift](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/model-monitoring/using-model-monitoring)

## gcp-pmle-288 · 6.2a · scenario · medium
A model scores customers weekly with batch inference jobs and has no endpoint. The team still wants a skew analysis of each batch's inputs. What can it do?

- A. Deploy the model to an endpoint only so it can be monitored.  
  _Why not:_ An endpoint is not required.
- **B. Include Model Monitoring analysis in the batch inference job request.**
- C. Export the results to a spreadsheet and compare them by hand.  
  _Why not:_ Manual comparison is slow and unreliable.
- D. Skip monitoring, since batch jobs cannot drift or skew.  
  _Why not:_ Batch inputs can skew just like online inputs.

**Why:** Batch inference job requests can include a one-time Model Monitoring analysis, so batch-scored models can be checked without an endpoint.

Docs: [Gemini Enterprise Agent Platform Model Monitoring for batch inferences](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/model-monitoring/model-monitoring-batch-predictions)

## gcp-pmle-289 · 6.2a · concept · hard
Which distance measures does Model Monitoring v1 use to score skew and drift for categorical and numerical features?

- **A. L-infinity distance for categorical and Jensen-Shannon divergence for numerical.**
- B. Euclidean distance for categorical and cosine similarity for numerical.  
  _Why not:_ These are not the documented measures.
- C. Accuracy for categorical and mean squared error for numerical.  
  _Why not:_ These are model quality metrics, not distribution distances.
- D. BLEU for categorical and ROUGE for numerical features.  
  _Why not:_ These are text-generation metrics.

**Why:** Model Monitoring v1 uses TensorFlow Data Validation to compute distributions, then uses L-infinity distance for categorical features and Jensen-Shannon divergence for numerical features.

Docs: [Introduction to Model Monitoring](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/model-monitoring/overview)

## gcp-pmle-290 · 6.2a · scenario · medium
A team serves a model on its own infrastructure outside Google Cloud but wants Model Monitoring v2. What must it do first?

- A. Move serving to an Agent Platform endpoint, which v2 requires.  
  _Why not:_ v2 supports models served elsewhere.
- B. Retrain the model inside Agent Platform before monitoring.  
  _Why not:_ Retraining is not required.
- **C. Register the model in Model Registry, without uploading the artifact.**
- D. Export all predictions to Cloud Storage as image files.  
  _Why not:_ Image exports are not part of setup.

**Why:** Model Monitoring v2 requires the model to be registered in Model Registry; for models served outside Agent Platform, you don't need to upload the artifact. You then create a model monitor for the model version.

Docs: [Introduction to Model Monitoring](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/model-monitoring/overview)

## gcp-pmle-291 · 6.2b · concept · easy
In Model Monitoring v1, what baseline is used for skew detection, compared with drift detection?

- A. Both use the most recent hour of production data as their baseline.  
  _Why not:_ The baselines differ between skew and drift.
- B. Skew uses the test set; drift uses the validation set.  
  _Why not:_ Test and validation sets are not the documented baselines.
- C. Skew uses random data; drift uses the model's own predictions.  
  _Why not:_ Neither uses random data.
- **D. Skew uses the training data; drift uses past production data.**

**Why:** For skew detection, the baseline is the feature's distribution in the training data; for drift detection, it's the distribution seen in production in the past.

Docs: [Introduction to Model Monitoring](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/model-monitoring/overview)

## gcp-pmle-292 · 6.2b · scenario · medium
A team inherited a deployed model, but the original training data is no longer available. Which kind of Model Monitoring detection can it still enable?

- A. Skew detection only, using the production data as training data.  
  _Why not:_ Skew detection needs the original training data.
- **B. Drift detection, comparing production inputs against earlier production data.**
- C. Neither, because all monitoring requires the training data.  
  _Why not:_ Drift detection works without training data.
- D. Only latency monitoring, which uses no feature data.  
  _Why not:_ Feature drift can still be monitored.

**Why:** Skew detection needs the training data as a baseline. When it isn't available, drift detection monitors production inputs for changes over time.

Docs: [Introduction to Model Monitoring](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/model-monitoring/overview)

## gcp-pmle-293 · 6.2b · scenario · hard
Input distributions for a fraud model look stable, yet the attribution score of "merchant_category", once its most important feature, has dropped sharply. What does Model Monitoring treat this as?

- A. Nothing to worry about, since the input distributions are stable.  
  _Why not:_ Attribution changes can matter even with stable inputs.
- B. A billing anomaly that Cloud Billing should investigate.  
  _Why not:_ This isn't a billing issue.
- **C. A feature attribution change that often signals a risk to accuracy.**
- D. Evidence that the model has become more accurate than before.  
  _Why not:_ A drop in key feature importance doesn't indicate better accuracy.

**Why:** Feature attribution monitoring tracks changes in a feature's contribution to inferences. A drop in a key feature's attribution often signals that the feature changed in a way that can affect accuracy.

Docs: [Introduction to Model Monitoring](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/model-monitoring/overview)

## gcp-pmle-294 · 6.2b · scenario · hard
A demand model's input features and their distributions are unchanged, but after a competitor's launch the same inputs now lead to different sales. Which problem is this, and what helps most?

- **A. Concept drift; evaluate against fresh labels and retrain on recent data.**
- B. Training-serving skew; fix the serving preprocessing code.  
  _Why not:_ There is no mismatch in preprocessing.
- C. A schema skew; stop the pipeline and add the missing columns.  
  _Why not:_ The schema hasn't changed.
- D. Feature drift; tighten the input drift alert thresholds.  
  _Why not:_ Input distributions are stable, so drift alerts won't fire.

**Why:** When the relationship between inputs and the target changes while inputs look the same, this is concept drift. Input monitoring won't show it; evaluating against new labels and retraining on recent data addresses it.

Docs: [MLOps: Continuous delivery and automation pipelines in machine learning](https://docs.cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning)

## gcp-pmle-295 · 6.2b · concept · medium
Besides input feature drift, which other monitoring objective does Model Monitoring v2 offer for tracking changes over time?

- A. Endpoint CPU utilization drift.  
  _Why not:_ CPU use is an infrastructure metric.
- B. Container image size drift.  
  _Why not:_ Image size isn't a monitoring objective.
- C. Training job duration drift.  
  _Why not:_ Job duration isn't a monitoring objective.
- **D. Output inference data drift.**

**Why:** Model Monitoring v2 objectives include input feature drift, output inference drift, which compares the distribution of the model's inferences with a baseline, and feature attribution.

Docs: [Introduction to Model Monitoring](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/model-monitoring/overview)

## gcp-pmle-296 · 6.2c · concept · easy
What are adaptive rubrics in the Gen AI evaluation service?

- **A. Tailored pass or fail tests generated for each individual prompt.**
- B. Fixed scoring criteria applied the same way to every prompt.  
  _Why not:_ That describes static rubrics.
- C. Deterministic metrics such as BLEU that need a ground truth.  
  _Why not:_ That describes computation-based metrics.
- D. Thresholds that block harmful content in model responses.  
  _Why not:_ That describes safety filters.

**Why:** Adaptive rubrics are a set of tailored pass or fail tests generated for each individual prompt, similar to unit tests. Static rubrics apply fixed criteria; computation-based metrics such as ROUGE or BLEU need ground truth.

Docs: [Gen AI evaluation service overview](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/evaluation-overview)

## gcp-pmle-297 · 6.2c · scenario · medium
A summarization team has a reference summary for every test document and wants a deterministic score that measures overlap with those references. What should it use?

- A. Adaptive rubrics generated by a judge model.  
  _Why not:_ Rubric-based evaluation uses an LLM judge, not deterministic overlap.
- B. Safety ratings from the content filters.  
  _Why not:_ Safety ratings measure harm, not summary quality.
- **C. A computation-based metric such as ROUGE.**
- D. Feature attributions from Explainable AI.  
  _Why not:_ Attributions explain predictions, not text quality.

**Why:** Computation-based metrics use deterministic algorithms, such as ROUGE or BLEU, when a ground truth is available.

Docs: [Gen AI evaluation service overview](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/evaluation-overview)

## gcp-pmle-298 · 6.2c · scenario · hard
A medical education app's legitimate answers about medication overdoses are being blocked as dangerous content. The team wants to block only content rated high for that category. Which setting fits?

- A. BLOCK_NONE for every harm category in the request.  
  _Why not:_ Removing all filters for every category goes too far.
- B. BLOCK_LOW_AND_ABOVE for the dangerous content category.  
  _Why not:_ This blocks more, not less.
- C. A higher temperature so answers are worded differently.  
  _Why not:_ Temperature does not change safety scoring.
- **D. BLOCK_ONLY_HIGH for the dangerous content category.**

**Why:** The Gemini API lets you set a blocking threshold per harm category. BLOCK_ONLY_HIGH blocks only when the probability or severity score is HIGH, reducing false blocks while still filtering the most harmful content.

Docs: [Safety and content filters](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/capabilities/configure-safety-filters)

## gcp-pmle-299 · 6.2c · concept · medium
Content filters on Agent Platform score each harm category with a probability score and a severity score. How do they differ?

- A. Probability measures response length; severity measures latency.  
  _Why not:_ Neither measures length or latency.
- **B. Probability is the likelihood of harm; severity is how harmful it might be.**
- C. They are identical and always have the same value.  
  _Why not:_ They can differ, such as low probability with high severity.
- D. Probability applies to prompts only; severity applies to images only.  
  _Why not:_ Both apply to the harm categories assessed.

**Why:** The probability score reflects the likelihood that content is associated with a harm; the severity score reflects how harmful it might be. Content can have a low probability and high severity, or the reverse.

Docs: [Safety and content filters](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/capabilities/configure-safety-filters)

## gcp-pmle-300 · 6.2c · scenario · hard
A team is about to change the system prompt of a production assistant. It wants to detect regressions in response quality before release, across hundreds of representative prompts. What should it do?

- A. Release the change and watch social media for user complaints.  
  _Why not:_ Waiting for complaints exposes users to regressions.
- B. Ask one engineer to try five prompts in the console before release.  
  _Why not:_ Five prompts aren't a representative test.
- **C. Evaluate both versions on representative prompts with the Gen AI evaluation service.**
- D. Raise the safety thresholds so that poor-quality answers are blocked.  
  _Why not:_ Safety thresholds don't measure quality.

**Why:** The Gen AI evaluation service evaluates responses on an evaluation dataset of prompt instances that reflect the use case, using rubric-based or computation-based metrics, so versions can be compared before release.

Docs: [Gen AI evaluation service overview](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/evaluation-overview)
