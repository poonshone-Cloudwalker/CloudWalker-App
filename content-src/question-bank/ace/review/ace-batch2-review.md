# ACE batch 2 (Operations: compute, gcp-ace-226..251)

All drafts (`origin: generated-practice`, `reviewStatus: draft`). Bold = correct answer.

## gcp-ace-226 · 4.1b · scenario · easy
An engineer wants a quick list of only the VMs that are currently running in the project, across all zones. Which command fits?

- **A. gcloud compute instances list --filter="status=RUNNING"**
- B. gcloud compute zones list --filter="status=RUNNING"  
  _Why not:_ That lists zones, not VMs.
- C. gcloud compute images list --filter="status=RUNNING"  
  _Why not:_ That lists images.
- D. gcloud compute disks list --filter="status=RUNNING"  
  _Why not:_ That lists disks.

**Why:** `gcloud compute instances list` lists VMs across zones, and a filter on status narrows it to running instances.

Docs: [Compute Engine instances](https://docs.cloud.google.com/compute/docs/instances)

## gcp-ace-227 · 4.1c · concept · hard
A team must back up a VM with three attached disks, including its configuration, metadata, and permissions, in one resource. What is the right choice compared with disk snapshots?

- A. Three standard snapshots, since snapshots also capture VM metadata  
  _Why not:_ Snapshots capture one disk's data, not VM configuration.
- B. A custom image, since images capture multiple disks  
  _Why not:_ Custom images capture a single disk.
- C. An instance template, since templates store disk data  
  _Why not:_ Instance templates don't store disk data.
- **D. A machine image, which stores the configuration and data from multiple disks**

**Why:** A machine image stores all the configuration, metadata, permissions, and data from multiple disks of an instance. Standard snapshots back up a single disk's data.

Docs: [Machine images](https://docs.cloud.google.com/compute/docs/machine-images)

## gcp-ace-228 · 4.1c · concept · hard
Why shouldn't an instant snapshot be relied on as the only backup of a disk?

- A. Because instant snapshots can't be restored to a disk at all  
  _Why not:_ They can be restored quickly.
- B. Because instant snapshots are stored only on offline tape  
  _Why not:_ They aren't stored on tape.
- **C. Because they last only until the source disk is deleted**
- D. Because instant snapshots cost more than any other backup  
  _Why not:_ Cost isn't the main issue.

**Why:** Instant snapshots are deleted when the source disk is deleted. Standard and archive snapshots are kept independently of the source disk.

Docs: [About archive and standard disk snapshots](https://docs.cloud.google.com/compute/docs/disks/snapshots)

## gcp-ace-229 · 4.1c · scenario · easy
A compliance rule requires keeping disk backups for seven years, and they'll almost never be restored. Which snapshot type fits best?

- **A. Archive snapshots**
- B. Instant snapshots  
  _Why not:_ Instant snapshots don't outlive the source disk.
- C. A running copy of the VM  
  _Why not:_ A running VM is costly and isn't a backup.
- D. A larger boot disk  
  _Why not:_ Disk size isn't a backup.

**Why:** Archive snapshots cost less and suit long-term retention for compliance and audit when access is rare.

Docs: [About archive and standard disk snapshots](https://docs.cloud.google.com/compute/docs/disks/snapshots)

## gcp-ace-230 · 4.1m · scenario · hard
An engineer wants to change the number of GPUs attached to an existing VM. What must happen first?

- A. The VM's boot disk must be deleted  
  _Why not:_ The boot disk is kept.
- **B. The VM must be stopped before its GPU configuration is edited**
- C. The VM's project must be moved to a new folder  
  _Why not:_ Folder moves don't affect GPUs.
- D. Nothing; GPUs can be changed while the VM keeps running  
  _Why not:_ The VM must be stopped first.

**Why:** To change the number of GPUs on an instance, you stop it and then edit its configuration.

Docs: [Add or remove GPUs](https://docs.cloud.google.com/compute/docs/gpus/add-remove-gpus)

## gcp-ace-231 · 4.1a · scenario · easy
An administrator needs to connect to a new Windows Server VM with Remote Desktop but has no credentials yet. What should they do?

- A. Use OS Login SSH keys to sign in over RDP  
  _Why not:_ SSH keys aren't used for RDP sign-in.
- B. Reboot the VM into Windows safe mode first  
  _Why not:_ Safe mode doesn't create credentials.
- **C. Generate a Windows password for a user**
- D. Attach a GPU so that RDP is enabled  
  _Why not:_ GPUs are unrelated to RDP access.

**Why:** For Windows VMs, you can generate a password for a user account and then connect with Remote Desktop.

Docs: [Manage accounts and credentials on Windows VMs](https://docs.cloud.google.com/compute/docs/instances/windows/generating-credentials)

## gcp-ace-232 · 4.1c · scenario · hard
A security team publishes a hardened image each month in an image family. A flaw is found in last month's image, and teams must stop creating VMs from it. What should the team do?

- A. Delete every VM that has ever used the image  
  _Why not:_ Deleting every VM is disruptive and unnecessary.
- B. Rename the image family each month  
  _Why not:_ Renaming families breaks automation.
- C. Copy the image into every project  
  _Why not:_ Copying spreads the flawed image.
- **D. Set the flawed image's state to deprecated or obsolete**

**Why:** Image deprecation states let you warn about or block the use of an outdated image, while the image family continues to point users to the newest image.

Docs: [Image management best practices](https://docs.cloud.google.com/compute/docs/images/image-management-best-practices)

## gcp-ace-233 · 4.1c · scenario · medium
A central team keeps hardened images in project `img-prod`. Application teams in other projects must create VMs from them without being able to change them. What should be granted?

- **A. Compute Image User on the images**
- B. Compute Storage Admin on img-prod  
  _Why not:_ Storage Admin allows creating and deleting images.
- C. Project Owner on the img-prod project  
  _Why not:_ Owner grants far too much.
- D. Editor on every application project  
  _Why not:_ Editor on their own projects doesn't grant use of img-prod images.

**Why:** The Compute Image User role lets users list, read, and use images in their requests without other permissions on them.

Docs: [Manage access to custom images](https://docs.cloud.google.com/compute/docs/images/managing-access-custom-images)

## gcp-ace-234 · 4.2d · concept · easy
Which command lists the nodes in the GKE cluster that kubectl is currently configured to use?

- A. gcloud compute zones list  
  _Why not:_ That lists zones.
- **B. kubectl get nodes**
- C. gcloud services list  
  _Why not:_ That lists enabled APIs.
- D. kubectl config view --raw  
  _Why not:_ That shows kubeconfig settings, not nodes.

**Why:** `kubectl get nodes` lists the cluster's nodes and their status.

Docs: [Install kubectl and configure cluster access](https://docs.cloud.google.com/kubernetes-engine/docs/how-to/cluster-access-for-kubectl)

## gcp-ace-235 · 4.2d · scenario · easy
An engineer exposed a Deployment with a LoadBalancer Service and wants to find its external IP address. Which command shows it?

- A. kubectl get pods  
  _Why not:_ Pods don't show the load balancer's IP.
- B. kubectl get nodes  
  _Why not:_ Node IPs aren't the Service's external IP.
- C. kubectl get configmaps  
  _Why not:_ ConfigMaps hold configuration data.
- **D. kubectl get services**

**Why:** `kubectl get services` lists Services, including the external IP of a LoadBalancer Service.

Docs: [Install kubectl and configure cluster access](https://docs.cloud.google.com/kubernetes-engine/docs/how-to/cluster-access-for-kubectl)

## gcp-ace-236 · 4.2f · scenario · easy
A GKE Standard cluster needs a second group of nodes with a different machine type for a new workload. What should the engineer do?

- **A. Create a new node pool with the required machine type**
- B. Delete the cluster and create a new one  
  _Why not:_ Recreating the cluster is unnecessary.
- C. Change the machine type of the control plane  
  _Why not:_ The control plane is Google-managed.
- D. Add more Pods to the default node pool  
  _Why not:_ More Pods don't change machine types.

**Why:** Node pools are groups of nodes with the same configuration. Adding a node pool lets a cluster run nodes with different machine types.

Docs: [Add and manage node pools](https://docs.cloud.google.com/kubernetes-engine/docs/how-to/node-pools)

## gcp-ace-237 · 4.2f · scenario · easy
A node pool should grow when Pods can't be scheduled for lack of capacity, and shrink when nodes are underused, staying between 2 and 10 nodes. What should be configured?

- A. A HorizontalPodAutoscaler with 2 to 10 replicas  
  _Why not:_ HPA scales Pods, not nodes.
- B. A fixed node count of 10 on the node pool  
  _Why not:_ A fixed count doesn't scale.
- **C. Cluster autoscaler on the pool, min 2 and max 10**
- D. A larger machine type for every node in the pool  
  _Why not:_ Bigger machines don't add autoscaling.

**Why:** The cluster autoscaler adds and removes nodes in a node pool based on Pod scheduling needs, within the configured minimum and maximum.

Docs: [About GKE cluster autoscaling](https://docs.cloud.google.com/kubernetes-engine/docs/concepts/cluster-autoscaler)

## gcp-ace-238 · 4.2f · concept · medium
What happens to running Pods when a node pool is deleted from a GKE cluster?

- A. They keep running on the deleted nodes indefinitely  
  _Why not:_ The nodes are removed.
- B. They are live-migrated with no restart at all  
  _Why not:_ Pods are restarted elsewhere, not live-migrated.
- C. They are converted into Compute Engine VMs  
  _Why not:_ Pods aren't converted to VMs.
- **D. Nodes are drained and Pods rescheduled elsewhere**

**Why:** Deleting a node pool drains and removes its nodes. Pods managed by controllers are rescheduled onto other nodes if there is capacity.

Docs: [Add and manage node pools](https://docs.cloud.google.com/kubernetes-engine/docs/how-to/node-pools)

## gcp-ace-239 · 4.2i · concept · hard
In GKE Autopilot, what happens if a Pod specification doesn't set CPU and memory requests?

- A. The Pod is rejected and never runs  
  _Why not:_ Autopilot applies defaults rather than rejecting.
- **B. Autopilot applies default requests**
- C. The Pod gets a whole node to itself  
  _Why not:_ Pods don't get whole nodes by default.
- D. The Pod runs with no resources at all  
  _Why not:_ Pods always get some resources.

**Why:** Autopilot applies default values to Pods that don't specify requests, and enforces minimum and maximum values, so setting requests deliberately keeps workloads efficient.

Docs: [Resource requests in Autopilot](https://docs.cloud.google.com/kubernetes-engine/docs/concepts/autopilot-resource-requests)

## gcp-ace-240 · 4.2h · concept · hard
A team wants both horizontal and vertical Pod autoscaling on a Deployment. What does GKE advise against?

- A. Using HPA on custom metrics while VPA adjusts requests  
  _Why not:_ That combination is allowed.
- **B. Standard HPA and VPA together on CPU or memory**
- C. Using a HorizontalPodAutoscaler on a Deployment  
  _Why not:_ HPA works on Deployments.
- D. Running VPA in recommendation-only mode  
  _Why not:_ Recommendation mode doesn't change Pods.

**Why:** Unless you use specific supported combinations, you shouldn't use standard HPA together with standard VPA on CPU or memory, because they conflict. HPA on other metrics, or multidimensional autoscaling, can be combined.

Docs: [Horizontal Pod autoscaling](https://docs.cloud.google.com/kubernetes-engine/docs/concepts/horizontalpodautoscaler)

## gcp-ace-241 · 4.2k · scenario · hard
On GKE, a team wants to send 90% of HTTP traffic to version 1 of a service and 10% to version 2, managed declaratively. What should it use?

- A. Two clusters behind different DNS names  
  _Why not:_ Separate clusters don't split traffic by percentage.
- B. A NodePort Service opened on each node  
  _Why not:_ NodePort doesn't split traffic by weight.
- **C. A Gateway HTTPRoute with weighted backends**
- D. A larger node pool reserved for version 2  
  _Why not:_ Node pool size doesn't route traffic.

**Why:** With the Gateway API, an HTTPRoute can split traffic across backend Services by weight, such as 90/10.

Docs: [Deploying Gateways](https://docs.cloud.google.com/kubernetes-engine/docs/how-to/deploying-gateways)

## gcp-ace-242 · 4.2e · scenario · hard
A new Pod is stuck in ImagePullBackOff. What is the best first step to find the cause?

- A. Delete the cluster and recreate it from scratch  
  _Why not:_ Recreating the cluster won't fix the cause.
- B. Increase the size of the node pool right away  
  _Why not:_ More nodes don't fix pull errors.
- C. Restart Cloud Shell and try the deployment again  
  _Why not:_ Cloud Shell isn't involved.
- **D. Run kubectl describe pod and read the events**

**Why:** `kubectl describe pod` shows events with the exact image pull error, such as a wrong image path or missing permissions on the registry.

Docs: [Troubleshoot image pulls](https://docs.cloud.google.com/kubernetes-engine/docs/troubleshooting/image-pulls)

## gcp-ace-243 · 4.3a · concept · easy
What happens when you change the configuration of a Cloud Run service, such as an environment variable?

- A. The running revision is edited in place  
  _Why not:_ Revisions are immutable.
- B. The service is deleted and recreated  
  _Why not:_ The service is kept.
- **C. A new, immutable revision is created**
- D. Nothing changes until the project is restarted  
  _Why not:_ Projects aren't restarted.

**Why:** Deploying to a Cloud Run service or changing its configuration creates a new, immutable revision.

Docs: [Manage revisions](https://docs.cloud.google.com/run/docs/managing/revisions)

## gcp-ace-244 · 4.3a · scenario · easy
Before rolling back, an on-call engineer needs every revision of the Cloud Run service `checkout`. Which command lists them?

- **A. gcloud run revisions list --service=checkout**
- B. gcloud compute instances list --filter=checkout  
  _Why not:_ That lists VMs.
- C. gcloud services list --enabled  
  _Why not:_ That lists APIs.
- D. kubectl get pods  
  _Why not:_ kubectl is for GKE.

**Why:** `gcloud run revisions list` lists a service's revisions.

Docs: [Manage revisions](https://docs.cloud.google.com/run/docs/managing/revisions)

## gcp-ace-245 · 4.3b · scenario · hard
A team deploys a Cloud Run function and wants to test a new version on a tag URL without sending it live traffic. How?

- A. Functions can't use revisions, so create a second project  
  _Why not:_ Functions do use revisions.
- **B. Deploy with --no-traffic and a tag, the same as for a service**
- C. Edit the live function's code in place  
  _Why not:_ Code can't be edited in place.
- D. Use a Compute Engine instance group  
  _Why not:_ Instance groups aren't involved.

**Why:** Cloud Run functions deploy as Cloud Run services with revisions, so you can deploy with `--no-traffic` and `--tag` and test the tagged URL.

Docs: [Rollbacks, gradual rollouts, and traffic migration](https://docs.cloud.google.com/run/docs/rollouts-rollbacks-traffic-migration)

## gcp-ace-246 · 4.3c · concept · hard
What tradeoff does setting minimum instances above zero on a Cloud Run service involve?

- A. It removes all request limits but blocks scaling up  
  _Why not:_ Services still scale up.
- B. It disables revisions and traffic splitting  
  _Why not:_ Revisions still work.
- **C. It reduces cold starts, but idle instances are kept and billed**
- D. It makes the service private to the project  
  _Why not:_ Access settings are separate.

**Why:** Minimum instances keep instances ready to serve, which reduces cold-start latency, but those instances incur cost even when idle.

Docs: [Set minimum instances for services](https://docs.cloud.google.com/run/docs/configuring/min-instances)

## gcp-ace-247 · 4.3b · scenario · easy
After a new revision fails, which command sends all traffic back to the previous revision `pay-00041`?

- A. gcloud run services delete pay --region=REGION --quiet  
  _Why not:_ Deleting the service causes an outage.
- B. gcloud run deploy pay --no-traffic --image=IMAGE_URL  
  _Why not:_ --no-traffic deploys a new revision.
- C. gcloud run revisions delete pay-00041 --region=REGION  
  _Why not:_ Deleting the good revision is wrong.
- **D. gcloud run services update-traffic pay --to-revisions=pay-00041=100**

**Why:** `gcloud run services update-traffic` with `--to-revisions=REVISION=100` routes all traffic to that revision.

Docs: [Rollbacks, gradual rollouts, and traffic migration](https://docs.cloud.google.com/run/docs/rollouts-rollbacks-traffic-migration)

## gcp-ace-248 · 4.7a · scenario · hard
A developer has an agent's container image in Artifact Registry and wants it running remotely to handle requests. Where can it be deployed directly?

- **A. Agent Runtime on Agent Platform**
- B. A Cloud Storage static website  
  _Why not:_ Static websites can't run agents.
- C. Cloud DNS as a TXT record  
  _Why not:_ DNS records don't run code.
- D. A Cloud Billing export dataset  
  _Why not:_ Billing datasets hold cost data.

**Why:** Agent Runtime deploys agents to handle requests remotely, from sources including local files, a Dockerfile, or a container image in Artifact Registry.

Docs: [Deploy an agent](https://docs.cloud.google.com/gemini-enterprise-agent-platform/scale/runtime/deploy-an-agent)

## gcp-ace-249 · 4.7b · concept · easy
What do Colab Enterprise notebooks in BigQuery let analysts do?

- A. Only run single SQL queries with no other code at all  
  _Why not:_ Notebooks go beyond single SQL queries.
- **B. Combine SQL, Python, text, and charts in one notebook**
- C. Create and manage VPC firewall rules for the project  
  _Why not:_ Firewall rules aren't managed in notebooks.
- D. Create billing accounts and link projects to them  
  _Why not:_ Billing accounts aren't created in notebooks.

**Why:** Colab Enterprise notebooks in BigQuery combine SQL queries with Python code, rich text, and visualizations for end-to-end data science workflows.

Docs: [Notebooks and programmatic analysis tools](https://docs.cloud.google.com/bigquery/docs/notebooks-introduction)

## gcp-ace-250 · 4.7c · scenario · hard
A platform team wants every developer to get the same secure, preconfigured development environment without installing tools locally. What should it set up?

- A. A shared laptop that developers take turns using  
  _Why not:_ Shared laptops don't scale or stay secure.
- B. A wiki page listing tools to install by hand  
  _Why not:_ Manual installs drift and vary.
- **C. Cloud Workstations with a workstation configuration**
- D. One large VM that every developer uses as root  
  _Why not:_ Shared root access is insecure.

**Why:** Cloud Workstations provides managed development environments. A workstation configuration defines the environment reproducibly for every developer.

Docs: [Cloud Workstations overview](https://docs.cloud.google.com/workstations/docs/overview)

## gcp-ace-251 · 4.7c · scenario · easy
The platform team updates a Cloud Workstations configuration with a new tool version. When do developers' workstations pick up the change?

- A. Only after each developer reinstalls their laptop  
  _Why not:_ Laptops aren't involved.
- B. Never; existing workstations keep the old setup  
  _Why not:_ Changes do apply.
- C. Only when the project moves to a new folder  
  _Why not:_ Folder moves are unrelated.
- **D. The next time that each workstation starts**

**Why:** Updates to a workstation configuration automatically apply to workstations the next time they start.

Docs: [Cloud Workstations overview](https://docs.cloud.google.com/workstations/docs/overview)
