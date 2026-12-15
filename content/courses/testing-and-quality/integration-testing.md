## Testing parts together

Unit tests prove each piece works. **Integration tests** prove the pieces work together: your route, validation, service and a real database, or a component with its hooks and context. Many real bugs live in the seams: a SQL typo, a missing migration, a wrong status code, a misconfigured middleware.

## Testing an HTTP API

**Supertest** sends requests to your Express app without starting a real server:

```ts
import request from 'supertest'
import { beforeEach, describe, expect, test } from 'vitest'
import { createApp } from '../src/app'
import { resetDatabase } from './helpers'

const app = createApp()

beforeEach(async () => {
  await resetDatabase()
})

describe('POST /courses', () => {
  test('creates a course', async () => {
    const res = await request(app)
      .post('/courses')
      .send({ slug: 'intro-sql', title: 'Intro to SQL', level: 'beginner', estimatedHours: 5 })

    expect(res.status).toBe(201)
    expect(res.headers.location).toBe('/courses/intro-sql')

    const get = await request(app).get('/courses/intro-sql')
    expect(get.body.title).toBe('Intro to SQL')
  })

  test('rejects duplicate slugs with 409', async () => {
    const body = { slug: 'dup', title: 'Duplicate', level: 'beginner', estimatedHours: 1 }
    await request(app).post('/courses').send(body)
    const res = await request(app).post('/courses').send(body)
    expect(res.status).toBe(409)
  })
})
```

Exporting a `createApp()` function separately from `app.listen()` is what makes this possible.

## Real databases in tests

Test against the same database engine as production. SQLite behaves differently from PostgreSQL in ways that matter. Options:

- A dedicated test database in Docker, reset between tests (truncate tables, or wrap each test in a transaction and roll it back).
- **Testcontainers**, which starts a throwaway PostgreSQL container from inside the test suite.

Run migrations at the start of the test run so tests also verify that your migrations work.

## External services

For third-party APIs (payments, email, LLM providers), do not call the real service in regular test runs. Use:

- A fake implementation injected in place of the real client.
- Request interception with **MSW** (Mock Service Worker) to return recorded responses.
- A small number of separate "contract" or smoke tests against the real sandbox, run less frequently.

## Keeping integration tests reliable

- Each test creates the data it needs; never depend on another test's leftovers.
- Use unique values (random emails) where tests might run in parallel.
- Avoid fixed `sleep` calls; wait for a condition instead.

## Exercises

1. Write integration tests for every endpoint of your course API, including validation, 404 and 409 cases.
2. Set up Testcontainers (or a Docker test database) so the suite runs with one command.
3. Write an integration test proving the enrollment endpoint rolls back when the second insert fails.
