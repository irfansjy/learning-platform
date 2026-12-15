## Turning things into vectors

Neural networks work on numbers, but much of the world is words, products, users and images. An **embedding** maps each item to a dense vector of numbers such that **similar items get similar vectors**. Embeddings are learned during training, as a by-product of solving some task.

## Word embeddings

Early approaches like word2vec learned word vectors by predicting a word from its neighbors. The famous result: vector arithmetic captured meaning, such as `king - man + woman ≈ queen`. Words used in similar contexts ended up close together.

In PyTorch, an embedding layer is just a lookup table of learnable vectors:

```python
import torch
from torch import nn

vocab_size, dim = 10_000, 64
emb = nn.Embedding(vocab_size, dim)
token_ids = torch.tensor([[12, 845, 3]])     # a batch with one 3-token sequence
vectors = emb(token_ids)                      # shape (1, 3, 64)
```

Every language model starts with such a layer that converts token IDs into vectors.

## Tokens

Language models do not see characters or whole words; they see **tokens**, chunks of text from a learned vocabulary (often 50,000 to 200,000 entries). Common words are single tokens; rare words are split into pieces. Token counts determine model context limits and API costs, which is why AI engineers care about them.

## Contextual embeddings

A static word vector gives "bank" one meaning. Transformers produce **contextual** embeddings: the vector for "bank" differs in "river bank" and "bank account" because it is computed from the surrounding words.

## Sentence and document embeddings

**Embedding models** are trained so that whole sentences or passages with similar meaning have nearby vectors, typically compared with cosine similarity. They power:

- **Semantic search**: find documents by meaning, not keywords.
- **Retrieval-augmented generation (RAG)**: fetch relevant context for an LLM.
- **Clustering and deduplication** of text.
- **Recommendations**: items similar to what a user liked.
- **Classification** with a simple model on top of the embeddings.

```python
# using the sentence-transformers library with a small open model
from sentence_transformers import SentenceTransformer

model = SentenceTransformer("sentence-transformers/all-MiniLM-L6-v2")
vecs = model.encode(
    ["How do I reset my password?", "I forgot my login credentials", "Best pizza in town"],
    normalize_embeddings=True,
)
print(vecs @ vecs.T)   # first two sentences are much more similar to each other than to the third
```

Hosted embedding APIs are offered by several providers as well. You will use embeddings extensively in the RAG course.

## Exercises

1. Embed 20 sentences from three topics and show the similarity matrix as a heatmap. Do the topics form blocks?
2. Find the nearest neighbors of a query sentence among 1,000 embedded sentences using one matrix multiplication.
3. Use a tokenizer (for example from the `tiktoken` or `transformers` libraries) to see how a sentence in English, a sentence in another language, and some code are split into tokens. Which uses the most tokens per character?
