## Measure retrieval and generation separately

A RAG answer can fail in two places: the retriever did not find the right information, or the model did not use it correctly. Evaluate each stage on its own so you know what to fix.

## Build a test set

Create 50 to 200 realistic questions, each with:

- the **relevant source(s)**: which chunks or lessons contain the answer,
- a **reference answer** or key facts the answer must include,
- some questions whose answer is **not** in the corpus, to test that the system admits it.

Sources for questions: real user logs (best), subject-matter experts, and LLM-generated questions from your documents, reviewed by a human.

## Retrieval metrics

```python
def hit_rate_at_k(test_set, k: int = 5) -> float:
    hits = 0
    for case in test_set:
        retrieved = {(h.course_slug, h.lesson_slug) for h in search(case["question"], k=k)}
        hits += bool(retrieved & set(case["relevant_lessons"]))
    return hits / len(test_set)
```

- **Hit rate / recall@k**: did at least one (or what fraction of) relevant source appear in the top k?
- **MRR** (mean reciprocal rank): how high did the first relevant result rank?
- **Precision@k**: how much of what we retrieved was relevant?

Use these to compare chunking strategies, embedding models, hybrid search and rerankers. Retrieval evals are cheap and fast because they need no LLM.

## Generation metrics

- **Correctness**: does the answer match the reference facts?
- **Groundedness / faithfulness**: is every claim supported by the retrieved sources? (Catches hallucination.)
- **Citation accuracy**: do the citations point to sources that support the claim?
- **Abstention**: on unanswerable questions, does the system say it does not know?
- **Helpfulness and tone**, judged against your product's standards.

These usually need an **LLM-as-judge** with a clear rubric, calibrated against human judgments (covered in the evals course). Check simple things with code: citation IDs exist, answer length, required phrases.

## The improvement loop

1. Run the eval and record scores along with the configuration (chunking, model, k, prompt version).
2. Read the failures. Classify them: retrieval miss, wrong chunk ranked first, model ignored sources, model hallucinated, question ambiguous.
3. Fix the biggest category and rerun.
4. Keep the test set as a regression suite that runs on every change.

## Exercises

1. Write a 30-question test set for this curriculum, including 5 unanswerable questions.
2. Compute hit rate@5 and MRR for vector-only and hybrid search.
3. Write a groundedness judge prompt, run it on your pipeline's answers, and manually check 10 of its judgments. How often do you agree with it?
