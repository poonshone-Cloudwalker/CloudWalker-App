# ACE batch 4 (Access and security, gcp-ace-276..300)

All drafts (`origin: generated-practice`, `reviewStatus: draft`). Bold = correct answer.

## gcp-ace-276 · 5.1c · concept · easy
Which type of IAM role does Google recommend over basic roles such as Editor, for granting least privilege?

- A. Owner roles on every project  
  _Why not:_ Owner is the broadest basic role.
- **B. Predefined roles for specific services**
- C. Basic Viewer roles at the organization  
  _Why not:_ Basic roles are broad.
- D. Personal Gmail accounts  
  _Why not:_ Accounts aren't role types.

**Why:** Predefined roles give granular access to specific services. Basic roles such as Owner, Editor, and Viewer are broad and generally avoided in production.

Docs: [Roles overview](https://docs.cloud.google.com/iam/docs/roles-overview)

## gcp-ace-277 · 5.1c · concept · hard
An engineer builds a custom role, but one permission they want is marked NOT_SUPPORTED for custom roles. What does this mean?

- **A. The permission can't be included in custom roles**
- B. The permission works but is still being tested  
  _Why not:_ That describes TESTING.
- C. The permission is supported only at the folder level  
  _Why not:_ Support levels don't depend on hierarchy level.
- D. The permission is deprecated in all roles  
  _Why not:_ It's about custom roles, not deprecation.

**Why:** Each permission has a support level for custom roles: SUPPORTED, TESTING, or NOT_SUPPORTED. NOT_SUPPORTED permissions can't be included in custom roles.

Docs: [Roles overview: custom roles](https://docs.cloud.google.com/iam/docs/understanding-custom-roles)

## gcp-ace-278 · 5.1c · concept · medium
A security team needs the same custom role in 40 projects. Where should it create the role?

- A. Separately inside each of the 40 projects  
  _Why not:_ That creates 40 copies to maintain.
- B. As a JSON file in a Cloud Storage bucket  
  _Why not:_ A file isn't a role.
- **C. At the organization, to grant across projects**
- D. Inside the company's Cloud Billing account  
  _Why not:_ Billing accounts don't hold IAM roles.

**Why:** Custom roles can be created at the organization or project level. An organization-level custom role can be granted on resources across the organization.

Docs: [Create and manage custom roles](https://docs.cloud.google.com/iam/docs/creating-custom-roles)

## gcp-ace-279 · 5.1b · concept · easy
How is the effective allow policy for a project determined?

- A. Only the project's own allow policy counts  
  _Why not:_ Ancestor policies also apply.
- B. Only the organization's allow policy counts  
  _Why not:_ The project's own policy also applies.
- C. The most recent policy replaces all others  
  _Why not:_ Policies combine; they don't replace each other.
- **D. The union of its own and inherited policies**

**Why:** Resources inherit allow policies from their parents. The effective policy is the union of the resource's own policy and the policies inherited from its ancestors.

Docs: [Using resource hierarchy for access control](https://docs.cloud.google.com/iam/docs/resource-hierarchy-access-control)

## gcp-ace-280 · 5.1b · concept · hard
A user has Viewer granted at a folder. A project owner wants to remove that access for one project using only the project's allow policy. Why won't this work?

- A. Projects can't have allow policies of their own  
  _Why not:_ Projects do have allow policies.
- B. Folder-level roles expire after 24 hours automatically  
  _Why not:_ Folder roles don't expire automatically.
- **C. Allow policies combine, so it can't revoke inherited grants**
- D. Only Google support can remove a Viewer role grant  
  _Why not:_ Administrators can change grants.

**Why:** Allow policies are additive: a project's allow policy can't revoke a role inherited from a folder. Removing the grant at the folder, or using a deny policy, is needed.

Docs: [Using resource hierarchy for access control](https://docs.cloud.google.com/iam/docs/resource-hierarchy-access-control), [Understanding allow policies](https://docs.cloud.google.com/iam/docs/allow-policies)

## gcp-ace-281 · 5.1a · scenario · easy
An engineer needs to see which principals have roles on the bucket `finance-reports` itself. Which command shows the bucket's IAM policy?

- A. gcloud projects get-iam-policy finance-reports  
  _Why not:_ That reads a project's policy.
- **B. gcloud storage buckets get-iam-policy gs://finance-reports**
- C. gcloud iam roles list --project=finance-reports  
  _Why not:_ That lists custom roles.
- D. gcloud services list --enabled  
  _Why not:_ That lists APIs.

**Why:** `gcloud storage buckets get-iam-policy` shows the IAM policy set on a bucket.

Docs: [Set and manage IAM policies on buckets](https://docs.cloud.google.com/storage/docs/access-control/using-iam-permissions)

## gcp-ace-282 · 5.1c · scenario · easy
Before granting `roles/pubsub.editor`, an engineer wants to see exactly which permissions it includes. Which command shows this?

- **A. gcloud iam roles describe roles/pubsub.editor**
- B. gcloud pubsub topics list  
  _Why not:_ That lists topics.
- C. gcloud projects get-iam-policy PROJECT  
  _Why not:_ That shows who has roles, not what a role contains.
- D. gcloud auth list  
  _Why not:_ That lists signed-in accounts.

**Why:** `gcloud iam roles describe` shows a role's details, including its permissions.

Docs: [Roles overview](https://docs.cloud.google.com/iam/docs/roles-overview)

## gcp-ace-283 · 5.1c · scenario · easy
A team keeps its custom role definition in a YAML file in version control. How should it create the role in a project?

- A. gcloud iam service-accounts create ROLE_ID --file=role.yaml  
  _Why not:_ That creates service accounts.
- B. gcloud projects create PROJECT --file=role.yaml --quiet  
  _Why not:_ That creates projects.
- **C. gcloud iam roles create ROLE_ID --project=P --file=role.yaml**
- D. gcloud services enable role.yaml --project=PROJECT  
  _Why not:_ That enables APIs.

**Why:** `gcloud iam roles create` can create a custom role from a YAML definition file.

Docs: [Create and manage custom roles](https://docs.cloud.google.com/iam/docs/creating-custom-roles)

## gcp-ace-284 · 5.1b · scenario · easy
The finance team should have Viewer access to all current and future projects in the Finance folder. Where should the role be granted?

- A. On each project, one by one  
  _Why not:_ Per-project grants miss future projects.
- B. On the organization  
  _Why not:_ The organization grants access too broadly.
- C. On a single project in the folder  
  _Why not:_ One project doesn't cover the others.
- **D. On the Finance folder**

**Why:** Granting a role on a folder applies it to all projects in that folder, including ones created later, through inheritance.

Docs: [Using resource hierarchy for access control](https://docs.cloud.google.com/iam/docs/resource-hierarchy-access-control)

## gcp-ace-285 · 5.1c · scenario · hard
A custom role is being retired. Before deleting it, the team wants to stop it granting access while keeping the definition in case something breaks. What should it do?

- A. Rename the role  
  _Why not:_ Renaming doesn't change access.
- B. Remove all bindings from every project immediately and delete it  
  _Why not:_ Deleting immediately leaves no fallback.
- C. Grant the role to more users  
  _Why not:_ That increases access.
- **D. Set the role's launch stage to DISABLED**

**Why:** Custom roles have launch stages. The DISABLED stage disables a custom role, so its bindings stop granting access, while the role still exists.

Docs: [Roles overview: custom roles](https://docs.cloud.google.com/iam/docs/understanding-custom-roles), [Create and manage custom roles](https://docs.cloud.google.com/iam/docs/creating-custom-roles)

## gcp-ace-286 · 5.2a · scenario · easy
A new reporting job needs its own identity. Which command creates a service account named `report-runner` in the current project?

- A. gcloud iam roles create report-runner --project=P  
  _Why not:_ That creates a custom role.
- **B. gcloud iam service-accounts create report-runner**
- C. gcloud projects create report-runner --folder=F  
  _Why not:_ That creates a project.
- D. gcloud auth login report-runner --no-launch  
  _Why not:_ That signs a user in.

**Why:** `gcloud iam service-accounts create` creates a user-managed service account.

Docs: [Create service accounts](https://docs.cloud.google.com/iam/docs/service-accounts-create)

## gcp-ace-287 · 5.2a · concept · easy
What does the email address of a user-managed service account in project `acme-prod` look like?

- **A. NAME@acme-prod.iam.gserviceaccount.com**
- B. NAME@gmail.com  
  _Why not:_ Service accounts aren't Gmail accounts.
- C. NAME@cloud.google.com  
  _Why not:_ That isn't the service account domain.
- D. acme-prod@NAME.iam.gserviceaccount.com  
  _Why not:_ The parts are reversed.

**Why:** User-managed service accounts have emails in the form NAME@PROJECT_ID.iam.gserviceaccount.com.

Docs: [Service accounts overview](https://docs.cloud.google.com/iam/docs/service-account-overview)

## gcp-ace-288 · 5.2b · concept · hard
Why might an administrator grant a role on a service account itself, rather than granting the service account a role?

- A. To make the service account an organization owner  
  _Why not:_ That isn't what a grant on the account does.
- B. To give the service account access to a bucket  
  _Why not:_ That's granting the account a role, the other direction.
- **C. To control who can use or manage the account**
- D. To change the service account's email address  
  _Why not:_ Emails can't be changed this way.

**Why:** A service account is also a resource. Roles granted on it, such as Service Account User, control who can use, impersonate, or manage it.

Docs: [Service accounts overview](https://docs.cloud.google.com/iam/docs/service-account-overview)

## gcp-ace-289 · 5.2c · scenario · easy
A Cloud Run service should run as a dedicated service account `orders-sa` instead of the default. What should the engineer do?

- A. Store orders-sa's key in the container image  
  _Why not:_ Embedding keys is insecure and unnecessary.
- B. Grant orders-sa the Owner role on the project  
  _Why not:_ Owner grants far too much.
- C. Rename the default service account to orders-sa  
  _Why not:_ Default accounts can't be renamed this way.
- **D. Deploy the service with orders-sa as its service identity**

**Why:** Each Cloud Run service has a service identity, a service account its code runs as. Setting it to a dedicated account supports least privilege.

Docs: [Introduction to service identity](https://docs.cloud.google.com/run/docs/securing/service-identity)

## gcp-ace-290 · 5.2g · scenario · hard
By default, a team's GKE nodes run as the Compute Engine default service account. Security wants nodes to have only what they need for logging and monitoring. What should be done?

- A. Grant the default account Owner on the project  
  _Why not:_ Owner is far too broad.
- **B. Use a dedicated SA with the default node SA role**
- C. Remove all service accounts from the nodes  
  _Why not:_ Nodes need an identity for system tasks.
- D. Share one engineer's credentials on every node  
  _Why not:_ Shared user credentials are insecure.

**Why:** Node service accounts need at least the Kubernetes Engine Default Node Service Account role. A dedicated, minimally privileged account is better than the broad default.

Docs: [About service accounts in GKE](https://docs.cloud.google.com/kubernetes-engine/docs/how-to/service-accounts)

## gcp-ace-291 · 5.2f · scenario · easy
An engineer has permission to impersonate `deploy-sa` and wants to run one gcloud command as that account with short-lived credentials. Which flag fits?

- **A. --impersonate-service-account=deploy-sa@P.iam.gserviceaccount.com**
- B. --key-file=/home/user/keys/deploy-sa-private-key.json  
  _Why not:_ Key files are long-lived and avoidable.
- C. --account=root@P.iam.gserviceaccount.com --quiet  
  _Why not:_ That isn't a valid identity.
- D. --project=deploy-sa --configuration=deploy-sa  
  _Why not:_ That sets the project, not the identity.

**Why:** The `--impersonate-service-account` flag runs a gcloud command with short-lived credentials for the named service account.

Docs: [Use service account impersonation](https://docs.cloud.google.com/docs/authentication/use-service-account-impersonation)

## gcp-ace-292 · 5.2f · concept · hard
A service calls a private Cloud Run service that requires authentication. Which kind of token should it present?

- A. An API key for the project  
  _Why not:_ API keys don't authenticate identities for Cloud Run.
- **B. An ID token for the service**
- C. A refresh token for a user  
  _Why not:_ Refresh tokens get other tokens; they aren't presented to services.
- D. The billing account ID  
  _Why not:_ Billing IDs aren't credentials.

**Why:** Authenticated calls to Cloud Run services use an ID (OIDC) token whose audience is the service. Access tokens are for calling Google APIs.

Docs: [Token types](https://docs.cloud.google.com/docs/authentication/token-types)

## gcp-ace-293 · 5.2c · scenario · hard
A Pub/Sub push subscription must deliver to a Cloud Run service that rejects unauthenticated requests. What should be configured?

- A. Make the Cloud Run service public so pushes succeed  
  _Why not:_ Making it public removes protection.
- B. Store a service account key file inside the topic  
  _Why not:_ Topics don't hold key files.
- C. Switch to a pull subscription polled every minute  
  _Why not:_ Changing to pull adds work and doesn't answer the need.
- **D. Set a push auth SA that can invoke the service**

**Why:** Push subscriptions can attach a token from a chosen service account. That account needs permission to invoke the Cloud Run service.

Docs: [Authentication for push subscriptions](https://docs.cloud.google.com/pubsub/docs/authenticate-push-subscriptions)

## gcp-ace-294 · 5.2c · scenario · hard
A Cloud Scheduler job must call a private Cloud Run endpoint every hour. Which authentication setting fits?

- A. An OAuth token, since Cloud Run is a Google API  
  _Why not:_ Cloud Run endpoints expect OIDC tokens, not OAuth.
- B. No authentication, since Scheduler is internal  
  _Why not:_ Private endpoints require authentication.
- **C. An OIDC token from an SA that can invoke it**
- D. A user's password in the job's HTTP headers  
  _Why not:_ Passwords in headers are insecure.

**Why:** Cloud Scheduler can send an OIDC token from a service account to HTTP targets. OAuth tokens are used only for Google APIs on *.googleapis.com.

Docs: [Use authentication with HTTP targets](https://docs.cloud.google.com/scheduler/docs/http-target-auth)

## gcp-ace-295 · 5.2d · scenario · easy
During an audit, an engineer must list the keys that exist for service account `etl-sa`. Which command fits?

- A. gcloud iam roles list --project=PROJECT --show-deleted  
  _Why not:_ That lists roles.
- B. gcloud projects list --filter=etl-sa --format=json  
  _Why not:_ That lists projects.
- **C. gcloud iam service-accounts keys list --iam-account=etl-sa@P...**
- D. gcloud auth list --filter-account=etl-sa@P...  
  _Why not:_ That lists signed-in accounts.

**Why:** `gcloud iam service-accounts keys list` lists the keys for a service account.

Docs: [List and get service account keys](https://docs.cloud.google.com/iam/docs/keys-list-get)

## gcp-ace-296 · 5.2b · scenario · medium
A service account `loader-sa` must write to BigQuery datasets in project `analytics`. How should the role be granted at the project level?

- **A. gcloud projects add-iam-policy-binding analytics --member=serviceAccount:loader-sa@... --role=R**
- B. gcloud iam service-accounts create loader-sa --role=roles/bigquery.dataEditor --project=analytics  
  _Why not:_ Creating an account doesn't grant roles.
- C. gcloud services enable roles/bigquery.dataEditor --project=analytics --member=loader-sa  
  _Why not:_ That enables APIs.
- D. gcloud iam roles create bigquery --project=analytics --member=serviceAccount:loader-sa  
  _Why not:_ That creates a custom role.

**Why:** Service accounts are granted roles like other principals, with the `serviceAccount:` prefix in a policy binding.

Docs: [Service accounts overview](https://docs.cloud.google.com/iam/docs/service-account-overview)

## gcp-ace-297 · 5.2e · scenario · medium
A new project's VMs all use the Compute Engine default service account, which in many projects was granted broad access. What is the recommended practice?

- A. Grant the default account Owner to avoid errors  
  _Why not:_ Owner is far too broad.
- **B. Create dedicated service accounts with only the roles each workload needs**
- C. Delete all service accounts in the project  
  _Why not:_ Workloads need identities.
- D. Use the default account for every workload in every project  
  _Why not:_ Sharing one broad account increases risk.

**Why:** Dedicated, minimally privileged service accounts per workload follow least privilege better than broad default accounts.

Docs: [Service accounts overview](https://docs.cloud.google.com/iam/docs/service-account-overview)

## gcp-ace-298 · 5.2f · scenario · hard
A team must keep a few service account keys for a legacy system. Which practice limits the damage if a key leaks unnoticed?

- A. Share each key by email so that others can check it  
  _Why not:_ Email spreads keys further.
- B. Store the keys in the application's public repository  
  _Why not:_ Public repositories expose keys.
- C. Never rotate keys, so that the legacy system stays stable  
  _Why not:_ Unrotated keys stay useful to attackers.
- **D. Use expiry times so keys expire, and rotate them**

**Why:** Best practices for keys include rotating them and using expiry times so keys expire automatically, limiting how long a leaked key is useful.

Docs: [Best practices for managing service account keys](https://docs.cloud.google.com/iam/docs/best-practices-for-managing-service-account-keys)

## gcp-ace-299 · 5.2h · scenario · hard
A Workload Identity Federation pool trusts an external identity provider shared by many teams. Only workloads from one specific repository should be accepted. What should be configured?

- A. A longer key expiry on the service account  
  _Why not:_ Keys aren't part of federation.
- B. A larger quota on the project  
  _Why not:_ Quotas don't control identity.
- **C. An attribute condition checking the repository**
- D. A Cloud DNS private zone for the pool  
  _Why not:_ DNS doesn't control identity.

**Why:** An attribute condition is a CEL expression that checks credential attributes. Credentials that don't match, such as those from other repositories, are rejected.

Docs: [Workload Identity Federation](https://docs.cloud.google.com/iam/docs/workload-identity-federation)

## gcp-ace-300 · 5.2a · concept · hard
How do service agents differ from user-managed service accounts?

- A. Service agents are personal accounts for employees  
  _Why not:_ They aren't personal accounts.
- **B. Google creates and manages them so services can act**
- C. Users can freely delete and recreate service agents  
  _Why not:_ They're managed by Google.
- D. Service agents exist only inside billing accounts  
  _Why not:_ They exist in projects and other resources.

**Why:** Service agents are Google-managed service accounts that let Google Cloud services access resources on your behalf. User-managed service accounts are created by you for your workloads.

Docs: [Service accounts overview](https://docs.cloud.google.com/iam/docs/service-account-overview)
