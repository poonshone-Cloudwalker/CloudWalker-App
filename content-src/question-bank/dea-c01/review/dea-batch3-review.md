# DEA-C01 batch 3 (Domains 3 and 4)

All drafts (`origin: generated-practice`, `reviewStatus: draft`). Bold = correct answer.

## aws-dea-c01-261 · Skill 3.1.6 · concept · easy
What does Amazon SageMaker Unified Studio give data teams?

- **A. One environment to find data and work with SQL, notebooks and visual ETL**
- B. A managed SFTP server for receiving partner files into Amazon S3  
  _Why not:_ SFTP into S3 is AWS Transfer Family.
- C. A dedicated private network link between a data centre and AWS  
  _Why not:_ Dedicated network links are AWS Direct Connect.
- D. A service that only creates and stores encryption keys for data  
  _Why not:_ Key storage is AWS KMS.

**Why:** SageMaker Unified Studio is a unified development environment where teams find and access data and use tools such as SQL query editors, notebooks and visual ETL in a single interface, which supports collaborative data preparation.

Docs: [What is Amazon SageMaker Unified Studio? - Amazon SageMaker Unified Studio](https://docs.aws.amazon.com/sagemaker-unified-studio/latest/userguide/what-is-sagemaker-unified-studio.html)

## aws-dea-c01-262 · Skill 3.1.3 · concept · easy
A Python application must start an AWS Glue job and pass it run-time arguments. How should it do this?

- A. Edit the job's script in S3 so it starts on the next save  
  _Why not:_ Editing scripts doesn't start a run and is error-prone.
- **B. Call StartJobRun through the AWS SDK for Python (Boto3)**
- C. Send an email request to the AWS Glue service team  
  _Why not:_ AWS services aren't controlled by email.
- D. Create and run a new crawler for each job run  
  _Why not:_ Crawlers catalog data; they don't start jobs.

**Why:** The AWS SDKs let code call AWS service APIs. In Boto3, the Glue client's start_job_run call starts a job run and accepts arguments for that run.

Docs: [start_job_run - Boto3 documentation](https://boto3.amazonaws.com/v1/documentation/api/latest/reference/services/glue/client/start_job_run.html), [AWS SDKs and Tools Reference Guide - Overview](https://docs.aws.amazon.com/sdkref/latest/guide/overview.html)

## aws-dea-c01-263 · Skill 3.1.9 · scenario · easy
A Lambda function must run at 06:00 local time in Sydney every weekday, adjusting for daylight saving time. Which service fits with no servers to run?

- A. A cron job on an Amazon EC2 instance in the Sydney Region  
  _Why not:_ An EC2 cron job means running a server.
- B. An S3 Event Notification on the bucket the function reads  
  _Why not:_ S3 events fire on object changes, not on a clock.
- **C. Amazon EventBridge Scheduler with a cron expression and time zone**
- D. An Amazon SQS delay queue that releases a message each morning  
  _Why not:_ Delay queues delay messages by at most 15 minutes.

**Why:** EventBridge Scheduler is a serverless scheduler that invokes targets such as Lambda on cron, rate or one-time schedules, and supports time zones and daylight saving time.

Docs: [What is Amazon EventBridge Scheduler? - EventBridge Scheduler](https://docs.aws.amazon.com/scheduler/latest/UserGuide/what-is-scheduler.html)

## aws-dea-c01-264 · Skill 3.1.2 · scenario · medium
After a team updates requirements.txt for its Amazon MWAA environment, some DAG tasks fail with import errors. Where should the engineer look first for the cause?

- A. The Lifecycle configuration on the environment's S3 bucket  
  _Why not:_ Lifecycle rules don't affect Python package installs.
- B. The AWS Cost Explorer report for the environment's account  
  _Why not:_ Cost Explorer shows spend, not errors.
- C. The table versions in the AWS Glue Data Catalog  
  _Why not:_ Catalog versions don't record Airflow imports.
- **D. The Airflow scheduler and worker logs in CloudWatch Logs**

**Why:** Amazon MWAA can send Apache Airflow logs, including DAG processing, scheduler, task and worker logs, to CloudWatch Logs. Package installation and import errors show up there.

Docs: [Accessing Airflow logs in Amazon CloudWatch - Amazon MWAA](https://docs.aws.amazon.com/mwaa/latest/userguide/monitoring-airflow.html), [Troubleshooting: DAGs, Operators, Connections, and other issues - Amazon MWAA](https://docs.aws.amazon.com/mwaa/latest/userguide/t-apache-airflow-202.html)

## aws-dea-c01-265 · Skill 3.1.7 · concept · medium
Which Athena feature creates a new table from a query's results and can write them as partitioned Parquet files?

- **A. CREATE TABLE AS SELECT (CTAS)**
- B. MSCK REPAIR TABLE statement  
  _Why not:_ MSCK REPAIR TABLE adds existing partitions to the catalog.
- C. EXPLAIN ANALYZE statement  
  _Why not:_ EXPLAIN ANALYZE shows how a query ran.
- D. SHOW PARTITIONS statement  
  _Why not:_ SHOW PARTITIONS lists partitions.

**Why:** CTAS creates a table from the results of a SELECT query. Its properties let you choose the output format, such as Parquet, compression and partitioning.

Docs: [Create a table from query results (CTAS) - Amazon Athena](https://docs.aws.amazon.com/athena/latest/ug/ctas.html)

## aws-dea-c01-266 · Skill 3.1.4 · concept · medium
Which AWS Glue option lowers cost for non-urgent jobs, such as tests and one-time loads, that can tolerate slower start times?

- A. The standard execution class  
  _Why not:_ Standard suits time-sensitive jobs.
- **B. The flexible (Flex) execution class**
- C. Job bookmarks  
  _Why not:_ Bookmarks track processed data; they don't change pricing.
- D. A larger worker type  
  _Why not:_ Larger workers usually cost more.

**Why:** AWS Glue's flexible execution class suits non-urgent jobs such as pre-production jobs, testing and one-time loads. The standard class suits time-sensitive work that needs fast start-up and dedicated resources.

Docs: [Configuring job properties for Spark jobs in AWS Glue - AWS Glue](https://docs.aws.amazon.com/glue/latest/dg/add-job.html)

## aws-dea-c01-267 · Skill 3.2.6 · concept · easy
Which SQL approach calculates a 7-day rolling average of daily sales?

- A. GROUP BY on the sales amount column, then SUM over each group  
  _Why not:_ Grouping by the amount produces one row per value, not a moving average.
- B. A WHERE clause that keeps only the most recent seven rows  
  _Why not:_ Keeping 7 rows gives one average, not a rolling one per day.
- **C. AVG(...) OVER (ORDER BY day ROWS BETWEEN 6 PRECEDING AND CURRENT ROW)**
- D. A PIVOT that turns each of the seven days into its own column  
  _Why not:_ Pivoting reshapes rows into columns; it doesn't average a moving window.

**Why:** A rolling average uses a window function with a frame. AVG over a frame of the current row and the 6 rows before it gives a 7-day moving average for every day.

Docs: [Window functions - Amazon Redshift](https://docs.aws.amazon.com/redshift/latest/dg/c_Window_functions.html)

## aws-dea-c01-268 · Skill 3.2.6 · concept · easy
In data analysis, what is the effect of pivoting a table?

- A. Deletes duplicate rows from the table  
  _Why not:_ Removing duplicates is de-duplication.
- B. Sorts the rows of the table by a chosen key  
  _Why not:_ Sorting changes row order, not shape.
- C. Joins two tables together on a shared key  
  _Why not:_ Joins combine tables.
- **D. Turns values in a column into separate columns**

**Why:** Pivoting rotates data so that distinct values in one column, such as quarter, become separate columns, with an aggregate in each cell. UNPIVOT does the reverse.

Docs: [PIVOT and UNPIVOT examples - Amazon Redshift](https://docs.aws.amazon.com/redshift/latest/dg/r_FROM_clause-pivot-unpivot-examples.html)

## aws-dea-c01-269 · Skill 3.2.6 · concept · easy
Which query returns total sales for each region?

- **A. SELECT region, SUM(amount) FROM sales GROUP BY region**
- B. SELECT region, amount FROM sales ORDER BY region  
  _Why not:_ This lists rows sorted by region without totals.
- C. SELECT SUM(amount) FROM sales  
  _Why not:_ This gives one total for all regions.
- D. SELECT DISTINCT region FROM sales  
  _Why not:_ This lists regions without totals.

**Why:** GROUP BY groups rows with the same region, and the SUM aggregate totals each group.

Docs: [GROUP BY clause - Amazon Redshift](https://docs.aws.amazon.com/redshift/latest/dg/r_GROUP_BY_clause.html)

## aws-dea-c01-270 · Skill 3.2.5 · scenario · medium
A data warehouse runs heavy, steady workloads 24 hours a day, and the team wants predictable cost and full control of cluster sizing. Which option usually fits better?

- A. Amazon Redshift Serverless, because it is cheaper for every workload  
  _Why not:_ Serverless suits variable use; it isn't cheapest for every pattern.
- **B. A provisioned Amazon Redshift cluster sized for the steady load**
- C. Amazon Athena with no data warehouse  
  _Why not:_ Athena suits ad hoc queries on S3, not a 24/7 warehouse.
- D. Amazon RDS for MySQL  
  _Why not:_ RDS MySQL is an OLTP database, not a data warehouse.

**Why:** Redshift Serverless provisions capacity automatically and charges only while in use, which suits intermittent or unpredictable workloads. A constant, heavy load can be more predictable and controllable on a provisioned cluster.

Docs: [What is Amazon Redshift Serverless? - Amazon Redshift](https://docs.aws.amazon.com/redshift/latest/mgmt/serverless-whatis.html)

## aws-dea-c01-271 · Skill 3.2.3 · concept · hard
A Redshift view must reference an external table in Amazon Redshift Spectrum. Which clause must the CREATE VIEW statement include?

- A. WITH LOCAL CHECK OPTION  
  _Why not:_ A check option isn't what lets a view reference external tables.
- B. SORTKEY (event_date)  
  _Why not:_ Sort keys apply to tables, not views.
- **C. WITH NO SCHEMA BINDING**
- D. DISTSTYLE ALL  
  _Why not:_ DISTSTYLE applies to tables, not views.

**Why:** A view that references an external table must be a late-binding view, created with WITH NO SCHEMA BINDING. Late-binding views don't check the underlying objects until the view is queried.

Docs: [CREATE VIEW - Amazon Redshift](https://docs.aws.amazon.com/redshift/latest/dg/r_CREATE_VIEW.html)

## aws-dea-c01-272 · Skill 3.2.2 · scenario · medium
Before loading, an engineer must find order_id values that appear more than once in a staging table queried with Athena. Which query fits?

- A. SELECT DISTINCT order_id FROM staging ORDER BY order_id  
  _Why not:_ DISTINCT hides duplicates rather than finding them.
- B. SELECT * FROM staging WHERE order_id IS NOT NULL  
  _Why not:_ This drops null IDs but doesn't find duplicates.
- C. SELECT COUNT(*), COUNT(DISTINCT order_id) FROM staging  
  _Why not:_ This shows whether duplicates exist, not which IDs repeat.
- **D. SELECT order_id FROM staging GROUP BY order_id HAVING COUNT(*) > 1**

**Why:** Grouping by order_id and filtering groups with HAVING COUNT(*) > 1 returns only the IDs that appear more than once.

Docs: [HAVING clause - Amazon Redshift](https://docs.aws.amazon.com/redshift/latest/dg/r_HAVING_clause.html)

## aws-dea-c01-273 · Skill 3.3.7 · concept · easy
By default, how long does CloudWatch Logs keep log data, and how can a team limit it?

- **A. Indefinitely, until a retention setting is set on the log group**
- B. One day, and the period can't be changed by customers  
  _Why not:_ Retention isn't fixed at one day.
- C. 30 days, set separately on each individual log event  
  _Why not:_ Retention is set per log group, not per event.
- D. Seven years, set once for the whole AWS account  
  _Why not:_ There's no account-wide seven-year default.

**Why:** Log data is stored indefinitely by default. A retention setting on each log group controls how long its events are kept.

Docs: [Working with log groups and log streams - Amazon CloudWatch Logs](https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/Working-with-log-groups-and-streams.html)

## aws-dea-c01-274 · Skill 3.3.5 · scenario · easy
Yesterday someone deleted an AWS Glue job in production. The team must find who did it and when. Where should it look first?

- A. The job's output files in Amazon S3  
  _Why not:_ Output files don't record who deleted a job.
- **B. AWS CloudTrail event history**
- C. The Glue Data Catalog table properties  
  _Why not:_ Catalog properties don't log job deletions.
- D. Amazon CloudWatch metrics for the job  
  _Why not:_ Metrics show performance, not who made changes.

**Why:** CloudTrail records API calls, including who made them and when. Event history shows the past 90 days of management events, such as DeleteJob.

Docs: [Working with CloudTrail event history - AWS CloudTrail](https://docs.aws.amazon.com/awscloudtrail/latest/userguide/view-cloudtrail-events.html)

## aws-dea-c01-275 · Skill 3.3.4 · scenario · medium
After a large monthly delete and reload, queries on a Redshift table slow down, and its statistics are stale. Which maintenance helps?

- A. Drop and recreate every view that uses the table  
  _Why not:_ Recreating views doesn't fix storage or statistics.
- B. Increase the S3 Lifecycle retention on the source bucket  
  _Why not:_ S3 Lifecycle doesn't affect Redshift tables.
- **C. Run VACUUM to reclaim space and re-sort, then ANALYZE**
- D. Turn on S3 Transfer Acceleration for the bucket  
  _Why not:_ Transfer Acceleration speeds uploads to S3.

**Why:** VACUUM re-sorts rows and reclaims space from deleted rows. ANALYZE updates table statistics that the query planner uses to choose good plans.

Docs: [VACUUM - Amazon Redshift](https://docs.aws.amazon.com/redshift/latest/dg/r_VACUUM_command.html), [ANALYZE - Amazon Redshift](https://docs.aws.amazon.com/redshift/latest/dg/r_ANALYZE.html)

## aws-dea-c01-276 · Skill 3.3.8 · scenario · easy
Months of load balancer access logs sit in Amazon S3. An engineer needs ad hoc SQL queries over them without loading them anywhere. Which service fits?

- A. Amazon DynamoDB  
  _Why not:_ DynamoDB is a key-value database, not a log query engine.
- B. AWS Glue DataBrew  
  _Why not:_ DataBrew prepares data visually; it isn't for ad hoc SQL.
- C. Amazon ElastiCache  
  _Why not:_ ElastiCache is an in-memory cache.
- **D. Amazon Athena**

**Why:** Athena queries data in place in Amazon S3 with SQL, and AWS documents table definitions for common service logs such as load balancer logs.

Docs: [Query AWS service logs - Amazon Athena](https://docs.aws.amazon.com/athena/latest/ug/querying-aws-service-logs.html)

## aws-dea-c01-277 · Skill 3.4.5 · concept · easy
What is data skew in distributed processing?

- **A. Data spread so unevenly that a few tasks get most of the work**
- B. Data stored in more than one AWS Region at the same time  
  _Why not:_ Multi-Region storage is replication.
- C. Data encrypted with more than one KMS key in a pipeline  
  _Why not:_ Encryption has nothing to do with skew.
- D. Data whose schema changes from one load to the next  
  _Why not:_ That's schema evolution.

**Why:** Data skew happens when some partitions or keys hold far more data than others, so a few tasks do most of the work and delay the whole job.

Docs: [Parallelize tasks - AWS Prescriptive Guidance](https://docs.aws.amazon.com/prescriptive-guidance/latest/tuning-aws-glue-for-apache-spark/parallelize-tasks.html)

## aws-dea-c01-278 · Skill 3.4.5 · scenario · hard
A Glue job repartitions a dataset by country before writing it. About 80% of rows have country = 'US', and the job waits for hours on one task. What is the cause?

- A. The job doesn't have enough workers in total  
  _Why not:_ Other workers sit idle, so more workers won't help.
- **B. Data skew: one partition value holds most of the data**
- C. The output files are too small to write  
  _Why not:_ File size isn't the cause; one task handles most rows.
- D. The Data Catalog has too many tables  
  _Why not:_ Catalog size doesn't affect a single task's runtime.

**Why:** Repartitioning by a column concentrates each value's rows in one partition. When one value holds most rows, one task does most of the work and delays job completion. This is data skew.

Docs: [Parallelize tasks - AWS Prescriptive Guidance](https://docs.aws.amazon.com/prescriptive-guidance/latest/tuning-aws-glue-for-apache-spark/parallelize-tasks.html)

## aws-dea-c01-279 · Skill 3.4.4 · concept · easy
In simple random sampling, how are rows chosen?

- A. Only the first rows of the file are taken  
  _Why not:_ Taking the first rows can be biased by file order.
- B. Rows are chosen by the analyst's judgement  
  _Why not:_ Judgement sampling isn't random.
- **C. Every row has an equal chance of being chosen**
- D. Only rows with no missing values are chosen  
  _Why not:_ Filtering on completeness biases the sample.

**Why:** Simple random sampling gives every row the same probability of selection, so the sample tends to represent the whole dataset.

Docs: [Content Domain 3: Data Operations and Support - AWS Certified Data Engineer - Associate (DEA-C01)](https://docs.aws.amazon.com/aws-certification/latest/data-engineer-associate-01/data-engineer-associate-01-domain3.html)

## aws-dea-c01-280 · Skill 3.4.4 · concept · medium
Fraud cases are only 0.5% of transactions. A quality check on a sample must keep the same share of fraud and non-fraud rows as the full data. Which technique fits?

- A. Taking the first 1,000 rows  
  _Why not:_ The first rows reflect file order, not proportions.
- B. Systematic sampling of every 100th row  
  _Why not:_ Every 100th row may miss rare cases or follow patterns in the order.
- C. Choosing rows from one day only  
  _Why not:_ One day may not represent the whole dataset.
- **D. Stratified sampling by the fraud flag**

**Why:** Stratified sampling divides data into groups (strata), such as fraud and non-fraud, and samples each group in proportion, so rare groups are represented reliably.

Docs: [Content Domain 3: Data Operations and Support - AWS Certified Data Engineer - Associate (DEA-C01)](https://docs.aws.amazon.com/aws-certification/latest/data-engineer-associate-01/data-engineer-associate-01-domain3.html)

## aws-dea-c01-281 · Skill 3.4.3 · scenario · medium
Before writing cleaning rules, an analyst wants statistics on a new dataset, such as missing values, distinct counts and value distributions per column. What should the analyst run?

- **A. A DataBrew profile job on the dataset**
- B. An S3 Inventory report on the bucket  
  _Why not:_ Inventory lists objects, not column statistics.
- C. A CloudTrail Lake query  
  _Why not:_ CloudTrail Lake queries API activity.
- D. An Athena CTAS statement  
  _Why not:_ CTAS creates a new table; it doesn't profile data.

**Why:** A DataBrew profile job analyses a dataset and reports column statistics, such as missing values, distinct values and distributions, which help investigate consistency before cleaning.

Docs: [Creating and working with AWS Glue DataBrew profile jobs - AWS Glue DataBrew](https://docs.aws.amazon.com/databrew/latest/dg/jobs.profile.html)

## aws-dea-c01-282 · Skill 3.4.1 · concept · easy
Which AWS Glue Data Quality (DQDL) rule checks that a column has no null values?

- A. Uniqueness "customer_id" > 0.5  
  _Why not:_ Uniqueness measures the share of unique values.
- **B. IsComplete "customer_id"**
- C. RowCount > 0  
  _Why not:_ RowCount checks the number of rows.
- D. ColumnCount = 10  
  _Why not:_ ColumnCount checks the number of columns.

**Why:** The IsComplete rule checks that all values in a column are present (not null).

Docs: [Data Quality Definition Language (DQDL) reference - AWS Glue](https://docs.aws.amazon.com/glue/latest/dg/dqdl.html)

## aws-dea-c01-283 · Skill 4.1.7 · concept · easy
Before any projects exist, an administrator creates a domain for the company's data platform. What is this domain?

- A. A DNS name registered for the studio in Amazon Route 53  
  _Why not:_ Route 53 domains are DNS names.
- B. A single S3 bucket that holds all of the organization's data  
  _Why not:_ A domain isn't a storage bucket.
- **C. The organizing entity that connects assets, users and projects**
- D. An IAM policy attached to each analyst who signs in  
  _Why not:_ IAM policies are separate from domains.

**Why:** A SageMaker Unified Studio domain is the organizing entity that connects assets, users and their projects.

Docs: [Domains - Amazon SageMaker Unified Studio](https://docs.aws.amazon.com/sagemaker-unified-studio/latest/adminguide/working-with-domains.html)

## aws-dea-c01-284 · Skill 4.1.7 · concept · hard
A company wants each business unit to manage its own projects and data assets in one SageMaker Unified Studio domain, with access granted only to selected users in that unit. What should it create?

- A. A separate AWS account for every analyst in the company  
  _Why not:_ Per-analyst accounts don't organize business units in the domain.
- B. One project that every user in the company joins together  
  _Why not:_ One shared project gives everyone the same access.
- C. An S3 access point for each business unit's data bucket  
  _Why not:_ Access points control S3 access, not Unified Studio structure.
- **D. Domain units for each business unit, with authorization policies**

**Why:** Domain units organize assets and other domain entities under business units and teams. Authorization policies on domain units control who can do what within each unit.

Docs: [Domain units and authorization policies - Amazon SageMaker Unified Studio](https://docs.aws.amazon.com/sagemaker-unified-studio/latest/adminguide/domain-units.html)

## aws-dea-c01-285 · Skill 4.1.7 · scenario · medium
Five analysts need a shared space in SageMaker Unified Studio to work on a churn analysis, with access to the same data, files and tools. What should be set up?

- **A. A project with the five analysts added as members**
- B. Five separate domains, one for each analyst  
  _Why not:_ Separate domains would split the team apart.
- C. A new AWS Region dedicated to the team's work  
  _Why not:_ Regions don't create collaboration spaces.
- D. An Amazon SNS topic that the five analysts share  
  _Why not:_ SNS sends notifications.

**Why:** A project is a boundary within a domain where users collaborate on a business use case. Members get access to the project's data, files and tools.

Docs: [Projects - Amazon SageMaker Unified Studio](https://docs.aws.amazon.com/sagemaker-unified-studio/latest/userguide/projects.html)

## aws-dea-c01-286 · Skill 4.1.6 · concept · easy
What is a key difference between Amazon RDS and a database the team installs on Amazon EC2?

- A. On EC2, AWS patches the database engine for the team  
  _Why not:_ On EC2, the customer patches the database.
- **B. With RDS, AWS manages tasks such as patching and backups**
- C. RDS gives the team full operating-system access  
  _Why not:_ RDS doesn't give operating-system access.
- D. EC2-hosted databases can't be encrypted  
  _Why not:_ Databases on EC2 can use encrypted volumes.

**Why:** A managed service like RDS handles tasks such as maintenance, patching and automated backups. On EC2, the customer manages the operating system and database software.

Docs: [Maintaining a DB instance - Amazon Relational Database Service](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_UpgradeDBInstance.Maintenance.html)

## aws-dea-c01-287 · Skill 4.2.5 · concept · easy
How does attribute-based access control (ABAC) in AWS decide access?

- A. By listing every resource ARN explicitly in each policy  
  _Why not:_ Listing every ARN is the traditional approach that ABAC avoids.
- B. By the time of day at which each request is made  
  _Why not:_ Time of day isn't the basis of ABAC.
- **C. By matching tags on the principal with tags on the resource**
- D. By the size of the object or data that is requested  
  _Why not:_ Object size isn't an access attribute.

**Why:** ABAC grants permissions based on attributes, which in AWS are tags on principals and resources. Policies can allow access when tags match, so new resources don't need policy changes.

Docs: [Define permissions based on attributes with ABAC authorization - AWS Identity and Access Management](https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction_attribute-based-access-control.html)

## aws-dea-c01-288 · Skill 4.2.6 · scenario · medium
A Glue job only reads objects under s3://raw-data/sales/. The AWS managed policy the team found grants s3:* on all buckets. What should the engineer do?

- A. Use the managed policy, because it's maintained by AWS  
  _Why not:_ The managed policy grants far more than needed.
- B. Attach AdministratorAccess so the job never fails  
  _Why not:_ Administrator access is the opposite of least privilege.
- C. Grant s3:* on the raw-data bucket only  
  _Why not:_ s3:* still allows writes and deletes.
- **D. Write a custom policy allowing s3:GetObject on that prefix only**

**Why:** Least privilege means granting only the permissions needed. When a managed policy is too broad, a custom policy can allow only s3:GetObject (and listing if needed) on the required prefix.

Docs: [Security best practices in IAM - AWS Identity and Access Management](https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html)

## aws-dea-c01-289 · Skill 4.2.3 · concept · medium
In Amazon Redshift, how can an admin give a set of permissions to many database users at once and change it in one place later?

- **A. Create a role, grant the permissions to it, then grant the role to users**
- B. Share the admin user's password with each of the new analysts  
  _Why not:_ Sharing admin credentials breaks accountability and least privilege.
- C. Grant the permissions to each database user one at a time  
  _Why not:_ Per-user grants are hard to manage at scale.
- D. Copy the tables into a separate schema for each database user  
  _Why not:_ Copying tables duplicates data and doesn't manage permissions.

**Why:** Redshift role-based access control lets admins grant permissions to roles and assign roles to users. Changing the role's permissions updates access for every user who has it.

Docs: [Role-based access control (RBAC) - Amazon Redshift](https://docs.aws.amazon.com/redshift/latest/dg/t_Roles.html)

## aws-dea-c01-290 · Skill 4.2.4 · scenario · medium
Analysts may query an employee table through Athena, but must not see the salary column. The table is governed by Lake Formation. What should the admin do?

- A. Delete the salary column from the source files  
  _Why not:_ Deleting data removes it for everyone who needs it.
- **B. Grant SELECT on the table with salary excluded**
- C. Encrypt the whole table with a different KMS key  
  _Why not:_ A different key doesn't hide one column from approved readers.
- D. Move the table to Amazon DynamoDB  
  _Why not:_ Moving stores doesn't solve column access.

**Why:** Lake Formation can grant SELECT on specific columns, or on all columns except named ones, so integrated engines such as Athena return only the permitted columns.

Docs: [Granting permissions on Data Catalog resources - AWS Lake Formation](https://docs.aws.amazon.com/lake-formation/latest/dg/granting-catalog-permissions.html)

## aws-dea-c01-291 · Skill 4.3.4 · scenario · medium
A security standard says every request to a data lake bucket must use HTTPS. How can the team enforce this?

- A. Turn on default SSE-S3 encryption for all objects in the bucket  
  _Why not:_ SSE-S3 encrypts data at rest, not in transit.
- B. Enable S3 Versioning and MFA Delete on the data lake bucket  
  _Why not:_ Versioning and MFA Delete protect against deletion, not eavesdropping.
- **C. Add a bucket policy that denies requests where aws:SecureTransport is false**
- D. Move all objects to the S3 Intelligent-Tiering storage class  
  _Why not:_ Storage classes don't affect transport security.

**Why:** A bucket policy can deny any request that doesn't use TLS by checking the aws:SecureTransport condition key, so only encrypted connections are allowed.

Docs: [Security best practices for Amazon S3 - Amazon Simple Storage Service](https://docs.aws.amazon.com/AmazonS3/latest/userguide/security-best-practices.html)

## aws-dea-c01-292 · Skill 4.3.4 · concept · easy
When data is protected with client-side encryption before upload to Amazon S3, where does the encryption happen?

- A. S3 encrypts the data after it is stored  
  _Why not:_ That's server-side encryption.
- B. The data is sent over HTTP without TLS  
  _Why not:_ Client-side encryption doesn't remove the need for TLS.
- C. AWS KMS encrypts the data in the bucket automatically  
  _Why not:_ That describes SSE-KMS, which is server-side.
- **D. The data is encrypted before it leaves the client**

**Why:** With client-side encryption, data is encrypted before it is sent to Amazon S3, so it is already protected in transit and the service receives only ciphertext.

Docs: [Protecting data by using client-side encryption - Amazon Simple Storage Service](https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingClientSideEncryption.html)

## aws-dea-c01-293 · Skill 4.3.1 · scenario · hard
Analysts must count repeat customers across two datasets by email address, but must never see the addresses. A Glue job detects the email PII. Which action should it apply?

- **A. Apply a SHA-256 cryptographic hash to the detected values**
- B. Fully redact each address with the same fixed string  
  _Why not:_ Replacing every address with one string removes the ability to match records.
- C. Partially redact the domain part only  
  _Why not:_ Partial redaction still exposes part of each address.
- D. Leave the addresses and restrict the S3 bucket  
  _Why not:_ Analysts would still see the addresses.

**Why:** AWS Glue sensitive data detection can pass detected values to a SHA-256 hash. The same address always produces the same hash, so analysts can match records without seeing the address.

Docs: [Detect and process sensitive data - AWS Glue](https://docs.aws.amazon.com/glue/latest/dg/detect-PII.html)

## aws-dea-c01-294 · Skill 4.4.5 · concept · medium
A company must process tens of terabytes of application logs each day to build audit reports with custom Spark code. Which service fits?

- A. Amazon CloudWatch metric alarms  
  _Why not:_ Alarms watch metrics; they don't process logs.
- **B. Amazon EMR running Apache Spark**
- C. AWS Secrets Manager rotation  
  _Why not:_ Secrets Manager stores credentials.
- D. Amazon SNS topics  
  _Why not:_ SNS sends notifications.

**Why:** Amazon EMR runs big data frameworks such as Apache Spark on clusters that process very large volumes of data in parallel, which suits heavy log processing.

Docs: [What is Amazon EMR? - Amazon EMR](https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-what-is-emr.html)

## aws-dea-c01-295 · Skill 4.4.2 · concept · easy
Where do a Lambda function's application logs go by default?

- A. An S3 bucket that Lambda creates for each function  
  _Why not:_ Lambda doesn't create log buckets.
- B. AWS CloudTrail, alongside the function's API calls  
  _Why not:_ CloudTrail records API calls, not application output.
- **C. A CloudWatch Logs log group, if the role has permission**
- D. The function's /tmp directory, kept between runs  
  _Why not:_ /tmp is temporary storage that isn't kept.

**Why:** Lambda captures function logs and sends them to CloudWatch Logs, by default in a log group named /aws/lambda/<function-name>, provided the execution role has the needed permissions.

Docs: [Sending Lambda function logs to CloudWatch Logs - AWS Lambda](https://docs.aws.amazon.com/lambda/latest/dg/monitoring-cloudwatchlogs.html)

## aws-dea-c01-296 · Skill 4.5.5 · concept · easy
What does data sovereignty mean for a data platform on AWS?

- A. Data must always be copied to every AWS Region for safety  
  _Why not:_ Copying everywhere can break sovereignty requirements.
- B. Data must be stored only in on-premises data centres  
  _Why not:_ Cloud Regions can meet sovereignty needs.
- C. Only AWS decides which Region stores customer data  
  _Why not:_ Customers choose where their data is stored.
- **D. Data is subject to the laws of the country where it's stored**

**Why:** Data sovereignty means data is subject to the laws of the place where it is stored and processed. On AWS, customers choose the Regions where their data is stored, which helps them meet those requirements.

Docs: [Data Privacy - AWS Compliance](https://aws.amazon.com/compliance/data-privacy/)

## aws-dea-c01-297 · Skill 4.5.3 · scenario · medium
A company must stop anyone in its data accounts from creating resources, backups or replicas outside two approved AWS Regions. What should it apply?

- **A. Deny actions where aws:RequestedRegion isn't an approved Region**
- B. An S3 Lifecycle rule in every bucket in the data accounts  
  _Why not:_ Lifecycle rules manage storage tiers, not Regions.
- C. A CloudWatch billing alarm in each of the data accounts  
  _Why not:_ Billing alarms detect spend after the fact; they don't prevent it.
- D. An AWS Glue crawler running in every approved Region  
  _Why not:_ Crawlers don't restrict Regions.

**Why:** A policy, such as a service control policy, that denies requests where aws:RequestedRegion isn't on an approved list blocks actions in other Regions. Global services may need exceptions.

Docs: [AWS: Denies access to AWS based on the requested Region - AWS Identity and Access Management](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_examples_aws_deny-requested-region.html)

## aws-dea-c01-298 · Skill 4.5.6 · concept · medium
In SageMaker Unified Studio, a user requests access to a published data asset for their project, and the owning project approves. Who gets access?

- A. Only the user who made the request  
  _Why not:_ Access goes to the project, not to one person.
- **B. The requesting project, so its members can use the asset**
- C. Every user in the whole domain  
  _Why not:_ Approval doesn't open the asset to the whole domain.
- D. Nobody until an admin edits IAM policies by hand  
  _Why not:_ Access is granted automatically after approval.

**Why:** Access is requested for a project. The project that owns the asset reviews the request, and once it's approved the requesting project automatically gets access to the asset.

Docs: [Request access - Amazon SageMaker Unified Studio](https://docs.aws.amazon.com/sagemaker-unified-studio/latest/userguide/catalog-iam-request-access.html)

## aws-dea-c01-299 · Skill 4.5.7 · concept · medium
A company wants to find and subscribe to third-party datasets, such as weather data, and receive updates directly in AWS. Which service fits?

- A. Amazon Redshift data sharing  
  _Why not:_ Redshift data sharing shares data between warehouses, not from data providers.
- B. AWS Transfer Family  
  _Why not:_ Transfer Family receives files over SFTP.
- **C. AWS Data Exchange**
- D. Amazon Macie  
  _Why not:_ Macie discovers sensitive data.

**Why:** AWS Data Exchange lets customers find, subscribe to and use third-party data products in AWS. Redshift data sharing shares live data between Redshift warehouses.

Docs: [What is AWS Data Exchange? - AWS Data Exchange](https://docs.aws.amazon.com/data-exchange/latest/userguide/what-is.html)

## aws-dea-c01-300 · Skill 4.5.7 · concept · hard
Which statement best describes a data mesh governance model?

- A. One central team owns, builds and serves every dataset  
  _Why not:_ A single central team is a centralised model, not a mesh.
- B. Each team copies all data into its own private lake  
  _Why not:_ Uncontrolled copies create silos.
- C. All data is public and has no governance  
  _Why not:_ A mesh still has governance, applied in a federated way.
- **D. Domain teams own data as products under federated governance**

**Why:** In a data mesh, business domains own their data and publish it as data products, while a federated governance model sets shared standards for security, quality and interoperability.

Docs: [Strategy for building a data mesh - AWS Prescriptive Guidance](https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-data-mesh/introduction.html)
