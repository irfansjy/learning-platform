## What to record

LLM applications fail in ways that only show up in the content of requests and responses, so observability needs more than status codes. For every model call, record:

- request ID, user or tenant ID (pseudonymized where appropriate), feature name
- model, prompt template version, key parameters (effort, max tokens, tools offered)
- input and output token counts, cached tokens, cost
- latency: time to first token and total
- stop reason, errors, retries, fallbacks
- the inputs and outputs themselves (subject to your privacy policy and retention limits)
- for RAG: retrieved document IDs and scores
- for agents: every step of the trajectory, with tool calls and results

## Tracing

A single user request may involve query rewriting, retrieval, reranking, several model calls and tool calls. **Traces** connect these into one tree with timings, so you can see where time and money went and where things broke.

**OpenTelemetry** is the standard for traces, and its semantic conventions for generative AI define common attribute names for model calls. Several LLM-focused observability tools (open source and hosted) build on it and add views for prompts, outputs and evaluations.

```python
from opentelemetry import trace

tracer = trace.get_tracer("study-assistant")

def answer(question: str) -> str:
    with tracer.start_as_current_span("answer") as span:
        span.set_attribute("app.feature", "lesson_qa")
        with tracer.start_as_current_span("retrieve"):
            hits = search(question)
        with tracer.start_as_current_span("generate") as gen:
            response = client.messages.create(model=MODEL, max_tokens=2048, messages=build_messages(question, hits))
            gen.set_attribute("gen_ai.request.model", MODEL)
            gen.set_attribute("gen_ai.usage.input_tokens", response.usage.input_tokens)
            gen.set_attribute("gen_ai.usage.output_tokens", response.usage.output_tokens)
        return extract_text(response)
```

## Production monitoring

Dashboards and alerts for:

- **Cost** per day, per feature and per user (alert on spikes).
- **Latency** percentiles.
- **Error, refusal and fallback rates.**
- **Quality signals**: thumbs up/down, regenerate clicks, copy rate, escalation to humans, and online evals (judges run on a sample of live traffic).
- **Drift**: changes in input topics or lengths that may mean your eval set no longer represents reality.

## Closing the loop

The most valuable use of production data is improving your eval set: sample conversations (especially ones with negative feedback), review them, and add failures as new eval cases. This turns real-world experience into regression protection.

## Privacy

Prompts and outputs often contain personal data. Define what you log, mask or redact sensitive fields, restrict access, set retention periods, and honor deletion requests.

## Exercises

1. Add tracing to your RAG tutor so each request shows retrieval and generation spans with token counts.
2. Build a daily report (a script is fine) of cost, p95 latency and thumbs-down rate per feature.
3. Sample 20 production-like conversations with negative feedback, categorize the failures, and add five of them to your eval set.
