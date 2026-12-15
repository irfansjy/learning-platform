## Observable by default

You cannot fix what you cannot see. The tools (logs, metrics, traces, OpenTelemetry) are introduced in [Logging, metrics and tracing](../devops-and-cloud/observability) and, for AI systems, in [Observability for LLM apps](../evals-and-llmops/observability-for-llm-apps). This lesson turns them into team habits.

## Instrument as you build

Treat observability as part of "done", like tests:

- New endpoint: is it covered by request metrics and traces automatically? Does it log failures with context?
- New background job: are success, failure, duration and queue depth visible?
- New external dependency or model call: are latency, errors and cost recorded?
- New feature: what metric tells you it is working for users?

Put logging, tracing and metrics setup in the service template so every new service starts instrumented.

## SLOs: deciding what "good" means

A **service level indicator (SLI)** measures user experience, such as "share of lesson page requests that succeed in under 500 ms". A **service level objective (SLO)** sets a target, such as "99.5% over 30 days".

The gap between 100% and the SLO is the **error budget**. While budget remains, ship freely. When it is used up, prioritize reliability work. This turns arguments about "is it reliable enough?" into data.

## Alerts people trust

- Alert on **symptoms users feel** (SLO burn rate, error spikes), not on every CPU blip.
- Every alert must be **actionable** and link to a **runbook** describing what to check and do.
- Route alerts to an owner; review noisy alerts regularly and delete or fix them.

## Debugging in production

A good workflow for "users say lesson pages are slow":

1. Check the dashboard: is p95 latency up? Since when? For which routes?
2. Correlate with deploys and flag changes in that window.
3. Open traces of slow requests to see which span is slow (a database query, an external API, a model call).
4. Use logs (joined by request ID) for details of specific failures.
5. Mitigate first (roll back, turn off a flag), then fix the root cause.

## Learning from incidents

After any significant incident, write a **blameless post-incident review**: timeline, impact, contributing factors, what went well, and action items with owners. The goal is to improve the system, not to find someone to blame. Systems that make the wrong thing easy will keep producing the same incident.

## Checklist

- [ ] New services start from a template with logging, metrics and tracing
- [ ] Each user-facing service has at least one SLO
- [ ] Every alert is actionable and has a runbook
- [ ] Deploys and flag changes are visible on dashboards
- [ ] Request IDs connect logs and traces
- [ ] Incidents get blameless reviews with tracked action items

## Exercises

1. Define two SLIs and SLOs for your course platform and calculate the monthly error budget for each.
2. Write a runbook for the alert "lesson API p95 latency above 1 second for 10 minutes".
3. Write a blameless post-incident review for a real or invented outage.
