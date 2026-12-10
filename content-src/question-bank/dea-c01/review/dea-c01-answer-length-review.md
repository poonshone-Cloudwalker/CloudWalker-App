# Answer-length re-authoring review — DEA-C01

Pack file: `content-packs/aws-dea-c01-practice.json`  
Pack version: 2026.12.08  
Checksum: `faef90b57220318c06f6cbfeec15b1e1d4c943e97b05e9afd2dc44f74670a36d`

This batch re-authors the options of 4 questions whose correct answer was a length giveaway (correct option >1.25× the second-longest, or <0.6× the second-shortest). The correct answer, `correct_index`, rationale and docLinks are unchanged; only option wording was adjusted so distractors are comparably specific and length no longer signals the answer. Answer-letter counts are therefore unchanged.

---
### aws-dea-c01-070

- **Domain:** 3. Data Operations and Support (D3) — 3.2 Analyze data by using AWS services
- **Type / difficulty:** scenario / medium

**Stem:** An Athena CTAS query fails because its target S3 prefix still holds files from an earlier run. What should the engineer do before rerunning it?

- [ ] Change the output format to Parquet, because CTAS only checks the target prefix for CSV files before writing.
- [x] Empty the target prefix or choose a new external location, because CTAS will not write into a location that holds data.
- [ ] Rerun the same CTAS query unchanged, because Athena retries until the target prefix is empty.
- [ ] Add an overwrite option to the CTAS statement so it replaces the existing files in place.

**Correct rationale:** CTAS checks that the target prefix is empty and does not overwrite data already there.

**Why distractors are wrong:**
- The emptiness check applies to the prefix regardless of output format.
- Rerunning unchanged hits the same check on the non-empty prefix.
- CTAS does not overwrite data in a location that already holds files.

**Docs:**
- [Considerations and limitations for CTAS queries](https://docs.aws.amazon.com/athena/latest/ug/considerations-ctas.html)

---
### aws-dea-c01-072

- **Domain:** 2. Data Store Management (D2) — 2.1 Choose a data store
- **Type / difficulty:** scenario / medium

**Stem:** An operations team wants search and dashboards over application logs within seconds of arrival. Engineers must run free-text searches and aggregations across recent logs interactively. The team wants a managed service rather than running its own search cluster on EC2. Which store fits?

- [ ] Keep the logs in a DynamoDB table keyed by request ID and scan it for matches.
- [x] Stream the logs into Amazon OpenSearch Service and build OpenSearch Dashboards visualizations on the indexes.
- [ ] Copy the logs to EC2 instances each night and search them with grep scripts.
- [ ] Run a self-managed Elasticsearch cluster on EC2 instances and send the logs to it for searching.

**Correct rationale:** OpenSearch Service is a managed engine for interactive free-text log search and dashboards.

**Why distractors are wrong:**
- DynamoDB is managed, but key-value scans do not give free-text search and aggregations.
- Nightly copies with grep are self-run and far from interactive.
- A self-managed cluster searches the logs, but the team must run it on EC2.

**Docs:**
- [What is Amazon OpenSearch Service?](https://docs.aws.amazon.com/opensearch-service/latest/developerguide/what-is.html)

---
### aws-dea-c01-083

- **Domain:** 2. Data Store Management (D2) — 2.3 Manage the lifecycle of data
- **Type / difficulty:** concept / easy

**Stem:** Consumers of a Kinesis data stream sometimes fall behind for longer than the stream keeps records, so records expire before they are read. Which change addresses this directly?

- [ ] Add more shards to the stream so each record is stored longer.
- [ ] Turn on server-side encryption for the stream to keep records readable longer.
- [x] Increase the stream's retention period with the IncreaseStreamRetentionPeriod operation.
- [ ] Lower the producers' write rate to cut the volume in the stream.

**Correct rationale:** Retention period controls how long records stay readable in the stream.

**Why distractors are wrong:**
- Shard count changes throughput, not how long records are kept.
- Encryption has no effect on retention.
- Fewer writes do not extend how long each record stays.

**Docs:**
- [Change the data retention period](https://docs.aws.amazon.com/streams/latest/dev/kinesis-extended-retention.html)

---
### aws-dea-c01-086

- **Domain:** 1. Data Ingestion and Transformation (D1) — 1.1 Perform data ingestion
- **Type / difficulty:** scenario / hard

**Stem:** After a full load from an Oracle source, a team must start an AWS DMS ongoing replication task where a previous task stopped. Changes must resume from the precise position in the transaction log, with no gap or replay. The team does not want to repeat the full load of the large tables. How should the new task start?

- [ ] Restart the old task with a full reload of every table and a start time set to the previous day, then reapply all changes.
- [x] Create a task for ongoing changes alone that starts from the native start point, such as the Oracle SCN, recorded when the previous task stopped.
- [ ] Create a task for ongoing changes alone with a custom start time set to the minute the previous task stopped.
- [ ] Create a full load and CDC task so the tables reload and changes are captured from that point onward.

**Correct rationale:** A native start point names the exact log position and needs no reload.

**Why distractors are wrong:**
- A reload with a day-old start time repeats the load and replays changes.
- A CDC-only task skips the reload, but a timestamp can match several log positions.
- A full reload avoids gaps, but it repeats the full load the team wants to skip.

**Docs:**
- [Creating tasks for ongoing replication using AWS DMS](https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Task.CDC.html)
