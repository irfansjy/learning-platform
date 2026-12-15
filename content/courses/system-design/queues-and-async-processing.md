## Decoupling with queues

A **message queue** sits between producers (which create work) and consumers (which do it). The producer does not wait for the work to finish and does not need to know who does it.

```text
API server --(enqueue "generate certificate")--> Queue --> Worker(s)
```

Benefits:

- **Fast responses**: slow work moves out of the request.
- **Load leveling**: bursts of work queue up instead of overloading downstream systems.
- **Resilience**: if a worker crashes, the message is retried by another.
- **Independent scaling**: add workers when the queue grows.

## Queues vs event streams

|         | Job queue (SQS, RabbitMQ, BullMQ)                  | Event stream (Kafka, Kinesis, Redis Streams)                       |
| ------- | -------------------------------------------------- | ------------------------------------------------------------------ |
| Model   | Each message handled by one consumer, then deleted | Append-only log; many consumer groups read independently           |
| Use for | Background tasks                                   | Event-driven architectures, analytics pipelines, replaying history |

## Delivery guarantees

Most systems offer **at-least-once** delivery: a message may be delivered more than once (after a timeout or crash). Therefore consumers must be **idempotent**:

```ts
async function handleIssueCertificate(msg: { enrollmentId: string }) {
  const inserted = await db.query(
    `INSERT INTO certificates (enrollment_id) VALUES ($1)
     ON CONFLICT (enrollment_id) DO NOTHING RETURNING id`,
    [msg.enrollmentId],
  )
  if (inserted.rowCount === 0) return // already processed
  await renderAndEmail(inserted.rows[0].id)
}
```

"Exactly-once" processing is usually achieved as at-least-once delivery plus idempotent handling.

## Failures and retries

- Retry with **exponential backoff and jitter**, so failing dependencies are not hammered.
- After N failures, move the message to a **dead-letter queue** for inspection instead of retrying forever.
- Alert when the queue's age or depth keeps growing.

## The dual-write problem and the outbox pattern

If your code writes to the database and then publishes a message, a crash between the two leaves them inconsistent. The **transactional outbox** fixes this: write the event to an `outbox` table in the same transaction as the data change, and have a separate process publish outbox rows to the queue.

## Asynchronous workflows

Long multi-step processes (onboarding, video processing, AI pipelines that call models and tools) are often modeled as **workflows** with durable state, using tools such as Temporal, AWS Step Functions or Inngest. They handle retries, timeouts and resuming after crashes for you.

## Exercises

1. Design the async pipeline for "student uploads a project, it is automatically graded by tests and an LLM reviewer, and they get an email". Mark queues, workers, retries and failure handling.
2. Implement a dead-letter queue for a job in your API and a script to replay its messages.
3. Implement the outbox pattern for "lesson completed" events.
