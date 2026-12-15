## Never trust input

Everything that arrives in a request (body, query, params, headers) is untrusted. TypeScript types do nothing at runtime; `req.body as Course` is a promise you cannot keep. Validate at the boundary with a schema library such as **Zod**:

```ts
import { z } from 'zod'

const CreateCourse = z.object({
  slug: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, 'must be kebab-case'),
  title: z.string().min(3).max(120),
  level: z.enum(['beginner', 'intermediate', 'advanced']),
  estimatedHours: z.number().int().positive().max(500),
})
type CreateCourse = z.infer<typeof CreateCourse>

app.post('/courses', async (req, res) => {
  const parsed = CreateCourse.safeParse(req.body)
  if (!parsed.success) {
    res.status(400).json({
      error: {
        code: 'validation_failed',
        message: 'Request body is invalid',
        details: parsed.error.issues.map((i) => ({ path: i.path.join('.'), message: i.message })),
      },
    })
    return
  }
  const course = await courseService.create(parsed.data)   // fully typed and checked
  res.status(201).location(`/courses/${course.slug}`).json(course)
})
```

The same schema can be shared with the frontend form, so client and server agree on the rules.

## Errors as values in your domain

Define error types for expected failures so handlers can map them to status codes:

```ts
export class AppError extends Error {
  constructor(
    public status: number,
    public code: string,
    message: string,
  ) {
    super(message)
  }
}

export class NotFoundError extends AppError {
  constructor(what: string) {
    super(404, 'not_found', `${what} not found`)
  }
}
```

## Central error handling

Express 5 forwards errors thrown in async handlers to error-handling middleware (a function with four parameters), registered last:

```ts
import type { ErrorRequestHandler } from 'express'

const errorHandler: ErrorRequestHandler = (err, req, res, _next) => {
  if (err instanceof AppError) {
    res.status(err.status).json({ error: { code: err.code, message: err.message } })
    return
  }
  req.log?.error({ err }, 'unhandled error')     // log full details server-side
  res.status(500).json({ error: { code: 'internal_error', message: 'Something went wrong' } })
}

app.use(errorHandler)
```

> **Warning:** Never send stack traces or raw database errors to clients. They reveal internals that help attackers. Log them server-side with a request ID instead.

## Fail fast on configuration

Validate environment variables at startup, so a missing setting crashes immediately with a clear message rather than failing on the first request at 3 a.m.:

```ts
const Env = z.object({
  DATABASE_URL: z.string().url(),
  PORT: z.coerce.number().default(3000),
  SESSION_SECRET: z.string().min(32),
})
export const env = Env.parse(process.env)
```

## Exercises

1. Add Zod validation to every endpoint of your course API, including query parameters (coerce `limit` to a number between 1 and 100).
2. Implement `AppError`, `NotFoundError` and `ConflictError`, and a central error handler. Return 409 when creating a course with an existing slug.
3. Write a test that sends five kinds of invalid bodies and checks each gets a 400 with a useful `details` array.
