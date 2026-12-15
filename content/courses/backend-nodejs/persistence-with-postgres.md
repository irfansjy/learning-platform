## Running PostgreSQL locally

The easiest way is Docker (covered fully in the DevOps course):

```bash
docker run --name course-db -e POSTGRES_PASSWORD=dev -p 5432:5432 -d postgres:17
```

```text
# .env (listed in .gitignore)
DATABASE_URL=postgres://postgres:dev@localhost:5432/postgres
```

## Migrations

Create the schema with versioned migration files:

```sql
-- migrations/0001_courses.sql
CREATE TABLE courses (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  level TEXT NOT NULL CHECK (level IN ('beginner', 'intermediate', 'advanced')),
  estimated_hours INT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
```

Migration tools (Drizzle Kit, Prisma Migrate, node-pg-migrate, or a tiny script) record which migrations have run and apply new ones in order.

## Querying with node-postgres

```ts
// src/db/pool.ts
import pg from 'pg'
import { env } from '../env.js'

export const pool = new pg.Pool({ connectionString: env.DATABASE_URL, max: 10 })
```

```ts
// src/db/courses.ts
import { pool } from './pool.js'

export type CourseRow = {
  id: number
  slug: string
  title: string
  level: string
  estimated_hours: number
}

export async function findCourseBySlug(slug: string): Promise<CourseRow | null> {
  const { rows } = await pool.query<CourseRow>('SELECT * FROM courses WHERE slug = $1', [slug])
  return rows[0] ?? null
}

export async function insertCourse(c: {
  slug: string
  title: string
  level: string
  estimatedHours: number
}) {
  const { rows } = await pool.query<CourseRow>(
    `INSERT INTO courses (slug, title, level, estimated_hours)
     VALUES ($1, $2, $3, $4)
     RETURNING *`,
    [c.slug, c.title, c.level, c.estimatedHours],
  )
  return rows[0]
}
```

`$1`, `$2` are parameters, never string concatenation, which protects against SQL injection.

## Handling database errors

Map constraint violations to API errors:

```ts
try {
  return await insertCourse(input)
} catch (err) {
  if (err instanceof Error && 'code' in err && err.code === '23505') {
    // unique_violation
    throw new ConflictError(`course ${input.slug} already exists`)
  }
  throw err
}
```

## Transactions

```ts
const client = await pool.connect()
try {
  await client.query('BEGIN')
  await client.query('INSERT INTO enrollments (student_id, course_id) VALUES ($1, $2)', [
    studentId,
    courseId,
  ])
  await client.query('UPDATE courses SET enrollment_count = enrollment_count + 1 WHERE id = $1', [
    courseId,
  ])
  await client.query('COMMIT')
} catch (err) {
  await client.query('ROLLBACK')
  throw err
} finally {
  client.release()
}
```

## Using a typed query builder

Drizzle ORM or Kysely give you TypeScript types inferred from your schema, so a renamed column becomes a compile error instead of a runtime bug:

```ts
const result = await db.select().from(courses).where(eq(courses.level, 'beginner'))
```

Whatever you choose, read the SQL it produces for important queries.

## Exercises

1. Move your course API from an in-memory array to PostgreSQL, with migrations.
2. Add `students` and `enrollments` tables and an endpoint `POST /courses/:slug/enrollments` that runs in a transaction.
3. Add a cursor-paginated `GET /courses` backed by an index on `(created_at, id)`.
