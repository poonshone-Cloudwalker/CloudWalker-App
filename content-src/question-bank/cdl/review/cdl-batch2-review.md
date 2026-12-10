# CDL batch 2 (Domain 2, gcp-cdl-159..190)

All drafts (`origin: generated-practice`, `reviewStatus: draft`). Bold = correct answer.

## gcp-cdl-159 · 2.1a · concept · medium
Why is an organization's own data especially valuable for AI?

- A. Because AI models can work well without any data at all  
  _Why not:_ AI depends on data.
- **B. Because AI can reflect its specific customers and operations**
- C. Because company data never needs any cleaning or review  
  _Why not:_ Data quality still matters.
- D. Because using its own data removes any need for governance  
  _Why not:_ Governance is still required.

**Why:** Data fuels AI. An organization's own data lets models and AI applications reflect its customers, products, and processes, which generic models can't do alone.

Docs: [What is Digital Transformation?](https://cloud.google.com/learn/what-is-digital-transformation)

## gcp-cdl-160 · 2.1a · scenario · easy
A restaurant group decides where to open new locations based on managers' instincts. How could its data add value to this decision?

- **A. By revealing trends in sales and demand by area**
- B. By replacing the need to visit any of the sites  
  _Why not:_ Site visits can still matter.
- C. By guaranteeing that every new location succeeds  
  _Why not:_ Data improves odds but guarantees nothing.
- D. By removing the need to consult any of its managers  
  _Why not:_ People still make the decision.

**Why:** Data reveals trends and patterns, such as where demand is growing, that inform strategic decisions alongside human judgment.

Docs: [What is Digital Transformation?](https://cloud.google.com/learn/what-is-digital-transformation)

## gcp-cdl-161 · 2.1b · scenario · easy
An online shop needs to record each customer order the moment it's placed and update stock levels instantly. Which kind of system is built for this?

- A. A data lake of raw files  
  _Why not:_ Data lakes store raw data for later use.
- B. A data warehouse for historical reports  
  _Why not:_ Warehouses are optimized for analysis of history.
- **C. An operational database for transactions**
- D. A dashboard that refreshes weekly  
  _Why not:_ Dashboards display data; they don't process transactions.

**Why:** Operational databases handle day-to-day transactions, such as recording orders and updating stock, quickly and reliably.

Docs: [What Is A Relational Database (RDBMS)?](https://cloud.google.com/learn/what-is-a-relational-database)

## gcp-cdl-162 · 2.1b · concept · hard
Which statement best contrasts a data warehouse with a data lake?

- **A. A warehouse holds prepared data; a lake holds raw data**
- B. A warehouse stores only images; a lake only numbers  
  _Why not:_ Neither is limited that way.
- C. A warehouse is for transactions; a lake is for email  
  _Why not:_ Neither is primarily for transactions or email.
- D. They are identical systems sold under different names  
  _Why not:_ They serve different purposes.

**Why:** A data warehouse stores structured, processed data organized for analysis and reporting. A data lake stores large volumes of raw data in many formats, structured or not, for later use.

Docs: [What is a Data Warehouse?](https://cloud.google.com/learn/what-is-a-data-warehouse), [What is a Data Lake?](https://cloud.google.com/learn/what-is-a-data-lake)

## gcp-cdl-163 · 2.1c · concept · medium
A hotel chain receives booking data directly from a partner airline under an agreement. What type of data is this for the hotel chain?

- A. First-party data  
  _Why not:_ First-party data is collected by the hotel itself.
- B. Third-party data  
  _Why not:_ Third-party data comes from an outside aggregator without a direct relationship.
- C. Unstructured data  
  _Why not:_ Booking records are typically structured.
- **D. Second-party data**

**Why:** Second-party data is another organization's first-party data, shared directly with you, usually through a partnership.

Docs: [What is Digital Transformation?](https://cloud.google.com/learn/what-is-digital-transformation)

## gcp-cdl-164 · 2.1c · concept · easy
Data in JSON files has labeled fields but no fixed table schema. What type of data is it?

- A. Structured data  
  _Why not:_ Structured data follows a fixed schema.
- **B. Semi-structured data**
- C. Unstructured data  
  _Why not:_ Unstructured data has no labels, such as images or audio.
- D. Third-party data  
  _Why not:_ Third-party describes the source, not the structure.

**Why:** Semi-structured data, such as JSON or XML, has tags or labels that give it some organization, without the rigid schema of tables.

Docs: [What is a Data Lake?](https://cloud.google.com/learn/what-is-a-data-lake)

## gcp-cdl-165 · 2.1c · scenario · hard
A marketing team wants to buy a large third-party data set of consumer interests to target ads. What should it check before using it?

- A. Only whether the file is small enough to download  
  _Why not:_ Size isn't the key concern.
- B. Only whether the data comes with colorful charts  
  _Why not:_ Charts don't indicate quality.
- **C. How it was collected, its quality, and consent**
- D. Whether the seller's office has parking for visitors  
  _Why not:_ Parking is irrelevant.

**Why:** Third-party data is collected by others, so its accuracy, freshness, and whether people consented to the intended use must be checked before relying on it.

Docs: [What is data governance?](https://cloud.google.com/learn/what-is-data-governance)

## gcp-cdl-166 · 2.1d · concept · medium
In the data supply chain, what happens at the data activation stage?

- A. Data is first created by an event, such as a purchase  
  _Why not:_ That describes data genesis.
- B. Data is copied onto backup tapes for safekeeping  
  _Why not:_ Backups aren't the activation stage.
- C. Data is deleted when its retention period ends  
  _Why not:_ Deletion isn't activation.
- **D. Insights are put to work in decisions and apps**

**Why:** Data activation is the final stage of the data supply chain: insights from analysis are put into action, such as in business decisions, applications, or personalized experiences.

Docs: [What is Digital Transformation?](https://cloud.google.com/learn/what-is-digital-transformation)

## gcp-cdl-167 · 2.1d · scenario · medium
Raw sales records arrive with duplicate entries and inconsistent date formats, and a team cleans and standardizes them before analysis. Which data supply chain stage is this?

- A. Data genesis  
  _Why not:_ Genesis is where data is first created.
- **B. Data processing**
- C. Data activation  
  _Why not:_ Activation puts insights to use.
- D. Data collection  
  _Why not:_ Collection gathers data; it doesn't clean it.

**Why:** Data processing transforms raw data, for example by cleaning, deduplicating, and standardizing it, so it's ready to store and analyze.

Docs: [What is Digital Transformation?](https://cloud.google.com/learn/what-is-digital-transformation)

## gcp-cdl-168 · 2.1e · concept · medium
A board member asks what the company actually gains by investing in data governance. Which answer is right?

- **A. Data that is trustworthy, secure, and used lawfully**
- B. No more need to protect any of the company's data  
  _Why not:_ Governance increases protection.
- C. A guarantee that no new data is ever collected  
  _Why not:_ Governance manages data; it doesn't prevent collection.
- D. Freedom for every employee to change any data  
  _Why not:_ Governance controls who can change data.

**Why:** Data governance sets the policies, roles, and processes for managing data quality, security, privacy, and compliance, so data can be trusted and used appropriately.

Docs: [What is data governance?](https://cloud.google.com/learn/what-is-data-governance)

## gcp-cdl-169 · 2.1e · scenario · hard
An analytics team gives every employee access to all customer data so that "anyone can find insights." Governance reviewers object. What is the main concern?

- A. Employees will find far too many insights to act on  
  _Why not:_ Insights aren't the problem.
- B. Customer data will gradually become less accurate  
  _Why not:_ Access doesn't change accuracy.
- **C. Access isn't limited by need, risking privacy breaches**
- D. The data will take up much more storage space  
  _Why not:_ Access doesn't change storage.

**Why:** Governance defines who may access which data, for what purpose. Unrestricted access to customer data creates privacy, security, and compliance risks.

Docs: [What is data governance?](https://cloud.google.com/learn/what-is-data-governance)

## gcp-cdl-170 · 2.1f · scenario · hard
A company stores its analytics data in a proprietary format that only one vendor's tools can read. Moving to better tools would mean costly conversion. What problem does this show?

- A. Too much openness in how its data is stored and shared  
  _Why not:_ The issue is a lack of openness.
- B. Excessive use of open standards across its analytics  
  _Why not:_ Open standards would help, not hurt.
- C. Too many data copies kept in open, shared formats  
  _Why not:_ The problem is a proprietary format.
- **D. Vendor lock-in that open formats would reduce**

**Why:** Closed, proprietary formats tie data to one vendor. Open, interoperable formats and platforms help eliminate silos and avoid lock-in.

Docs: [What is a Data Lake?](https://cloud.google.com/learn/what-is-a-data-lake)

## gcp-cdl-171 · 2.2a · scenario · easy
A startup is building a mobile app whose users' data must sync in real time across their devices, without the team managing servers. Which database fits?

- A. Bigtable  
  _Why not:_ Bigtable suits very high-throughput workloads such as time series.
- B. BigQuery  
  _Why not:_ BigQuery is a data warehouse for analytics.
- **C. Firestore**
- D. Spanner  
  _Why not:_ Spanner is a globally scalable relational database.

**Why:** Firestore is a serverless document database suited to mobile and web apps, with real-time synchronization and offline support.

Docs: [Firestore: Enterprise-grade document database with MongoDB compatibility](https://docs.cloud.google.com/firestore/docs/overview)

## gcp-cdl-172 · 2.2a · scenario · hard
A company's relational database on Cloud SQL handles one country well. It is expanding to many continents and needs a single, strongly consistent relational database that scales horizontally. What should it consider?

- A. Moving the data into Cloud Storage buckets  
  _Why not:_ Object storage isn't a relational database.
- **B. Spanner, for globally distributed relational data**
- C. Bigtable, for its SQL joins across tables  
  _Why not:_ Bigtable is NoSQL.
- D. Firestore, for its fixed table schemas  
  _Why not:_ Firestore is a document database.

**Why:** Spanner is a relational database that scales horizontally across regions while keeping strong consistency, suited to global workloads that outgrow a single instance.

Docs: [Spanner: Always-on, virtually unlimited scale database](https://docs.cloud.google.com/spanner/docs/overview), [Cloud SQL overview](https://docs.cloud.google.com/sql/docs/introduction)

## gcp-cdl-173 · 2.2a · concept · hard
An architect must explain to managers why the company uses both Bigtable and BigQuery. How do they differ?

- **A. Bigtable serves fast reads and writes; BigQuery runs analytics**
- B. Bigtable is a data warehouse; BigQuery is a mobile database  
  _Why not:_ This misdescribes both products.
- C. Bigtable stores only images; BigQuery stores only plain text  
  _Why not:_ Neither is limited by data type that way.
- D. They are the same product, sold under two different names  
  _Why not:_ They serve different purposes.

**Why:** Bigtable is a NoSQL database for low-latency, high-throughput operational workloads. BigQuery is a serverless data warehouse for analytics over large data sets.

Docs: [Bigtable overview](https://docs.cloud.google.com/bigtable/docs/overview), [BigQuery overview](https://docs.cloud.google.com/bigquery/docs/introduction)

## gcp-cdl-174 · 2.2b · concept · easy
What is object storage?

- A. Storage that keeps data in rows and columns with SQL  
  _Why not:_ That describes relational databases.
- B. Storage attached to only one virtual machine  
  _Why not:_ That describes block storage.
- **C. Storage that keeps data as objects, each with data and metadata**
- D. Storage that exists only in computer memory  
  _Why not:_ Memory isn't persistent storage.

**Why:** Object storage, such as Cloud Storage, stores data as objects, each with the data, metadata, and a unique identifier, and scales to large amounts of unstructured data.

Docs: [What is Object Storage? Use cases & benefits](https://cloud.google.com/learn/what-is-object-storage)

## gcp-cdl-175 · 2.2b · concept · medium
How does a document database, a type of NoSQL database, typically store a customer record?

- **A. As a flexible document whose fields can vary**
- B. As a fixed row matching every other row exactly  
  _Why not:_ Fixed rows describe relational tables.
- C. As an image file that contains no fields  
  _Why not:_ Documents have fields.
- D. As a printed report kept in a filing cabinet  
  _Why not:_ Paper isn't a database.

**Why:** Document databases store records as flexible documents, so fields can differ between records, unlike the fixed schema of relational tables.

Docs: [Firestore: Enterprise-grade document database with MongoDB compatibility](https://docs.cloud.google.com/firestore/docs/overview)

## gcp-cdl-176 · 2.2c · scenario · medium
A company keeps monthly report files that are read about once a month for reviews. Which Cloud Storage class fits best?

- A. Standard  
  _Why not:_ Standard suits frequently accessed data.
- B. Coldline  
  _Why not:_ Coldline suits data accessed about once a quarter.
- C. Archive  
  _Why not:_ Archive suits data accessed less than once a year.
- **D. Nearline**

**Why:** Nearline is designed for data accessed less than about once a month, with lower storage cost than Standard and a 30-day minimum storage duration.

Docs: [Storage classes](https://docs.cloud.google.com/storage/docs/storage-classes)

## gcp-cdl-177 · 2.2c · scenario · medium
An auditor reviews certain backups roughly once every quarter. Which Cloud Storage class fits this access pattern best?

- A. Standard  
  _Why not:_ Standard is for frequent access.
- B. Nearline  
  _Why not:_ Nearline suits monthly access.
- **C. Coldline**
- D. Archive  
  _Why not:_ Archive suits access less than once a year.

**Why:** Coldline is designed for data accessed less than once a quarter, with a 90-day minimum storage duration and lower storage cost than Nearline.

Docs: [Storage classes](https://docs.cloud.google.com/storage/docs/storage-classes)

## gcp-cdl-178 · 2.2c · concept · hard
Colder Cloud Storage classes have lower storage prices. What tradeoff comes with them?

- A. They can store only plain text files  
  _Why not:_ Any file type can be stored.
- **B. Higher retrieval costs and minimum durations**
- C. They can't be encrypted like other classes  
  _Why not:_ All classes are encrypted.
- D. They are available in only one country  
  _Why not:_ They're available in many locations.

**Why:** Nearline, Coldline, and Archive cost less to store but charge for data retrieval and have minimum storage durations, so they fit data that's rarely accessed.

Docs: [Storage classes](https://docs.cloud.google.com/storage/docs/storage-classes)

## gcp-cdl-179 · 2.2d · scenario · medium
A company wants to move its on-premises PostgreSQL database to Cloud SQL with as little downtime as possible. Which Google Cloud service is designed to help?

- **A. Database Migration Service**
- B. Cloud CDN for web caching  
  _Why not:_ Cloud CDN caches web content.
- C. Looker for dashboards  
  _Why not:_ Looker is for BI.
- D. Pub/Sub for messaging  
  _Why not:_ Pub/Sub is for messaging.

**Why:** Database Migration Service helps migrate databases, such as PostgreSQL and MySQL, to Cloud SQL and AlloyDB, with continuous replication to minimize downtime.

Docs: [Database Migration Service overview](https://docs.cloud.google.com/database-migration/docs/overview)

## gcp-cdl-180 · 2.2d · scenario · medium
A company wants to modernize a costly commercial database into a fully managed, PostgreSQL-compatible service that also supports fast analytics. Which option fits?

- A. Cloud Storage Archive class  
  _Why not:_ Archive storage isn't a database.
- B. Bigtable  
  _Why not:_ Bigtable isn't PostgreSQL-compatible.
- C. Cloud CDN  
  _Why not:_ Cloud CDN isn't a database.
- **D. AlloyDB**

**Why:** AlloyDB is a fully managed, PostgreSQL-compatible database built for demanding transactional and analytical workloads, a common modernization target.

Docs: [AlloyDB overview](https://docs.cloud.google.com/alloydb/docs/overview), [Database Migration Service overview](https://docs.cloud.google.com/database-migration/docs/overview)

## gcp-cdl-181 · 2.3a · scenario · hard
Two departments report different "monthly revenue" numbers because each calculates it differently in its own spreadsheets. How can Looker help?

- A. By letting each department keep its own definition  
  _Why not:_ Separate definitions cause the conflict.
- **B. By defining metrics once in a shared model**
- C. By hiding revenue numbers from both departments  
  _Why not:_ Hiding data doesn't help decisions.
- D. By printing both numbers side by side each month  
  _Why not:_ Showing both doesn't resolve the conflict.

**Why:** Looker uses a shared semantic model so metrics are defined once and reused across reports and dashboards, giving everyone consistent, governed numbers.

Docs: [Looker](https://docs.cloud.google.com/looker/docs/intro)

## gcp-cdl-182 · 2.3b · scenario · medium
Store managers want dashboards that show today's sales as they happen, using data already in BigQuery. What does pairing Looker with BigQuery offer?

- A. Dashboards that are updated once a year  
  _Why not:_ Updates aren't limited to yearly.
- B. Reports that can only be shared on paper  
  _Why not:_ Reports can be shared digitally.
- **C. Live dashboards and reports on current BigQuery data**
- D. A replacement for all of the store's cash registers  
  _Why not:_ Looker doesn't replace point-of-sale systems.

**Why:** Looker queries BigQuery directly, so dashboards and reports can reflect current data for timely decisions.

Docs: [Looker](https://docs.cloud.google.com/looker/docs/intro), [BigQuery overview](https://docs.cloud.google.com/bigquery/docs/introduction)

## gcp-cdl-183 · 2.3b · scenario · medium
A logistics firm wants insights to reach people where they work, such as delivering a data alert to the team chat or sending a report automatically when a threshold is crossed. Which Looker capability fits?

- **A. Alerts and scheduled deliveries into workflows**
- B. Printing dashboards and posting them on walls  
  _Why not:_ Printed copies are slow and static.
- C. Exporting all data to a USB drive each week  
  _Why not:_ USB exports are slow and risky.
- D. Turning off data access outside business hours  
  _Why not:_ Restricting hours doesn't deliver insights.

**Why:** Looker can integrate data into workflows, for example with alerts, scheduled deliveries, and integrations, so insights trigger action instead of waiting to be found.

Docs: [Looker](https://docs.cloud.google.com/looker/docs/intro)

## gcp-cdl-184 · 2.3c · scenario · easy
An online retailer wants to recommend products based on what a shopper is clicking right now, during the same visit. Why does this need streaming analytics?

- A. Because batch reports run only once each year  
  _Why not:_ The issue is timing within the visit.
- **B. Because the insight matters only during the visit**
- C. Because streaming removes the need for any data  
  _Why not:_ Streaming still uses data.
- D. Because recommendations must be printed for shoppers  
  _Why not:_ Recommendations are shown online.

**Why:** Streaming analytics processes data as it arrives, enabling actions, such as personalized recommendations, while they still matter.

Docs: [What is Streaming Analytics?](https://cloud.google.com/learn/what-is-streaming-analytics)

## gcp-cdl-185 · 2.3c · concept · medium
A team is choosing between batch and streaming processing for a new pipeline. Which statement contrasts them correctly?

- A. Batch runs continuously; streaming runs once a month  
  _Why not:_ This reverses the two.
- B. Batch handles only images; streaming only text  
  _Why not:_ Neither is limited by data type.
- C. They are the same and can't be told apart  
  _Why not:_ They differ in timing.
- **D. Batch runs at intervals; streaming as data arrives**

**Why:** Batch processing handles accumulated data at scheduled intervals. Streaming processes each event continuously as it arrives, for near-real-time results.

Docs: [What is Streaming Analytics?](https://cloud.google.com/learn/what-is-streaming-analytics)

## gcp-cdl-186 · 2.3c · scenario · medium
A factory's machines send sensor readings every second. Engineers want to be alerted within seconds when vibration patterns suggest a coming failure. What makes this possible?

- A. A monthly spreadsheet of sensor averages  
  _Why not:_ Monthly averages are too late and hide spikes.
- B. An annual maintenance inspection  
  _Why not:_ Annual inspections miss developing failures.
- **C. Streaming analytics on the sensor data**
- D. Storing the readings and reviewing them yearly  
  _Why not:_ Yearly review is far too late.

**Why:** Streaming analytics evaluates sensor data as it arrives, so anomalies trigger alerts in time to act.

Docs: [What is Streaming Analytics?](https://cloud.google.com/learn/what-is-streaming-analytics)

## gcp-cdl-187 · 2.3c · scenario · medium
A grocery chain updates stock data overnight, so stores keep running out of fast-selling items by mid-afternoon before anyone notices. What would reduce these losses most?

- A. Printing the overnight report in a larger font  
  _Why not:_ Formatting doesn't change timing.
- B. Moving the overnight update to run at midnight  
  _Why not:_ It is still once a day.
- C. Hiring more cashiers for the afternoon shift  
  _Why not:_ Cashiers don't solve stockouts.
- **D. Real-time sales and stock data to trigger restock**

**Why:** Real-time streaming analytics shrinks the delay between events and action, letting the business restock before items run out.

Docs: [What is Streaming Analytics?](https://cloud.google.com/learn/what-is-streaming-analytics)

## gcp-cdl-188 · 2.3d · scenario · medium
Several apps produce order events, and several other systems need to consume them. The team wants producers and consumers to work independently, without direct connections between each pair. Which service fits?

- **A. Pub/Sub**
- B. Cloud SQL  
  _Why not:_ Cloud SQL is a database.
- C. Looker  
  _Why not:_ Looker is for BI.
- D. Cloud Storage Archive  
  _Why not:_ Archive storage is for rarely used data.

**Why:** Pub/Sub is an asynchronous messaging service that decouples services that produce messages from services that process them.

Docs: [What is Pub/Sub?](https://docs.cloud.google.com/pubsub/docs/overview)

## gcp-cdl-189 · 2.3d · concept · medium
What business benefit does Dataflow offer for data pipelines?

- A. It stores data permanently as a long-term archive  
  _Why not:_ Dataflow processes data; it isn't an archive.
- **B. It runs batch and streaming pipelines, managed**
- C. It designs dashboards for business users  
  _Why not:_ Dashboards come from tools such as Looker.
- D. It sends marketing emails to customers  
  _Why not:_ Dataflow isn't an email tool.

**Why:** Dataflow is a managed service for running batch and streaming pipelines, with autoscaling, so teams don't manage the processing infrastructure.

Docs: [Dataflow overview](https://docs.cloud.google.com/dataflow/docs/overview)

## gcp-cdl-190 · 2.3d · scenario · hard
A company wants clickstream events ingested in real time, cleaned and enriched as they flow, and stored for analysis. Which order of services fits this pipeline?

- A. BigQuery, then Pub/Sub, then Dataflow  
  _Why not:_ Analysis comes last, not first.
- B. Dataflow, then BigQuery, then Pub/Sub  
  _Why not:_ Ingestion comes first.
- **C. Pub/Sub, then Dataflow, then BigQuery**
- D. Looker, then Pub/Sub, then Cloud SQL  
  _Why not:_ Looker visualizes; it doesn't ingest.

**Why:** A common pattern ingests events with Pub/Sub, transforms them in Dataflow, and loads them into BigQuery for analysis.

Docs: [What is Pub/Sub?](https://docs.cloud.google.com/pubsub/docs/overview), [Dataflow overview](https://docs.cloud.google.com/dataflow/docs/overview), [BigQuery overview](https://docs.cloud.google.com/bigquery/docs/introduction)
