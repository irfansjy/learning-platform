## Vibes do not scale

Building an LLM feature often goes like this: try a prompt on a few inputs, it looks good, ship it. Then users find failures. You change the prompt to fix one, and silently break three others. Without measurement, you cannot tell whether a change helped.

An **eval** (evaluation) is a repeatable test of your AI system's behavior on a set of inputs, with a way to score the outputs. Evals are to AI applications what automated tests are to traditional software, and many practitioners consider building them the single most important AI engineering skill.

## What evals let you do

- **Compare** prompts, models, retrieval settings and effort levels with numbers, not impressions.
- **Prevent regressions** when anything changes, including a provider's model update.
- **Choose cheaper or faster options** with confidence that quality holds.
- **Communicate** quality to stakeholders: "groundedness went from 87% to 95%".

## Why LLM evaluation is different

Traditional tests check exact outputs. LLM outputs vary and many different answers can be correct, so scoring needs more judgment:

| Scoring method       | Example                                                              | Cost          | Use for                                                  |
| -------------------- | -------------------------------------------------------------------- | ------------- | -------------------------------------------------------- |
| Code checks          | Valid JSON? Contains a citation? Under 200 words? Exact label match? | Free, instant | Anything objectively checkable                           |
| Reference comparison | Does the answer contain the key facts from the reference?            | Low           | Factual Q&A, extraction                                  |
| LLM-as-judge         | Does the answer follow the rubric? Is it grounded in the sources?    | Moderate      | Subjective qualities, at scale                           |
| Human review         | Expert reads and grades                                              | High          | Calibration, high-stakes decisions, building the dataset |

Use the cheapest method that measures what you care about, and combine them.

## Start with error analysis

Before writing any metrics, **look at real outputs**:

1. Run your system on 50 to 100 realistic inputs.
2. Read every output and write a short note on each failure.
3. Group the notes into failure categories ("ignores the lesson and answers from general knowledge", "too long", "wrong code language").
4. Count them. The biggest categories tell you what to fix and what to measure.

Metrics invented without this step often measure things that do not matter.

## Evals in the development loop

```text
change (prompt, model, retrieval, code)
   -> run eval suite
   -> compare with the previous run (scores, cost, latency)
   -> read the changed cases
   -> keep or revert
```

Run a fast eval on every change and a fuller one before releases. Treat the eval set as a product asset that grows from production failures.

## Exercises

1. Run the study assistant from the LLM applications course on 30 questions and do the error analysis above. List your top three failure categories with counts.
2. For each category, decide which scoring method (code, reference, judge, human) would detect it.
3. Write a one-paragraph explanation, for a non-technical manager, of why the team needs evals before launching an AI feature.
