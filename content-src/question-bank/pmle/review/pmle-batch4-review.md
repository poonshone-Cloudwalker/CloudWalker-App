# PMLE batch 4 review: Domain 4, gcp-pmle-167 to gcp-pmle-219

All drafts (`origin: generated-practice`, `reviewStatus: draft`). Bold = correct answer.

## gcp-pmle-167 · 4.1a · scenario · easy
A team picked an open model in Model Garden and wants it served on an endpoint in its own project, choosing the region and machine type, without writing deployment code. What should it do?

- A. Download the weights and build a serving stack on a VM by hand.  
  _Why not:_ Hand-building a serving stack is unnecessary work.
- B. Ask Google support to host the model for the team.  
  _Why not:_ Deployment is self-service.
- **C. Click Deploy on the model card and set the endpoint, region, and machine type.**
- D. Copy the model into BigQuery and call it with SQL.  
  _Why not:_ BigQuery is not where open models are deployed for serving.

**Why:** Model Garden lets you deploy a supported model from its model card, specifying the model and endpoint names, location, and machine type, or programmatically with the SDK or gcloud.

Docs: [Use models in Model Garden](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/model-garden/use-models)

## gcp-pmle-168 · 4.1a · scenario · medium
A team runs batch inference with a custom model in us-central1. The input is a BigQuery table in the US multi-region, and they want output written to a dataset in europe-west4. What does the documentation say?

- A. Any combination of regions works, because batch jobs copy data globally.  
  _Why not:_ Location rules apply; regions cannot be mixed freely.
- B. Batch inference can read from BigQuery but can only write to Cloud Storage.  
  _Why not:_ BigQuery is a supported output location.
- C. Batch inference supports only Cloud Storage input, not BigQuery tables.  
  _Why not:_ BigQuery is a supported input source.
- **D. Input and output must be in the same region or multi-region as the model.**

**Why:** Batch inference takes an input source and writes results to Cloud Storage or BigQuery. Input and output must be in the same region or multi-region as the model, so a europe-west4 output does not work here.

Docs: [Get batch inferences from a custom trained model](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/predictions/get-batch-predictions)

## gcp-pmle-169 · 4.1a · scenario · easy
A batch inference job is configured with a starting replica count of 4 and a max replica count of 20. During the run, how many replicas does Agent Platform use?

- **A. It uses the starting replica count; batch jobs don't autoscale and ignore the max.**
- B. It grows up to 20 replicas as the job runs, like an online endpoint.  
  _Why not:_ Batch jobs don't autoscale; the max replica count is ignored.
- C. It always uses a single replica, whatever the settings say.  
  _Why not:_ Batch jobs can use several replicas.
- D. It scales down to zero replicas between input rows.  
  _Why not:_ Batch jobs do not scale per row.

**Why:** Unlike online inference, batch inference jobs don't autoscale. All input is known up front, so the system partitions the data to each replica when the job starts, using the starting replica count and ignoring the max replica count.

Docs: [Get batch inferences from a custom trained model](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/predictions/get-batch-predictions)

## gcp-pmle-170 · 4.1a · scenario · hard
A team wants to run Agent Platform batch inference, and also online serving, for a model trained in BigQuery ML. What must happen first, according to the documentation?

- A. The model must be retrained with custom training on Agent Platform.  
  _Why not:_ Retraining is unnecessary.
- **B. The model must be registered in Agent Platform Model Registry.**
- C. The model must be converted to ONNX and uploaded to Cloud Storage.  
  _Why not:_ Conversion is not required for registration.
- D. Nothing; Agent Platform reads BigQuery ML models automatically.  
  _Why not:_ Registration is an explicit step, not automatic.

**Why:** BigQuery ML models can be registered in Model Registry without exporting them. Registered models can be versioned, evaluated, and deployed for online prediction without a serving container, and batch inference from Agent Platform requires the model to be registered.

Docs: [Manage BigQuery ML models in Gemini Enterprise Agent Platform](https://docs.cloud.google.com/bigquery/docs/managing-models-vertex), [Get batch inferences from a custom trained model](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/predictions/get-batch-predictions)

## gcp-pmle-171 · 4.1a · scenario · medium
An organization serves models on its own GKE platform, needs full control over the serving framework and accelerators, and wants to colocate inference with existing services. Where should it deploy the new model?

- A. BigQuery ML, using ML.PREDICT for every request.  
  _Why not:_ ML.PREDICT is warehouse inference, not application serving.
- B. Cloud Workstations, one per application team.  
  _Why not:_ Workstations are developer environments.
- **C. GKE, following GKE inference best practices.**
- D. A batch inference job that runs once per request.  
  _Why not:_ Batch jobs are not a per-request serving path.

**Why:** GKE suits teams that need granular control over the serving environment, including model servers, accelerators, and optimizations such as quantization, alongside existing Kubernetes services. Google publishes inference best practices for GKE.

Docs: [Overview of inference best practices on GKE](https://docs.cloud.google.com/kubernetes-engine/docs/best-practices/machine-learning/inference)

## gcp-pmle-172 · 4.1a · scenario · medium
A retailer's online inference must have GPU capacity available during a known holiday peak, and the team wants high assurance that the VMs can be created when needed. What should it use?

- A. Spot VMs, which are always available at a lower price.  
  _Why not:_ Spot VMs can be preempted and give no availability guarantee.
- B. A larger default autoscaling target for the endpoint.  
  _Why not:_ Autoscaling targets do not guarantee capacity.
- C. Batch inference instead of online inference for shoppers.  
  _Why not:_ Batch inference does not serve online shoppers.
- **D. Compute Engine reservations used by the deployment.**

**Why:** Compute Engine reservations give a high level of assurance that the VMs, including GPUs, are available for online inference when needed. Reserved resources are charged at on-demand rates until the reservation is deleted.

Docs: [Use reservations with online inference](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/predictions/use-reservations)

## gcp-pmle-173 · 4.1b · scenario · easy
A team has a trained scikit-learn model and a PyTorch model, both using standard framework features. What is the least effort way to serve them on Agent Platform?

- **A. Use the prebuilt inference containers for scikit-learn and PyTorch.**
- B. Write a custom HTTP server for each model from scratch.  
  _Why not:_ A custom server is unnecessary when prebuilt containers fit.
- C. Rewrite both models in TensorFlow to use one container.  
  _Why not:_ Rewriting models is wasted effort.
- D. Serve both from a notebook kept running all the time.  
  _Why not:_ Notebooks are not production serving.

**Why:** Agent Platform provides prebuilt containers for inference for supported frameworks, including scikit-learn and PyTorch, in CPU and GPU variants.

Docs: [Prebuilt containers for inference and explanation](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/predictions/pre-built-containers)

## gcp-pmle-174 · 4.1b · concept · medium
By default, where does Agent Platform send liveness checks, health checks, and inference requests to a custom serving container?

- A. To a Pub/Sub topic that the container subscribes to at startup.  
  _Why not:_ Requests are sent over HTTP to the container, not through Pub/Sub.
- **B. To the first port in the container spec, or port 8080 by default.**
- C. To a Cloud Storage bucket that the container polls for new requests.  
  _Why not:_ Containers serve requests over HTTP, not by polling storage.
- D. To a random port that is chosen each time the container starts.  
  _Why not:_ The port is configured or defaults to 8080.

**Why:** Agent Platform sends liveness checks, health checks, and inference requests to the first port listed in the container spec, or 8080 by default. A custom health route can also be specified.

Docs: [Use a custom container for inference](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/predictions/use-custom-container)

## gcp-pmle-175 · 4.1b · scenario · medium
A model needs input normalization and output formatting around the prediction. The team does not want to write an HTTP server or a Dockerfile. What should it use?

- A. A prebuilt container, editing its server code after deployment.  
  _Why not:_ Prebuilt containers are not edited after deployment.
- B. A batch inference job with a SQL view that does the preprocessing.  
  _Why not:_ Batch jobs do not serve online requests.
- **C. Custom inference routines with your pre- and postprocessing code.**
- D. A notebook that receives each request and then calls the model.  
  _Why not:_ Notebooks are not serving infrastructure.

**Why:** Custom inference routines let you build custom containers with preprocessing and postprocessing code without setting up an HTTP server or writing a Dockerfile; the model server is provided.

Docs: [Custom inference routines](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/predictions/custom-prediction-routines)

## gcp-pmle-176 · 4.1b · scenario · hard
Serving a large TensorFlow model on prebuilt open source TensorFlow Serving containers is slow and costly. The team wants faster, cheaper inference without rewriting the model. What should it evaluate?

- A. A custom PyTorch container after converting the model.  
  _Why not:_ Converting frameworks is a rewrite the team wants to avoid.
- B. BigQuery ML, by importing the TensorFlow model there.  
  _Why not:_ BigQuery ML is not the serving path for this model.
- C. A larger CPU-only machine type with more memory.  
  _Why not:_ A bigger CPU machine raises cost without addressing efficiency.
- **D. The optimized TensorFlow runtime for Agent Platform inference.**

**Why:** The optimized TensorFlow runtime optimizes models for faster and lower-cost inference than open source based prebuilt TensorFlow Serving containers, using Google's proprietary and open source technologies.

Docs: [Optimized TensorFlow runtime](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/predictions/optimized-tensorflow-runtime)

## gcp-pmle-177 · 4.1b · scenario · medium
A team built a custom serving container for an XGBoost model with extra system libraries. What must happen before it can be used for a deployment on Agent Platform?

- **A. Push it to a registry Agent Platform can read, then create a Model using it.**
- B. Upload the image to a public website and paste its link into the endpoint.  
  _Why not:_ Public websites are not supported image sources for this purpose.
- C. Convert the image into a ZIP file and attach it to the endpoint directly.  
  _Why not:_ Endpoints deploy Models, not ZIP files.
- D. Run the image on a VM and register that VM's IP address as the model.  
  _Why not:_ A VM's IP address is not a Model.

**Why:** Custom container images are pushed to Artifact Registry, and a Model resource is created, by import or by a training pipeline, with a container spec referencing the image. The Model is then deployed to an endpoint.

Docs: [Use a custom container for inference](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/predictions/use-custom-container)

## gcp-pmle-178 · 4.1c · concept · easy
In Model Registry, which version receives the default alias when a new model is created, and what is the alias used for?

- A. The newest version always, used for billing reports.  
  _Why not:_ The alias does not move to newer versions automatically and is not for billing.
- **B. The first version, used when a command doesn't specify a version.**
- C. No version, until a person assigns one manually.  
  _Why not:_ The first version gets it automatically.
- D. The version with the best evaluation score, chosen automatically.  
  _Why not:_ The alias is not assigned by evaluation score.

**Why:** When a new model is created, its first version automatically gets the default alias. The default alias references the version used when a command runs on the model without specifying a version.

Docs: [How to use model version aliases](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/model-registry/model-alias)

## gcp-pmle-179 · 4.1c · scenario · medium
A team wants its deployment scripts to always deploy "the current champion" model version without editing version IDs after each promotion. What should they use?

- A. A spreadsheet that lists the current version ID for scripts to read.  
  _Why not:_ A spreadsheet is a manual, error-prone indirection.
- B. A new model resource for every version, named by date.  
  _Why not:_ Separate models per version lose the version history.
- **C. A custom alias such as champion, referenced as model@champion and moved on promotion.**
- D. The version with the most recent creation time, found by sorting.  
  _Why not:_ The newest version is not necessarily the approved one.

**Why:** Model aliases are mutable, user-defined names that can move between versions. A version can be referenced as model@alias, similar to Docker tags or Git branches, so scripts don't need version IDs.

Docs: [How to use model version aliases](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/model-registry/model-alias)

## gcp-pmle-180 · 4.1c · scenario · hard
An engineer tries to delete the model version that currently holds the default alias, and the console warns against it. What must the engineer do?

- A. Delete the whole model and re-import the versions to keep.  
  _Why not:_ Deleting the model is unnecessary and destructive.
- B. Remove the default alias, leaving the model with no default.  
  _Why not:_ A model must always have a default version.
- C. Rename the version so it no longer matches the default.  
  _Why not:_ Renaming does not move the alias.
- **D. Set another version as the default first, then delete the old one.**

**Why:** Exactly one version must hold the default alias. To delete the default version, you first set another version as default.

Docs: [How to use model version aliases](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/model-registry/model-alias)

## gcp-pmle-181 · 4.1c · scenario · easy
A team trains models both in BigQuery ML and with custom training, and wants to version and manage all of them in one place without exporting the BigQuery ML models. What fits?

- **A. Register the BigQuery ML models in Model Registry alongside the custom models.**
- B. Export every BigQuery ML model to Cloud Storage and track the files in a spreadsheet.  
  _Why not:_ Exporting is unnecessary and the spreadsheet is not a registry.
- C. Keep two separate catalogs, one per training tool, maintained by hand.  
  _Why not:_ Separate catalogs defeat the goal of one place.
- D. Retrain the BigQuery ML models with custom training so they share one tool.  
  _Why not:_ Retraining is unnecessary.

**Why:** Model Registry supports custom models, AutoML models, and BigQuery ML models. BigQuery ML models can be registered without exporting or importing them.

Docs: [Introduction to Model Registry](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/model-registry/introduction), [Manage BigQuery ML models in Gemini Enterprise Agent Platform](https://docs.cloud.google.com/bigquery/docs/managing-models-vertex)

## gcp-pmle-182 · 4.1c · scenario · medium
A team retrains its churn model monthly on fresh data. It wants each retrained model kept together with earlier ones, so performance can be compared and the stable one deployed. How should new models be added?

- A. As a brand-new model resource each month, with a new name.  
  _Why not:_ Separate models scatter the history and complicate comparison.
- **B. As a new version of the existing model in Model Registry.**
- C. By overwriting the existing model's files in Cloud Storage.  
  _Why not:_ Overwriting files loses earlier versions.
- D. By deleting the previous model before uploading the new one.  
  _Why not:_ Deleting earlier models removes the rollback option.

**Why:** Model Registry lets you import a model as a new version of an existing model, so versions can be compared and a chosen one set as default for deployment.

Docs: [Model versioning with Model Registry](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/model-registry/versioning)

## gcp-pmle-183 · 4.1d · scenario · medium
A team wants to expose a new model version to 10% of live traffic on its existing endpoint while 90% stays on the current version. How is this done on Agent Platform?

- A. Deploy the new model to a separate project and use DNS weighting.  
  _Why not:_ Cross-project DNS weighting is more complex and unnecessary.
- B. Replace the current model on the endpoint and monitor errors.  
  _Why not:_ Replacing outright gives no canary protection.
- **C. Deploy the new model to the same endpoint with a traffic split of 10 and 90.**
- D. Send all traffic to the new model for 10% of each hour.  
  _Why not:_ Time slicing is not how endpoint traffic splits work.

**Why:** An endpoint can host multiple deployed models with a traffic split. Deploying the new model with a split such as 10 to the new model and 90 to the existing one creates a canary.

Docs: [Deploy a model by using the gcloud CLI or Gemini Enterprise API](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/predictions/deploy-model-api)

## gcp-pmle-184 · 4.1d · concept · easy
When an endpoint serves several deployed models, what must be true of the traffic split percentages?

- A. They can add up to any number; the endpoint normalizes them.  
  _Why not:_ Values must sum to 100.
- B. Each deployed model must receive exactly the same share.  
  _Why not:_ Shares can differ.
- C. The newest model must always receive at least 50 percent.  
  _Why not:_ There is no minimum for the newest model.
- **D. They must add up to 100 (or be empty if the endpoint takes no traffic).**

**Why:** Traffic split values across deployed models must add up to 100, or the map can be empty if the endpoint doesn't accept traffic.

Docs: [Deploy a model by using the gcloud CLI or Gemini Enterprise API](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/predictions/deploy-model-api)

## gcp-pmle-185 · 4.1d · scenario · hard
During a canary, a new model on an endpoint receives 20% of traffic and starts showing elevated error rates. The team needs the fastest rollback with minimal risk. What design makes this possible?

- **A. Keep the previous model deployed during the canary and set its traffic back to 100.**
- B. Retrain the previous model from scratch and redeploy it to the endpoint.  
  _Why not:_ Retraining and redeploying is slow and risky.
- C. Delete the endpoint and create a new one with the previous model.  
  _Why not:_ Recreating endpoints changes addresses and takes time.
- D. Wait for autoscaling to add replicas until the errors go away.  
  _Why not:_ More replicas do not fix a faulty model.

**Why:** With both models deployed on the endpoint and traffic split between them, rolling back is a traffic update: send 100 percent to the previous model. No redeployment is needed.

Docs: [Deploy a model by using the gcloud CLI or Gemini Enterprise API](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/predictions/deploy-model-api)

## gcp-pmle-186 · 4.1d · scenario · medium
A recommendations team must decide whether a new model increases purchases, not just offline accuracy. Both versions are ready to serve. What approach answers the business question?

- A. Compare offline accuracy on last year's test set and ship the better model.  
  _Why not:_ Offline accuracy does not measure purchases.
- **B. Split live traffic between the versions and compare purchase metrics for each group.**
- C. Ask a panel of employees which model's recommendations they prefer.  
  _Why not:_ Employee preferences are not customer behavior.
- D. Deploy the new model to everyone and compare against last month's revenue.  
  _Why not:_ Before-and-after comparisons mix in seasonality and other changes.

**Why:** An A/B test splits live traffic between versions and compares the business outcome for each group under the same conditions. Offline accuracy and before-and-after comparisons do not isolate the model's effect.

Docs: [Deploy a model by using the gcloud CLI or Gemini Enterprise API](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/predictions/deploy-model-api)

## gcp-pmle-187 · 4.1d · scenario · medium
A new model's canary at 5% looks healthy after a day. The team wants to keep limiting risk while gaining confidence. What is a sound next step?

- A. Move straight to 100% because the canary passed once.  
  _Why not:_ One day at 5% may miss issues that appear at higher load.
- B. Stop the rollout, because canaries cannot be extended.  
  _Why not:_ Traffic splits can be updated at any time.
- **C. Increase its traffic share in steps, checking metrics before each increase.**
- D. Remove the old model so the new one gets all traffic sooner.  
  _Why not:_ Removing the old model eliminates the rollback path.

**Why:** Progressive rollouts raise the new version's traffic share in stages, adjusting the endpoint's traffic split while monitoring metrics, so problems at higher volumes are caught before full exposure.

Docs: [Deploy a model by using the gcloud CLI or Gemini Enterprise API](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/predictions/deploy-model-api)

## gcp-pmle-188 · 4.1e · scenario · medium
With custom inference routines, where should a team put code that scales raw inputs before prediction and converts raw scores into labeled results afterward?

- A. In the client applications, each implementing its own logic.  
  _Why not:_ Logic in every client duplicates code and risks inconsistency.
- B. In a separate batch job that runs after every online request.  
  _Why not:_ Batch jobs cannot post-process online responses in time.
- C. In the model's training code only, so serving needs no changes.  
  _Why not:_ Training code does not run at serving time.
- **D. In the Predictor interface's preprocess and postprocess logic.**

**Why:** Custom inference routines have you implement a Predictor, where preprocessing normalizes and transforms inputs and postprocessing formats the inference or runs business logic, inside the serving container.

Docs: [Custom inference routines](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/predictions/custom-prediction-routines)

## gcp-pmle-189 · 4.1e · concept · medium
In custom inference routines, when is a custom Handler, rather than only a Predictor, useful?

- **A. When you need web-server logic, such as extra headers or non-JSON bodies.**
- B. When you want to change the model's learned weights at serving time.  
  _Why not:_ Handlers do not change model weights.
- C. When you want to schedule batch inference jobs to run automatically.  
  _Why not:_ Scheduling batch jobs is unrelated to Handlers.
- D. When you need to train the model inside the serving container itself.  
  _Why not:_ Serving containers are not for training.

**Why:** Custom Handlers have access to the raw request, which is useful in rare cases such as supporting additional headers or deserializing non-JSON requests. The recommended split is web-server logic in the Handler and ML logic in the Predictor.

Docs: [Custom inference routines](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/predictions/custom-prediction-routines)

## gcp-pmle-190 · 4.1e · scenario · hard
A BigQuery ML model trained on bucketized and crossed features gives wrong predictions online because the serving app sends raw columns. What design removes this skew for the model's predictions?

- A. Ask every client team to copy the bucketing code into its own app.  
  _Why not:_ Copying code into each client is how skew creeps in.
- **B. Define the preprocessing in the TRANSFORM clause so it runs at prediction.**
- C. Retrain the model on raw columns only and accept the lower accuracy.  
  _Why not:_ Dropping useful features trades accuracy for a fix that TRANSFORM provides.
- D. Document the expected input format and validate the requests by hand.  
  _Why not:_ Manual validation does not transform inputs.

**Why:** Preprocessing in the TRANSFORM clause is applied automatically when the model is used with ML.EVALUATE and ML.PREDICT, so predictions get the same transformations as training.

Docs: [Perform feature engineering with the TRANSFORM clause](https://docs.cloud.google.com/bigquery/docs/bigqueryml-transform)

## gcp-pmle-191 · 4.1e · scenario · easy
A classifier returns class IDs such as 0 to 4, but client apps need readable labels and should never show predictions below a confidence threshold. Where is the cleanest place to apply this?

- A. In each client app's user interface code.  
  _Why not:_ Per-client logic duplicates rules and drifts.
- B. In the training data, by renaming the classes.  
  _Why not:_ Renaming classes in training does not apply thresholds at serving time.
- **C. In serving postprocessing, such as a custom inference routine.**
- D. In a nightly report that fixes yesterday's outputs.  
  _Why not:_ Nightly fixes are too late for online clients.

**Why:** Postprocessing formats inferences and runs business logic in the serving container, so every client gets consistent labels and threshold handling.

Docs: [Custom inference routines](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/predictions/custom-prediction-routines)

## gcp-pmle-192 · 4.1e · scenario · medium
Requests to a pricing model contain only a product ID, but the model also needs the product's current inventory level from an internal service. Where can this enrichment happen at serving time?

- A. In the training pipeline, which runs once a week.  
  _Why not:_ Weekly training does not enrich live requests.
- B. In BigQuery, by joining the request with a static table.  
  _Why not:_ A static table would not reflect current inventory.
- C. In the endpoint's traffic split configuration.  
  _Why not:_ Traffic splits route requests; they do not enrich them.
- **D. In preprocessing, which can call external services for more data.**

**Why:** With custom inference routines, preprocessing can transform inputs and also call external services to get additional data before prediction.

Docs: [Custom inference routines](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/predictions/custom-prediction-routines)

## gcp-pmle-193 · 4.2a · scenario · medium
At prediction time, a fraud service has a customer ID and needs that customer's latest feature values from Agent Platform Feature Store. Which call fits?

- **A. Fetch feature values from the feature view for that entity ID.**
- B. Run a BigQuery query against the source table for each request.  
  _Why not:_ Per-request BigQuery queries are not low-latency online serving.
- C. Read the latest export file from Cloud Storage for each request.  
  _Why not:_ Export files are stale and slow to read per request.
- D. Call the model's training job to recompute the features.  
  _Why not:_ Training jobs do not serve features.

**Why:** Online serving fetches the latest feature values for an entity ID from a feature view, through the fetchFeatureValues method.

Docs: [Serve features from online store](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/featurestore/latest/serve-feature-values)

## gcp-pmle-194 · 4.2a · scenario · hard
A feature view's BigQuery source has several rows for the same entity ID, written over time, some with null values. What does Feature Store return for that entity when serving online?

- A. The first row ever written for the entity, nulls included.  
  _Why not:_ Serving uses the latest values, not the first.
- **B. The most recent non-null feature values, based on the feature timestamp.**
- C. An error, because entity IDs must be unique in every source.  
  _Why not:_ Multiple records per ID are handled when registered through feature groups.
- D. The average of the numeric values across all of the rows.  
  _Why not:_ Values are not averaged.

**Why:** If multiple records share the same ID, Feature Store fetches the most recent non-null feature values, based on the feature_timestamp column.

Docs: [Serve features from online store](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/featurestore/latest/serve-feature-values)

## gcp-pmle-195 · 4.2a · scenario · medium
A feature view is keyed by both store ID and product ID, because features describe a product at a particular store. How does a client locate one feature record?

- A. By passing only the product ID and filtering the results in code.  
  _Why not:_ Product ID alone does not identify the record.
- B. By passing a SQL WHERE clause in the online request.  
  _Why not:_ Online fetches take entity keys, not SQL.
- **C. By specifying the values of both entity ID columns together.**
- D. By fetching every record and picking the right one client-side.  
  _Why not:_ Fetching everything defeats low-latency serving.

**Why:** If a feature view has multiple entity ID columns, you locate a record by specifying the values in those columns, which together form the unique entity ID.

Docs: [Serve features from online store](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/featurestore/latest/serve-feature-values)

## gcp-pmle-196 · 4.2a · scenario · easy
A team must serve terabytes of feature data online with high data durability. Which Feature Store online serving type fits?

- A. A Memorystore cache kept in sync by hand.  
  _Why not:_ A hand-synced cache is not a managed Feature Store serving type.
- B. A CSV file on each node, reloaded hourly.  
  _Why not:_ Local CSV files are stale and unscalable.
- C. Direct BigQuery reads for every prediction.  
  _Why not:_ Direct BigQuery reads are not designed for low-latency serving.
- **D. Bigtable online serving in Feature Store.**

**Why:** Bigtable online serving is suitable for large data volumes, on the order of terabytes, with high data durability.

Docs: [Online serving types](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/featurestore/latest/online-serving-types)

## gcp-pmle-197 · 4.2a · concept · easy
How does Agent Platform Feature Store help keep the features used for training consistent with those used for online serving?

- **A. Both use the same BigQuery source: offline for training, synced to serving.**
- B. It trains the model itself, so the features never need to be served.  
  _Why not:_ Feature Store does not train models.
- C. It keeps a separate, hand-maintained copy of features for each model.  
  _Why not:_ Separate hand-maintained copies cause inconsistency.
- D. It converts all features to strings so that their types always match.  
  _Why not:_ Converting types does not create consistency.

**Why:** The BigQuery tables or views holding feature data form the offline store used for training data, and Feature Store serves the latest values from those sources online, so both use the same feature definitions.

Docs: [About Feature Store on Gemini Enterprise Agent Platform](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/featurestore/latest/overview)

## gcp-pmle-198 · 4.2a · concept · easy
A platform engineer is planning serving capacity. Several models need different subsets of features from different BigQuery tables. How do online stores and feature views relate in this design?

- A. A feature view contains many online stores.  
  _Why not:_ The relationship is the other way around.
- **B. An online store can contain multiple feature views, each linked to a data source.**
- C. Online stores and feature views are two names for the same resource.  
  _Why not:_ They are distinct resources.
- D. Feature views are only used for offline training data.  
  _Why not:_ Feature views exist to serve features online.

**Why:** An online store is the serving cluster. An online store instance can contain multiple feature views, each associated with a feature data source and materialized to the online store.

Docs: [About Feature Store on Gemini Enterprise Agent Platform](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/featurestore/latest/overview)

## gcp-pmle-199 · 4.2b · concept · medium
Why does the documentation recommend dedicated public endpoints over shared public endpoints for online inference?

- A. They are the only endpoints that can serve tuned Gemini models.  
  _Why not:_ Tuned Gemini models can only be deployed to shared public endpoints.
- B. They require a VPC network and Private Service Connect.  
  _Why not:_ Public endpoints don't require private networking.
- **C. They offer production isolation, larger payloads, and longer request timeouts.**
- D. They are free of charge for any amount of traffic.  
  _Why not:_ They are not free.

**Why:** A dedicated public endpoint is faster, provides production isolation, supports larger payload sizes and longer request timeouts, and isolates requests from other users' traffic.

Docs: [Choose an endpoint type](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/predictions/choose-endpoint-type)

## gcp-pmle-200 · 4.2b · scenario · medium
An insurer's on-premises applications must call an online model privately, with requests and responses never crossing the public internet. Which endpoint type is recommended for production?

- A. A shared public endpoint with an API key.  
  _Why not:_ Public endpoints are reachable over the internet.
- B. A dedicated public endpoint behind a firewall rule.  
  _Why not:_ A firewall does not make a public endpoint private.
- C. A batch inference job triggered from on-premises.  
  _Why not:_ Batch jobs do not serve online requests.
- **D. A dedicated private endpoint using Private Service Connect.**

**Why:** Dedicated private endpoints using Private Service Connect provide secure, private communication between on-premises networks and Google Cloud and are recommended for production enterprise applications.

Docs: [Choose an endpoint type](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/predictions/choose-endpoint-type), [Use dedicated private endpoints based on Private Service Connect for online inference](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/predictions/private-service-connect)

## gcp-pmle-201 · 4.2b · scenario · hard
A team tuned a Gemini model and wants to deploy it to a dedicated private endpoint for network isolation. What does the documentation say?

- **A. Tuned Gemini models can only be deployed to shared public endpoints.**
- B. Tuned Gemini models can only be deployed to dedicated private endpoints.  
  _Why not:_ This is the opposite of the documented restriction.
- C. Tuned Gemini models must be served on GKE.  
  _Why not:_ GKE is not required.
- D. Tuned Gemini models can only be used for batch inference.  
  _Why not:_ Online serving is supported on shared public endpoints.

**Why:** The endpoint types documentation notes that tuned Gemini models can only be deployed to shared public endpoints.

Docs: [Choose an endpoint type](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/predictions/choose-endpoint-type)

## gcp-pmle-202 · 4.2b · concept · medium
How do private endpoints based on private services access differ from dedicated private endpoints using Private Service Connect?

- A. Private services access endpoints are reachable from the public internet.  
  _Why not:_ Both types are private.
- **B. Private services access endpoints use a VPC Network Peering connection.**
- C. Private services access endpoints are only for batch inference.  
  _Why not:_ Both are for online inference.
- D. There is no difference; the two names describe the same endpoint.  
  _Why not:_ They use different networking mechanisms.

**Why:** Private endpoints use private services access over a VPC Network Peering connection. Dedicated private endpoints use Private Service Connect and are the recommended option.

Docs: [Choose an endpoint type](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/predictions/choose-endpoint-type), [Use private services access endpoints for online inference](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/predictions/using-private-endpoints)

## gcp-pmle-203 · 4.2b · scenario · easy
A startup's mobile app calls a model directly over the internet, and the team has no private network infrastructure. Which endpoint type is simplest?

- A. A private services access endpoint with VPC peering.  
  _Why not:_ VPC peering requires private network setup.
- B. A dedicated private endpoint using Private Service Connect.  
  _Why not:_ Private Service Connect also requires private networking.
- **C. A public endpoint, which needs no private network infrastructure.**
- D. A batch inference job run once per app request.  
  _Why not:_ Batch jobs are not per-request serving.

**Why:** Public endpoints can be accessed over the public internet and are easier to use because no private network infrastructure is required. Dedicated public endpoints are the recommended public option.

Docs: [Choose an endpoint type](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/predictions/choose-endpoint-type)

## gcp-pmle-204 · 4.2b · scenario · medium
A company serves 40 small regional models, each with sparse traffic. Each currently has its own VM, and most VMs are nearly idle. What reduces cost while keeping the models online?

- A. Undeploy most models and serve them only on weekends.  
  _Why not:_ Undeploying breaks availability.
- B. Merge all 40 models into one model by retraining on combined data.  
  _Why not:_ Merging models changes their behavior and needs retraining.
- C. Move every model to batch inference that runs once a day.  
  _Why not:_ Daily batch jobs cannot serve online requests.
- **D. Co-host the models on shared VMs with a deployment resource pool.**

**Why:** Model co-hosting groups deployments in a DeploymentResourcePool that shares a VM. It works well when many deployed models have sparse traffic, improving utilization and cost.

Docs: [Share resources across deployments](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/predictions/model-co-hosting)

## gcp-pmle-205 · 4.2c · scenario · medium
A team wants to serve a small open LLM in a container on GPUs, fully managed, without reserving capacity or installing drivers. Which option fits?

- **A. Cloud Run with GPU, which is fully managed and on demand.**
- B. A Compute Engine VM where the team installs drivers itself.  
  _Why not:_ Managing drivers on a VM is the work the team wants to avoid.
- C. BigQuery ML with a remote model that runs on the warehouse.  
  _Why not:_ BigQuery ML does not serve containerized LLMs to apps.
- D. A Workbench instance left running as the server.  
  _Why not:_ Notebooks are not production servers.

**Why:** GPU on Cloud Run is fully managed, needs no extra drivers or libraries, and offers on-demand availability without reservations. It works well for AI inference such as LLMs.

Docs: [Configure GPU for Cloud Run services](https://docs.cloud.google.com/run/docs/configuring/services/gpu)

## gcp-pmle-206 · 4.2c · scenario · medium
A team serves a large language model on Agent Platform and wants TPUs for online inference to improve cost-efficiency. Is this supported?

- A. No; TPUs can be used only for training jobs.  
  _Why not:_ TPUs also serve inference.
- **B. Yes; models can be deployed to Cloud TPU VMs for online inference.**
- C. Only through BigQuery ML remote models that call TPUs.  
  _Why not:_ BigQuery ML is not the path for this.
- D. Only on developer laptops with attached Edge TPUs.  
  _Why not:_ Laptop Edge TPUs are not Agent Platform serving.

**Why:** TPUs accelerate both training and inference, and Agent Platform supports deploying models to Cloud TPU VMs for online inference.

Docs: [Deploy a model to Cloud TPU VMs](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/predictions/use-tpu)

## gcp-pmle-207 · 4.2c · concept · easy
A small scikit-learn model receives a few requests per minute and answers in milliseconds on a CPU. Which serving hardware is the sensible default?

- A. A multi-GPU machine, just to be safe.  
  _Why not:_ GPUs add cost a small model does not need.
- B. A TPU slice, for the lowest latency.  
  _Why not:_ TPUs are for large, matrix-heavy models.
- **C. CPU-only machines of a modest size.**
- D. An edge device in the data center.  
  _Why not:_ Edge devices are for on-device inference.

**Why:** Small models with light traffic run efficiently on CPUs. Accelerators add cost without benefit when the model is small and fast already.

Docs: [Introduction to Cloud TPU](https://docs.cloud.google.com/tpu/docs/intro-to-tpu)

## gcp-pmle-208 · 4.2c · scenario · medium
A wearable device must detect falls within milliseconds, even with no network connection, and must protect sensor data privacy. Where should the model run?

- A. On a GPU endpoint in the nearest cloud region.  
  _Why not:_ A cloud endpoint needs a network and adds round-trip latency.
- B. In a nightly batch inference job in the cloud.  
  _Why not:_ Nightly batch is far too late for fall detection.
- C. In BigQuery ML, queried from the device.  
  _Why not:_ Querying BigQuery needs connectivity.
- **D. On the device itself, as an edge model.**

**Why:** When latency must be minimal, connectivity is unreliable, and data should stay on the device, the model runs at the edge on the device itself.

Docs: _none confirmed for this question_

## gcp-pmle-209 · 4.2c · scenario · hard
A GPU-backed endpoint uses default autoscaling. GPU usage is high, but CPU usage stays low. How does Agent Platform decide when to add replicas?

- A. It scales on CPU usage only, so any GPU saturation is ignored.  
  _Why not:_ GPU usage is considered for GPU deployments.
- B. It never scales deployments that use GPUs automatically.  
  _Why not:_ GPU deployments autoscale.
- C. It scales on request count only and ignores any utilization.  
  _Why not:_ The default is utilization-based.
- **D. It targets 60% of CPU or GPU usage, whichever is higher.**

**Why:** For deployments with GPUs, default autoscaling adjusts replicas so that CPU or GPU usage, whichever is higher, matches a default 60% target. High GPU usage triggers scale-up even with low CPU.

Docs: [Scale inference nodes by using autoscaling](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/predictions/autoscaling)

## gcp-pmle-210 · 4.2d · scenario · easy
A team wants an endpoint to run at least 2 replicas and scale up to 10 as traffic grows. How should the deployment be configured?

- A. Set minReplicaCount and maxReplicaCount both to 10.  
  _Why not:_ Equal counts give a fixed size, not autoscaling, and pay for 10 always.
- **B. Set minReplicaCount to 2 and maxReplicaCount to 10.**
- C. Set maxReplicaCount to 2 and minReplicaCount to 10.  
  _Why not:_ This reverses the floor and ceiling.
- D. Set only a machine type; replica counts cannot be configured.  
  _Why not:_ Replica counts are configurable.

**Why:** Autoscaling is enabled by setting maxReplicaCount higher than minReplicaCount. The minimum is the floor and the maximum the ceiling.

Docs: [Scale inference nodes by using autoscaling](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/predictions/autoscaling)

## gcp-pmle-211 · 4.2d · scenario · hard
A project's endpoints normally run few replicas, yet deploying a new model fails with a serving quota error. Several existing deployments have a very high maxReplicaCount. What explains this?

- **A. Quota is reserved by each model's maxReplicaCount, not by active replicas.**
- B. Quota is consumed only by the replicas that have failed health checks.  
  _Why not:_ Quota is not tied to failed health checks.
- C. Quota errors mean that the new model's container image is too large.  
  _Why not:_ Image size is unrelated to serving quota.
- D. Quota is shared with other customers who deploy in the same region.  
  _Why not:_ Quota is per project and region.

**Why:** Serving quota is reserved based on each deployed model's maxReplicaCount in the project and region, not on active replicas; billing follows active replicas. Lowering maxReplicaCount releases reserved quota.

Docs: [Scale inference nodes by using autoscaling](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/predictions/autoscaling)

## gcp-pmle-212 · 4.2d · concept · medium
Can a deployed model on Agent Platform scale down to zero replicas when it has no traffic?

- A. Yes, always; every deployment scales to zero replicas by default.  
  _Why not:_ The default minimum is 1.
- **B. No; the minimum is 1 unless the Preview scale-to-zero option is used.**
- C. Only for batch inference jobs, which never use any replicas at all.  
  _Why not:_ Batch inference is a different mechanism.
- D. Only if the model has been deployed to a private endpoint instead.  
  _Why not:_ Endpoint type does not control scale to zero.

**Why:** Normally minReplicaCount must be at least 1, so a deployed model cannot scale to zero. With the Scale To Zero feature, in Preview, the minimum can be set to 0.

Docs: [Scale inference nodes by using autoscaling](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/predictions/autoscaling)

## gcp-pmle-213 · 4.2d · concept · easy
For an autoscaled online deployment, what is the deployment billed on?

- A. The maximum replica count, at all times.  
  _Why not:_ The maximum affects quota, not billing.
- B. The number of requests only, with no compute charge.  
  _Why not:_ Compute for replicas is billed.
- **C. The active replicas that are running.**
- D. A flat monthly fee per endpoint.  
  _Why not:_ Billing is not a flat fee per endpoint.

**Why:** Billing is based on the active replicas that are running, while quota is reserved based on maxReplicaCount.

Docs: [Scale inference nodes by using autoscaling](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/predictions/autoscaling)

## gcp-pmle-214 · 4.2d · scenario · medium
A large model deployment needs 20 replicas, but capacity arrives slowly, and deployments keep timing out before all replicas are ready. The team would accept the deployment once 12 replicas are serving. What setting helps?

- A. Lower maxReplicaCount to 12 permanently.  
  _Why not:_ Lowering the maximum caps capacity rather than easing the rollout.
- B. Switch to batch inference so replicas are not needed.  
  _Why not:_ Batch inference does not serve online traffic.
- C. Increase the model's container image size.  
  _Why not:_ Image size is not the issue.
- **D. Set requiredReplicaCount to 12, below minReplicaCount of 20.**

**Why:** Setting requiredReplicaCount below minReplicaCount marks the deployment successful once the required number of replicas is reached, while deployment continues toward the minimum.

Docs: [Scale inference nodes by using autoscaling](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/predictions/autoscaling)

## gcp-pmle-215 · 4.2e · scenario · medium
A team serves a non-critical internal model whose requests can be retried, and it wants to cut serving costs significantly. What option fits?

- **A. Use Spot VMs for the inference deployment.**
- B. Use the largest GPU machine type available.  
  _Why not:_ A bigger machine increases cost.
- C. Use reservations to pay for unused capacity.  
  _Why not:_ Reservations assure capacity at on-demand rates; they do not cut cost.
- D. Use a dedicated endpoint for every request.  
  _Why not:_ Endpoints are not created per request.

**Why:** Spot VMs are discounted excess capacity that can be preempted. They suit fault-tolerant workloads that can withstand interruptions, reducing cost.

Docs: [Use Spot VMs with inference](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/predictions/use-spot-vms)

## gcp-pmle-216 · 4.2e · scenario · medium
A tabular AutoML ensemble meets quality targets but is too slow and large for the serving budget. Which End-to-End AutoML options address this?

- A. Increase the ensemble size to improve the model's robustness.  
  _Why not:_ A larger ensemble is slower and bigger.
- **B. Use distillation or a smaller ensemble to cut size and latency.**
- C. Disable architecture search and add more input columns.  
  _Why not:_ More columns do not reduce latency.
- D. Train on a random 1% sample of the data to shrink the model.  
  _Why not:_ Tiny samples reduce quality unpredictably.

**Why:** Tabular Workflow for End-to-End AutoML lets you reduce model size and improve latency with distillation or by changing the ensemble size.

Docs: [Tabular Workflow for End-to-End AutoML](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/tabular-data/tabular-workflows/e2e-automl)

## gcp-pmle-217 · 4.2e · concept · medium
What does quantization do when optimizing a model for inference?

- A. It splits the model across more devices so it can be trained.  
  _Why not:_ That describes model parallelism.
- B. It adds more layers to the model to improve its accuracy.  
  _Why not:_ Adding layers increases size.
- **C. It stores weights, activations, and KV cache at lower precision.**
- D. It encrypts the model weights while they are stored at rest.  
  _Why not:_ Encryption is unrelated.

**Why:** Quantization reduces a model's memory footprint by converting weights, activations, and the key-value cache from high-precision floating point to lower-precision formats, which can improve inference efficiency.

Docs: [Overview of inference best practices on GKE](https://docs.cloud.google.com/kubernetes-engine/docs/best-practices/machine-learning/inference)

## gcp-pmle-218 · 4.2e · scenario · hard
A product page calls a recommendation endpoint on every view, but recommendations for most products change only daily. Endpoint costs are high. What production design reduces load without hurting freshness?

- A. Call the endpoint twice per page view and average the results.  
  _Why not:_ Doubling calls doubles cost.
- **B. Precompute daily results in batch for lookup; call online only when needed.**
- C. Raise the endpoint's minimum replicas so each call returns faster.  
  _Why not:_ More replicas raise cost.
- D. Remove the recommendations from the product pages altogether.  
  _Why not:_ Removing the feature loses its value.

**Why:** When outputs change slowly, batch-precomputing them and serving them from storage avoids paying for an online call on every page view. Online inference remains for cases that need fresh results.

Docs: [Get batch inferences from a custom trained model](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/predictions/get-batch-predictions)

## gcp-pmle-219 · 4.2e · scenario · medium
Before launch, a team must choose a machine type and minimum replica count for an online model expected to handle a known peak request rate. What is the sound approach?

- A. Pick the largest machine available and set minimum replicas to the maximum.  
  _Why not:_ Maximum everything wastes money.
- B. Pick the cheapest machine and rely on retries during peaks.  
  _Why not:_ Retries add latency and failures at peak.
- C. Copy the settings from an unrelated model in another team.  
  _Why not:_ Unrelated models have different performance profiles.
- **D. Load test to measure throughput per replica, then size machines and replicas from that.**

**Why:** Measuring each replica's throughput and latency under load gives the data to choose machine types and replica counts that meet the peak, with autoscaling covering variation.

Docs: [Scale inference nodes by using autoscaling](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/predictions/autoscaling)
