## What an index is

Without an index, finding rows `WHERE email = 'ada@example.com'` means scanning every row: O(n). An **index** is a separate sorted structure (usually a B-tree) that maps column values to row locations, making lookups O(log n), the same idea as the index at the back of a book.

```sql
CREATE INDEX idx_enrollments_student_id ON enrollments (student_id);
```

Primary keys and `UNIQUE` columns get indexes automatically. **Foreign key columns do not** in PostgreSQL, and they are almost always worth indexing.

## Seeing what the database does

`EXPLAIN` shows the query plan; `EXPLAIN ANALYZE` runs the query and reports real timings:

```sql
EXPLAIN ANALYZE
SELECT * FROM enrollments WHERE student_id = 42;
```

Look for `Seq Scan` (reading the whole table) on large tables in hot queries, versus `Index Scan`.

## Composite indexes

An index on several columns helps queries that filter on its **leftmost** columns:

```sql
CREATE INDEX idx_enrollments_course_progress ON enrollments (course_slug, progress);
-- helps: WHERE course_slug = 'x'
-- helps: WHERE course_slug = 'x' AND progress > 0.5
-- does not help much: WHERE progress > 0.5
```

## The cost of indexes

Indexes are not free:

- Every `INSERT`, `UPDATE` and `DELETE` must also update each index.
- They use disk and memory.

Index the columns used in frequent `WHERE`, `JOIN` and `ORDER BY` clauses, and check that each index is actually used.

## Common performance problems

- **N+1 queries**: loading a list, then running one query per item. Load related data with a join or one `IN (...)` query instead. This is the most common performance bug in applications that use ORMs.
- **Selecting everything**: `SELECT *` over wide tables when you need two columns.
- **Functions on indexed columns**: `WHERE LOWER(email) = ...` cannot use a plain index on `email` (create an expression index instead).
- **Unbounded queries**: always paginate lists.

## Exercises

1. Create a table with one million generated rows (use `generate_series` in PostgreSQL), time a lookup before and after adding an index, and compare `EXPLAIN` output.
2. Given the query `SELECT * FROM lessons WHERE course_slug = ? ORDER BY position`, design the best index.
3. Find an N+1 problem in pseudo-code that loads courses and then each course's lessons, and rewrite it as one or two queries.
