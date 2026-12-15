## Joining tables

Data is split across tables to avoid duplication; **joins** combine it again at query time.

```sql
SELECT s.name, e.course_slug, e.progress
FROM enrollments AS e
JOIN students AS s ON s.id = e.student_id;
```

| Join                     | Returns                                                                 |
| ------------------------ | ----------------------------------------------------------------------- |
| `INNER JOIN` (or `JOIN`) | Only rows with a match on both sides                                    |
| `LEFT JOIN`              | All rows from the left table, with `NULL`s where the right has no match |
| `RIGHT JOIN`             | Mirror of left join (rarely used)                                       |
| `FULL OUTER JOIN`        | All rows from both sides                                                |

Find students who have not enrolled in anything:

```sql
SELECT s.name
FROM students AS s
LEFT JOIN enrollments AS e ON e.student_id = s.id
WHERE e.id IS NULL;
```

## Aggregation

Aggregate functions summarize many rows: `COUNT`, `SUM`, `AVG`, `MIN`, `MAX`.

```sql
SELECT COUNT(*) AS total_students FROM students;
```

`GROUP BY` computes aggregates per group:

```sql
SELECT course_slug,
       COUNT(*) AS enrolled,
       ROUND(AVG(progress), 2) AS avg_progress
FROM enrollments
GROUP BY course_slug
ORDER BY enrolled DESC;
```

`HAVING` filters groups after aggregation, where `WHERE` filters rows before:

```sql
SELECT course_slug, COUNT(*) AS enrolled
FROM enrollments
GROUP BY course_slug
HAVING COUNT(*) >= 10;
```

> **Tip:** Every column in `SELECT` must either be in `GROUP BY` or wrapped in an aggregate function.

## Subqueries and CTEs

A **common table expression** (`WITH`) names an intermediate result and keeps complex queries readable:

```sql
WITH course_stats AS (
  SELECT course_slug, AVG(progress) AS avg_progress
  FROM enrollments
  GROUP BY course_slug
)
SELECT e.student_id, e.course_slug, e.progress
FROM enrollments AS e
JOIN course_stats AS c USING (course_slug)
WHERE e.progress > c.avg_progress;
```

## Window functions

Window functions compute across related rows without collapsing them into one:

```sql
SELECT student_id, course_slug, progress,
       RANK() OVER (PARTITION BY course_slug ORDER BY progress DESC) AS rank_in_course
FROM enrollments;
```

They are invaluable for rankings, running totals and "latest row per group" queries, and come up in data and analytics interviews.

## Exercises

1. List each student's name with the number of courses they are enrolled in, including students with zero.
2. Find the course with the highest average progress among courses with at least three students.
3. For each student, show only their most advanced enrollment using a window function.
