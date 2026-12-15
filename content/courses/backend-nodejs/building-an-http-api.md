## A first API with Express

**Express** is the most widely used Node.js web framework. Alternatives such as Fastify and Hono follow the same ideas: routes, handlers, middleware.

```ts
// src/server.ts
import express from 'express'

type Course = { slug: string; title: string; level: 'beginner' | 'intermediate' | 'advanced' }

const courses: Course[] = [
  { slug: 'programming-foundations', title: 'Programming Foundations', level: 'beginner' },
  { slug: 'backend-nodejs', title: 'Backend Development with Node.js', level: 'intermediate' },
]

const app = express()
app.use(express.json())          // parse JSON request bodies

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' })
})

app.get('/courses', (req, res) => {
  const level = req.query.level
  const result = typeof level === 'string' ? courses.filter((c) => c.level === level) : courses
  res.json(result)
})

app.get('/courses/:slug', (req, res) => {
  const course = courses.find((c) => c.slug === req.params.slug)
  if (!course) {
    res.status(404).json({ error: 'course_not_found' })
    return
  }
  res.json(course)
})

app.post('/courses', (req, res) => {
  const course = req.body as Course          // unsafe! fixed in the validation lesson
  courses.push(course)
  res.status(201).json(course)
})

const port = Number(process.env.PORT ?? 3000)
app.listen(port, () => console.log(`Listening on http://localhost:${port}`))
```

Run `npm run dev` and try it:

```bash
curl localhost:3000/courses?level=beginner
curl -X POST localhost:3000/courses -H 'Content-Type: application/json' \
  -d '{"slug":"system-design","title":"System Design","level":"advanced"}'
```

## Middleware

**Middleware** functions run in order for each request and can modify the request, end the response or pass control on with `next()`. Logging, authentication, parsing and error handling are all middleware.

```ts
app.use((req, _res, next) => {
  const start = performance.now()
  _res.on('finish', () => {
    console.log(`${req.method} ${req.originalUrl} ${_res.statusCode} ${(performance.now() - start).toFixed(1)}ms`)
  })
  next()
})
```

## Organizing a growing API

Split routes by resource with routers, and keep business logic out of handlers:

```text
src/
  server.ts          # create app, mount routers, start listening
  routes/courses.ts  # HTTP concerns: parse input, call service, send response
  services/courses.ts# business logic, no HTTP
  db/                # data access
```

This separation makes logic testable without HTTP and lets you change frameworks or databases with less pain.

## Exercises

1. Add `PATCH /courses/:slug` and `DELETE /courses/:slug` with correct status codes (200 or 204, and 404).
2. Add request logging middleware that also assigns each request an ID (`crypto.randomUUID()`) and returns it in an `X-Request-Id` header.
3. Restructure the code into routes and services as shown above.
