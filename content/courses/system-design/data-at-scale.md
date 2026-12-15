## When one database is not enough

A single well-tuned PostgreSQL server goes a very long way: thousands of queries per second, terabytes of data. Exhaust the simpler options (indexes, query fixes, caching, a bigger machine) before distributing data, because every technique below adds complexity.

## Replication

**Replication** copies data from a primary database to one or more **replicas**.

- **Read replicas** take read traffic off the primary.
- **Failover**: if the primary dies, a replica is promoted.

Replication is usually **asynchronous**, so replicas lag slightly behind. A user who updates their profile and immediately reads from a replica may see old data. Common fix: route a user's reads to the primary for a short time after they write ("read your own writes").

## Partitioning and sharding

- **Partitioning** splits a large table into pieces within one database (for example by month), which speeds up queries and maintenance.
- **Sharding** spreads data across multiple databases, each holding a subset, chosen by a **shard key** such as `tenant_id` or `user_id`.

A good shard key spreads load evenly and keeps data that is queried together on the same shard. Cross-shard queries and transactions are slow and complex, and changing the key later is painful. Managed distributed SQL databases (such as CockroachDB, Spanner, Aurora DSQL or Citus) handle much of this for you.

## Consistency trade-offs

The **CAP theorem** says that when a network partition happens, a distributed system must choose between **consistency** (every read sees the latest write) and **availability** (every request gets a response). In practice the everyday trade-off is latency versus consistency.

- **Strong consistency**: needed for money, inventory, permissions.
- **Eventual consistency**: replicas converge over time. Fine for like counts, feeds, analytics and search indexes.

Choose per feature, not per system.

## Choosing data stores

| Need                                    | Good fit                                                       |
| --------------------------------------- | -------------------------------------------------------------- |
| General application data, transactions  | PostgreSQL / MySQL                                             |
| Caching, rate limits, short-lived data  | Redis                                                          |
| Full-text search                        | PostgreSQL full-text, OpenSearch/Elasticsearch                 |
| Semantic search over embeddings         | pgvector, or a dedicated vector database                       |
| Huge analytical queries                 | A columnar warehouse (BigQuery, Snowflake, ClickHouse, DuckDB) |
| Files and media                         | Object storage (S3)                                            |
| Massive write-heavy key-value workloads | DynamoDB, Cassandra                                            |

Many successful products run on PostgreSQL plus Redis plus object storage for years.

## Exercises

1. Add a read replica to your design for the course platform and decide which queries may use it.
2. Choose a shard key for a multi-tenant learning platform serving thousands of schools, and explain the trade-offs.
3. For five features of the platform, decide whether each needs strong or eventual consistency.
