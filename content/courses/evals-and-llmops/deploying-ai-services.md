## An AI service is still a service

Everything from the DevOps course applies: containers, CI/CD, configuration through environment variables, secrets management, health checks, observability. AI services add a few specific concerns.

## Architecture

```text
client -> API (auth, validation, rate limits, budgets)
            -> AI service layer (prompt templates, model clients, retrieval, tools)
            -> model provider APIs / self-hosted inference
            -> data stores (PostgreSQL + pgvector, Redis, object storage)
background workers: ingestion, embedding, batch jobs, offline evals
```

Keep model provider details behind your own interface so you can switch models or providers and run evals across them.

## Configuration as code

Version together, and deploy deliberately:

- prompt templates
- model names and parameters
- tool definitions
- retrieval settings

Treat a prompt change like a code change: pull request, eval run in CI, review, deploy. Some teams use feature flags to roll out a new prompt or model to a fraction of traffic first.

## Evals in CI

```yaml
# .github/workflows/evals.yml (excerpt)
- run: uv run python -m evals.run --suite smoke --min-pass-rate 0.9
  env:
    ANTHROPIC_API_KEY: ${{ secrets.ANTHROPIC_API_KEY }}
```

Run a fast smoke suite on every pull request that touches prompts or AI code, and the full suite nightly or before releases. Track cost of the eval runs themselves.

## Reliability patterns

- **Timeouts** appropriate to each call; streaming for long generations.
- **Retries with backoff** for transient errors; respect `retry-after`.
- **Fallbacks** to another model, a cached answer or a non-AI path.
- **Queues** for bulk and slow work, with batch APIs where latency does not matter.
- **Budgets**: per-user and global spending caps enforced in your code.

## Self-hosting models

Running open-weight models yourself (with inference servers such as vLLM or similar) gives you control over data and cost at high volume, but you take on GPU capacity planning, scaling, upgrades and monitoring. Many teams start with hosted APIs and self-host selectively for high-volume, narrow tasks once evals show a smaller model is good enough.

## Release checklist

- Eval suite passes, with cost and latency within targets.
- Rate limits, budgets and abuse protections enabled.
- Logging, tracing and dashboards in place; alert owners assigned.
- Prompt injection and data access reviewed (next lesson).
- Rollback plan for prompt, model and code.
- User-facing disclosure that responses are AI-generated, and a feedback mechanism.

## Exercises

1. Containerize your RAG tutor and deploy it with its database, using environment variables for model and prompt version.
2. Add an eval job to CI that fails the build if the pass rate drops below a threshold.
3. Implement a feature flag that routes 10% of traffic to a new prompt version and logs which version served each request.
