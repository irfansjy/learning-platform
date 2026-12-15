## The three production constraints

A prototype only has to work once. A production LLM feature must be **affordable**, **fast enough** and **reliable** across thousands of requests. These are engineering problems with well-known solutions.

## Understanding cost

You pay per token, with output tokens costing several times more than input tokens, and larger models costing more than smaller ones. Estimate before you build:

```python
# illustrative numbers: check current pricing for real values
requests_per_day = 20_000
input_tokens, output_tokens = 3_000, 500
price_in, price_out = 4.00 / 1_000_000, 20.00 / 1_000_000   # dollars per token

daily = requests_per_day * (input_tokens * price_in + output_tokens * price_out)
print(f"${daily:,.0f} per day, ${daily * 30:,.0f} per month")   # $440 per day
```

Track `usage` from every response and attribute cost per feature and per user.

## Reducing cost

1. **Prompt caching**: when many requests share a long, identical prefix (system prompt, instructions, a document), providers can cache it and charge much less for the cached part on later requests. Put stable content first and variable content last.

```python
response = client.messages.create(
    model=MODEL,
    max_tokens=1024,
    cache_control={"type": "ephemeral"},     # cache the stable prefix automatically
    system=LONG_STABLE_INSTRUCTIONS,
    messages=[{"role": "user", "content": question}],
)
print(response.usage.cache_read_input_tokens)
```

2. **Send less context**: retrieve only relevant chunks instead of whole documents; trim history.
3. **Right-size the model and effort**: use a smaller model or lower reasoning effort where evals show quality holds.
4. **Shorter outputs**: ask for concise answers; set sensible `max_tokens`.
5. **Batch processing**: for work that is not urgent (nightly summarization, bulk tagging), batch APIs are typically much cheaper.
6. **Cache whole responses** for repeated identical requests in your own cache.

## Reducing latency

- **Stream** so the first words appear quickly.
- Measure **time to first token** and **total time** separately.
- Use faster models or lower effort for interactive paths.
- Run independent calls **in parallel** (`asyncio.gather` with the async client).
- Keep prompts lean, and use caching, which also reduces latency.
- Move slow multi-step work to background jobs and notify the user.

## Reliability

- **Timeouts and retries** with exponential backoff for transient errors (rate limits, overloaded servers). The SDKs retry some errors by default.
- **Fallbacks**: if a model is unavailable or declines, fall back to another model or a graceful non-AI response.
- **Rate limits and budgets** per user, so one user (or attacker) cannot run up your bill.
- **Validate outputs** and retry or fall back when validation fails.
- **Circuit breakers**: stop calling a failing dependency for a while instead of piling up timeouts.
- **Idempotency**: make retries safe when a call has side effects.

## Observability

Log for every model call: model, prompt version, input and output tokens, latency, stop reason, cost, and an ID linking it to the user request. You will need this to debug, to control cost and to build evals (covered in the LLMOps course).

## Exercises

1. Estimate the monthly cost of an AI tutor for 5,000 daily active students asking 8 questions each, under two different model choices.
2. Add prompt caching to a request with a long system prompt and verify `cache_read_input_tokens` on the second call.
3. Use the async client to run five independent calls concurrently and compare total time with running them sequentially.
