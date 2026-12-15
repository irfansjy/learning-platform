## Two kinds of search

- **Keyword (lexical) search**, such as BM25, matches exact terms. Great for names, error codes, function names and rare words.
- **Semantic (vector) search** matches meaning. Great for paraphrases and natural-language questions.

Each fails where the other succeeds. **Hybrid search** runs both and merges the results, and usually beats either alone.

## Keyword search in PostgreSQL

```sql
ALTER TABLE lesson_chunks
  ADD COLUMN tsv tsvector GENERATED ALWAYS AS (to_tsvector('english', coalesce(heading, '') || ' ' || content)) STORED;
CREATE INDEX ON lesson_chunks USING gin (tsv);

SELECT id, ts_rank(tsv, query) AS score
FROM lesson_chunks, websearch_to_tsquery('english', 'ZeroDivisionError traceback') AS query
WHERE tsv @@ query
ORDER BY score DESC
LIMIT 20;
```

## Merging results with reciprocal rank fusion

Scores from different systems are not comparable, so merge by **rank**. Reciprocal rank fusion (RRF) gives each document `1 / (k + rank)` from each list and sums them:

```python
def reciprocal_rank_fusion(result_lists: list[list[int]], k: int = 60) -> list[int]:
    scores: dict[int, float] = {}
    for results in result_lists:
        for rank, doc_id in enumerate(results, start=1):
            scores[doc_id] = scores.get(doc_id, 0.0) + 1.0 / (k + rank)
    return sorted(scores, key=scores.get, reverse=True)

merged = reciprocal_rank_fusion([keyword_ids, vector_ids])[:20]
```

## Reranking

Embedding search compares a query vector and a document vector computed **separately**. A **reranker** (cross-encoder) reads the query and each candidate document **together** and scores relevance much more accurately, but is too slow to run over the whole collection. So:

1. Retrieve a broad candidate set cheaply (for example the top 50 from hybrid search).
2. Rerank those 50 with a reranker model.
3. Send the top 5 to the LLM.

```python
from sentence_transformers import CrossEncoder

reranker = CrossEncoder("cross-encoder/ms-marco-MiniLM-L-6-v2")
pairs = [(query, chunk.content) for chunk in candidates]
scores = reranker.predict(pairs)
top = [c for _, c in sorted(zip(scores, candidates), key=lambda t: -t[0])][:5]
```

Hosted reranking APIs are also available. An LLM can act as a reranker too, at higher cost.

## Exercises

1. Add keyword search to your lesson index and find three queries where it beats vector search, and three where it loses.
2. Implement RRF hybrid search and measure top-3 hit rate on your test questions versus each method alone.
3. Add a cross-encoder reranker and measure the improvement and the added latency.
