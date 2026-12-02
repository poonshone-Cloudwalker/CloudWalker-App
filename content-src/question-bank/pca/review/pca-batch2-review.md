# PCA batch 2 (Domain 2, gcp-pca-228..250)

All drafts (`origin: generated-practice`, `reviewStatus: draft`). Bold = correct answer.

## gcp-pca-228 · 2.1b · scenario · medium
A company has 30 VPC networks across projects plus several on-premises sites, and managing pairwise connections has become unworkable. What should the architect use?

- A. VPC Network Peering between every pair of networks  
  _Why not:_ Pairwise peering grows unmanageable at this scale.
- **B. Network Connectivity Center with a hub and spokes**
- C. Public IP addresses with firewall rules on every VM  
  _Why not:_ Public IPs expose systems and don't connect networks.
- D. A separate Cloud VPN tunnel from each VM to on-premises  
  _Why not:_ Per-VM tunnels don't scale.

**Why:** Network Connectivity Center connects many VPC networks and on-premises or other-cloud networks through a central hub with spokes, simplifying large topologies.

Docs: [NCC overview](https://docs.cloud.google.com/network-connectivity/docs/network-connectivity-center/concepts/overview)

## gcp-pca-229 · 2.1b · concept · hard
After an acquisition, a company must connect its VPC networks to VPC networks in the acquired firm's separate Google Cloud organization. What does Network Connectivity Center support?

- A. Connecting VPC networks only inside a single project  
  _Why not:_ NCC isn't limited to one project.
- B. Connecting VPC networks only inside a single folder  
  _Why not:_ It isn't limited to one folder.
- **C. Connecting VPC spokes across projects and organizations**
- D. Connecting only to on-premises sites, never VPC to VPC  
  _Why not:_ NCC connects VPC networks to each other too.

**Why:** NCC VPC spokes can connect VPC networks located across different projects in the same organization or in different organizations.

Docs: [NCC overview](https://docs.cloud.google.com/network-connectivity/docs/network-connectivity-center/concepts/overview)

## gcp-pca-230 · 2.1c · scenario · medium
Security wants to detect malware and command-and-control traffic moving between VMs inside the VPC, not just at the perimeter. What should the architect add?

- A. Cloud CDN in front of the web application  
  _Why not:_ CDN caches content.
- B. A larger subnet range for all of the VMs  
  _Why not:_ Subnet size doesn't detect threats.
- C. Cloud DNS query logging on its own  
  _Why not:_ DNS logs alone don't inspect traffic.
- **D. Cloud IDS inspecting mirrored VM-to-VM traffic**

**Why:** Cloud IDS inspects mirrored traffic for intrusions, malware, spyware, and command-and-control activity, including east-west traffic between VMs.

Docs: [Cloud IDS overview](https://docs.cloud.google.com/intrusion-detection-system/docs/overview)

## gcp-pca-231 · 2.1d · concept · easy
What does Private Google Access allow on a subnet?

- **A. VMs with only internal IPs to reach Google APIs**
- B. Any internet user to reach the subnet's VMs directly  
  _Why not:_ It doesn't open VMs to the internet.
- C. VMs to skip IAM checks when they call Google APIs  
  _Why not:_ IAM still applies.
- D. On-premises users to sign in without any passwords  
  _Why not:_ It doesn't change sign-in.

**Why:** Private Google Access lets VMs that have only internal IP addresses reach the external IP addresses of Google APIs and services.

Docs: [Private Google Access](https://docs.cloud.google.com/vpc/docs/private-google-access)

## gcp-pca-232 · 2.2e · concept · easy
What can Object Lifecycle Management do automatically for a Cloud Storage bucket?

- A. Encrypt every object with a new key each day  
  _Why not:_ Key rotation is managed in Cloud KMS.
- **B. Change class or delete objects meeting set conditions**
- C. Copy objects to another cloud provider nightly  
  _Why not:_ Lifecycle rules don't copy to other clouds.
- D. Grant IAM roles automatically to new users  
  _Why not:_ IAM grants aren't lifecycle actions.

**Why:** Lifecycle rules take actions, such as changing an object's storage class or deleting it, when conditions such as age are met.

Docs: [Object Lifecycle Management](https://docs.cloud.google.com/storage/docs/lifecycle)

## gcp-pca-233 · 2.2e · concept · medium
A regulator requires that records can't be deleted or changed for six years, and that even administrators can't shorten that period. What should the architect use?

- A. Object Versioning with no other settings  
  _Why not:_ Versioning doesn't prevent deletion.
- B. A lifecycle rule that deletes objects after six years  
  _Why not:_ A deletion rule doesn't prevent early deletion.
- **C. A retention policy locked with Bucket Lock**
- D. A budget alert on the bucket  
  _Why not:_ Budgets track spending.

**Why:** A retention policy prevents deletion or replacement until objects reach the retention period. Locking it with Bucket Lock makes the policy permanent, so it can't be reduced or removed.

Docs: [Bucket Lock](https://docs.cloud.google.com/storage/docs/bucket-lock)

## gcp-pca-234 · 2.2f · concept · easy
A data archive is expected to grow unpredictably over the next five years. Why is Cloud Storage an easy fit for this growth?

- A. Because it requires buying disks in advance  
  _Why not:_ No advance purchases are needed.
- B. Because it has a fixed maximum of 1 TB per project  
  _Why not:_ There's no such small limit.
- C. Because each bucket must be resized by hand monthly  
  _Why not:_ Buckets aren't resized manually.
- **D. Because it scales without pre-provisioning capacity**

**Why:** Cloud Storage scales automatically, so no capacity needs to be provisioned ahead of growth; you pay for what you store.

Docs: [Design an optimal storage strategy for your cloud workload](https://docs.cloud.google.com/architecture/storage-advisor)

## gcp-pca-235 · 2.2d · scenario · easy
A batch job in `us-central1` reads terabytes from a bucket in `asia-east1` each night, and both latency and transfer costs are high. What should the architect change?

- A. Because it requires buying disks well in advance  
  _Why not:_ Machine size doesn't shorten the distance.
- B. Because it allows at most 1 TB in each project  
  _Why not:_ Firewall rules don't affect latency.
- **C. Because each bucket must be resized by hand monthly**
- D. Because it scales with no capacity to pre-provision  
  _Why not:_ Running twice doubles cost.

**Why:** Placing storage in the same region as the compute that processes it reduces latency and avoids cross-region data transfer.

Docs: [Design an optimal storage strategy for your cloud workload](https://docs.cloud.google.com/architecture/storage-advisor)

## gcp-pca-236 · 2.3b · scenario · easy
A team plans to run its primary database on Spot VMs to save money. Why is this a poor fit?

- A. Spot VMs can't have any persistent disks attached to them  
  _Why not:_ Spot VMs can use disks.
- B. Spot VMs always cost more than the equivalent standard VMs  
  _Why not:_ Spot VMs are much cheaper.
- **C. Spot VMs can be preempted anytime, so they suit fault-tolerant work**
- D. Spot VMs are only allowed to run on weekends and holidays  
  _Why not:_ There's no such schedule.

**Why:** Spot VMs are much cheaper but can be preempted at any time, so they fit fault-tolerant workloads such as batch jobs, not stateful primaries.

Docs: [Spot VMs](https://docs.cloud.google.com/compute/docs/instances/spot)

## gcp-pca-237 · 2.3d · scenario · medium
An operations team must apply scheduled OS patches across 2,000 Windows and Linux VMs and report patch compliance. What should the architect configure?

- **A. VM Manager Patch with scheduled deployments**
- B. A separate cron job configured on each VM  
  _Why not:_ Per-VM cron jobs are hard to manage and report on.
- C. Manual RDP and SSH sessions every month  
  _Why not:_ Manual sessions don't scale.
- D. Cloud CDN cache invalidation for the VMs  
  _Why not:_ CDN isn't related to patching.

**Why:** VM Manager's Patch service applies on-demand and scheduled patches and provides patch compliance reporting across large VM fleets.

Docs: [About VM Manager](https://docs.cloud.google.com/compute/docs/vm-manager)

## gcp-pca-238 · 2.3c · scenario · medium
A Cloud Run service must reach a database on a private IP inside a VPC network, and the team wants the simplest supported configuration. What should be set up?

- A. Give the database a public IP open to the internet  
  _Why not:_ A public database is a security risk.
- **B. Direct VPC egress from the Cloud Run service**
- C. Move the service to an on-premises server  
  _Why not:_ That gives up serverless benefits.
- D. Peer Cloud Run directly with the database's disk  
  _Why not:_ Disks aren't network endpoints.

**Why:** Direct VPC egress lets Cloud Run services send traffic to a VPC network without a Serverless VPC Access connector.

Docs: [Direct VPC with a VPC network](https://docs.cloud.google.com/run/docs/configuring/vpc-direct-vpc)

## gcp-pca-239 · 2.3f · concept · easy
A nightly data-cleanup task runs to completion and then stops; it doesn't serve HTTP requests. Which Cloud Run resource fits?

- **A. A Cloud Run job**
- B. A Cloud Run service with min instances  
  _Why not:_ Services are for serving requests.
- C. A global load balancer  
  _Why not:_ Load balancers route traffic.
- D. A Cloud DNS zone  
  _Why not:_ DNS zones resolve names.

**Why:** Cloud Run jobs run tasks to completion, while services respond to requests.

Docs: [What is Cloud Run](https://docs.cloud.google.com/run/docs/overview/what-is-cloud-run)

## gcp-pca-240 · 2.4a · concept · medium
What does Agent Platform Pipelines provide for ML workflows?

- A. A database for storing the ML training labels  
  _Why not:_ It isn't a labels database.
- B. A billing tool for tracking ML project spend  
  _Why not:_ It isn't a billing tool.
- C. A dashboard for website traffic analytics  
  _Why not:_ It isn't a web analytics tool.
- **D. Serverless orchestration of KFP or TFX pipelines**

**Why:** Agent Platform Pipelines lets you automate, monitor, and govern ML systems serverlessly by orchestrating pipelines defined with Kubeflow Pipelines or TFX.

Docs: [Introduction to Gemini Enterprise Agent Platform Pipelines](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/pipelines/introduction)

## gcp-pca-241 · 2.4a · scenario · medium
Data scientists retrain a model by running notebook cells by hand, and results can't be reproduced. What should the architect recommend?

- A. Ask each data scientist to keep personal notes  
  _Why not:_ Notes don't make runs repeatable.
- B. Run the same notebooks on a much bigger VM  
  _Why not:_ A bigger VM doesn't fix manual steps.
- **C. Build it as a pipeline that's rerun and tracked**
- D. Retrain only once a year to avoid any mistakes  
  _Why not:_ Rarely retraining lets models go stale.

**Why:** Pipelines turn ML steps into repeatable, tracked workflows, which improves reproducibility and automation compared with manual notebooks.

Docs: [Introduction to Gemini Enterprise Agent Platform Pipelines](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/pipelines/introduction)

## gcp-pca-242 · 2.4b · scenario · medium
Feature data lives in BigQuery, and the team needs the same features for training and low-latency online serving. What should the architect use?

- A. Separate spreadsheets for training and for serving  
  _Why not:_ Spreadsheets cause skew and don't scale.
- **B. Feature Store, with BigQuery as its data source**
- C. Cloud DNS records that hold the feature values  
  _Why not:_ DNS doesn't store features.
- D. Copies of the data on each serving VM's disk  
  _Why not:_ Local copies drift apart.

**Why:** Feature Store on Agent Platform serves features from BigQuery data for both offline training and online serving, keeping them consistent.

Docs: [About Feature Store on Gemini Enterprise Agent Platform](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/featurestore/latest/overview)

## gcp-pca-243 · 2.4c · concept · medium
When are TPUs typically a better choice than GPUs for ML work?

- A. For general graphics rendering and video games  
  _Why not:_ Rendering suits GPUs.
- B. For workloads with no matrix math involved at all  
  _Why not:_ TPUs accelerate matrix math.
- C. For running ordinary web servers and APIs  
  _Why not:_ Web servers don't need accelerators.
- **D. For large matrix-heavy training with TPU support**

**Why:** TPUs are Google-designed accelerators for large-scale ML workloads dominated by matrix operations. GPUs suit a broader range of workloads.

Docs: [Introduction to Cloud TPU](https://docs.cloud.google.com/tpu/docs/intro-to-tpu)

## gcp-pca-244 · 2.4c · scenario · medium
A training job needs 64 GPUs that are hard to get. The team can wait for capacity but wants all VMs created together and a discount. Which option fits?

- **A. A MIG resize request using the flex-start provisioning model**
- B. Creating one standard VM at a time over several weeks  
  _Why not:_ Piecemeal creation leaves partial, wasted capacity.
- C. Cloud Run functions with GPUs  
  _Why not:_ Functions aren't for large training jobs.
- D. Spot VMs with no checkpoints  
  _Why not:_ Spot VMs can be preempted, losing work without checkpoints.

**Why:** MIG resize requests create VMs all at once when resources are available. With flex-start, they improve the chances of getting high-demand GPUs and come with a discount.

Docs: [About resize requests in a MIG](https://docs.cloud.google.com/compute/docs/instance-groups/about-resize-requests-mig)

## gcp-pca-245 · 2.4c · scenario · easy
A training job writes checkpoints every 10 minutes and can resume after interruption. How can the team cut accelerator costs most?

- **A. Run it on Spot VMs, resuming from checkpoints**
- B. Buy dedicated GPU hardware for on premises  
  _Why not:_ On-premises hardware adds capital cost.
- C. Disable checkpoints to save time per run  
  _Why not:_ Checkpoints are what make Spot safe.
- D. Use the largest machine type available  
  _Why not:_ Bigger machines cost more.

**Why:** Spot VMs offer large discounts but can be preempted. Checkpointed, restartable jobs tolerate preemption well.

Docs: [Spot VMs](https://docs.cloud.google.com/compute/docs/instances/spot)

## gcp-pca-246 · 2.5a · scenario · easy
A media archive wants to automatically detect objects and scenes in thousands of stored video files. Which Google AI API fits?

- A. Speech-to-Text API  
  _Why not:_ Speech-to-Text transcribes audio.
- B. Cloud Translation API  
  _Why not:_ Translation converts text between languages.
- **C. Video Intelligence API**
- D. Cloud DNS API  
  _Why not:_ DNS isn't an AI API.

**Why:** The Video Intelligence API analyzes video content, such as detecting objects and scenes.

Docs: [Video Intelligence API documentation](https://docs.cloud.google.com/video-intelligence/docs)

## gcp-pca-247 · 2.5a · scenario · easy
A call center wants searchable text transcripts of recorded calls. Which Google AI API fits?

- A. Video Intelligence API  
  _Why not:_ Video Intelligence analyzes video, not call audio.
- **B. Speech-to-Text**
- C. Cloud Vision API  
  _Why not:_ Vision analyzes images.
- D. Natural Language API alone  
  _Why not:_ Natural Language analyzes text that already exists.

**Why:** Speech-to-Text converts audio into text transcripts.

Docs: [Cloud Speech-to-Text overview](https://docs.cloud.google.com/speech-to-text/docs/overview)

## gcp-pca-248 · 2.5b · scenario · medium
Employees search across Confluence, Jira, and SharePoint separately and waste time. Leadership wants one AI search and assistant with permission-aware results and custom agents. What fits?

- A. A shared spreadsheet of document links  
  _Why not:_ Spreadsheets don't search content.
- B. Cloud DNS records for each tool  
  _Why not:_ DNS doesn't search content.
- C. A larger intranet web server  
  _Why not:_ A bigger server doesn't unify search.
- **D. Gemini Enterprise with prebuilt connectors**

**Why:** Gemini Enterprise provides intranet search, an AI assistant, and an agent platform, with prebuilt connectors to tools such as Confluence, Jira, and SharePoint, and permissions-aware access.

Docs: [What is Gemini Enterprise?](https://docs.cloud.google.com/gemini/enterprise/docs)

## gcp-pca-249 · 2.5b · scenario · medium
A legal team wants an AI research tool that answers and summarizes from their own PDFs and documents, with enterprise security and compliance. What fits?

- A. A public chatbot with no data controls  
  _Why not:_ Public tools lack enterprise controls.
- **B. Gemini Notebook for business (NotebookLM)**
- C. Cloud Storage lifecycle rules on the bucket  
  _Why not:_ Lifecycle rules don't answer questions.
- D. A Cloud Run job that prints each document  
  _Why not:_ Printing doesn't summarize content.

**Why:** Gemini Notebook for business, the enterprise version of NotebookLM, grounds its answers in the sources users add, such as PDFs and Docs, with enterprise security and compliance.

Docs: [What is Gemini Notebook for business?](https://docs.cloud.google.com/gemini/enterprise/notebooklm-enterprise/docs/overview)

## gcp-pca-250 · 2.5c · concept · medium
A solution needs an open model that the team can run under its own control alongside Gemini. Where on Agent Platform does it find and deploy such models?

- A. Cloud Billing reports  
  _Why not:_ Billing reports show costs.
- B. VPC firewall rules  
  _Why not:_ Firewall rules control traffic.
- **C. Model Garden**
- D. Cloud DNS zones  
  _Why not:_ DNS zones resolve names.

**Why:** Model Garden provides access to Google's models plus third-party and open models that can be integrated into solutions.

Docs: [Overview of models on Agent Platform](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/overview)
