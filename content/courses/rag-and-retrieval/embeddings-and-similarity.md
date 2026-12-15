## Search by meaning

Keyword search fails when users and documents use different words: a student asks "how do I undo my last commit?" but the lesson says "revert" and "amend". **Semantic search** compares meaning instead of words, using **embeddings**: vectors produced by an embedding model so that texts with similar meaning are close together.

This is the foundation of retrieval-augmented generation (RAG), recommendation, deduplication and clustering of text.

## Computing embeddings

You can use a hosted embedding API from a model provider, or run an open model locally. Here is a local example with `sentence-transformers`:

```python
import numpy as np
from sentence_transformers import SentenceTransformer

model = SentenceTransformer("sentence-transformers/all-MiniLM-L6-v2")   # small, fast, 384 dimensions

docs = [
    "Use git revert to create a new commit that undoes an earlier one.",
    "git commit --amend rewrites the most recent commit.",
    "A foreign key references the primary key of another table.",
    "Docker images are built from a Dockerfile.",
]
doc_vecs = model.encode(docs, normalize_embeddings=True)          # shape (4, 384)

query_vec = model.encode(["how do I undo my last commit?"], normalize_embeddings=True)[0]
scores = doc_vecs @ query_vec        # cosine similarity, since vectors are normalized
for i in np.argsort(-scores):
    print(f"{scores[i]:.3f}  {docs[i]}")
```

The two Git documents rank highest even though neither one uses the same wording as the question.

## Choosing an embedding model

Consider:

- **Quality on your data**: public leaderboards (such as MTEB) are a starting point, but test on your own queries.
- **Dimensions**: more dimensions can capture more nuance but cost more storage and compute. Some models let you truncate vectors.
- **Languages and domains**: multilingual? code? legal or medical text?
- **Context length**: the maximum text length per embedding.
- **Cost and hosting**: API pricing versus running your own model.

> **Warning:** Embeddings from different models are not compatible. If you change models, re-embed everything. Store the model name with each vector.

## Similarity metrics

- **Cosine similarity**: angle between vectors; the usual choice.
- **Dot product**: equals cosine similarity when vectors are normalized.
- **Euclidean distance**: straight-line distance; ranking matches cosine for normalized vectors.

## Limits of embeddings

Embeddings capture general meaning well but can miss exact details: product codes, error numbers, names, negation ("courses that do **not** require Python"). That is why production systems often combine semantic search with keyword search (the hybrid search lesson).

## Exercises

1. Embed every lesson title and summary in this curriculum (from the `course.json` files) and build a function that returns the five most relevant lessons for a question.
2. Write 10 test questions with the lesson you expect to be found, and measure how often it appears in the top three.
3. Find a query where semantic search fails (try exact identifiers or negation) and explain why.
