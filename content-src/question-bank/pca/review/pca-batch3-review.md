# PCA batch 3 (Domains 3-4, gcp-pca-251..275)

All drafts (`origin: generated-practice`, `reviewStatus: draft`). Bold = correct answer.

## gcp-pca-251 · 3.1e · scenario · medium
A company wants its admin console reachable only from company-managed devices on approved operating systems, even for users with valid credentials. What should the architect define?

- A. A larger IAM role for every administrator  
  _Why not:_ Bigger roles don't check device context.
- B. A Cloud CDN cache in front of the console  
  _Why not:_ CDN caches content.
- **C. Access levels on device and OS in ACM**
- D. A new billing account for admin projects  
  _Why not:_ Billing accounts don't control access.

**Why:** Access Context Manager access levels describe request requirements, such as device type, operating system, IP address, or identity, enabling context-aware access.

Docs: [Access Context Manager Overview](https://docs.cloud.google.com/access-context-manager/docs/overview)

## gcp-pca-252 · 3.1g · concept · medium
What does Chrome Enterprise Premium add beyond Chrome Enterprise Core for securing access to company apps?

- A. A free replacement for all Google Cloud IAM roles  
  _Why not:_ It doesn't replace IAM.
- **B. Enterprise security features for app access and data**
- C. Unlimited Compute Engine credits for each user  
  _Why not:_ It doesn't provide compute credits.
- D. A private fiber connection to every office  
  _Why not:_ It isn't a network connection.

**Why:** Chrome Enterprise Premium extends Chrome Enterprise Core with enterprise security features, supporting secure access to applications and data protection.

Docs: [Chrome Enterprise Premium overview](https://docs.cloud.google.com/chrome-enterprise-premium/docs/overview)

## gcp-pca-253 · 3.1c · scenario · easy
A rotated database password broke an application, and the team must restore the previous value quickly. How does Secret Manager help?

- A. It can't store more than one value per secret  
  _Why not:_ Secrets hold multiple versions.
- B. It deletes old values as soon as a new one is added  
  _Why not:_ Old versions can be kept.
- C. Secrets must be recreated from scratch after any change  
  _Why not:_ Secrets aren't recreated on change.
- **D. Each secret keeps versions, so a previous version can be used again**

**Why:** A secret holds multiple secret versions, which help manage rollback, recovery, and auditing.

Docs: [Secret Manager overview](https://docs.cloud.google.com/secret-manager/docs/overview)

## gcp-pca-254 · 3.1h · concept · medium
How does build provenance help secure a software supply chain?

- A. It encrypts every source file in the repository  
  _Why not:_ It doesn't encrypt source.
- **B. It records verifiable details of how an artifact was built**
- C. It speeds builds up by skipping the test stages  
  _Why not:_ It doesn't skip tests.
- D. It hides build logs from auditors and reviewers  
  _Why not:_ It supports auditing.

**Why:** Build provenance is verifiable data about a build, such as image digests, source locations, and build details, so you can confirm artifacts came from trusted builds.

Docs: [Generate and validate build provenance](https://docs.cloud.google.com/build/docs/securing-builds/generate-validate-build-provenance)

## gcp-pca-255 · 3.1i · scenario · easy
A customer-facing generative AI app must screen prompts for injection attempts and screen responses for sensitive data before they reach users. What should the architect add?

- **A. Model Armor**
- B. Cloud NAT  
  _Why not:_ Cloud NAT handles outbound traffic.
- C. Cloud Scheduler  
  _Why not:_ Scheduler runs timed jobs.
- D. Persistent Disk snapshots  
  _Why not:_ Snapshots back up disks.

**Why:** Model Armor inspects both prompts and responses, detecting prompt injection and jailbreaks and redacting sensitive data.

Docs: [Model Armor overview](https://docs.cloud.google.com/model-armor/overview)

## gcp-pca-256 · 3.1i · scenario · medium
A team will fine-tune a model on support transcripts that contain names and phone numbers. Security requires that this data not end up in the model. What should happen first?

- A. Raise the training job's machine size  
  _Why not:_ Machine size doesn't remove data.
- B. Train first, then filter the model's answers  
  _Why not:_ The model could still memorize the data.
- C. Store the transcripts in a different region  
  _Why not:_ Location doesn't remove sensitive values.
- **D. De-identify the transcripts with SDP first**

**Why:** Sensitive Data Protection can de-identify sensitive data in text, such as masking names and phone numbers, before it's used to train a model.

Docs: [De-identifying sensitive data](https://docs.cloud.google.com/sensitive-data-protection/docs/deidentify-sensitive-data)

## gcp-pca-257 · 3.1i · scenario · medium
A bank wants its online model inference endpoint reachable only privately from its VPC, not over the public internet. Which design fits?

- A. A public endpoint protected only by a long URL  
  _Why not:_ Obscure URLs aren't security.
- **B. A dedicated private endpoint using PSC**
- C. A Cloud Storage bucket hosting the model  
  _Why not:_ A stored file isn't an inference endpoint.
- D. A spreadsheet of allowed client IP addresses  
  _Why not:_ A spreadsheet doesn't enforce access.

**Why:** Agent Platform supports dedicated private endpoints based on Private Service Connect, so online inference is reached privately.

Docs: [Use dedicated private endpoints based on Private Service Connect for online inference](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/predictions/private-service-connect)

## gcp-pca-258 · 3.1b · concept · easy
Why do architects place production and non-production projects in separate folders?

- **A. So that different policies and access can be applied to each environment**
- B. Because projects can't run in the same organization otherwise  
  _Why not:_ Projects can share an organization.
- C. So that billing becomes free for non-production  
  _Why not:_ Billing isn't free by folder.
- D. Because folders make VMs run faster  
  _Why not:_ Folders don't affect performance.

**Why:** Folders group projects so IAM and organization policies can be applied per environment and inherited by the projects inside.

Docs: [Using resource hierarchy for access control](https://docs.cloud.google.com/iam/docs/resource-hierarchy-access-control)

## gcp-pca-259 · 3.1d · concept · hard
Under separation of duties for Cloud KMS, which arrangement is recommended?

- A. The same administrator manages keys and also decrypts application data  
  _Why not:_ That combines both duties.
- B. Every developer holds Owner on the key project  
  _Why not:_ Owner gives everyone everything.
- **C. Key administrators can't use keys to decrypt data, and data users can't manage keys**
- D. Keys are stored in the same project as all workloads with broad access  
  _Why not:_ Broad access defeats the separation.

**Why:** Separation of duties makes sure no single principal has all the permissions needed for a malicious action, such as both managing keys and using them to decrypt data.

Docs: [Separation of duties](https://docs.cloud.google.com/kms/docs/separation-of-duties)

## gcp-pca-260 · 3.1f · concept · medium
Security wants every new resource in supported services across the organization to require CMEK protection. What should be applied?

- **A. The gcp.restrictNonCmekServices constraint**
- B. A budget alert at the organization level  
  _Why not:_ Budgets track spending.
- C. A lifecycle rule on every bucket  
  _Why not:_ Lifecycle rules manage objects, not keys.
- D. A Cloud DNS policy for the organization  
  _Why not:_ DNS policies don't enforce encryption.

**Why:** The constraints/gcp.restrictNonCmekServices organization policy requires CMEK protection. CMEK organization policies apply to newly created resources in supported services.

Docs: [CMEK organization policies](https://docs.cloud.google.com/kms/docs/cmek-org-policy)

## gcp-pca-261 · 3.2c · scenario · easy
A customer's auditor asks for Google Cloud's SOC 2 report during vendor review. Where can the company get it?

- A. From the Cloud Billing reports  
  _Why not:_ Billing reports show costs.
- **B. From Compliance Reports Manager**
- C. From the project's audit logs  
  _Why not:_ Audit logs show your activity, not Google's reports.
- D. From the Cloud Shell terminal  
  _Why not:_ Cloud Shell isn't a reports portal.

**Why:** Compliance Reports Manager provides Google Cloud's certificates, SOC reports, and self-assessments.

Docs: [Compliance reports manager](https://docs.cloud.google.com/security/compliance/compliance-reports-manager)

## gcp-pca-262 · 3.2d · scenario · medium
For an audit program, application logs must stay available for five years under a retention setting that can't later be reduced. What should be configured?

- **A. A log bucket with five-year retention, locked**
- B. A dashboard that shows log volume per day  
  _Why not:_ Dashboards don't retain logs.
- C. A lifecycle rule that deletes logs monthly  
  _Why not:_ That deletes logs too early.
- D. VPC Flow Logs turned on for every subnet  
  _Why not:_ Flow Logs are a different log type.

**Why:** Log buckets support configurable retention periods and locking to meet compliance requirements.

Docs: [Configure log buckets](https://docs.cloud.google.com/logging/docs/buckets)

## gcp-pca-263 · 3.2b · concept · medium
Analysts need to join customer records across tables without seeing real customer IDs. Which technique fits?

- A. Deleting the ID columns entirely  
  _Why not:_ Deleting IDs prevents joins.
- B. Publishing the IDs in a public dataset  
  _Why not:_ Publishing exposes the data.
- **C. Pseudonymizing IDs into consistent tokens**
- D. Storing the IDs in a separate region  
  _Why not:_ Location doesn't hide values.

**Why:** Pseudonymization replaces sensitive values with cryptographically generated tokens, reducing exposure while keeping data useful, for example for joins.

Docs: [Pseudonymization](https://docs.cloud.google.com/sensitive-data-protection/docs/pseudonymization)

## gcp-pca-264 · 3.2a · concept · medium
A US company is designing an online learning service directed at children under 13. Which regulation must the architecture account for?

- **A. COPPA, covering personal data from children under 13**
- B. SOC 2, which applies only to payment card data  
  _Why not:_ SOC 2 is an attestation report, not a children's privacy law.
- C. No regulation applies to children's services at all  
  _Why not:_ COPPA applies here.
- D. Only internal company policies, never any laws  
  _Why not:_ Laws apply as well as policies.

**Why:** COPPA is a US regulation on collecting personal information from children under 13, imposing requirements on services directed at them.

Docs: [COPPA - Compliance](https://cloud.google.com/security/compliance/coppa)

## gcp-pca-265 · 3.2d · scenario · easy
A compliance review must show who read regulated data in BigQuery each month. What must be in place?

- A. VPC Flow Logs on the subnet  
  _Why not:_ Flow Logs show network flows.
- B. Admin Activity logs only  
  _Why not:_ Admin Activity logs don't record reads.
- C. A Cloud Monitoring uptime check  
  _Why not:_ Uptime checks test availability.
- **D. Data Access logs for BigQuery**

**Why:** Data Access audit logs record reads of user data and are disabled by default for most services, so they must be enabled.

Docs: [Enable Data Access audit logs](https://docs.cloud.google.com/logging/docs/audit/configure-data-access)

## gcp-pca-266 · 3.2a · scenario · easy
A company must ensure that new resources in a folder are created only in EU locations. What should the architect apply?

- A. A firewall rule applied on each VPC  
  _Why not:_ Firewall rules don't control resource location.
- B. A larger quota in the EU regions  
  _Why not:_ Quotas don't restrict location.
- C. A billing budget for each project  
  _Why not:_ Budgets track spending.
- **D. A resource locations org policy**

**Why:** The resource locations organization policy restricts where new resources can be created.

Docs: [Restrict resource locations](https://docs.cloud.google.com/resource-manager/docs/organization-policy/defining-locations)

## gcp-pca-267 · 4.1a · concept · easy
What does shift-left security mean in the software development lifecycle?

- A. Adding security checks only after release  
  _Why not:_ That's the opposite of shifting left.
- B. Moving security reviews to the very end  
  _Why not:_ That moves security later.
- **C. Applying security early, from design onward**
- D. Letting operations handle all of security  
  _Why not:_ Security is shared across the lifecycle.

**Why:** Shift-left security applies controls early in the SDLC, so problems are found when they're cheaper and easier to fix.

Docs: [Implement shift-left security](https://docs.cloud.google.com/architecture/framework/security/implement-shift-left-security)

## gcp-pca-268 · 4.1b · scenario · medium
Releases happen quarterly in big batches, and each one causes long outages. What process change should the architect recommend?

- A. Release even less often to reduce the risk  
  _Why not:_ Less frequent releases make each riskier.
- B. Remove automated tests to speed up releases  
  _Why not:_ Removing tests increases failures.
- **C. Small, frequent changes through tested CI/CD**
- D. Require the CEO to approve every change  
  _Why not:_ Heavy approvals slow delivery without reducing risk.

**Why:** Small, frequent changes through automated pipelines with testing reduce the risk and impact of each release.

Docs: [Google Cloud Well-Architected Framework](https://docs.cloud.google.com/architecture/framework)

## gcp-pca-269 · 4.1c · concept · easy
What is the main goal of a post-incident review, also called a postmortem?

- A. To find the person to blame for the outage  
  _Why not:_ Blame discourages honest analysis.
- **B. To find root causes and lessons to prevent recurrence**
- C. To close the incident ticket as fast as possible  
  _Why not:_ Speed of closure isn't the goal.
- D. To decide which customers to compensate first  
  _Why not:_ Compensation is a separate decision.

**Why:** A post-incident review identifies the root cause, contributing factors, and lessons learned, to prevent similar incidents in the future.

Docs: [Manage incidents and problems](https://docs.cloud.google.com/architecture/framework/operational-excellence/manage-incidents-and-problems)

## gcp-pca-270 · 4.1e · scenario · medium
Application teams keep provisioning environments differently, and many don't meet company standards. How can the platform team offer a governed catalog of approved designs?

- A. Share a wiki page listing manual steps  
  _Why not:_ Manual steps drift.
- B. Let each team choose its own design  
  _Why not:_ That causes the inconsistency.
- C. Approve every environment by email  
  _Why not:_ Email approvals don't standardize designs.
- **D. Publish compliant templates in ADC**

**Why:** Application Design Center lets platform teams create and share templates that follow organizational standards, so developers deploy approved designs quickly.

Docs: [Application Design Center overview](https://docs.cloud.google.com/application-design-center/docs/overview)

## gcp-pca-271 · 4.1f · scenario · medium
A company has a documented DR plan but has never exercised it. Why should the architect insist on regular DR tests?

- **A. Because an untested plan may fail when needed**
- B. Because tests are required to create a project  
  _Why not:_ Projects don't need DR tests.
- C. Because testing makes the plan itself unnecessary  
  _Why not:_ Tests validate the plan; they don't replace it.
- D. Because untested plans cost more to store  
  _Why not:_ Storage cost isn't the reason.

**Why:** A well-tested DR plan is what limits impact when a disaster occurs. Testing finds gaps before a real event does.

Docs: [Disaster recovery planning guide](https://docs.cloud.google.com/architecture/dr-scenarios-planning-guide)

## gcp-pca-272 · 4.2a · scenario · medium
Two executives disagree about whether to rehost or refactor a key system. How should the architect influence the decision?

- A. Pick an option privately and start work  
  _Why not:_ Acting alone bypasses stakeholders.
- **B. Present the options with clear trade-offs**
- C. Wait until one executive leaves the company  
  _Why not:_ Waiting stalls the project.
- D. Choose whichever option is the newest  
  _Why not:_ Newness isn't a decision criterion.

**Why:** Stakeholder management relies on facilitation: laying out options and their trade-offs so decision-makers can agree on a path.

Docs: [Architecture decision records overview](https://docs.cloud.google.com/architecture/architecture-decision-records)

## gcp-pca-273 · 4.2c · scenario · easy
A team that has only run on-premises systems will operate the new cloud platform next quarter. What should the architect plan?

- A. Nothing, since no new skills are needed  
  _Why not:_ Operating the cloud needs new skills.
- B. Hire a completely new team instead  
  _Why not:_ Replacing the team is costly and loses knowledge.
- **C. A skills assessment and training plan**
- D. Delay the launch indefinitely  
  _Why not:_ Indefinite delays don't build skills.

**Why:** Team assessment and skills readiness are part of business processes. A training plan, using resources such as Google Cloud training, closes gaps before go-live.

Docs: [Training resources](https://cloud.google.com/learn/training)

## gcp-pca-274 · 4.2e · scenario · medium
After go-live, how should the architect help make sure the customer actually gets the value the solution promised?

- A. End all contact once the project is delivered  
  _Why not:_ Ending contact misses problems.
- B. Measure only the servers' uptime each month  
  _Why not:_ Uptime alone doesn't show business value.
- C. Let the customer discover problems on their own  
  _Why not:_ That damages trust.
- **D. Agree success metrics and review them regularly**

**Why:** Customer success management means agreeing measurable outcomes and reviewing them regularly, adjusting as needed.

Docs: [Google Cloud Well-Architected Framework](https://docs.cloud.google.com/architecture/framework)

## gcp-pca-275 · 4.2d · concept · easy
What are architecture decision records (ADRs) used for?

- **A. Recording design choices and their reasons**
- B. Storing the database backups for each app  
  _Why not:_ Backups aren't ADRs.
- C. Billing customers for architecture work  
  _Why not:_ ADRs aren't billing tools.
- D. Logging network traffic between services  
  _Why not:_ Traffic logs aren't ADRs.

**Why:** ADRs explain why teams made certain design choices, preserving context for later decisions.

Docs: [Architecture decision records overview](https://docs.cloud.google.com/architecture/architecture-decision-records)
