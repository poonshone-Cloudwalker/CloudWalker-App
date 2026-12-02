# ACE batch 3 (Operations: data, networking, monitoring, gcp-ace-252..275)

All drafts (`origin: generated-practice`, `reviewStatus: draft`). Bold = correct answer.

## gcp-ace-252 · 4.4a · concept · hard
What changes when uniform bucket-level access is enabled on a Cloud Storage bucket?

- A. Objects become public to anyone on the internet  
  _Why not:_ It doesn't make objects public.
- B. Each object gets its own separate IAM policy  
  _Why not:_ IAM is set at the bucket level, not per object.
- **C. ACLs are disabled, so only bucket-level IAM grants access**
- D. The bucket's storage class changes to Archive  
  _Why not:_ Storage class is unaffected.

**Why:** With uniform bucket-level access, ACLs are disabled and only bucket-level IAM permissions grant access to the bucket and its objects.

Docs: [Uniform bucket-level access](https://docs.cloud.google.com/storage/docs/uniform-bucket-level-access)

## gcp-ace-253 · 4.4a · scenario · easy
A bucket holds sensitive exports, and the team wants a guarantee that no one can ever make its data public, even by mistake. What should it enable?

- **A. Public access prevention on the bucket**
- B. Object Versioning on the bucket  
  _Why not:_ Versioning keeps object versions; it doesn't block public access.
- C. The Nearline storage class  
  _Why not:_ Storage class doesn't control access.
- D. A lifecycle rule that deletes old objects  
  _Why not:_ Lifecycle rules manage age, not access.

**Why:** Public access prevention stops data in a bucket from being made publicly accessible.

Docs: [Public access prevention](https://docs.cloud.google.com/storage/docs/public-access-prevention)

## gcp-ace-254 · 4.4c · scenario · hard
An engineer needs to run a quick SQL query against a Spanner database from the command line. Which command fits?

- A. bq query --use_legacy_sql=false 'SELECT ...' --project_id=P  
  _Why not:_ bq queries BigQuery.
- **B. gcloud spanner databases execute-sql DB --instance=I --sql='...'**
- C. gcloud sql connect INSTANCE --user=root --database=DB  
  _Why not:_ gcloud sql connect is for Cloud SQL.
- D. cbt -project=P -instance=I read TABLE count=10  
  _Why not:_ cbt reads Bigtable tables.

**Why:** `gcloud spanner databases execute-sql` runs a SQL statement against a Spanner database.

Docs: [Query syntax in GoogleSQL](https://docs.cloud.google.com/spanner/docs/reference/standard-sql/query-syntax)

## gcp-ace-255 · 4.4d · concept · hard
When estimating BigQuery storage costs, how is a table that hasn't been modified for 90 consecutive days priced?

- A. At about double the active storage price  
  _Why not:_ Long-term storage costs less, not more.
- B. It is deleted automatically to save money  
  _Why not:_ Tables aren't deleted.
- C. At the same price as active storage  
  _Why not:_ The price drops for long-term storage.
- **D. As long-term storage, at about 50% lower price**

**Why:** BigQuery charges active storage for tables or partitions modified in the last 90 days. Data unmodified for 90 consecutive days moves to long-term storage, priced about 50% lower, with no change in performance.

Docs: [BigQuery pricing](https://cloud.google.com/bigquery/pricing)

## gcp-ace-256 · 4.4f · scenario · easy
A nightly BigQuery load failed, and the on-call engineer has its job ID. How can they see the job's status and error messages in the CLI?

- **A. bq show --job=true JOB_ID**
- B. gcloud compute instances describe JOB_ID  
  _Why not:_ That describes a VM.
- C. gcloud services list --enabled  
  _Why not:_ That lists APIs.
- D. kubectl describe job JOB_ID  
  _Why not:_ kubectl is for Kubernetes jobs.

**Why:** `bq show` with `--job=true` and a job ID shows a BigQuery job's details, including its status and errors.

Docs: [Manage jobs](https://docs.cloud.google.com/bigquery/docs/managing-jobs)

## gcp-ace-257 · 4.4g · concept · easy
What does Database Center provide?

- A. A tool for designing database schemas by hand  
  _Why not:_ It isn't a schema design tool.
- B. A full replacement for all database backups  
  _Why not:_ Backups are still needed.
- **C. A single AI-assisted view of fleet health**
- D. A way to move databases between organizations  
  _Why not:_ It doesn't move databases.

**Why:** Database Center is an AI-assisted dashboard giving one centralized view across a database fleet, with health issues and recommendations.

Docs: [Database Center overview](https://docs.cloud.google.com/database-center/docs/overview)

## gcp-ace-258 · 4.4h · scenario · hard
A team creates a Cloud SQL instance with a customer-managed key, but creation fails with a permission error on the key. What is most likely missing?

- A. A public IP address on the Cloud SQL instance  
  _Why not:_ IP settings don't affect key access.
- B. An Archive storage class on the backup bucket  
  _Why not:_ Storage class doesn't affect key access.
- C. A larger machine type for the instance  
  _Why not:_ Machine size doesn't affect key access.
- **D. The Cloud SQL service agent's permission on the key**

**Why:** With CMEK, the service's service agent must be allowed to use the Cloud KMS key to encrypt and decrypt, typically through the CryptoKey Encrypter/Decrypter role.

Docs: [About customer-managed encryption keys (CMEK)](https://docs.cloud.google.com/sql/docs/mysql/cmek)

## gcp-ace-259 · 4.4e · scenario · medium
A Spanner table was corrupted by a bad batch job. The team has a backup from last night and wants to recover. How does a Spanner backup restore work?

- A. The backup overwrites the live database in place  
  _Why not:_ It doesn't overwrite the live database.
- **B. The backup is restored to a new database**
- C. Backups can only be read, never restored  
  _Why not:_ Backups can be restored.
- D. The instance must be deleted first  
  _Why not:_ The instance is kept.

**Why:** Restoring a Spanner backup creates a new database from the backup, rather than overwriting the existing database.

Docs: [Backups overview](https://docs.cloud.google.com/spanner/docs/backup)

## gcp-ace-260 · 4.5a · scenario · easy
A subnet is running out of IP addresses for new VMs. What can the engineer do without recreating the subnet?

- **A. Expand the subnet's primary IPv4 range**
- B. Shrink the range of a neighboring subnet  
  _Why not:_ Primary ranges can't be shrunk.
- C. Change the VPC to auto mode  
  _Why not:_ Changing modes doesn't add addresses.
- D. Delete the VPC's firewall rules  
  _Why not:_ Firewall rules don't affect IP capacity.

**Why:** A subnet's primary IPv4 range can be expanded in place, as long as it doesn't overlap other ranges.

Docs: [Quickstart: Create and manage VPC networks](https://docs.cloud.google.com/vpc/docs/create-modify-vpc-networks)

## gcp-ace-261 · 4.5a · concept · hard
Why should an engineer expand a subnet's primary IPv4 range conservatively?

- A. Because expansion deletes all VMs in the subnet  
  _Why not:_ VMs aren't deleted.
- **B. Because it can't be undone and can't be shrunk**
- C. Because expanded subnets can't use firewall rules  
  _Why not:_ Firewall rules still apply.
- D. Because expansion moves the subnet to a new region  
  _Why not:_ The subnet stays in its region.

**Why:** Expanding a subnet's primary IPv4 range can't be undone, and the range can't be shrunk, so it may conflict with future connected networks.

Docs: [Quickstart: Create and manage VPC networks](https://docs.cloud.google.com/vpc/docs/create-modify-vpc-networks)

## gcp-ace-262 · 4.5c · scenario · hard
All traffic to an on-premises range must pass through a network appliance VM that inspects it. What should the engineer add?

- A. A firewall rule that allows the range  
  _Why not:_ Firewall rules allow or deny traffic; they don't route it.
- B. A Cloud DNS private zone for the range  
  _Why not:_ DNS zones resolve names, not route packets.
- **C. A static route with the appliance as next hop**
- D. A larger machine type for the appliance VM  
  _Why not:_ Machine size doesn't change routing.

**Why:** A route has a destination range and a next hop. A custom static route can send traffic for the on-premises range to the appliance VM as its next hop.

Docs: [Routes](https://docs.cloud.google.com/vpc/docs/routes)

## gcp-ace-263 · 4.5d · scenario · easy
Internal services must resolve names such as `db.internal.example.com` only from within the company's VPC networks. What should the engineer create?

- A. A public Cloud DNS managed zone  
  _Why not:_ Public zones are visible on the internet.
- B. A Cloud NAT gateway on the router  
  _Why not:_ Cloud NAT handles outbound traffic.
- C. An external Application Load Balancer  
  _Why not:_ Load balancers distribute traffic.
- **D. A private zone for those VPC networks**

**Why:** Private DNS zones are visible only to the VPC networks you authorize, so internal names resolve only inside them.

Docs: [Create, modify, and delete zones](https://docs.cloud.google.com/dns/docs/zones)

## gcp-ace-264 · 4.5e · concept · hard
A folder has a hierarchical firewall policy, and a project in it has VPC firewall rules. Which rules does Google Cloud evaluate first for traffic to a VM?

- **A. The hierarchical firewall policy rules**
- B. The VPC firewall rules in the project  
  _Why not:_ Project rules are evaluated after hierarchical policies.
- C. Whichever rule was created most recently  
  _Why not:_ Creation time doesn't set the order.
- D. Only the rule with the lowest port number  
  _Why not:_ Port numbers don't set the order.

**Why:** Hierarchical firewall policy rules are evaluated before other policies and VPC firewall rules, so organization or folder controls apply first.

Docs: [Firewall policies and rules](https://docs.cloud.google.com/firewall/docs/firewall-policies-overview)

## gcp-ace-265 · 4.6a · scenario · easy
The team wants an alert only when a VM's CPU utilization stays above 90% for 10 minutes, not for brief spikes. What should it configure?

- A. An uptime check on the VM's IP address  
  _Why not:_ Uptime checks test reachability, not CPU.
- **B. A threshold alert with a 10-minute window**
- C. A log sink that routes to BigQuery  
  _Why not:_ Sinks route logs; they don't alert on CPU.
- D. A billing budget alert at 90 percent  
  _Why not:_ Budgets track spend.

**Why:** Metric-based alerting policies can require a condition to hold for a set duration before firing, which filters out brief spikes.

Docs: [Behavior of metric-based alerting policies](https://docs.cloud.google.com/monitoring/alerts/concepts-indepth)

## gcp-ace-266 · 4.6c · scenario · easy
A security team wants records of the network flows sent and received by VMs in a subnet, for traffic analysis. What should be enabled?

- **A. VPC Flow Logs on the subnet**
- B. Data Access audit logs on the project  
  _Why not:_ Data Access logs record API data access.
- C. Object Versioning on a bucket  
  _Why not:_ Versioning is for objects.
- D. Cloud Profiler on the VMs  
  _Why not:_ Profiler analyzes code performance.

**Why:** VPC Flow Logs record samples of network flows sent and received by VM instances, enabled per subnet or by other supported scopes.

Docs: [VPC Flow Logs](https://docs.cloud.google.com/vpc/docs/flow-logs)

## gcp-ace-267 · 4.6c · concept · easy
What does enabling logging on a firewall rule provide?

- A. A copy of every file transferred  
  _Why not:_ It doesn't copy file contents.
- B. Automatic blocking of all traffic  
  _Why not:_ Logging doesn't change enforcement.
- C. Faster network throughput for VMs  
  _Why not:_ Logging doesn't speed traffic.
- **D. Records of allowed or denied connections**

**Why:** Firewall rules logging records connections matched by a rule, showing whether they were allowed or denied, to help audit and troubleshoot.

Docs: [Firewall policy rules logging overview](https://docs.cloud.google.com/firewall/docs/firewall-rules-logging)

## gcp-ace-268 · 4.6c · concept · hard
An auditor asks who read data in a Cloud Storage bucket last week, but no records exist. What is the most likely reason?

- A. Admin Activity logs were deleted by Google last week  
  _Why not:_ Admin Activity logs don't record reads.
- **B. Data Access logs are off by default and weren't enabled**
- C. Cloud Storage never writes any audit logs at all  
  _Why not:_ Cloud Storage supports audit logs.
- D. The bucket used the Standard storage class  
  _Why not:_ Storage class doesn't affect logging.

**Why:** Data Access audit logs, which record reads of user data, are disabled by default for most services and must be explicitly enabled.

Docs: [Enable Data Access audit logs](https://docs.cloud.google.com/logging/docs/audit/configure-data-access)

## gcp-ace-269 · 4.6d · scenario · hard
A company must stream selected Google Cloud logs to an on-premises SIEM in near real time. What should the engineer configure?

- A. A log bucket with 30-day retention  
  _Why not:_ Log buckets store logs in Cloud Logging.
- B. A daily CSV download from the console  
  _Why not:_ Manual downloads aren't real time.
- **C. A sink routing the logs to Pub/Sub for the SIEM**
- D. A Cloud Monitoring dashboard for the logs  
  _Why not:_ Dashboards display metrics.

**Why:** Log sinks can route matching logs to Pub/Sub, from which external systems, such as an on-premises SIEM, can consume them.

Docs: [Route logs to supported destinations](https://docs.cloud.google.com/logging/docs/export/configure_export_v2)

## gcp-ace-270 · 4.6e · scenario · medium
An analyst wants to query application logs with SQL, without first copying them into BigQuery. What should be used?

- **A. Observability Analytics on the log bucket**
- B. A Cloud Storage lifecycle rule on logs  
  _Why not:_ Lifecycle rules manage objects.
- C. A firewall rule with logging turned on  
  _Why not:_ Firewall logging doesn't query logs.
- D. A Compute Engine snapshot schedule  
  _Why not:_ Snapshots back up disks.

**Why:** Upgrading a log bucket lets Observability Analytics query its logs with SQL. A linked BigQuery dataset is needed only to use BigQuery tools.

Docs: [Query and analyze logs with Observability Analytics](https://docs.cloud.google.com/logging/docs/analyze/query-and-view)

## gcp-ace-271 · 4.6f · scenario · easy
In Logs Explorer, an engineer wants only entries with severity ERROR or higher. Which query fits?

- A. resource.type="gce_instance"  
  _Why not:_ That filters by resource type.
- B. logName:"activity"  
  _Why not:_ That filters by log name.
- C. textPayload:"hello"  
  _Why not:_ That matches text.
- **D. severity>=ERROR**

**Why:** In the Logging query language, `severity>=ERROR` matches entries with ERROR severity or higher.

Docs: [Logging query language](https://docs.cloud.google.com/logging/docs/view/logging-query-language)

## gcp-ace-272 · 4.6h · scenario · hard
A Cloud SQL for MySQL database is slow during business hours, and the team wants to find which queries consume the most load. What should it use?

- **A. Query insights for Cloud SQL**
- B. VPC Flow Logs for the subnet  
  _Why not:_ Flow Logs show network flows, not queries.
- C. Cloud Billing cost reports  
  _Why not:_ Billing reports show costs.
- D. Cloud Storage Object Versioning  
  _Why not:_ Versioning is for Cloud Storage.

**Why:** Query insights helps detect, diagnose, and prevent query performance problems in Cloud SQL by showing which queries drive load.

Docs: [Use query insights to improve query performance](https://docs.cloud.google.com/sql/docs/mysql/using-query-insights)

## gcp-ace-273 · 4.6i · concept · easy
What does Personalized Service Health show an operations team?

- A. Its employees' personal health records  
  _Why not:_ It doesn't show personal health data.
- **B. Google Cloud incidents that affect its projects**
- C. Only last year's billing totals by service  
  _Why not:_ It isn't a billing tool.
- D. A list of all public websites on the internet  
  _Why not:_ It doesn't list websites.

**Why:** Personalized Service Health identifies Google Cloud service health events that are relevant to an organization's projects.

Docs: [Personalized Service Health overview](https://docs.cloud.google.com/service-health/docs/overview)

## gcp-ace-274 · 4.6m · scenario · easy
Finance suspects that some VMs are running but doing nothing. How can the engineer find and act on them?

- A. Delete VMs at random to see who complains  
  _Why not:_ Random deletion is risky.
- B. Increase every VM's machine type to be safe  
  _Why not:_ Bigger VMs raise costs.
- **C. Use idle VM recommendations and stop idle VMs**
- D. Enable Data Access audit logs on the project  
  _Why not:_ Audit logs don't find idle VMs.

**Why:** Idle VM recommendations, part of Active Assist, identify idle instances so they can be stopped to reduce waste and cost.

Docs: [View and apply idle VM recommendations](https://docs.cloud.google.com/compute/docs/instances/viewing-and-applying-idle-vm-recommendations)

## gcp-ace-275 · 4.6n · concept · hard
What is Cloud Hub designed to give operations teams?

- A. A replacement for the company's VPC networks  
  _Why not:_ It doesn't replace networking.
- B. A service for storing container images  
  _Why not:_ Images go in Artifact Registry.
- C. A billing account for each application  
  _Why not:_ It isn't a billing account.
- **D. A central view of operations data and insights**

**Why:** Cloud Hub provides a centralized view of operations data and insights for Google Cloud applications and resources, bringing information together in one place.

Docs: [Cloud Hub overview](https://docs.cloud.google.com/hub/docs/overview)
