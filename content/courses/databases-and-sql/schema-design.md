## Designing a schema

A good schema makes correct data easy and incorrect data impossible. Start from the **entities** (nouns: student, course, lesson) and their **relationships**, then decide columns, types and constraints.

## Normalization

**Normalization** removes duplication so each fact is stored once. Consider this table:

| enrollment_id | student_name | student_email   | course_title      | course_level |
| ------------- | ------------ | --------------- | ----------------- | ------------ |
| 1             | Ada          | ada@example.com | Databases and SQL | intermediate |
| 2             | Ada          | ada@example.com | Deep Learning     | intermediate |

If Ada changes her email, you must update many rows, and if you miss one the data contradicts itself. The fix is to split it:

```sql
CREATE TABLE students (
  id BIGSERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE
);

CREATE TABLE courses (
  slug TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  level TEXT NOT NULL CHECK (level IN ('beginner', 'intermediate', 'advanced'))
);

CREATE TABLE enrollments (
  id BIGSERIAL PRIMARY KEY,
  student_id BIGINT NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  course_slug TEXT NOT NULL REFERENCES courses(slug),
  enrolled_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (student_id, course_slug)
);
```

(PostgreSQL syntax.) The informal rule: **every non-key column should describe the key, the whole key, and nothing but the key.**

## Constraints are your friends

- `NOT NULL`: the value is required.
- `UNIQUE`: no duplicates (emails, one enrollment per student per course).
- `CHECK`: custom rules.
- `REFERENCES`: foreign keys; choose `ON DELETE CASCADE`, `RESTRICT` or `SET NULL` deliberately.
- Correct **types**: `TIMESTAMPTZ` for times, `NUMERIC` for money, `BOOLEAN`, `JSONB` for truly flexible data.

Enforcing rules in the database protects you even when a bug or a manual script bypasses application code.

## When to denormalize

Sometimes you deliberately duplicate data for read performance, for example storing a `lesson_count` on `courses` instead of counting every time. That is fine when you measure a need and keep the copy in sync (a trigger, a transaction, or a periodic job). Normalize first, denormalize with evidence.

## Naming conventions

Pick one and stick to it: plural `snake_case` table names, `id` primary keys, `<table>_id` foreign keys, `created_at` and `updated_at` timestamps on most tables.

## Migrations

Schemas change as the product grows. **Migrations** are versioned scripts (`0001_create_students.sql`, `0002_add_last_login.sql`) applied in order and committed to Git, so every environment has the same schema. Tools: Alembic (Python), Drizzle or Prisma (TypeScript), Flyway, or plain SQL files.

> **Warning:** Changing a production schema needs care: adding a `NOT NULL` column to a huge table, or renaming a column the running app still reads, can cause downtime. Make changes in backward-compatible steps.

## Exercises

1. Design a normalized schema for quizzes: quizzes have questions, questions have options, and students submit attempts with answers.
2. Add constraints so a student cannot answer the same question twice in one attempt.
3. Identify the duplication in a spreadsheet you use (or invent one) and normalize it into tables.
