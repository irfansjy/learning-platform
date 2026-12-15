## The SELECT statement

```sql
SELECT column1, column2
FROM table
WHERE condition
ORDER BY column
LIMIT n;
```

Run the examples against a `lessons` table:

```sql
CREATE TABLE lessons (
  id INTEGER PRIMARY KEY,
  course_slug TEXT NOT NULL,
  title TEXT NOT NULL,
  minutes INTEGER NOT NULL,
  level TEXT NOT NULL
);
```

## Filtering

```sql
SELECT title, minutes FROM lessons WHERE minutes > 30;

SELECT * FROM lessons
WHERE course_slug = 'deep-learning' AND level = 'advanced';

SELECT * FROM lessons WHERE level IN ('beginner', 'intermediate');
SELECT * FROM lessons WHERE minutes BETWEEN 20 AND 30;
SELECT * FROM lessons WHERE title LIKE '%SQL%';      -- % matches any text
SELECT * FROM lessons WHERE completed_at IS NULL;   -- never "= NULL"
```

> **Note:** `NULL` means "unknown". Any comparison with `NULL` using `=` is neither true nor false, so it never matches. Always use `IS NULL` or `IS NOT NULL`.

## Sorting and limiting

```sql
SELECT title, minutes FROM lessons
ORDER BY minutes DESC, title ASC
LIMIT 5;
```

For pagination, add `OFFSET`, though for large tables "keyset pagination" (`WHERE id > last_seen_id`) performs better.

## Computed columns and aliases

```sql
SELECT title,
       minutes,
       ROUND(minutes / 60.0, 2) AS hours,
       CASE WHEN minutes > 30 THEN 'long' ELSE 'short' END AS length
FROM lessons;
```

## Distinct values

```sql
SELECT DISTINCT course_slug FROM lessons;
```

## Order of evaluation

SQL is written `SELECT ... FROM ... WHERE ... ORDER BY`, but conceptually evaluated as:

1. `FROM` (which rows exist)
2. `WHERE` (filter rows)
3. `GROUP BY` / `HAVING` (next lesson)
4. `SELECT` (choose and compute columns)
5. `ORDER BY`
6. `LIMIT`

This is why you cannot use a `SELECT` alias inside `WHERE` in most databases.

## Exercises

1. List the five longest lessons with their course, longest first.
2. Find all lessons whose title contains "and", sorted alphabetically.
3. Show each lesson's title with a column `bucket` that is "quick" under 20 minutes, "standard" up to 35 and "deep" above.
