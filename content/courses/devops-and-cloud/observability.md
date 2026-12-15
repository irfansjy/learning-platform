## Knowing what production is doing

Once deployed, you cannot attach a debugger. **Observability** is your ability to understand what a system is doing from the outside, using three kinds of signal:

- **Logs**: discrete events with details ("payment failed for order 123").
- **Metrics**: numbers over time (requests per second, error rate, p95 latency, queue length).
- **Traces**: the path of one request through services, with timing for each step.

## Structured logging

Log JSON, not free text, so logs can be searched and aggregated:

```ts
import pino from 'pino'
const log = pino()

log.info({ userId: user.id, courseSlug, durationMs }, 'lesson completed')
```

```json
{
  "level": 30,
  "time": 1765795200000,
  "userId": 42,
  "courseSlug": "backend-nodejs",
  "durationMs": 31,
  "msg": "lesson completed"
}
```

Guidelines:

- Include a **request ID** in every log line so you can follow one request.
- Use levels: `debug`, `info`, `warn`, `error`.
- **Never log secrets, passwords, tokens or unnecessary personal data.**

## Metrics that matter

For every service, watch the "golden signals":

1. **Latency**: how long requests take (track percentiles like p50, p95, p99, not just averages).
2. **Traffic**: requests per second.
3. **Errors**: rate of failed requests.
4. **Saturation**: how full resources are (CPU, memory, connection pool, queue depth).

## Tracing with OpenTelemetry

**OpenTelemetry** is the vendor-neutral standard for traces, metrics and logs. Instrument once, send data to any backend (Grafana, Honeycomb, Datadog, cloud provider tools). Auto-instrumentation records HTTP requests and database queries with little code, and you can add custom spans:

```ts
import { trace } from '@opentelemetry/api'
const tracer = trace.getTracer('course-api')

await tracer.startActiveSpan('generate-certificate', async (span) => {
  try {
    span.setAttribute('course.slug', courseSlug)
    await renderPdf()
  } finally {
    span.end()
  }
})
```

Tracing is especially valuable for AI applications, where one user request may fan out to retrieval, several model calls and tools. The evals and LLMOps course builds on this.

## Alerts and incidents

- Alert on **symptoms users feel** (error rate above 2% for 5 minutes, p95 latency above 1s), not every CPU spike.
- Every alert should be actionable and link to a **runbook**.
- Define **SLOs** (service level objectives) such as "99.9% of requests succeed each month" to decide what is worth waking someone up for.
- After incidents, write **blameless postmortems**: what happened, why, and what will prevent it next time.

## Exercises

1. Add structured logging with request IDs to your course API.
2. Add OpenTelemetry auto-instrumentation and view a trace that includes a database query.
3. Write an SLO and one alert rule for your API, and a short runbook for when it fires.
