# PCA batch 4 (Domains 5-6, gcp-pca-276..300)

All drafts (`origin: generated-practice`, `reviewStatus: draft`). Bold = correct answer.

## gcp-pca-276 · 5.1a · scenario · medium
A team deploys containers to dev, staging, and production and wants each release promoted through those targets in order, with a managed delivery pipeline. What should the architect advise?

- A. Run kubectl by hand against each cluster  
  _Why not:_ Manual deploys are error-prone.
- B. Copy images between projects with scripts  
  _Why not:_ Scripts lack managed promotion.
- **C. A Cloud Deploy pipeline with a promotion sequence**
- D. Email the release notes to each team  
  _Why not:_ Email doesn't deploy anything.

**Why:** Cloud Deploy delivers applications to a series of target environments in a defined promotion sequence, managed by a delivery pipeline.

Docs: [Overview of Cloud Deploy](https://docs.cloud.google.com/deploy/docs/overview)

## gcp-pca-277 · 5.1b · concept · medium
Why does Apigee place an API proxy layer between backend services and API consumers?

- A. To store the backend's database tables for faster reads  
  _Why not:_ Proxies don't store data.
- B. To replace the backend services entirely with proxies  
  _Why not:_ Backends still do the work.
- C. To compile the backend's source code on each request  
  _Why not:_ Proxies don't compile code.
- **D. For consistent control of security, quotas, and analytics**

**Why:** Apigee's proxy layer provides a consistent interface to backends and granular control over security, rate limiting, quotas, and analytics.

Docs: [What is Apigee?](https://docs.cloud.google.com/apigee/docs/api-platform/get-started/what-apigee)

## gcp-pca-278 · 5.1b · scenario · medium
Partners call a public API through Apigee, and one partner's heavy use is degrading service for others. What should the team configure?

- **A. Per-app quotas and rate limits in the API proxy**
- B. A larger database for the backend service  
  _Why not:_ Bigger databases don't stop overuse.
- C. A separate billing account for each partner  
  _Why not:_ Billing accounts don't limit calls.
- D. A new VPC network for the API backend  
  _Why not:_ A new network doesn't limit usage.

**Why:** Apigee policies such as quotas and rate limiting control how much each consumer can call an API, protecting service for everyone.

Docs: [What is Apigee?](https://docs.cloud.google.com/apigee/docs/api-platform/get-started/what-apigee)

## gcp-pca-279 · 5.1c · concept · easy
Which description matches unit, integration, and load tests?

- A. All three test only the user interface  
  _Why not:_ They test far more than the UI.
- **B. Unit: one component; integration: components together; load: behavior under heavy demand**
- C. Unit: full production traffic; integration: one function; load: code style  
  _Why not:_ This mixes up the definitions.
- D. They are three names for the same test  
  _Why not:_ They test different things.

**Why:** Unit tests check individual components, integration tests check components working together, and load tests check behavior under expected or peak demand.

Docs: [Perform testing for recovery from failures](https://docs.cloud.google.com/architecture/framework/reliability/perform-testing-for-recovery-from-failures)

## gcp-pca-280 · 5.1d · scenario · easy
A team must move a MySQL database and 50 TB of files from on premises. Which pairing of tools should the architect advise?

- A. Cloud CDN for both the database and the files  
  _Why not:_ CDN caches content.
- B. Pub/Sub for both, one message per row and file  
  _Why not:_ Pub/Sub isn't a migration tool for bulk data.
- **C. DMS for the MySQL data; Storage Transfer for files**
- D. Cloud Deploy for both the database and the files  
  _Why not:_ Cloud Deploy delivers applications.

**Why:** Database Migration Service migrates databases such as MySQL, and Storage Transfer Service moves file and object data into Cloud Storage.

Docs: [Database Migration Service overview](https://docs.cloud.google.com/database-migration/docs/overview), [Storage Transfer Service](https://docs.cloud.google.com/storage-transfer/docs/overview)

## gcp-pca-281 · 5.1e · scenario · easy
After a deployment, a service starts failing and the team wants AI help that understands its Google Cloud environment to troubleshoot. What can it use?

- **A. Gemini Cloud Assist**
- B. Cloud Storage Nearline  
  _Why not:_ Nearline is a storage class.
- C. Cloud NAT  
  _Why not:_ Cloud NAT handles outbound traffic.
- D. Compliance Reports Manager  
  _Why not:_ Compliance reports aren't troubleshooting tools.

**Why:** Gemini Cloud Assist provides agentic guidance for designing, deploying, troubleshooting, and optimizing workloads, using context about the environment.

Docs: [Gemini Cloud Assist overview](https://docs.cloud.google.com/cloud-assist/overview)

## gcp-pca-282 · 5.1a · scenario · medium
Application code ships through an automated pipeline, but infrastructure is still changed by hand in the console, causing drift. What should the architect advise?

- A. Keep manual changes but log them in a spreadsheet  
  _Why not:_ Spreadsheets don't prevent drift.
- B. Freeze all infrastructure changes permanently  
  _Why not:_ Freezing blocks needed changes.
- C. Let each engineer change infrastructure when needed  
  _Why not:_ Ad hoc changes cause the drift.
- **D. Manage infrastructure as code through the same kind of pipeline**

**Why:** Infrastructure as code, such as Terraform run through a pipeline, makes infrastructure changes reviewable, repeatable, and consistent with application deployments.

Docs: [Overview of Terraform on Google Cloud](https://docs.cloud.google.com/docs/terraform/terraform-overview)

## gcp-pca-283 · 5.2a · concept · easy
What does Cloud Shell Editor offer developers?

- **A. A browser IDE with source control and a terminal**
- B. A physical workstation shipped to each developer  
  _Why not:_ It runs in the browser.
- C. A billing dashboard for each of the projects  
  _Why not:_ It isn't a billing tool.
- D. A database for storing all application code  
  _Why not:_ It isn't a database.

**Why:** Cloud Shell Editor lets you develop, build, and debug Google Cloud applications in the browser, with integrated source control and the Cloud Shell terminal.

Docs: [Cloud Shell Editor interface overview](https://docs.cloud.google.com/shell/docs/editor-overview)

## gcp-pca-284 · 5.2a · scenario · easy
Developers want IDE support in their usual editor for building and running Kubernetes and Cloud Run apps, from templates to deployment. What should they install?

- A. Cloud NAT  
  _Why not:_ Cloud NAT handles egress.
- **B. Cloud Code extensions**
- C. Cloud Armor policies  
  _Why not:_ Cloud Armor protects web apps.
- D. Cloud DNS zones  
  _Why not:_ DNS zones resolve names.

**Why:** Cloud Code provides IDE support for the full development cycle of Kubernetes and Cloud Run applications.

Docs: [Cloud Code extensions](https://docs.cloud.google.com/code/docs)

## gcp-pca-285 · 5.2b · scenario · easy
An engineer wants to run a BigQuery query from a script on the command line. Which SDK tool is meant for this?

- **A. bq command-line tool**
- B. kubectl for clusters  
  _Why not:_ kubectl manages Kubernetes.
- C. terraform for infra  
  _Why not:_ Terraform provisions infrastructure.
- D. docker for images  
  _Why not:_ Docker builds containers.

**Why:** The bq command-line tool, part of the Google Cloud SDK, works with BigQuery, including running queries.

Docs: [gcloud CLI overview](https://docs.cloud.google.com/sdk/gcloud)

## gcp-pca-286 · 5.2c · scenario · medium
Developers want to test Spanner code locally without cost, and accept that data isn't kept between runs. What should they use?

- A. A small production Spanner instance per developer  
  _Why not:_ Production instances cost money.
- B. A spreadsheet that mimics Spanner tables  
  _Why not:_ Spreadsheets don't implement the API.
- **C. The local Spanner emulator from the Google Cloud CLI**
- D. A Cloud Storage bucket used as a database  
  _Why not:_ Buckets aren't databases.

**Why:** The Spanner emulator is a local, in-memory emulator offering the same APIs as Spanner, for development and testing. It loses state on restart.

Docs: [Emulate Spanner locally](https://docs.cloud.google.com/spanner/docs/emulator)

## gcp-pca-287 · 5.2c · scenario · easy
A CI job needs to run Bigtable client-library tests without connecting to a real instance. What fits?

- **A. The Bigtable emulator**
- B. A production Bigtable cluster  
  _Why not:_ Production clusters cost money and risk data.
- C. BigQuery on-demand pricing  
  _Why not:_ BigQuery isn't Bigtable.
- D. Cloud SQL read replicas  
  _Why not:_ Cloud SQL isn't Bigtable.

**Why:** The Bigtable emulator is a local, in-memory emulator for testing with Bigtable client libraries; it doesn't persist data.

Docs: [Test using the emulator](https://docs.cloud.google.com/bigtable/docs/emulator)

## gcp-pca-288 · 5.2d · concept · medium
Why do teams use Terraform with the Google Cloud provider instead of clicking through the console?

- A. Because the console can't create any resources  
  _Why not:_ The console can create resources.
- **B. To keep infrastructure as versioned, repeatable code**
- C. Because Terraform removes the need for IAM roles  
  _Why not:_ IAM still applies.
- D. To make every resource cheaper automatically  
  _Why not:_ IaC doesn't lower prices by itself.

**Why:** Terraform is an infrastructure-as-code tool; with the Google Cloud provider, infrastructure is defined in code that can be versioned, reviewed, and reapplied.

Docs: [Overview of Terraform on Google Cloud](https://docs.cloud.google.com/docs/terraform/terraform-overview)

## gcp-pca-289 · 5.2f · scenario · medium
A developer plans to call Google Cloud APIs with hand-written HTTP requests and custom authentication code. What should the architect recommend instead?

- A. Using screenshots of the console as documentation  
  _Why not:_ Screenshots aren't an API.
- B. Writing a custom HTTP client for each API  
  _Why not:_ Custom clients repeat solved work.
- C. Calling the APIs only from a web browser  
  _Why not:_ Browsers aren't the right runtime.
- **D. Using client libraries that handle authentication**

**Why:** Client libraries are the recommended way to call Cloud APIs from code, handling low-level details such as authentication.

Docs: [Client libraries and Cloud APIs explained](https://docs.cloud.google.com/apis/docs/client-libraries-explained)

## gcp-pca-290 · 5.2e · scenario · medium
A service creates a new client-library client object for every request to a Google Cloud API, and latency is high. What should change?

- **A. Reuse the same client object across many requests**
- B. Create two client objects for every request  
  _Why not:_ That doubles the overhead.
- C. Switch to raw HTTP calls with no authentication  
  _Why not:_ Unauthenticated calls fail.
- D. Add a sleep before each request  
  _Why not:_ Sleeping adds latency.

**Why:** Best practice is to reuse client objects, so requests share credentials and setup, instead of creating a new client each time.

Docs: [Client libraries best practices](https://docs.cloud.google.com/apis/docs/client-libraries-best-practices)

## gcp-pca-291 · 6.1a · concept · medium
Which principle of the operational excellence pillar covers defining SLOs and doing monitoring, performance testing, and capacity planning?

- A. Manage and optimize cloud resources  
  _Why not:_ That principle covers right-sizing and cost monitoring.
- B. Manage incidents and problems  
  _Why not:_ That principle covers incident response and retrospectives.
- **C. Ensure operational readiness (CloudOps)**
- D. Automate and manage change  
  _Why not:_ That principle covers automating processes and change.

**Why:** The pillar's operational readiness principle covers defining SLOs and comprehensive monitoring, performance testing, and capacity planning.

Docs: [Well-Architected Framework: Operational excellence pillar](https://docs.cloud.google.com/architecture/framework/operational-excellence)

## gcp-pca-292 · 6.1a · concept · medium
Under the operational excellence pillar, which practice belongs to the principle of managing incidents and problems?

- A. Rightsizing VMs to reduce monthly cost  
  _Why not:_ Rightsizing belongs to resource optimization.
- **B. Retrospectives and preventive measures**
- C. Choosing a region for data residency  
  _Why not:_ Region choice isn't this principle.
- D. Buying committed use discounts  
  _Why not:_ Discounts are cost management.

**Why:** Managing incidents and problems includes observability, clear incident response, thorough retrospectives, and preventive measures.

Docs: [Well-Architected Framework: Operational excellence pillar](https://docs.cloud.google.com/architecture/framework/operational-excellence)

## gcp-pca-293 · 6.1a · scenario · easy
Operations teams spend days applying the same manual change steps to each environment, and errors are common. Which operational excellence principle applies most directly?

- **A. Automate and manage change**
- B. Reduce the number of monitoring dashboards  
  _Why not:_ Fewer dashboards doesn't fix manual change.
- C. Avoid documenting any procedures  
  _Why not:_ Documentation supports operations.
- D. Delay all changes until year end  
  _Why not:_ Delaying change doesn't reduce errors.

**Why:** Automating processes and streamlining change management reduces manual effort and errors.

Docs: [Well-Architected Framework: Operational excellence pillar](https://docs.cloud.google.com/architecture/framework/operational-excellence)

## gcp-pca-294 · 6.2b · concept · medium
Before optimizing a service, why should the team capture a performance baseline?

- A. Because baselines are required to create any alert  
  _Why not:_ Alerts don't require a baseline.
- B. Because capturing baselines makes the service faster  
  _Why not:_ Measuring doesn't speed anything.
- **C. To measure each change against a known start point**
- D. So that the team can skip all testing later on  
  _Why not:_ Testing is still needed.

**Why:** Benchmarking against a baseline shows whether a change actually improved performance, rather than relying on impressions.

Docs: [Cloud Profiler overview](https://docs.cloud.google.com/profiler/docs/about-profiler)

## gcp-pca-295 · 6.2c · scenario · easy
An alerting policy should notify the on-call team by email and post to its chat channel. What should be configured on the policy?

- A. A larger log bucket  
  _Why not:_ Log buckets store logs.
- B. A new VPC subnet  
  _Why not:_ Subnets don't send alerts.
- C. A billing budget  
  _Why not:_ Budgets track spending.
- **D. Notification channels**

**Why:** Notification channels define how you're notified; an alerting policy can include one or more channels, such as email and chat.

Docs: [Alerting overview](https://docs.cloud.google.com/monitoring/alerts)

## gcp-pca-296 · 6.3a · scenario · medium
A team wants to deploy new code to production but turn a feature on for users later, and off again instantly if problems appear. Which release practice fits?

- A. Bundle the feature with all other changes quarterly  
  _Why not:_ Big bundles raise risk.
- **B. Use feature flags to separate deployment from release**
- C. Deploy only on weekends  
  _Why not:_ Timing alone doesn't control exposure.
- D. Disable monitoring during the release  
  _Why not:_ Disabling monitoring hides problems.

**Why:** Feature flags let code be deployed but released separately, and turned off quickly without a redeploy if issues appear.

Docs: [Overview of Cloud Deploy](https://docs.cloud.google.com/deploy/docs/overview)

## gcp-pca-297 · 6.5a · concept · hard
Leadership wants to improve software quality and delivery speed together. What does DORA research recommend focusing on?

- A. Adding more manual approval steps before releases  
  _Why not:_ Extra approvals slow delivery without improving quality.
- B. Measuring lines of code written per engineer  
  _Why not:_ Lines of code aren't a quality measure.
- C. Releasing less often to reduce the rate of change  
  _Why not:_ Infrequent releases make each one riskier.
- **D. Validated capabilities such as test automation**

**Why:** DORA has identified and validated capabilities, such as test automation, that drive higher software delivery and organizational performance.

Docs: [DevOps capabilities](https://docs.cloud.google.com/architecture/devops/devops-measurement-monitoring-and-observability)

## gcp-pca-298 · 6.6a · scenario · medium
A team is new to chaos engineering on a critical platform. How should it begin?

- A. Start with a region-wide outage in production on day one  
  _Why not:_ Starting that large risks real harm.
- B. Skip planning and inject random failures  
  _Why not:_ Unplanned failures teach little and risk outages.
- **C. Plan small failure scenarios and gradually escalate them**
- D. Run experiments only after a real outage  
  _Why not:_ Waiting for outages is reactive.

**Why:** Recovery testing should be planned, starting with defined failure scenarios and gradually escalating them while observing system behavior.

Docs: [Perform testing for recovery from failures](https://docs.cloud.google.com/architecture/framework/reliability/perform-testing-for-recovery-from-failures)

## gcp-pca-299 · 6.6b · concept · easy
What is the purpose of penetration testing a production solution?

- A. To measure how fast each page loads  
  _Why not:_ That's performance testing.
- **B. To find weaknesses by simulating attacks**
- C. To test whether backups restore correctly  
  _Why not:_ That's backup testing.
- D. To check that invoices are accurate  
  _Why not:_ That's a billing check.

**Why:** Penetration testing simulates attacks to find exploitable security weaknesses before attackers do.

Docs: [Google security overview](https://cloud.google.com/security/overview/whitepaper)

## gcp-pca-300 · 6.6c · scenario · hard
A ticketing platform expects 10x normal traffic at launch. Load tests at exactly 10x pass. What further testing makes the reliability case stronger?

- A. None, since the expected peak already passed  
  _Why not:_ Real peaks can exceed forecasts.
- B. Testing only at normal everyday traffic levels  
  _Why not:_ Normal traffic doesn't test the launch.
- C. Testing only the login page under heavy load  
  _Why not:_ One page doesn't represent the system.
- **D. Testing past the peak to find the breaking point**

**Why:** Testing past the expected peak reveals the breaking point and failure behavior, so teams know their headroom and can plan mitigations.

Docs: [Well-Architected Framework: Reliability pillar](https://docs.cloud.google.com/architecture/framework/reliability)
