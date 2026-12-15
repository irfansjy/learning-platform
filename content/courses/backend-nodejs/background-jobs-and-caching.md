## Keep requests fast

Users and clients expect API responses in milliseconds. Work that is slow or unreliable, such as sending email, generating a PDF, resizing images, calling a third-party API or running an LLM pipeline, should not happen inside the request. Two tools help: **background jobs** and **caching**.

## Background jobs

The request handler records the work in a **queue** and responds immediately; separate **worker** processes pick jobs up and run them.

```ts
// with BullMQ (Redis-backed)
import { Queue, Worker } from 'bullmq'

const connection = { url: process.env.REDIS_URL }
export const emailQueue = new Queue('emails', { connection })

// in the request handler
await emailQueue.add(
  'welcome',
  { userId: user.id },
  { attempts: 5, backoff: { type: 'exponential', delay: 1000 } },
)
res.status(201).json(user)

// in a separate worker process
new Worker(
  'emails',
  async (job) => {
    const user = await users.findById(job.data.userId)
    await sendWelcomeEmail(user)
  },
  { connection },
)
```

Design jobs to be:

- **Idempotent**: jobs may run more than once after a retry, so running twice must be harmless (check "already sent" before sending).
- **Small**: pass IDs, not whole objects, and load fresh data in the worker.
- **Observable**: log failures and alert on queues that keep growing.

Alternatives include PostgreSQL-backed queues (pg-boss, Graphile Worker), which avoid running Redis, and managed queues such as AWS SQS.

## Caching

A cache stores the result of expensive work so the next request can reuse it.

**Cache-aside** is the most common pattern:

```ts
async function getCourse(slug: string) {
  const key = `course:${slug}`
  const cached = await redis.get(key)
  if (cached) return JSON.parse(cached)

  const course = await db.findCourseBySlug(slug)
  if (course) await redis.set(key, JSON.stringify(course), { EX: 300 }) // expire in 5 minutes
  return course
}

async function updateCourse(slug: string, changes: Partial<Course>) {
  const course = await db.updateCourse(slug, changes)
  await redis.del(`course:${slug}`) // invalidate
  return course
}
```

Caches can live at many layers: the browser (`Cache-Control` headers), a CDN, an in-memory map in the process, Redis, or the database's own buffer cache.

> **Warning:** "There are only two hard things in computer science: cache invalidation and naming things." Every cache can serve stale data. Choose expiry times based on how stale is acceptable, and never cache per-user private data under a shared key.

## Rate limiting

Protect your API and your wallet (especially when endpoints call paid LLM APIs) by limiting requests per user or IP, typically with a counter in Redis and a `429 Too Many Requests` response with a `Retry-After` header.

## Exercises

1. Move welcome emails in your API into a background job with retries, and make the job idempotent.
2. Add cache-aside for `GET /courses/:slug` with invalidation on update, and measure the latency difference.
3. Add a per-user rate limit of 60 requests per minute to your API.

## Project: course platform API

Build the backend for this learning platform: courses and lessons, students with authentication, enrollments and progress tracking, validation, PostgreSQL with migrations, a background job that emails a certificate on course completion, and an OpenAPI description.
