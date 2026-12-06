# ACE batch 1 (Setup + Section 2, gcp-ace-201..225)

All drafts (`origin: generated-practice`, `reviewStatus: draft`). Bold = correct answer.

## gcp-ace-201 · 1.1j · scenario · easy
A security lead needs to find every Cloud Storage bucket across all projects in the organization, without opening each project. Which service fits?

- A. Cloud Billing reports by project  
  _Why not:_ Billing reports show costs, not an inventory.
- B. Cloud DNS managed zones  
  _Why not:_ DNS zones hold DNS records.
- **C. Cloud Asset Inventory search**
- D. Cloud Trace request spans  
  _Why not:_ Cloud Trace measures request latency.

**Why:** Cloud Asset Inventory can search resources across an organization, folder, or project, such as listing every bucket in the organization.

Docs: [Search for resources](https://docs.cloud.google.com/asset-inventory/docs/searching-resources)

## gcp-ace-202 · 1.1j · scenario · hard
An auditor wants a point-in-time snapshot of all resources and IAM policies in the organization, loaded where it can be analyzed with SQL. What should the engineer do?

- A. Take screenshots of each project's IAM page  
  _Why not:_ Screenshots don't scale or support SQL.
- **B. Export Cloud Asset Inventory metadata to BigQuery**
- C. Enable VPC Flow Logs on every subnet  
  _Why not:_ Flow Logs capture network traffic, not assets.
- D. Create a Cloud Monitoring dashboard  
  _Why not:_ Dashboards show metrics, not an asset snapshot.

**Why:** Cloud Asset Inventory can export asset metadata, including resources and IAM policies, at a point in time to BigQuery or Cloud Storage for analysis.

Docs: [View your assets](https://docs.cloud.google.com/asset-inventory/docs/export-asset-metadata)

## gcp-ace-203 · 1.1j · scenario · hard
A team wants to be notified in near real time whenever an IAM policy changes on any project in a folder. What should it set up?

- A. A daily export of asset metadata to Cloud Storage  
  _Why not:_ Daily exports aren't real time.
- B. A billing budget with a 100% threshold  
  _Why not:_ Budgets track spend, not IAM changes.
- **C. A Cloud Asset Inventory feed that publishes changes to Pub/Sub**
- D. A Cloud Scheduler job that lists IAM policies weekly  
  _Why not:_ A weekly job isn't near real time.

**Why:** Cloud Asset Inventory feeds send real-time notifications about resource and policy changes, including IAM policies, to a Pub/Sub topic.

Docs: [Monitor asset changes with Pub/Sub](https://docs.cloud.google.com/asset-inventory/docs/monitor-asset-changes)

## gcp-ace-204 · 1.1j · concept · easy
What does Gemini Cloud Assist help cloud engineers do?

- A. Sign contracts for new billing accounts  
  _Why not:_ It doesn't sign contracts.
- B. Replace the need for any IAM permissions  
  _Why not:_ IAM still controls what users can do.
- C. Physically install servers in data centers  
  _Why not:_ It doesn't install hardware.
- **D. Analyze cloud resources in natural language**

**Why:** Gemini Cloud Assist is an AI assistant that helps engineers understand, analyze, and manage their Google Cloud resources and environments using natural language.

Docs: [Gemini Cloud Assist overview](https://docs.cloud.google.com/cloud-assist/overview)

## gcp-ace-205 · 1.1l · concept · hard
How does Workforce Identity Federation differ from using Google Cloud Directory Sync with Cloud Identity?

- A. It copies every user account into Cloud Identity each night  
  _Why not:_ That describes synchronization.
- B. It works only for service accounts, never for people  
  _Why not:_ It's for workforce users, not service accounts.
- **C. It lets IdP users sign in with no account sync to Google**
- D. It requires each user to create a personal Gmail account  
  _Why not:_ No personal accounts are needed.

**Why:** Workforce Identity Federation is sync-less: users authenticate through the external IdP with SSO, and Google Cloud doesn't store their accounts, so tools such as GCDS aren't needed.

Docs: [Workforce Identity Federation](https://docs.cloud.google.com/iam/docs/workforce-identity-federation)

## gcp-ace-206 · 1.1l · scenario · hard
A company's employees sign in with an external identity provider, and policy forbids copying their identities into Google-managed accounts. They still need console and gcloud access to Google Cloud. What should the engineer configure?

- **A. Workforce Identity Federation with a workforce pool for the IdP**
- B. Google Cloud Directory Sync from the IdP every hour  
  _Why not:_ GCDS copies identities, which policy forbids.
- C. A shared service account key for all employees  
  _Why not:_ Shared keys break accountability and security.
- D. Personal Google accounts for each employee  
  _Why not:_ Personal accounts aren't company-managed.

**Why:** Workforce Identity Federation lets users from an external IdP access Google Cloud through SSO, authorized by IAM policies, without synchronizing identities.

Docs: [Workforce Identity Federation](https://docs.cloud.google.com/iam/docs/workforce-identity-federation)

## gcp-ace-207 · 1.1i · scenario · easy
Before a launch, an engineer must confirm that a specific GPU type is offered in the zones the team plans to use. Where should they check?

- A. The Cloud Billing invoice for last month  
  _Why not:_ Invoices don't show availability.
- **B. The GPU locations list for each zone**
- C. The project's IAM allow policy  
  _Why not:_ IAM doesn't show product availability.
- D. The list of Cloud Storage buckets  
  _Why not:_ Buckets don't show product availability.

**Why:** Not every product or machine type is available everywhere. GPU availability is listed per region and zone, and can also be checked by listing accelerator types for a zone.

Docs: [GPU locations](https://docs.cloud.google.com/compute/docs/gpus/gpu-regions-zones)

## gcp-ace-208 · 1.1i · concept · easy
Why should an engineer verify product availability by location before choosing a region?

- A. Because every product is offered in every zone  
  _Why not:_ Availability varies by location.
- B. Because regions change their names every month  
  _Why not:_ Region names are stable.
- C. Because each zone can only host a single project  
  _Why not:_ Zones host many projects.
- **D. Because products and machine types vary by location**

**Why:** Product and feature availability varies by region and zone, so checking availability prevents choosing a location that can't support the design.

Docs: [Regions and zones](https://docs.cloud.google.com/compute/docs/regions-zones)

## gcp-ace-209 · 1.1h · concept · easy
A new Google Cloud customer signs up without an existing Google Workspace or Cloud Identity account. What happens regarding the organization resource?

- A. No organization can ever be created for this customer  
  _Why not:_ An organization resource is created.
- B. The customer must buy a separate product to get folders  
  _Why not:_ No extra product is needed.
- **C. An organization is created with default policies applied**
- D. All projects go into another customer's organization  
  _Why not:_ Customers get their own organization.

**Why:** Google Cloud automatically creates an organization resource for new customers, including Free Trial customers, and enforces a default set of organization policies on it.

Docs: [Set up a Google Cloud organization resource](https://docs.cloud.google.com/resource-manager/docs/creating-managing-organization)

## gcp-ace-210 · 1.1h · concept · hard
Why does Google Cloud enforce a default set of organization policies on newly created organizations?

- A. To block all project creation until support approves it  
  _Why not:_ Project creation isn't blocked.
- **B. To give new organizations a secure, adjustable baseline**
- C. To stop administrators from ever changing any policies  
  _Why not:_ Administrators can adjust them.
- D. To charge extra fees for each policy that is enforced  
  _Why not:_ Policies don't carry fees.

**Why:** Default organization policies apply secure baseline constraints from the start. Administrators can review and change them to suit their needs.

Docs: [Set up a Google Cloud organization resource](https://docs.cloud.google.com/resource-manager/docs/creating-managing-organization)

## gcp-ace-211 · 1.1i2 · concept · easy
For a production environment, why do teams usually create a custom mode VPC rather than rely on an auto mode network?

- **A. It lets them pick which regions get subnets and IP ranges**
- B. It creates subnets in every region automatically  
  _Why not:_ That describes auto mode.
- C. It doesn't allow any firewall rules to be created  
  _Why not:_ Firewall rules apply to both.
- D. It is the only network type that supports VMs  
  _Why not:_ Both support VMs.

**Why:** Custom mode VPC networks give full control over which subnets exist, in which regions, and with which IP ranges. Auto mode creates a subnet in every region with predefined ranges.

Docs: [VPC networks](https://docs.cloud.google.com/vpc/docs/vpc)

## gcp-ace-212 · 1.1e · scenario · easy
An engineer wants to see which APIs are already enabled in the current project before deploying. Which command shows this?

- A. gcloud projects list  
  _Why not:_ That lists projects.
- **B. gcloud services list --enabled**
- C. gcloud compute zones list  
  _Why not:_ That lists zones.
- D. gcloud auth list  
  _Why not:_ That lists credentialed accounts.

**Why:** `gcloud services list --enabled` lists the services (APIs) enabled in the current project.

Docs: [List services](https://docs.cloud.google.com/service-usage/docs/list-services)

## gcp-ace-213 · 1.1f · concept · hard
Every project gets two system-created log sinks, _Required and _Default. How do they differ?

- A. _Required stores every log forever; _Default stores nothing at all  
  _Why not:_ Neither behaves that way.
- B. _Default routes audit logs that can never be excluded; _Required can be turned off  
  _Why not:_ This reverses the two sinks.
- C. Both sinks can be deleted from any project to save money  
  _Why not:_ The _Required sink can't be removed.
- **D. _Required routes key audit logs with no exclusions; _Default is configurable**

**Why:** The _Required sink routes a subset of audit logs, such as Admin Activity, to the _Required bucket and doesn't use exclusion filters. The _Default sink routes the other log entries and can be configured or disabled.

Docs: [Route log entries](https://docs.cloud.google.com/logging/docs/routing/overview)

## gcp-ace-214 · 1.1d · scenario · medium
A company wants new hires created in its HR-driven identity provider to appear automatically as Cloud Identity users, without an administrator adding each one. What approach fits?

- A. Ask each new hire to create a personal Google account  
  _Why not:_ Personal accounts aren't company-managed.
- **B. Automated provisioning from the IdP into Cloud Identity**
- C. Share one Cloud Identity account across the whole team  
  _Why not:_ Shared accounts break accountability.
- D. Create each new user by hand in the console on Mondays  
  _Why not:_ Manual creation is slow and error-prone.

**Why:** Cloud Identity users and groups can be managed automatically, for example through provisioning from an external identity provider, so accounts are created and removed without manual steps.

Docs: [Overview of Cloud Identity](https://docs.cloud.google.com/identity/docs/overview)

## gcp-ace-215 · 1.1c · concept · easy
Which command grants a group a role on a project?

- **A. gcloud projects add-iam-policy-binding PROJECT --member=group:G --role=R**
- B. gcloud projects create PROJECT --labels=team=G --set-role=R  
  _Why not:_ That creates a project.
- C. gcloud iam roles delete R --project=PROJECT --member=group:G  
  _Why not:_ That deletes a custom role.
- D. gcloud services enable R --project=PROJECT --member=group:G  
  _Why not:_ That enables an API.

**Why:** `gcloud projects add-iam-policy-binding` adds a member, such as a group, to a role on the project's allow policy.

Docs: [Manage access to projects, folders, and organizations](https://docs.cloud.google.com/iam/docs/granting-changing-revoking-access)

## gcp-ace-216 · 1.2a · concept · hard
An administrator needs permission to create new Cloud Billing accounts in the organization. Which role grants this?

- A. Billing Account Viewer  
  _Why not:_ Viewer only reads billing data.
- B. Project Billing Manager  
  _Why not:_ Project Billing Manager links projects to billing.
- **C. Billing Account Creator**
- D. Billing Account User  
  _Why not:_ Billing Account User links projects to an existing account.

**Why:** The Billing Account Creator role, granted at the organization level, lets users create new billing accounts.

Docs: [Cloud Billing access control and permissions](https://docs.cloud.google.com/billing/docs/how-to/billing-access)

## gcp-ace-217 · 1.2d · concept · medium
Finance wants a regularly updated table of list prices and the company's contract prices for Google Cloud SKUs, to compare against usage. Which export provides this?

- **A. The pricing data export to BigQuery**
- B. The VPC Flow Logs export  
  _Why not:_ Flow Logs record network traffic.
- C. A Cloud Monitoring uptime check  
  _Why not:_ Uptime checks test availability.
- D. The Cloud Asset Inventory feed  
  _Why not:_ Asset feeds report resource changes.

**Why:** Cloud Billing can export pricing data to BigQuery, including list prices and any contract pricing for SKUs.

Docs: [Structure of pricing data export](https://docs.cloud.google.com/billing/docs/how-to/export-data-bigquery-tables/pricing-data)

## gcp-ace-218 · 1.2c · concept · easy
A team wants a budget alert before spending actually reaches its limit, based on where costs are heading this month. What should it use?

- A. An IAM deny policy on the billing account  
  _Why not:_ Deny policies control access, not alerts.
- B. A lien placed on the project  
  _Why not:_ Liens prevent project deletion.
- C. A quota decrease for the project  
  _Why not:_ Quotas limit resources but don't forecast spend.
- **D. A threshold based on forecasted spend**

**Why:** Budget alert thresholds can be based on forecasted spend, warning teams before actual costs reach the threshold.

Docs: [Create, edit, or delete budgets and budget alerts](https://docs.cloud.google.com/billing/docs/how-to/budgets)

## gcp-ace-219 · 1.2b · scenario · hard
An engineer must move a project from one Cloud Billing account to another. Which permissions does this require?

- A. Viewer on the project, plus Viewer on the organization  
  _Why not:_ Viewer can't change billing.
- B. Billing Account Viewer on both the old and the new account  
  _Why not:_ Viewer roles can't link projects.
- C. Organization Policy Administrator on the whole organization  
  _Why not:_ That role manages policies, not billing links.
- **D. Project Billing Manager, plus Billing Account User on the new account**

**Why:** Changing a project's billing account requires permission to manage billing on the project, such as Project Billing Manager or Owner, and permission to use the target billing account, such as Billing Account User.

Docs: [Enable, disable, or change billing for a project](https://docs.cloud.google.com/billing/docs/how-to/modify-project)

## gcp-ace-220 · 1.2a · concept · medium
Who can manage a Cloud Billing account's settings, such as payment details and user access to the account?

- A. Anyone with Billing Account Viewer  
  _Why not:_ Viewer is read-only.
- **B. A Billing Account Administrator**
- C. Any project Editor  
  _Why not:_ Project roles don't manage billing accounts.
- D. Any user with Compute Admin  
  _Why not:_ Compute roles don't manage billing.

**Why:** The Billing Account Administrator role manages billing account settings, including payment instruments and access to the account.

Docs: [Manage your Cloud Billing account](https://docs.cloud.google.com/billing/docs/how-to/manage-billing-account), [Cloud Billing access control and permissions](https://docs.cloud.google.com/billing/docs/how-to/billing-access)

## gcp-ace-221 · 2.1a · scenario · hard
A team built an AI agent with the Agent Development Kit and wants a managed, scalable runtime built for agents, with support for long-running agents, instead of operating its own servers. Which compute choice fits?

- A. A single Compute Engine VM with a startup script  
  _Why not:_ A single VM means managing and scaling it yourself.
- **B. Agent Runtime on Gemini Enterprise Agent Platform**
- C. A Cloud Storage bucket with static hosting  
  _Why not:_ Static hosting can't run an agent.
- D. A Bigtable instance  
  _Why not:_ Bigtable is a database.

**Why:** Agent Runtime is a managed, high-performance runtime for deploying and managing agents, including long-running agents, on Gemini Enterprise Agent Platform.

Docs: [Agent Platform overview](https://docs.cloud.google.com/gemini-enterprise-agent-platform/overview), [Deploy an agent](https://docs.cloud.google.com/gemini-enterprise-agent-platform/scale/runtime/deploy-an-agent)

## gcp-ace-222 · 2.1l · scenario · hard
A research team trains very large models dominated by matrix operations, using a framework with TPU support, and wants the best cost-performance at scale. Another team needs accelerators for a wide range of frameworks and graphics rendering. Which pairing fits?

- A. GPUs for the large-model training; TPUs for the rendering  
  _Why not:_ This reverses the fit.
- B. CPUs only for both teams, to keep the setup simple  
  _Why not:_ CPUs are much slower for these workloads.
- C. TPUs for both teams, since TPUs support every workload  
  _Why not:_ TPUs don't suit every workload, such as rendering.
- **D. TPUs for the large-model training; GPUs for the other team**

**Why:** TPUs are custom accelerators built for large-scale ML matrix operations. GPUs are more general-purpose, supporting a wider range of frameworks and workloads such as rendering.

Docs: [Introduction to Cloud TPU](https://docs.cloud.google.com/tpu/docs/intro-to-tpu)

## gcp-ace-223 · 2.2a · scenario · easy
A company runs self-managed Apache Kafka clusters and wants Google to operate the clusters while its existing Kafka producers and consumers keep working. Which product fits?

- **A. Managed Service for Apache Kafka**
- B. Memorystore for Redis Cluster  
  _Why not:_ Memorystore is a managed in-memory data store.
- C. Firestore in Native mode only  
  _Why not:_ Firestore is a document database.
- D. Cloud SQL for PostgreSQL  
  _Why not:_ Cloud SQL is a relational database.

**Why:** Managed Service for Apache Kafka runs Apache Kafka clusters for you and works with existing Kafka clients.

Docs: [Managed Service for Apache Kafka overview](https://docs.cloud.google.com/managed-service-for-apache-kafka/docs/overview)

## gcp-ace-224 · 2.3c · scenario · hard
A network team wants a global network firewall policy rule to target only VMs tagged as "payments", and wants only authorized administrators to be able to apply that tag. What should it use?

- A. Network tags added freely to instances  
  _Why not:_ Network tags have no access controls and don't work in these policies.
- B. VM instance names in the rule  
  _Why not:_ Firewall rules don't target VM names.
- **C. Secure tags, governed by IAM**
- D. Subnet labels  
  _Why not:_ Labels aren't used as firewall targets.

**Why:** Secure tags are IAM-governed tag keys and values that firewall policies can use as sources and targets. Network tags have no access controls and can't be used in network firewall policies.

Docs: [Secure tags for firewalls](https://docs.cloud.google.com/firewall/docs/tags-firewalls-overview)

## gcp-ace-225 · 3.6b · concept · easy
How does Application Design Center help platform and development teams?

- A. It replaces IAM with a simpler permission model  
  _Why not:_ It doesn't replace IAM.
- B. It stores application logs for seven years  
  _Why not:_ Log storage is Cloud Logging.
- **C. It offers shared, compliant templates to deploy**
- D. It encrypts data with customer-managed keys  
  _Why not:_ CMEK is configured in Cloud KMS.

**Why:** Application Design Center lets platform teams create and share templates that follow organizational standards, so developers can design and deploy applications quickly.

Docs: [Application Design Center overview](https://docs.cloud.google.com/application-design-center/docs/overview)
