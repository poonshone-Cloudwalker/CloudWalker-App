# DEA-C01 batch 2 (Domain 2)

All drafts (`origin: generated-practice`, `reviewStatus: draft`). Bold = correct answer.

## aws-dea-c01-235 · Skill 2.1.8 · concept · easy
What is an HNSW (Hierarchical Navigable Small World) index used for?

- **A. Approximate nearest neighbour search over vectors using a graph**
- B. Exact row lookups by primary key in a relational table  
  _Why not:_ Primary-key lookups use B-tree or hash indexes, not vector indexes.
- C. Compressing columnar files before they are written to S3  
  _Why not:_ Compression is a file-format feature, not a vector index.
- D. Sorting rows on disk to speed up date-range filters  
  _Why not:_ Sorting rows on disk describes sort keys.

**Why:** HNSW is a graph-based index for approximate nearest neighbour (ANN) search over vector embeddings. It gives fast, low-latency similarity search at the cost of a slight loss of accuracy and a fairly large memory footprint.

Docs: [Vector search - Amazon OpenSearch Service](https://docs.aws.amazon.com/opensearch-service/latest/developerguide/vector-search.html), [Choose the k-NN algorithm for your billion-scale use case with OpenSearch - AWS Big Data Blog](https://aws.amazon.com/blogs/big-data/choose-the-k-nn-algorithm-for-your-billion-scale-use-case-with-opensearch/)

## aws-dea-c01-236 · Skill 2.1.8 · concept · hard
How does an IVF (inverted file) vector index differ from an HNSW index?

- A. IVF builds a graph with edges between every pair of vectors  
  _Why not:_ Storing edges between vectors is how HNSW works, not IVF.
- **B. IVF groups vectors into clusters found by training, and uses less memory**
- C. IVF always returns exact results, while HNSW is approximate  
  _Why not:_ Both IVF and HNSW are approximate nearest neighbour methods.
- D. IVF needs no build step, while HNSW must be trained first  
  _Why not:_ It's IVF that needs a training step to find its centroids.

**Why:** IVF assigns vectors to clusters (lists) whose centroids come from a training step such as k-means. A query searches only the nearest clusters. IVF usually needs less memory than HNSW, which stores graph edges for each vector. Both are approximate methods.

Docs: [Choose the k-NN algorithm for your billion-scale use case with OpenSearch - AWS Big Data Blog](https://aws.amazon.com/blogs/big-data/choose-the-k-nn-algorithm-for-your-billion-scale-use-case-with-opensearch/), [Optimize generative AI applications with pgvector indexing: A deep dive into IVFFlat and HNSW techniques - AWS Database Blog](https://aws.amazon.com/blogs/database/optimize-generative-ai-applications-with-pgvector-indexing-a-deep-dive-into-ivfflat-and-hnsw-techniques/)

## aws-dea-c01-237 · Skill 2.1.3 · scenario · medium
A product team keeps its catalogue in Amazon Aurora PostgreSQL and wants similarity search over product description embeddings, joined with existing relational data. It wants to avoid running another database. What should it do?

- A. Export the catalogue to CSV in S3 and scan it with Athena for every search  
  _Why not:_ Full scans of CSV files are slow and don't use a vector index.
- B. Move the catalogue to Amazon DynamoDB and use a global secondary index  
  _Why not:_ DynamoDB indexes don't perform vector similarity search.
- **C. Store embeddings with the pgvector extension and add an HNSW index**
- D. Copy the embeddings to Amazon ElastiCache and sort them on each request  
  _Why not:_ Sorting vectors per request isn't an index and adds another store.

**Why:** Aurora PostgreSQL supports the pgvector extension, which stores embeddings beside relational data and supports HNSW indexing for fast approximate similarity search. Aurora PostgreSQL can also serve as a vector store for Amazon Bedrock knowledge bases.

Docs: [Using Aurora PostgreSQL as a Knowledge Base for Amazon Bedrock - Amazon Aurora](https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/AuroraPostgreSQL.VectorDB.html), [Optimize generative AI applications with pgvector indexing: A deep dive into IVFFlat and HNSW techniques - AWS Database Blog](https://aws.amazon.com/blogs/database/optimize-generative-ai-applications-with-pgvector-indexing-a-deep-dive-into-ivfflat-and-hnsw-techniques/)

## aws-dea-c01-238 · Skill 2.1.6 · concept · medium
What does the LOCK command do in Amazon Redshift?

- A. Encrypts the table's blocks with a customer managed KMS key  
  _Why not:_ Encryption is configured at the cluster or namespace level.
- B. Stops the table from being included in automated snapshots  
  _Why not:_ Snapshots aren't controlled by LOCK.
- C. Makes the table permanently read-only for every database user  
  _Why not:_ The lock lasts only until the transaction ends.
- **D. Takes an exclusive table lock, waiting for conflicting locks to clear**

**Why:** LOCK restricts access to a table by taking a table-level ACCESS EXCLUSIVE lock inside a transaction, waiting if necessary for conflicting locks to be released. It's used to serialise concurrent operations that could otherwise conflict.

Docs: [LOCK - Amazon Redshift](https://docs.aws.amazon.com/redshift/latest/dg/r_LOCK.html), [Serializable isolation - Amazon Redshift](https://docs.aws.amazon.com/redshift/latest/dg/c_serial_isolation.html)

## aws-dea-c01-239 · Skill 2.1.7 · concept · medium
An Apache Iceberg table queried with Athena keeps growing in storage because every write creates a new snapshot. Which Athena statement expires old snapshots and removes files they no longer need?

- **A. VACUUM**
- B. MSCK REPAIR TABLE  
  _Why not:_ MSCK REPAIR TABLE adds Hive-style partitions to the catalog.
- C. CREATE TABLE AS SELECT  
  _Why not:_ CTAS creates a new table from a query.
- D. UNLOAD  
  _Why not:_ UNLOAD writes query results to S3.

**Why:** For Iceberg tables, Athena's VACUUM statement expires snapshots older than the retention period and removes orphan files. After expiry, time travel to those snapshots is no longer possible.

Docs: [VACUUM - Amazon Athena](https://docs.aws.amazon.com/athena/latest/ug/vacuum-statement.html)

## aws-dea-c01-240 · Skill 2.1.7 · concept · easy
Which capability do open table formats such as Apache Iceberg add to data stored in Amazon S3?

- A. Automatic conversion of CSV files into images  
  _Why not:_ Table formats don't convert data into images.
- **B. ACID transactions, schema evolution and time travel**
- C. A built-in dashboard for business users  
  _Why not:_ Dashboards come from tools such as QuickSight.
- D. Replication of the data to every AWS Region  
  _Why not:_ Replication is an S3 feature, not a table format feature.

**Why:** Apache Iceberg adds table features on top of files in S3, including ACID transactions for inserts, updates and deletes, schema evolution, and time travel to earlier snapshots.

Docs: [Query Apache Iceberg tables - Amazon Athena](https://docs.aws.amazon.com/athena/latest/ug/querying-iceberg.html)

## aws-dea-c01-241 · Skill 2.1.4 · scenario · easy
Suppliers send daily files using SFTP clients they can't change. The files must land directly in Amazon S3 for the pipeline, without the team running its own SFTP servers. Which service fits?

- A. Amazon Kinesis Data Streams  
  _Why not:_ Kinesis ingests streaming records, not SFTP uploads.
- B. AWS Glue DataBrew  
  _Why not:_ DataBrew prepares data; it doesn't receive files.
- **C. AWS Transfer Family**
- D. Amazon AppFlow  
  _Why not:_ AppFlow connects to SaaS applications, not SFTP clients.

**Why:** AWS Transfer Family is a managed service for transferring files into and out of AWS storage such as Amazon S3 over protocols including SFTP, FTPS and FTP.

Docs: [What is AWS Transfer Family? - AWS Transfer Family](https://docs.aws.amazon.com/transfer/latest/userguide/what-is-aws-transfer-family.html)

## aws-dea-c01-242 · Skill 2.1.2 · scenario · medium
Most queries on a large Amazon Redshift fact table filter on a narrow range of event_date values. Which table design choice helps these queries most?

- A. Make event_date the distribution key with ALL style  
  _Why not:_ ALL distribution copies the whole table to every node and doesn't help range filters.
- B. Store event_date as a VARCHAR column  
  _Why not:_ Text dates sort and compare poorly.
- C. Add a second copy of the table without compression  
  _Why not:_ An uncompressed copy adds cost and doesn't skip blocks.
- **D. Make event_date the sort key**

**Why:** Redshift stores rows on disk in sort-key order and keeps metadata on each block, so range filters on the sort key can skip blocks that hold no matching rows.

Docs: [Sort keys - Amazon Redshift](https://docs.aws.amazon.com/redshift/latest/dg/t_Sorting_data.html)

## aws-dea-c01-243 · Skill 2.2.6 · concept · easy
How does a business data catalog such as Amazon SageMaker Catalog differ from a technical catalog such as the AWS Glue Data Catalog?

- **A. It adds business names, descriptions and glossary terms for people**
- B. It stores only partition locations that query engines need  
  _Why not:_ Partition locations are technical metadata.
- C. It removes the need for table schemas in the technical catalog  
  _Why not:_ Schemas are still needed; business metadata is added on top.
- D. It is read only by Spark jobs and never searched by people  
  _Why not:_ Business catalogs are designed for people to search.

**Why:** A technical catalog holds metadata that engines use, such as schemas and partitions. A business catalog adds business context, such as business names, descriptions, readme content, glossary terms and metadata forms, so people can discover and understand data.

Docs: [Amazon SageMaker Catalog - Amazon SageMaker Unified Studio](https://docs.aws.amazon.com/sagemaker-unified-studio/latest/userguide/working-with-business-catalog.html), [AWS Glue Data Catalog - AWS Glue](https://docs.aws.amazon.com/glue/latest/dg/catalog-and-crawler.html)

## aws-dea-c01-244 · Skill 2.2.6 · scenario · medium
Analysts keep misreading 'active customer', which means different things in different datasets. The company wants one agreed definition linked to every dataset that uses the term. What should the data team do in Amazon SageMaker Catalog?

- A. Rename the matching column to active_customer in every table  
  _Why not:_ Renaming columns doesn't record a definition.
- **B. Create a business glossary term and attach it to the relevant assets**
- C. Write the definition into an S3 object tag on each data file  
  _Why not:_ Object tags aren't shown where analysts search for data.
- D. Add a comment describing the term to each AWS Glue crawler  
  _Why not:_ Crawler comments aren't seen by analysts.

**Why:** A business glossary holds agreed business terms and definitions. Attaching glossary terms to assets and columns in the business catalog gives everyone the same meaning when they find and use the data.

Docs: [Amazon SageMaker Catalog - Amazon SageMaker Unified Studio](https://docs.aws.amazon.com/sagemaker-unified-studio/latest/userguide/working-with-business-catalog.html)

## aws-dea-c01-245 · Skill 2.2.2 · concept · medium
An Amazon EMR cluster is terminated after each job, but Hive and Spark table definitions must persist and be shared with Athena. What should the cluster use as its metastore?

- A. A local Hive metastore on the primary node  
  _Why not:_ A local metastore is lost when the cluster terminates.
- B. Amazon S3 Inventory reports  
  _Why not:_ Inventory reports list objects; they aren't a metastore.
- **C. The AWS Glue Data Catalog**
- D. An Amazon SQS queue  
  _Why not:_ A queue can't store table definitions.

**Why:** Amazon EMR can use the AWS Glue Data Catalog as its Hive metastore. This is recommended when a persistent metastore is needed, or one shared by different clusters, services or accounts, such as Athena.

Docs: [Using the AWS Glue Data Catalog as the metastore for Hive - Amazon EMR](https://docs.aws.amazon.com/emr/latest/ReleaseGuide/emr-hive-metastore-glue.html)

## aws-dea-c01-246 · Skill 2.2.4 · concept · easy
New Hive-style partition folders such as dt=2026-12-01 were added to S3 after an Athena table was created. What does MSCK REPAIR TABLE do?

- A. Deletes partitions that are older than the table's retention period  
  _Why not:_ It doesn't delete partitions.
- B. Converts the table from Hive format to an Apache Iceberg table  
  _Why not:_ It doesn't change the table format.
- C. Compacts the small files inside each partition into larger files  
  _Why not:_ It doesn't rewrite data files.
- **D. Scans S3 and adds the new Hive-compatible partitions to the catalog**

**Why:** MSCK REPAIR TABLE scans the table's S3 location for Hive-compatible partitions added after the table was created and adds them to the table's metadata.

Docs: [MSCK REPAIR TABLE - Amazon Athena](https://docs.aws.amazon.com/athena/latest/ug/msck-repair-table.html), [Partition your data - Amazon Athena](https://docs.aws.amazon.com/athena/latest/ug/partitions.html)

## aws-dea-c01-247 · Skill 2.2.3 · concept · easy
What does an AWS Glue crawler do?

- **A. Reads a data store, infers its schema and updates catalog tables**
- B. Moves files from on-premises servers into Amazon S3 buckets  
  _Why not:_ File transfers use services such as DataSync or Transfer Family.
- C. Runs scheduled SQL queries that refresh business dashboards  
  _Why not:_ Dashboards use tools such as QuickSight.
- D. Encrypts the table definitions stored in the Data Catalog  
  _Why not:_ Catalog encryption is a Data Catalog setting.

**Why:** A crawler connects to a data store, uses classifiers to infer the schema and format, and creates or updates table definitions in the AWS Glue Data Catalog.

Docs: [Using crawlers to populate the Data Catalog - AWS Glue](https://docs.aws.amazon.com/glue/latest/dg/add-crawler.html)

## aws-dea-c01-248 · Skill 2.2.1 · concept · easy
How does Amazon Athena know the columns and location of data it queries in Amazon S3?

- A. It loads all of the data into its own storage before querying  
  _Why not:_ Athena queries data in place; it doesn't load it.
- **B. It reads table definitions from the AWS Glue Data Catalog**
- C. It asks the S3 bucket owner for the schema before each query  
  _Why not:_ Metadata comes from the catalog, not from people.
- D. It infers the schema again from the files for every query  
  _Why not:_ Schemas are stored in the catalog, not re-inferred per query.

**Why:** Athena uses table metadata, such as columns, formats and S3 locations, from a data catalog like the AWS Glue Data Catalog, and applies that schema when it reads the data (schema-on-read).

Docs: [AWS Glue Data Catalog - AWS Glue](https://docs.aws.amazon.com/glue/latest/dg/catalog-and-crawler.html), [Partition your data - Amazon Athena](https://docs.aws.amazon.com/athena/latest/ug/partitions.html)

## aws-dea-c01-249 · Skill 2.3.1 · concept · easy
Which Amazon Redshift command loads data from files in Amazon S3 into a table, reading many files in parallel?

- A. UNLOAD  
  _Why not:_ UNLOAD writes data out to S3.
- B. VACUUM  
  _Why not:_ VACUUM re-sorts rows and reclaims space.
- **C. COPY**
- D. ANALYZE  
  _Why not:_ ANALYZE updates table statistics.

**Why:** COPY loads data into a Redshift table from sources such as Amazon S3, using the cluster's slices to read multiple files in parallel. UNLOAD does the reverse, writing query results to S3.

Docs: [COPY - Amazon Redshift](https://docs.aws.amazon.com/redshift/latest/dg/r_COPY.html)

## aws-dea-c01-250 · Skill 2.3.3 · scenario · easy
Policy says raw log files must be deleted seven years after they are created. The bucket isn't versioned. What is the simplest way to enforce this?

- A. A Lambda function that lists and deletes files each night  
  _Why not:_ A custom function works but adds code to maintain.
- B. An S3 Object Lock retention period of seven years  
  _Why not:_ Object Lock prevents deletion; it doesn't delete anything.
- C. A Glue crawler that removes old partitions  
  _Why not:_ Crawlers update the catalog; they don't delete objects.
- **D. An S3 Lifecycle rule that expires objects 2,555 days after creation**

**Why:** An S3 Lifecycle expiration action deletes objects automatically when they reach a set age, with no code to run.

Docs: [Expiring objects - Amazon Simple Storage Service](https://docs.aws.amazon.com/AmazonS3/latest/userguide/lifecycle-expire-general-considerations.html), [Managing the lifecycle of objects - Amazon Simple Storage Service](https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lifecycle-mgmt.html)

## aws-dea-c01-251 · Skill 2.3.4 · scenario · medium
A versioned data lake bucket keeps growing in cost because nightly jobs overwrite the same keys. The team must keep old versions for 30 days for recovery, but not longer. What should it configure?

- **A. Expire noncurrent versions 30 days after they become noncurrent**
- B. Suspend versioning on the bucket once objects are 30 days old  
  _Why not:_ Suspending versioning doesn't remove versions already stored.
- C. Apply an Object Lock retention of 30 days to every version  
  _Why not:_ Object Lock prevents deletion; it doesn't remove versions.
- D. Expire current objects 30 days after they are created  
  _Why not:_ Expiring current objects would remove live data.

**Why:** With versioning, overwritten objects become noncurrent versions and are still billed. A noncurrent version expiration action removes them after a set number of days while keeping the current data.

Docs: [Retaining multiple versions of objects with S3 Versioning - Amazon Simple Storage Service](https://docs.aws.amazon.com/AmazonS3/latest/userguide/Versioning.html), [Managing the lifecycle of objects - Amazon Simple Storage Service](https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lifecycle-mgmt.html)

## aws-dea-c01-252 · Skill 2.3.5 · scenario · hard
A customer's erasure request means their rows must be removed from an Apache Iceberg table queried with Athena, including from the underlying files. Athena's DELETE has run. What else must the team do?

- A. Nothing more, because DELETE always rewrites every affected data file  
  _Why not:_ Merge-on-read deletes leave the original data files in place.
- **B. Run OPTIMIZE to rewrite affected files, then VACUUM to expire old snapshots**
- C. Run MSCK REPAIR TABLE so the affected partitions are dropped  
  _Why not:_ MSCK REPAIR TABLE adds partitions; it doesn't remove rows.
- D. Turn on S3 versioning so the old data files are hidden  
  _Why not:_ Versioning keeps more copies, not fewer.

**Why:** Athena's Iceberg DELETE is merge-on-read: it writes position delete files rather than rewriting data. OPTIMIZE REWRITE DATA rewrites files with their deletes applied, and VACUUM expires old snapshots and removes files they no longer need.

Docs: [DELETE - Amazon Athena](https://docs.aws.amazon.com/athena/latest/ug/querying-iceberg-delete.html), [OPTIMIZE - Amazon Athena](https://docs.aws.amazon.com/athena/latest/ug/optimize-statement.html), [VACUUM - Amazon Athena](https://docs.aws.amazon.com/athena/latest/ug/vacuum-statement.html)

## aws-dea-c01-253 · Skill 2.3.6 · scenario · medium
A DynamoDB table backs a reference-data API that must keep serving reads and writes even if one AWS Region becomes unavailable. The team doesn't want to build its own replication. What should it use?

- A. DynamoDB point-in-time recovery  
  _Why not:_ Point-in-time recovery restores data; it doesn't keep serving from another Region.
- B. A nightly export of the table to Amazon S3  
  _Why not:_ A nightly export loses recent data and isn't a live table.
- **C. DynamoDB global tables**
- D. A larger provisioned write capacity  
  _Why not:_ More capacity doesn't protect against a Region outage.

**Why:** DynamoDB global tables replicate a table across Regions automatically and are multi-active, so applications can read and write in another Region if one becomes unavailable.

Docs: [Global tables - multi-active, multi-Region replication - Amazon DynamoDB](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/GlobalTables.html)

## aws-dea-c01-254 · Skill 2.4.6 · concept · easy
What is a vector embedding of a piece of text?

- A. A compressed copy of the text that can be decompressed exactly  
  _Why not:_ Embeddings can't be turned back into the exact text.
- B. An encrypted version of the text for secure storage  
  _Why not:_ Embeddings aren't encryption.
- C. A list of the text's keywords in alphabetical order  
  _Why not:_ Keyword lists don't capture meaning the way vectors do.
- **D. A series of numbers that represents the text's meaning**

**Why:** An embedding model converts text into a series of numbers (a vector). Texts with similar meaning get vectors that are close together, which makes semantic similarity search possible.

Docs: [How Amazon Bedrock knowledge bases work - Amazon Bedrock](https://docs.aws.amazon.com/bedrock/latest/userguide/kb-how-it-works.html)

## aws-dea-c01-255 · Skill 2.4.6 · scenario · medium
A company wants a chatbot to answer questions using thousands of internal PDF manuals in Amazon S3. It wants AWS to handle splitting, embedding and storing the documents for retrieval. What should it use?

- A. An AWS Glue crawler that runs on the manuals bucket each night  
  _Why not:_ Crawlers infer table schemas; they don't embed documents.
- **B. An Amazon Bedrock knowledge base with the bucket as a data source**
- C. Amazon Athena queries that run directly over the PDF files  
  _Why not:_ Athena queries structured data, not PDF content.
- D. An S3 Lifecycle rule that tiers the manuals to Glacier  
  _Why not:_ Lifecycle rules manage storage classes.

**Why:** Amazon Bedrock knowledge bases ingest documents from sources such as S3, split them into chunks, convert the chunks to embeddings and store them in a vector store, so applications can retrieve relevant passages for generation.

Docs: [Retrieve data and generate AI responses with Amazon Bedrock Knowledge Bases - Amazon Bedrock](https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html), [How Amazon Bedrock knowledge bases work - Amazon Bedrock](https://docs.aws.amazon.com/bedrock/latest/userguide/kb-how-it-works.html)

## aws-dea-c01-256 · Skill 2.4.6 · concept · hard
Why are long documents split into chunks before embedding them for retrieval?

- A. Chunking encrypts each section of the document separately  
  _Why not:_ Chunking isn't an encryption step.
- B. Embedding models accept only one sentence at a time  
  _Why not:_ Models accept passages longer than a sentence, within a token limit.
- **C. Smaller pieces give focused vectors and more relevant results**
- D. Chunking removes the need to store vectors in a vector store  
  _Why not:_ The chunk embeddings still need a vector store.

**Why:** Documents are split into manageable chunks, and each chunk is converted to an embedding. Focused chunks match queries more precisely and return passages small enough to pass to a model, rather than whole documents.

Docs: [How Amazon Bedrock knowledge bases work - Amazon Bedrock](https://docs.aws.amazon.com/bedrock/latest/userguide/kb-how-it-works.html)

## aws-dea-c01-257 · Skill 2.4.4 · concept · hard
A dashboard metric changed overnight, and the team must find which upstream source and job produced the data behind it. Which capability answers this most directly?

- A. AWS CloudTrail, which records every API call in the account  
  _Why not:_ CloudTrail shows who called which API, not how datasets derive from one another.
- B. S3 Inventory, which lists every object in the bucket  
  _Why not:_ Inventory lists objects but not their origins.
- C. A data quality ruleset on the dashboard's table  
  _Why not:_ Quality rules flag bad data but don't trace its source.
- **D. Data lineage, which shows an asset's origins and connections**

**Why:** Data lineage captures where an asset came from and the chain of jobs and datasets connected to it. SageMaker Unified Studio offers OpenLineage-compatible lineage for this. CloudTrail shows API calls, not how data flows between datasets.

Docs: [Data lineage in Amazon SageMaker Unified Studio - Amazon SageMaker Unified Studio](https://docs.aws.amazon.com/sagemaker-unified-studio/latest/userguide/datazone-data-lineage.html)

## aws-dea-c01-258 · Skill 2.4.3 · scenario · medium
A team is migrating an Oracle database to Amazon Aurora PostgreSQL. It wants to convert the schema with a managed feature in the AWS DMS console instead of installing a desktop tool. What should it use?

- **A. DMS Schema Conversion**
- B. AWS Glue crawlers  
  _Why not:_ Crawlers infer schemas for the Data Catalog; they don't convert them.
- C. Amazon S3 Batch Operations  
  _Why not:_ Batch Operations act on S3 objects.
- D. AWS DataSync  
  _Why not:_ DataSync moves files, not database schemas.

**Why:** DMS Schema Conversion is a feature of AWS DMS that converts source database schemas and code objects to the target engine. It's used from the console, CLI or SDKs. It converts schemas only; DMS migrates the data.

Docs: [Converting database schemas using DMS Schema Conversion - AWS Database Migration Service](https://docs.aws.amazon.com/dms/latest/userguide/CHAP_SchemaConversion.html)

## aws-dea-c01-259 · Skill 2.4.5 · concept · medium
Which column usually makes the best partition key for a large S3 event table that is mostly queried by day?

- A. A unique event ID  
  _Why not:_ Unique IDs create one partition per event.
- **B. The event date**
- C. A free-text description  
  _Why not:_ Free text isn't a useful filter and has too many values.
- D. A random hash of each row  
  _Why not:_ Random hashes don't match how the data is queried.

**Why:** Partitioning on a column that queries filter on, such as date, lets engines like Athena read only the matching partitions. High-cardinality columns such as unique IDs create huge numbers of tiny partitions.

Docs: [Partition your data - Amazon Athena](https://docs.aws.amazon.com/athena/latest/ug/partitions.html)

## aws-dea-c01-260 · Skill 2.4.1 · concept · easy
In a star schema for a data warehouse, what does the central fact table hold?

- A. Descriptive attributes such as customer names and addresses  
  _Why not:_ Descriptive attributes belong in dimension tables.
- B. Only the definitions of every column in the warehouse  
  _Why not:_ Column definitions are metadata, not fact data.
- **C. Measurable events such as sales, with keys to dimension tables**
- D. Copies of every dimension table merged into one  
  _Why not:_ Merging dimensions into the fact table is denormalisation, not a star schema.

**Why:** In a star schema, the fact table holds measurable events, such as sales amounts and quantities, plus foreign keys to dimension tables that hold descriptive attributes.

Docs: [Amazon Redshift best practices for designing queries - Amazon Redshift](https://docs.aws.amazon.com/redshift/latest/dg/c_designing-queries-best-practices.html), [Content Domain 2: Data Store Management - AWS Certified Data Engineer - Associate (DEA-C01)](https://docs.aws.amazon.com/aws-certification/latest/data-engineer-associate-01/data-engineer-associate-01-domain2.html)
