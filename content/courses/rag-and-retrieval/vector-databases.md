## Storing and searching vectors

Comparing a query against every vector (brute force) is fine for thousands of documents. For millions, you need an **approximate nearest neighbor (ANN)** index, which finds very close matches quickly by organizing vectors cleverly (for example, the HNSW graph algorithm), trading a tiny bit of accuracy for huge speedups.

## Options

| Option                                                                  | When it fits                                                                                   |
| ----------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| In-memory NumPy or FAISS                                                | Prototypes, small static datasets                                                              |
| **pgvector** (PostgreSQL extension)                                     | You already use PostgreSQL; want vectors next to relational data with transactions and filters |
| Dedicated vector databases (Qdrant, Weaviate, Pinecone, Milvus, Chroma) | Very large scale, specialized features, managed service                                        |
| Search engines with vector support (OpenSearch, Elasticsearch)          | Combining full-text and vector search at scale                                                 |

For most applications, **pgvector is an excellent default**: one database to run, SQL filters, joins with your other tables.

## pgvector in practice

```sql
CREATE EXTENSION IF NOT EXISTS vector;

CREATE TABLE lesson_chunks (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  course_slug TEXT NOT NULL,
  lesson_slug TEXT NOT NULL,
  heading TEXT,
  content TEXT NOT NULL,
  embedding vector(384) NOT NULL,
  embedding_model TEXT NOT NULL
);

CREATE INDEX ON lesson_chunks USING hnsw (embedding vector_cosine_ops);
```

```python
import psycopg
from pgvector.psycopg import register_vector

conn = psycopg.connect(DATABASE_URL)
register_vector(conn)

def search(query: str, k: int = 5, course: str | None = None):
    q = model.encode([query], normalize_embeddings=True)[0]
    sql = """
        SELECT course_slug, lesson_slug, heading, content, 1 - (embedding <=> %s) AS score
        FROM lesson_chunks
        WHERE (%s::text IS NULL OR course_slug = %s)
        ORDER BY embedding <=> %s
        LIMIT %s
    """
    return conn.execute(sql, (q, course, course, q, k)).fetchall()
```

`<=>` is cosine distance. The `WHERE` clause applies **metadata filtering**: restrict results to a course, a user's permissions, a language or a date range.

## Metadata and permissions

Store useful metadata with each chunk: source, title, URL, section heading, last updated, access level. Filtering by permission **in the query** is essential when documents have different audiences; never retrieve a document the current user is not allowed to see and rely on the model to keep it secret.

## Keeping the index fresh

Documents change. Build an **ingestion pipeline**:

1. Detect new, changed and deleted documents (hash the content).
2. Re-chunk and re-embed changed documents.
3. Upsert new chunks and delete stale ones in a transaction.
4. Run it on a schedule or on publish events.

## Exercises

1. Run PostgreSQL with pgvector in Docker and load all lessons of this curriculum as chunks.
2. Compare search latency with and without the HNSW index on 100,000 synthetic vectors.
3. Add a `level` column and filter results to beginner lessons only.
