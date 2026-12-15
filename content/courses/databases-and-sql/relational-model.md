## Why databases?

You could store application data in JSON files, and for tiny scripts that is fine. Real applications need more: many users reading and writing at once without corrupting data, fast queries over millions of records, rules that keep data valid, and safe recovery after crashes. A **database management system** provides all of that.

The most widely used kind is the **relational database**: PostgreSQL, MySQL, SQLite, SQL Server. PostgreSQL is a strong default for new projects, and with the `pgvector` extension it also stores embeddings for AI applications. SQLite is a single file with no server and is perfect for learning.

## Tables, rows and columns

Relational databases store data in **tables**. Each **row** is one record, each **column** is one attribute with a fixed type.

`students`

| id  | name  | email             | joined_on  |
| --- | ----- | ----------------- | ---------- |
| 1   | Ada   | ada@example.com   | 2026-01-10 |
| 2   | Linus | linus@example.com | 2026-02-02 |

`enrollments`

| id  | student_id | course_slug             | progress |
| --- | ---------- | ----------------------- | -------- |
| 1   | 1          | programming-foundations | 0.8      |
| 2   | 1          | databases-and-sql       | 0.1      |
| 3   | 2          | programming-foundations | 0.3      |

## Keys

- A **primary key** uniquely identifies each row (`id`).
- A **foreign key** refers to a primary key in another table (`enrollments.student_id` points to `students.id`). The database can enforce that it always points at a real row.

Relationships come in three shapes:

- **One-to-many**: one student, many enrollments (foreign key on the "many" side).
- **Many-to-many**: students and courses, via a join table like `enrollments`.
- **One-to-one**: a user and their profile settings (less common).

## SQL

You talk to relational databases with **SQL** (Structured Query Language). It is **declarative**: you describe the result you want, and the database works out how to get it.

```sql
CREATE TABLE students (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  joined_on DATE NOT NULL DEFAULT CURRENT_DATE
);

INSERT INTO students (name, email) VALUES ('Ada', 'ada@example.com');

SELECT name, email FROM students WHERE joined_on >= '2026-01-01';

UPDATE students SET name = 'Ada Lovelace' WHERE id = 1;

DELETE FROM students WHERE id = 2;
```

> **Warning:** An `UPDATE` or `DELETE` without a `WHERE` clause changes every row in the table. Write the `WHERE` first.

## Getting set up

Install SQLite (often preinstalled: try `sqlite3 --version`) and open a database file:

```bash
sqlite3 school.db
```

Or use Python's built-in `sqlite3` module, which you will do at the end of this course. For a graphical view, try a free tool like DB Browser for SQLite or DBeaver.

## Relational vs other databases

You will also meet **document databases** (MongoDB), **key-value stores** (Redis), **search engines** (Elasticsearch, OpenSearch) and **vector databases**. They solve specific problems well, but relational databases remain the default store for most applications. Learn SQL first.

## Exercises

1. Create `students` and `enrollments` tables in SQLite with a foreign key between them, and insert the sample data above.
2. Design (on paper) tables for a blog: users, posts, comments and tags. Mark the primary and foreign keys and the relationship types.
3. Try inserting two students with the same email. What happens, and why is that useful?
